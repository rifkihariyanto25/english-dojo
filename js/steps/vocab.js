/*
 * Kartu kosakata: mode "learn" (kenalkan kartu baru lalu kuis, tanpa menaikkan kotak) dan
 * mode "review" (kartu jatuh tempo, dinilai dengan Leitner). Kuis: pilih arti, lalu isi rumpang.
 */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, U = Dojo.util;

  function speakBtn(text) {
    if (!Dojo.tts.supported) return null;
    return h('button', { type: 'button', class: 'btn btn-play btn-small', 'aria-label': 'Dengarkan: ' + text, on: { click: function () { Dojo.tts.speak(text); } } }, '▶ Dengarkan');
  }

  function cardFace(c) {
    return h('div', { class: 'vcard' },
      h('p', { class: 'vcard-en', lang: 'en' }, c.en),
      h('p', { class: 'vcard-meaning' }, c.meaning),
      c.example ? h('p', { class: 'vcard-example', lang: 'en' }, c.example) : null,
      c.note ? h('p', { class: 'small muted' }, c.note) : null,
      speakBtn(c.example ? c.en + '. ' + c.example : c.en));
  }

  /* Distraktor arti dari kartu lain (unit yang sama dulu). */
  function meaningOptions(c, pool) {
    var others = U.shuffle(pool.filter(function (x) { return x.id !== c.id && x.meaning !== c.meaning; })).slice(0, 2);
    var opts = U.shuffle([c].concat(others));
    return { options: opts.map(function (x) { return x.meaning; }), answer: opts.indexOf(c) };
  }

  function clozeItem(c) {
    return {
      prompt: c.cloze.text,
      answer: c.cloze.answer,
      hint: /^Arti:/.test(c.cloze.hint || '') ? c.cloze.hint : 'Arti: ' + c.meaning + (c.cloze.hint ? ' · Petunjuk: ' + c.cloze.hint : ''),
      explain: 'Kalimat lengkap: ' + c.cloze.text.replace(/_{2,}/, Array.isArray(c.cloze.answer) ? c.cloze.answer[0] : c.cloze.answer)
    };
  }

  /*
   * Jalankan kuis. opts.mode: learn (arti lalu rumpang, tanpa nilai Leitner), review (dinilai Leitner), practice (tanpa nilai).
   * Kartu yang salah di mode belajar diulang sekali di akhir.
   */
  function quiz(container, cards, pool, opts, onEnd) {
    var queue = [];
    if (opts.mode === 'learn') {
      cards.forEach(function (c) { queue.push({ c: c, kind: 'meaning' }); });
      cards.forEach(function (c) { if (c.cloze) queue.push({ c: c, kind: 'cloze' }); });
    } else {
      queue = cards.map(function (c) { return { c: c, kind: c.cloze ? 'cloze' : 'meaning' }; });
    }
    opts.graded = opts.mode === 'review';
    var total = queue.length, firstTry = 0, pos = 0, retried = {};
    var counter = h('p', { class: 'eyebrow' });
    var stage = h('div', { class: 'quiz-stage' });
    container.appendChild(counter);
    container.appendChild(stage);

    function next() {
      ui.clear(stage);
      if (pos >= queue.length) { counter.textContent = 'Selesai'; onEnd(firstTry, total); return; }
      var q = queue[pos];
      var isRetry = pos >= total;
      counter.textContent = isRetry ? 'Ulangi kartu yang tadi salah' : 'Kartu ' + (pos + 1) + ' dari ' + total;
      var settled = false;
      var snapshot = null;
      function result(ok, override) {
        if (override) {
          if (!isRetry) firstTry++;
          if (opts.graded && snapshot) {
            Dojo.store.state.cards[q.c.id] = snapshot;
            Dojo.leitner.grade(q.c.id, true);
          }
          Dojo.store.save();
          return;
        }
        if (settled) return;
        settled = true;
        if (ok && !isRetry) firstTry++;
        if (opts.graded && !isRetry) {
          snapshot = JSON.parse(JSON.stringify(Dojo.store.state.cards[q.c.id] || null));
          Dojo.leitner.grade(q.c.id, ok);
        }
        if (!ok && opts.mode === 'learn' && !retried[q.c.id + q.kind]) { retried[q.c.id + q.kind] = true; queue.push(q); }
        Dojo.store.save();
        var b = ui.btn(pos + 1 < queue.length ? 'Kartu berikutnya' : 'Selesai', function () { pos++; next(); }, 'btn-secondary');
        stage.appendChild(b);
        b.focus();
      }
      if (q.kind === 'meaning') {
        var m = meaningOptions(q.c, pool);
        stage.appendChild(h('p', { class: 'instruction' }, 'Apa artinya?'));
        stage.appendChild(h('div', { class: 'row' }, h('p', { class: 'vcard-en', lang: 'en' }, q.c.en), speakBtn(q.c.en)));
        stage.appendChild(ui.mcq({ q: '', options: m.options, answer: m.answer, explain: q.c.example ? 'Contoh: ' + q.c.example : '' }, function (ok) { result(ok); }));
        Array.prototype.forEach.call(stage.querySelectorAll('.option'), function (o) { o.setAttribute('lang', 'id'); });
      } else {
        stage.appendChild(h('p', { class: 'instruction' }, 'Ketik kata yang hilang.'));
        var ti = ui.typeIn(clozeItem(q.c), result);
        stage.appendChild(ti);
        ti.focusInput();
      }
    }
    next();
  }

  function cardsOf(unit, ids) {
    var map = {};
    (unit.cards || []).forEach(function (c) { map[c.id] = c; });
    return ids.map(function (id) { return map[id] || (Dojo.content.card(id) || {}).card; }).filter(Boolean);
  }

  /* Langkah sesi: kenalkan kartu baru satu per satu, lalu kuis. */
  Dojo.steps.vocab = function (step, ctx) {
    var el = ctx.el;
    var cards = cardsOf(ctx.unit, step.cards || []);
    var pool = ctx.unit.cards || cards;
    var i = 0;
    var stage = h('div', { class: 'learn-stage' });
    el.appendChild(stage);
    function learn() {
      ui.clear(stage);
      var c = cards[i];
      Dojo.leitner.introduce(c.id);
      Dojo.store.save();
      stage.appendChild(h('p', { class: 'eyebrow' }, 'Kartu baru ' + (i + 1) + ' dari ' + cards.length));
      stage.appendChild(cardFace(c));
      stage.appendChild(h('p', { class: 'small muted' }, 'Baca keras-keras dua kali, lalu lanjut.'));
      var b = ui.btn(i + 1 < cards.length ? 'Kartu berikutnya' : 'Mulai kuis', function () {
        i++;
        if (i < cards.length) learn(); else startQuiz();
      }, 'btn-secondary');
      stage.appendChild(b);
    }
    function startQuiz() {
      ui.clear(stage);
      stage.appendChild(h('p', { class: 'small muted' }, 'Ingat dulu sebelum melihat kartu. Mengingat sendiri membuat kata lebih melekat.'));
      quiz(stage, cards, pool, { mode: 'learn' }, function (ok, total) {
        ctx.record(ok, total);
        stage.appendChild(ui.note('Kartu ini akan muncul lagi besok di menu Kartu.', 'info'));
        ctx.ready();
      });
    }
    if (!cards.length) { el.appendChild(ui.note('Tidak ada kartu di langkah ini.', 'warn')); ctx.ready(); return; }
    learn();
  };

  /* Langkah sesi: ulang kartu jatuh tempo (semua unit). Bila tidak ada, ulang kartu unit ini tanpa penilaian. */
  Dojo.steps.review = function (step, ctx) {
    var el = ctx.el;
    var due = Dojo.leitner.dueIds().map(function (id) { return Dojo.content.card(id).card; }).slice(0, step.max || 20);
    var pool = Dojo.content.allCards().map(function (x) { return x.card; });
    if (due.length) {
      el.appendChild(h('p', null, due.length + ' kartu jatuh tempo. Jawaban benar memindahkan kartu ke kotak berikutnya; salah kembali ke kotak 1.'));
      quiz(el, due, pool, { mode: 'review' }, function (ok, total) { ctx.record(ok, total); ctx.ready(); });
    } else {
      var own = cardsOf(ctx.unit, step.cards || (ctx.unit.cards || []).map(function (c) { return c.id; }));
      own = U.shuffle(own).slice(0, step.max || 8);
      el.appendChild(h('p', null, 'Tidak ada kartu jatuh tempo hari ini. Latihan singkat dengan kartu unit ini (tidak mengubah kotak).'));
      quiz(el, own, ctx.unit.cards, { mode: 'practice' }, function (ok, total) { ctx.record(ok, total); ctx.ready(); });
    }
  };

  Dojo.vocab = { quiz: quiz, cardFace: cardFace };
})();
