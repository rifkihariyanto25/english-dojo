/* Komponen antarmuka kecil yang dipakai bersama. Semua teks dimasukkan sebagai textContent. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var t = Dojo.t;

  /* h('div', {class: 'x', on: {click: fn}}, child1, 'teks', ...) */
  function h(tag, attrs) {
    var el = document.createElement(tag);
    attrs = attrs || {};
    Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k === 'on') Object.keys(v).forEach(function (ev) { el.addEventListener(ev, v[ev]); });
      else if (k === 'style') el.setAttribute('style', v);
      else if (k === 'value') el.value = v;
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) append(el, arguments[i]);
    return el;
  }
  function append(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { append(el, x); }); return; }
    el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
  }

  function clear(el) { while (el.firstChild) el.removeChild(el.firstChild); return el; }

  function btn(label, onClick, cls) {
    return h('button', { type: 'button', class: 'btn ' + (cls || ''), on: { click: onClick } }, label);
  }

  /* Pesan sebaris (bukan pop-up). kind: info | ok | warn | error */
  function note(text, kind) {
    return h('div', { class: 'note note-' + (kind || 'info'), role: kind === 'error' ? 'alert' : 'status' }, text);
  }

  /* Pesan di bagian atas halaman, hilang saat pindah layar. */
  function notice(text, kind) {
    var area = document.getElementById('notice');
    if (!area) return;
    clear(area);
    if (text) area.appendChild(note(text, kind));
  }

  function strandBadge(strand) {
    return h('span', { class: 'badge strand-' + strand }, t('strand.' + strand));
  }

  function progressBar(value, max, label) {
    var pct = max ? Math.round((value / max) * 100) : 0;
    return h('div', { class: 'progress', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(max), 'aria-valuenow': String(value), 'aria-label': label || '' },
      h('div', { class: 'progress-fill', style: 'width:' + pct + '%' }));
  }

  /* Umpan balik jawaban: benar/salah, jawaban benar, dan penjelasan. */
  function feedback(correct, answerText, explain) {
    return h('div', { class: 'feedback ' + (correct ? 'is-correct' : 'is-wrong'), role: 'status' },
      h('p', { class: 'feedback-title' }, correct ? t('fb.correct') : t('fb.wrong')),
      !correct && answerText ? h('p', null, t('fb.answer') + ' ', h('strong', { lang: 'en' }, answerText)) : null,
      explain ? h('p', { class: 'explain' }, explain) : null);
  }

  /*
   * Soal pilihan ganda. item: {q, options[], answer, explain}. Urutan opsi diacak secara stabil
   * per soal per percobaan (Dojo.attempt); onDone(benar, indeksAsli) selalu memakai indeks asli di konten.
   * opts.dontKnow menambah tombol terpisah "Saya tidak tahu" (dihitung salah, onDone(false, -1)).
   * opts.reveal=false: tidak menampilkan benar/salah (dipakai tes penempatan).
   */
  function mcq(item, onDone, opts) {
    opts = opts || {};
    var done = false;
    var wrap = h('div', { class: 'mcq' });
    var qId = 'q' + Math.random().toString(36).slice(2, 8);
    if (item.q) wrap.appendChild(h('p', { class: 'question', id: qId, lang: item.qLang || 'en' }, item.q));
    var key = item.id || (String(item.q) + '|' + item.options.join('|'));
    var perm = item.noShuffle ? item.options.map(function (_o, i) { return i; }) : Dojo.util.permutation(item.options.length, Dojo.attempt.seed + '#' + key);
    var list = h('div', { class: 'options', role: 'group', 'aria-labelledby': qId });
    var buttons = [];
    var dk = null;
    function lock() { buttons.forEach(function (b) { b.disabled = true; }); if (dk) dk.disabled = true; }
    function choose(orig) {
      if (done) return;
      done = true;
      var correct = orig === item.answer;
      lock();
      buttons.forEach(function (b) {
        var o = +b.getAttribute('data-i');
        if (opts.reveal === false) { if (o === orig) b.classList.add('is-chosen'); return; }
        if (o === item.answer) b.classList.add('is-answer');
        if (o === orig && !correct) b.classList.add('is-wrongpick');
      });
      if (opts.reveal !== false) wrap.appendChild(feedback(correct, item.options[item.answer], item.explain));
      if (onDone) onDone(correct, orig);
    }
    perm.forEach(function (orig) {
      var b = h('button', { type: 'button', class: 'option', lang: 'en', 'data-i': String(orig), on: { click: function () { choose(orig); } } }, item.options[orig]);
      buttons.push(b);
      list.appendChild(b);
    });
    wrap.appendChild(list);
    if (opts.dontKnow) {
      dk = h('button', { type: 'button', class: 'btn-link dontknow', 'data-dk': '1', on: { click: function () {
        if (done) return;
        done = true;
        lock();
        if (opts.reveal !== false) wrap.appendChild(feedback(false, item.options[item.answer], item.explain));
        if (onDone) onDone(false, -1);
      } } }, t('btn.dontknow'));
      wrap.appendChild(dk);
    }
    return wrap;
  }

  /*
   * Isian ketik. item: {prompt, answer (string|array), explain, hint}. onDone(correct).
   * Bila salah, pengguna bisa menandai jawabannya benar (salah ketik kecil).
   */
  function typeIn(item, onDone, opts) {
    opts = opts || {};
    var wrap = h('div', { class: 'typein' });
    var id = 'in' + Math.random().toString(36).slice(2, 8);
    var label = h('label', { for: id, class: 'question', lang: opts.promptLang || 'en' }, item.prompt || '');
    var input = h('input', { id: id, type: 'text', class: 'text-input', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', lang: 'en' });
    var checkBtn = btn(t('btn.check'), check, 'btn-secondary');
    var done = false;
    function check() {
      if (done) return;
      if (!input.value.trim()) { input.focus(); return; }
      done = true;
      input.readOnly = true;
      checkBtn.disabled = true;
      var correct = Dojo.util.sameAnswer(input.value, item.answer);
      var answerText = Array.isArray(item.answer) ? item.answer[0] : item.answer;
      var fb = feedback(correct, answerText, item.explain);
      wrap.appendChild(fb);
      if (!correct && opts.allowOverride !== false) {
        var ov = btn('Jawaban saya sebenarnya benar', function () {
          ov.disabled = true;
          ov.textContent = 'Ditandai benar';
          if (onDone) onDone(true, true);
        }, 'btn-link');
        fb.appendChild(ov);
      }
      if (onDone) onDone(correct, false);
    }
    input.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); check(); } });
    if (item.hint) wrap.appendChild(h('p', { class: 'hint' }, item.hint));
    wrap.appendChild(label);
    wrap.appendChild(h('div', { class: 'row' }, input, checkBtn));
    wrap.focusInput = function () { input.focus(); };
    return wrap;
  }

  /* Tombol putar TTS dengan pilihan kecepatan. Teks tidak ditampilkan (untuk latihan mendengar). */
  function audioPlayer(text, opts) {
    opts = opts || {};
    var tts = Dojo.tts;
    var wrap = h('div', { class: 'player' });
    if (!tts || !tts.supported) {
      wrap.appendChild(note('Browser ini tidak mendukung suara (TTS). Buka transkrip untuk membaca teksnya.', 'warn'));
      return wrap;
    }
    var speeds = [{ label: 'Lambat', rate: 0.7 }, { label: 'Normal', rate: 0.9 }, { label: 'Cepat', rate: 1.05 }];
    var rate = opts.rate || Dojo.store.state.settings.rate || 0.9;
    var playing = false;
    var playBtn = h('button', { type: 'button', class: 'btn btn-play', 'aria-pressed': 'false' }, '▶ ' + t('btn.play'));
    function setPlaying(p) {
      playing = p;
      playBtn.textContent = p ? '■ ' + t('btn.stop') : '▶ ' + (opts.label || t('btn.play'));
      playBtn.setAttribute('aria-pressed', p ? 'true' : 'false');
    }
    playBtn.addEventListener('click', function () {
      if (playing) { tts.stop(); setPlaying(false); return; }
      setPlaying(true);
      if (opts.onPlay) opts.onPlay();
      var end = function () { setPlaying(false); if (opts.onEnd) opts.onEnd(); };
      if (opts.lines) tts.speakLines(opts.lines, { rate: rate, onend: end });
      else tts.speak(text, { rate: rate, onend: end });
    });
    setPlaying(false);
    var speedGroup = h('div', { class: 'chips', role: 'group', 'aria-label': 'Kecepatan' });
    speeds.forEach(function (s) {
      var c = h('button', { type: 'button', class: 'chip', 'aria-pressed': Math.abs(s.rate - rate) < 0.01 ? 'true' : 'false' }, s.label);
      c.addEventListener('click', function () {
        rate = s.rate;
        Array.prototype.forEach.call(speedGroup.children, function (x) { x.setAttribute('aria-pressed', 'false'); });
        c.setAttribute('aria-pressed', 'true');
      });
      speedGroup.appendChild(c);
    });
    wrap.appendChild(playBtn);
    if (opts.speeds !== false) wrap.appendChild(speedGroup);
    if (opts.sourceUrl) {
      wrap.appendChild(h('p', { class: 'small' }, h('a', { href: opts.sourceUrl, target: '_blank', rel: 'noopener noreferrer' }, 'Sumber audio asli')));
    }
    if (!tts.hasEnglishVoice()) {
      wrap.appendChild(note('Perangkat ini belum punya suara bahasa Inggris. Suara bawaan dipakai, pelafalannya mungkin kurang tepat.', 'warn'));
    }
    return wrap;
  }

  /* Transkrip yang terkunci sampai unlock() dipanggil. */
  function lockedTranscript(text) {
    var d = h('details', { class: 'transcript' });
    var s = h('summary', null, 'Transkrip (terbuka setelah kamu menjawab)');
    d.appendChild(s);
    d.appendChild(h('p', { lang: 'en', class: 'transcript-text' }, text));
    d.addEventListener('toggle', function () {
      if (d.open && d.dataset.locked === '1') d.open = false;
    });
    d.dataset.locked = '1';
    d.unlock = function () { d.dataset.locked = '0'; s.textContent = 'Transkrip'; };
    return d;
  }

  function card(children, cls) {
    return h('section', { class: 'card ' + (cls || '') }, children);
  }

  /* Penghitung waktu mundur. onTick(sisa), onEnd(). Mengembalikan {stop}. */
  function countdown(seconds, onTick, onEnd) {
    var end = Date.now() + seconds * 1000;
    var id = setInterval(tick, 250);
    function tick() {
      var left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      if (onTick) onTick(left);
      if (left <= 0) { clearInterval(id); id = null; if (onEnd) onEnd(); }
    }
    tick();
    return { stop: function () { if (id) clearInterval(id); id = null; } };
  }

  /* Salin teks ke papan klip, dengan cadangan untuk asal yang tidak aman (file://). */
  function copyText(text) {
    return new Promise(function (resolve) {
      function fallback() {
        var ta = h('textarea', { class: 'visually-hidden', 'aria-hidden': 'true' });
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        resolve(ok);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(function () { resolve(true); }, fallback);
      } else fallback();
    });
  }

  /*
   * Tautan "Ulangi tes penempatan" dengan konfirmasi di tempat (bukan pop-up).
   * Tanpa hasil lama, langsung menjadi tautan "Kerjakan tes penempatan". Hasil lama baru diganti
   * bila tes diselesaikan; bila tes ditinggalkan, hasil lama tetap.
   */
  function retestControl() {
    var st = Dojo.store.state;
    var wrap = h('div', { class: 'retest' });
    if (!st.level.placement) {
      wrap.appendChild(h('a', { class: 'btn btn-secondary', href: '#/placement', 'data-retest': 'start' }, 'Kerjakan tes penempatan'));
      return wrap;
    }
    var open = h('button', { type: 'button', class: 'btn-link', 'data-retest': 'open', 'aria-expanded': 'false' }, 'Ulangi tes penempatan');
    var panel = h('div', { class: 'inline-confirm', hidden: true, role: 'group', 'aria-label': 'Konfirmasi ulangi tes' });
    var when = st.level.placedAt ? ' pada ' + new Date(st.level.placedAt).toLocaleDateString('id-ID') : '';
    panel.appendChild(h('p', null, 'Hasil lama (level ' + st.level.placement + when + ') akan diganti bila kamu menyelesaikan tes baru. Kemajuan sesi dan kartu tidak dihapus. Bila tes ditinggalkan di tengah jalan, hasil lama tetap dipakai.'));
    panel.appendChild(h('div', { class: 'row' },
      h('a', { class: 'btn btn-primary', href: '#/placement', 'data-retest': 'confirm' }, 'Ya, ulangi tes'),
      h('button', { type: 'button', class: 'btn-link', on: { click: function () { panel.hidden = true; open.hidden = false; open.setAttribute('aria-expanded', 'false'); open.focus(); } } }, 'Batal')));
    open.addEventListener('click', function () { panel.hidden = false; open.hidden = true; open.setAttribute('aria-expanded', 'true'); });
    wrap.appendChild(open);
    wrap.appendChild(panel);
    return wrap;
  }

  Dojo.ui = {
    retestControl: retestControl,
    h: h, clear: clear, btn: btn, note: note, notice: notice, strandBadge: strandBadge,
    progressBar: progressBar, feedback: feedback, mcq: mcq, typeIn: typeIn,
    audioPlayer: audioPlayer, lockedTranscript: lockedTranscript, card: card,
    countdown: countdown, copyText: copyText
  };
})();
