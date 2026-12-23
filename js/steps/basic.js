/* Langkah dasar: baca (input) dan fokus bahasa (catatan + latihan pilihan ganda, susun kata, isian). */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, U = Dojo.util;

  /* Jalankan daftar soal satu per satu. Memanggil onAll(benar, total) setelah semua selesai. */
  function runQuestions(container, items, onAll) {
    var i = 0, correct = 0;
    var list = h('div', { class: 'question-list' });
    container.appendChild(list);
    function nextItem() {
      if (i >= items.length) { onAll(correct, items.length); return; }
      var item = items[i];
      var label = items.length > 1 ? h('p', { class: 'eyebrow' }, 'Soal ' + (i + 1) + ' dari ' + items.length) : null;
      var block = h('div', { class: 'q-block' }, label);
      list.appendChild(block);
      var settled = false;
      function done(ok, isOverride) {
        if (isOverride) { correct++; return; }
        if (settled) return;
        settled = true;
        if (ok) correct++;
        i++;
        var more = i < items.length;
        if (more) {
          var b = ui.btn('Soal berikutnya', function () { b.remove(); nextItem(); }, 'btn-secondary');
          block.appendChild(b);
          b.focus();
        } else {
          onAll(correct, items.length);
        }
      }
      block.appendChild(exercise(item, done));
    }
    nextItem();
  }

  function exercise(item, done) {
    var kind = item.kind || 'mcq';
    if (kind === 'mcq') return ui.mcq(item, function (ok) { done(ok); });
    if (kind === 'type') return ui.typeIn(item, done);
    if (kind === 'order') return orderWords(item, done);
    return ui.note('Jenis soal tidak dikenal: ' + kind, 'warn');
  }

  /* Susun kata: ketuk kata untuk menambah, ketuk lagi di kalimat untuk mengembalikan. */
  function orderWords(item, done) {
    var wrap = h('div', { class: 'order' });
    if (item.prompt) wrap.appendChild(h('p', { class: 'question' }, item.prompt));
    var words = item.words || item.answer.replace(/[.?!]$/, '').split(' ');
    var shuffled = U.shuffle(words.map(function (w, i) { return { w: w, i: i }; }));
    /* Hindari urutan acak yang kebetulan sudah benar. */
    if (shuffled.every(function (x, k) { return x.i === k; }) && shuffled.length > 1) shuffled.push(shuffled.shift());
    var line = h('div', { class: 'order-line', 'aria-label': 'Kalimatmu', role: 'group' });
    var bank = h('div', { class: 'order-bank', 'aria-label': 'Pilihan kata', role: 'group' });
    var placeholder = h('span', { class: 'order-empty' }, 'Ketuk kata di bawah untuk menyusun kalimat.');
    line.appendChild(placeholder);
    var finished = false;
    function refresh() { placeholder.hidden = line.querySelectorAll('.word').length > 0; check.disabled = bank.querySelectorAll('.word').length > 0; }
    shuffled.forEach(function (x) {
      var b = h('button', { type: 'button', class: 'word', lang: 'en' }, x.w);
      b.addEventListener('click', function () {
        if (finished) return;
        (b.parentNode === bank ? line : bank).appendChild(b);
        refresh();
      });
      bank.appendChild(b);
    });
    var check = ui.btn('Periksa', function () {
      if (finished) return;
      finished = true;
      check.disabled = true;
      var built = Array.prototype.map.call(line.querySelectorAll('.word'), function (b) { return b.textContent; }).join(' ');
      var ok = U.normalize(built) === U.normalize(item.answer);
      wrap.appendChild(ui.feedback(ok, item.answer, item.explain));
      done(ok);
    }, 'btn-secondary');
    wrap.appendChild(line);
    wrap.appendChild(bank);
    wrap.appendChild(check);
    refresh();
    return wrap;
  }

  /* Teks bacaan dengan daftar kata bantu yang bisa dibuka. */
  function passage(text) {
    var box = h('div', { class: 'passage', lang: 'en' });
    String(text).split(/\n{2,}/).forEach(function (para) { box.appendChild(h('p', null, para)); });
    return box;
  }
  function glossary(list) {
    if (!list || !list.length) return null;
    var d = h('details', { class: 'glossary' }, h('summary', null, 'Kata bantu (' + list.length + ')'));
    var dl = h('dl', null);
    list.forEach(function (g) { dl.appendChild(h('dt', { lang: 'en' }, g.en)); dl.appendChild(h('dd', null, g.id)); });
    d.appendChild(dl);
    return d;
  }

  Dojo.steps.read = function (step, ctx) {
    var el = ctx.el;
    el.appendChild(passage(step.text));
    if (Dojo.tts.supported && step.listen !== false) {
      el.appendChild(h('p', { class: 'small muted' }, 'Bisa juga didengarkan:'));
      el.appendChild(ui.audioPlayer(step.text, { label: 'Dengarkan teks' }));
    }
    var g = glossary(step.glossary);
    if (g) el.appendChild(g);
    if (step.questions && step.questions.length) {
      el.appendChild(h('h2', null, 'Pertanyaan'));
      el.appendChild(h('p', { class: 'small muted' }, 'Jawab dari teks. Boleh membaca ulang.'));
      runQuestions(el, step.questions, function (c, total) { ctx.record(c, total); ctx.ready(); });
    } else {
      ctx.ready();
    }
  };

  Dojo.steps.focus = function (step, ctx) {
    var el = ctx.el;
    if (step.note) {
      var n = h('div', { class: 'grammar-note' });
      String(Dojo.pick(step.note)).split('\n').forEach(function (line) { if (line.trim()) n.appendChild(h('p', null, line)); });
      el.appendChild(n);
    }
    if (step.examples && step.examples.length) {
      var ex = h('ul', { class: 'examples' });
      step.examples.forEach(function (e) {
        var li = h('li', null, h('span', { lang: 'en' }, typeof e === 'string' ? e : e.en));
        if (e.id) li.appendChild(h('span', { class: 'gloss' }, e.id));
        ex.appendChild(li);
      });
      el.appendChild(ex);
    }
    if (step.exercises && step.exercises.length) {
      el.appendChild(h('h2', null, 'Latihan'));
      el.appendChild(h('p', { class: 'small muted' }, Dojo.t('i.tryfirst')));
      runQuestions(el, step.exercises, function (c, total) { ctx.record(c, total); ctx.ready(); });
    } else ctx.ready();
  };

  Dojo.stepKit = { runQuestions: runQuestions, exercise: exercise, orderWords: orderWords, passage: passage, glossary: glossary };
})();
