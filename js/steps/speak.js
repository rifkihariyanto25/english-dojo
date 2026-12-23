/*
 * Berbicara dan kelancaran:
 * - shadow: dengar, tirukan bersama teks, tirukan tanpa teks, lalu rekam dan bandingkan per kalimat.
 * - speak / interview: pertanyaan (dibacakan TTS untuk interview), waktu persiapan dan menjawab, rubrik, model.
 * - talk432: bicara topik yang sama tiga kali dengan waktu menyusut (4/3/2 atau versi pendek).
 * - speedread: baca cepat teks mudah dengan waktu, hitung kata per menit.
 */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, U = Dojo.util;

  function resolve(step, unit) { return Dojo.writeKit.resolve(step, unit); }

  function rubricList(items, onChange) {
    var list = h('div', { class: 'checklist' });
    var checks = [];
    (items || []).forEach(function (r, i) {
      var id = 'sp' + i + Math.random().toString(36).slice(2, 6);
      var cb = h('input', { type: 'checkbox', id: id });
      cb.addEventListener('change', function () { checks[i] = cb.checked; if (onChange) onChange(checks); });
      list.appendChild(h('div', { class: 'check-row' }, cb, h('label', { for: id }, Dojo.pick(r.text || r))));
    });
    list.checks = checks;
    return list;
  }

  /* Bandingkan ucapan (hasil pengenalan suara) dengan kalimat target. */
  function asrCheck(target) {
    var c = Dojo.speech.caps();
    if (!c.asr) return null;
    var wrap = h('div', { class: 'asr' });
    var out = h('div', { 'aria-live': 'polite' });
    var b = ui.btn('Cek ucapan otomatis', function () {
      b.disabled = true;
      ui.clear(out);
      out.appendChild(h('p', { class: 'small' }, 'Mendengarkan... ucapkan kalimatnya sekarang.'));
      Dojo.speech.recognize(function (err, heard) {
        b.disabled = false;
        ui.clear(out);
        if (err) { out.appendChild(ui.note('Tidak berhasil: ' + err.message, 'warn')); return; }
        var res = Dojo.listenKit.alignWords(target, heard);
        var ok = res.filter(function (r) { return r.ok; }).length;
        var line = h('p', { class: 'diff', lang: 'en' });
        res.forEach(function (r) { line.appendChild(h('span', { class: r.ok ? 'w-ok' : 'w-miss' }, r.w)); line.appendChild(document.createTextNode(' ')); });
        out.appendChild(h('p', { class: 'small' }, 'Terdengar: "' + heard + '". Cocok ' + ok + ' dari ' + res.length + ' kata.'));
        out.appendChild(line);
        out.appendChild(h('p', { class: 'small muted' }, 'Pengenalan suara otomatis tidak sempurna, apalagi untuk nama. Anggap ini petunjuk kasar, bukan nilai.'));
      });
    }, 'btn-secondary btn-small');
    wrap.appendChild(b);
    wrap.appendChild(out);
    return wrap;
  }

  /* ---------- Shadowing bertahap ---------- */
  Dojo.steps.shadow = function (step, ctx) {
    var el = ctx.el;
    var s = resolve(step, ctx.unit);
    var lines = s.lines || [];
    var full = lines.join(' ');
    var stageNo = 0;
    var STAGES = [
      { t: '1. Dengarkan', d: 'Dengarkan dua kali tanpa teks. Perhatikan ritme dan kata yang ditekan.' },
      { t: '2. Tirukan bersama teks', d: 'Putar dan ucapkan bersamaan sambil membaca. Kalimat yang sedang dibacakan ditandai.' },
      { t: '3. Tirukan tanpa teks', d: 'Putar dan ucapkan bersamaan, sedikit di belakang suara, tanpa melihat teks.' },
      { t: '4. Rekam dan bandingkan', d: 'Per kalimat: dengarkan model, rekam suaramu, lalu bandingkan.' }
    ];
    var head = h('div');
    var body = h('div', { class: 'shadow-body' });
    el.appendChild(head);
    if (s.title) head.appendChild(h('p', { class: 'lead', lang: 'en' }, Dojo.pick(s.title)));
    if (s.tips) head.appendChild(h('p', { class: 'small' }, Dojo.pick(s.tips)));
    el.appendChild(body);

    function textBlock(highlight) {
      var box = h('div', { class: 'passage shadow-text', lang: 'en' });
      lines.forEach(function (l, i) { box.appendChild(h('span', { class: 'sline', 'data-i': String(i) }, l + ' ')); });
      box.mark = function (i) {
        Array.prototype.forEach.call(box.children, function (c) { c.classList.toggle('is-now', +c.getAttribute('data-i') === i); });
      };
      return box;
    }

    function render() {
      ui.clear(body);
      var stg = STAGES[stageNo];
      body.appendChild(h('div', { class: 'stage-tabs', 'aria-label': 'Tahap shadowing' },
        STAGES.map(function (x, i) { return h('span', { class: 'stage-dot' + (i === stageNo ? ' is-now' : i < stageNo ? ' is-done' : '') }, String(i + 1)); })));
      body.appendChild(h('h2', null, stg.t));
      body.appendChild(h('p', null, stg.d));
      if (stageNo === 0) {
        body.appendChild(ui.audioPlayer(full, { label: 'Putar' }));
      } else if (stageNo === 1) {
        var tb = textBlock();
        var p = ui.audioPlayer(full, { label: 'Putar dan tirukan' });
        body.appendChild(p);
        body.appendChild(tb);
        /* Tandai kalimat aktif: putar per kalimat dengan onsentence. */
        var playBtn = p.querySelector('.btn-play');
        if (playBtn) {
          var clone = playBtn.cloneNode(true);
          playBtn.parentNode.replaceChild(clone, playBtn);
          var playing = false;
          clone.addEventListener('click', function () {
            if (playing) { Dojo.tts.stop(); playing = false; clone.textContent = '▶ Putar dan tirukan'; tb.mark(-1); return; }
            playing = true; clone.textContent = '■ Berhenti';
            var rate = rateOf(p);
            Dojo.tts.speak(lines.join(' '), { rate: rate, gap: 350, onsentence: function (i) { tb.mark(i); }, onend: function () { playing = false; clone.textContent = '▶ Putar dan tirukan'; tb.mark(-1); } });
          });
        }
      } else if (stageNo === 2) {
        body.appendChild(ui.audioPlayer(full, { label: 'Putar dan tirukan' }));
        var peek = h('details', { class: 'transcript' }, h('summary', null, 'Intip teks bila perlu'), h('p', { lang: 'en' }, full));
        body.appendChild(peek);
      } else {
        lines.forEach(function (l, i) {
          var item = h('div', { class: 'shadow-line' },
            h('p', { lang: 'en', class: 'sline-text' }, (i + 1) + '. ' + l),
            ui.audioPlayer(l, { label: 'Model', speeds: false }),
            ui.recorder({ label: 'Rekam', maxSeconds: 20 }),
            asrCheck(l));
          body.appendChild(item);
        });
        body.appendChild(h('h2', null, 'Nilai dirimu'));
        var rb = rubricList(s.rubric || [
          'Saya mengikuti ritme dan jeda model.',
          'Kata-kata penting terdengar jelas.',
          'Bunyi akhir kata (misalnya -s, -ed, -t) tidak hilang.'
        ]);
        body.appendChild(rb);
        ctx.ready();
      }
      if (stageNo < 3) {
        body.appendChild(ui.btn('Tahap berikutnya', function () { Dojo.tts.stop(); stageNo++; render(); }, 'btn-secondary'));
      }
    }
    render();
  };

  /* Ambil kecepatan yang dipilih pada pemutar. */
  function rateOf(player) {
    var chips = player.querySelectorAll('.chip');
    var map = { Lambat: 0.7, Normal: 0.9, Cepat: 1.05 };
    for (var i = 0; i < chips.length; i++) if (chips[i].getAttribute('aria-pressed') === 'true') return map[chips[i].textContent] || 0.9;
    return Dojo.store.state.settings.rate || 0.9;
  }

  /* ---------- Berbicara dan simulasi wawancara ---------- */
  function speakTask(step, ctx, interview) {
    var el = ctx.el;
    var s = resolve(step, ctx.unit);
    var prep = s.prepSeconds || 30;
    var answer = s.answerSeconds || 60;
    var stage = h('div');
    var timers = [];
    ctx.onCleanup(function () { timers.forEach(function (t) { t.stop(); }); });

    function intro() {
      ui.clear(stage);
      stage.appendChild(h('p', null, interview
        ? 'Pertanyaan akan dibacakan. Kamu punya ' + prep + ' detik untuk bersiap dan ' + answer + ' detik untuk menjawab.'
        : Dojo.pick(s.task || 'Jawab dengan suara keras.')));
      if (s.structure) {
        stage.appendChild(h('h2', null, 'Struktur jawaban'));
        var ol = h('ol', { class: 'frame' });
        s.structure.forEach(function (x) { ol.appendChild(h('li', null, Dojo.pick(x))); });
        stage.appendChild(ol);
      }
      if (s.phrases && s.phrases.length) {
        var d = h('details', { class: 'transcript' }, h('summary', null, 'Frasa yang bisa dipakai'));
        var ul = h('ul', { class: 'plain-list' });
        s.phrases.forEach(function (p) { ul.appendChild(h('li', { lang: 'en' }, p)); });
        d.appendChild(ul);
        stage.appendChild(d);
      }
      stage.appendChild(ui.btn(interview ? 'Mulai simulasi' : 'Mulai', ask, 'btn-secondary'));
    }

    function ask() {
      ui.clear(stage);
      stage.appendChild(h('h2', null, interview ? 'Pertanyaan' : 'Tugas'));
      var qText = h('p', { class: 'lead', lang: 'en', hidden: interview ? true : null }, s.question);
      if (interview) {
        stage.appendChild(ui.audioPlayer(s.question, { label: 'Dengarkan lagi', speeds: false }));
        var show = ui.btn('Tampilkan teks pertanyaan', function () { qText.hidden = false; show.remove(); }, 'btn-link');
        stage.appendChild(show);
        Dojo.tts.speak(s.question);
      }
      stage.appendChild(qText);
      var clock = h('p', { class: 'clock', 'aria-live': 'off' });
      var label = h('p', { class: 'instruction' }, 'Waktu bersiap');
      stage.appendChild(label);
      stage.appendChild(clock);
      if (s.notesHint) stage.appendChild(h('p', { class: 'small muted' }, Dojo.pick(s.notesHint)));
      var rec = ui.recorder({ label: 'Rekam jawaban', maxSeconds: answer + 30 });
      var ready = ui.btn('Saya siap menjawab', startAnswer, 'btn-secondary');
      stage.appendChild(ready);
      var t1 = ui.countdown(prep, function (left) { clock.textContent = U.fmtTime(left); }, startAnswer);
      timers.push(t1);
      var started = false;
      function startAnswer() {
        if (started) return;
        started = true;
        t1.stop();
        Dojo.tts.stop();
        ready.remove();
        label.textContent = 'Waktu menjawab';
        stage.appendChild(rec);
        if (!rec.noMic && rec.start) rec.start();
        var finish = ui.btn('Saya sudah selesai menjawab', end, 'btn-secondary');
        stage.appendChild(finish);
        var t2 = ui.countdown(answer, function (left) { clock.textContent = U.fmtTime(left); }, end);
        timers.push(t2);
        var ended = false;
        function end() {
          if (ended) return;
          ended = true;
          t2.stop();
          clock.textContent = 'Waktu habis atau selesai.';
          if (rec.isRecording && rec.isRecording()) rec.stop();
          finish.remove();
          reflect();
        }
      }
    }

    function reflect() {
      stage.appendChild(h('h2', null, 'Nilai jawabanmu'));
      if (!Dojo.speech.caps().mic) stage.appendChild(h('p', { class: 'small' }, 'Ingat kembali jawabanmu, lalu centang yang sudah kamu lakukan.'));
      var rb = rubricList(s.rubric);
      stage.appendChild(rb);
      var modelBox = h('div');
      var open = ui.btn('Buka model jawaban', function () {
        open.remove();
        modelBox.appendChild(h('h2', null, 'Model jawaban'));
        modelBox.appendChild(h('div', { class: 'passage', lang: 'en' }, s.model));
        modelBox.appendChild(ui.audioPlayer(s.model, { label: 'Dengarkan model' }));
        if (s.modelNotes) modelBox.appendChild(h('p', { class: 'small' }, Dojo.pick(s.modelNotes)));
        modelBox.appendChild(h('p', { class: 'small muted' }, 'Coba jawab sekali lagi dengan memakai satu atau dua frasa dari model.'));
        modelBox.appendChild(ui.btn('Ulangi simulasi', function () { intro(); }, 'btn-link'));
        var n = (s.rubric || []).length;
        ctx.record(rb.checks.filter(Boolean).length, n);
        ctx.ready();
      }, 'btn-secondary');
      stage.appendChild(open);
      stage.appendChild(modelBox);
    }

    el.appendChild(stage);
    intro();
  }

  Dojo.steps.speak = function (step, ctx) { speakTask(step, ctx, false); };
  Dojo.steps.interview = function (step, ctx) { speakTask(step, ctx, true); };

  /* ---------- Kelancaran 4/3/2 ---------- */
  Dojo.steps.talk432 = function (step, ctx) {
    var el = ctx.el;
    var short = Dojo.store.state.settings.short432 !== false;
    var times = step.times || (short ? [120, 90, 60] : [240, 180, 120]);
    var round = 0;
    var timers = [];
    ctx.onCleanup(function () { timers.forEach(function (t) { t.stop(); }); });
    el.appendChild(h('p', null, 'Bicarakan topik yang sama tiga kali. Waktunya makin singkat: ' + times.map(U.fmtTime).join(', lalu ') + ' (menit:detik). Isi tetap sama, bicara makin lancar.'));
    el.appendChild(h('p', { class: 'lead', lang: 'en' }, Dojo.pick(step.topic)));
    if (step.prompts) {
      var ul = h('ul', { class: 'plain-list' });
      step.prompts.forEach(function (p) { ul.appendChild(h('li', { lang: 'en' }, p)); });
      el.appendChild(h('p', { class: 'small' }, 'Poin yang bisa kamu sebut:'));
      el.appendChild(ul);
    }
    el.appendChild(h('p', { class: 'small muted' }, 'Bila ingin ada pendengar, ceritakan ke teman atau rekam suaramu.' + (step.times ? '' : ' Waktu bisa diubah ke versi 4/3/2 penuh di Pengaturan.')));
    var stage = h('div', { class: 'talk-stage' });
    el.appendChild(stage);
    function show() {
      ui.clear(stage);
      if (round >= times.length) {
        stage.appendChild(ui.note('Tiga ronde selesai. Ronde terakhir biasanya terasa paling lancar karena isi dan katanya sudah siap.', 'ok'));
        stage.appendChild(rubricList(['Ronde terakhir lebih lancar dari ronde pertama.', 'Saya tidak berhenti lama untuk mencari kata.', 'Isi ronde ketiga masih lengkap.']));
        ctx.ready();
        return;
      }
      stage.appendChild(h('h2', null, 'Ronde ' + (round + 1) + ': ' + U.fmtTime(times[round])));
      var clock = h('p', { class: 'clock' }, U.fmtTime(times[round]));
      stage.appendChild(clock);
      var rec = ui.recorder({ label: 'Rekam ronde ini', maxSeconds: times[round] + 10 });
      if (!rec.noMic) rec.hidden = true;
      var startBtn = ui.btn('Mulai bicara', function () {
        startBtn.remove();
        rec.hidden = false;
        if (!rec.noMic && rec.start) rec.start();
        var stopBtn = ui.btn('Selesai lebih cepat', end, 'btn-link');
        stage.appendChild(stopBtn);
        var tmr = ui.countdown(times[round], function (left) { clock.textContent = U.fmtTime(left); }, end);
        timers.push(tmr);
        var ended = false;
        function end() {
          if (ended) return;
          ended = true;
          tmr.stop();
          stopBtn.remove();
          if (rec.isRecording && rec.isRecording()) rec.stop();
          clock.textContent = 'Selesai';
          var nb = ui.btn(round + 1 < times.length ? 'Ronde berikutnya' : 'Selesai', function () { round++; show(); }, 'btn-secondary');
          stage.appendChild(nb);
          nb.focus();
        }
      }, 'btn-secondary');
      stage.appendChild(startBtn);
      stage.appendChild(rec);
    }
    show();
  };

  /* ---------- Baca cepat ---------- */
  Dojo.steps.speedread = function (step, ctx) {
    var el = ctx.el;
    var words = U.wordCount(step.text);
    el.appendChild(h('p', null, 'Teks ini memakai kata yang sudah kamu kenal (' + words + ' kata). Baca secepat mungkin sambil tetap paham. Jangan menerjemahkan.'));
    var stage = h('div');
    el.appendChild(stage);
    var startAt = 0;
    var start = ui.btn('Mulai membaca', function () {
      start.remove();
      startAt = Date.now();
      stage.appendChild(Dojo.stepKit.passage(step.text));
      var done = ui.btn('Selesai membaca', function () {
        done.remove();
        var sec = Math.max(1, (Date.now() - startAt) / 1000);
        var wpm = Math.round(words / (sec / 60));
        var hist = Dojo.store.state.scores['wpm:' + ctx.key];
        stage.appendChild(ui.note('Waktu ' + U.fmtTime(sec) + ', sekitar ' + wpm + ' kata per menit.' + (hist ? ' Sebelumnya ' + hist.score + ' kata per menit.' : ''), 'info'));
        Dojo.store.setScore('wpm:' + ctx.key, wpm, 0);
        Dojo.store.save();
        stage.querySelector('.passage').hidden = true;
        if (step.questions && step.questions.length) {
          stage.appendChild(h('p', { class: 'small muted' }, 'Jawab tanpa melihat teks.'));
          Dojo.stepKit.runQuestions(stage, step.questions, function (c, total) { ctx.record(c, total); ctx.ready(); });
        } else ctx.ready();
      }, 'btn-secondary');
      stage.appendChild(done);
    }, 'btn-secondary');
    stage.appendChild(start);
  };
})();
