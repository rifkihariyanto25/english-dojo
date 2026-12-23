/*
 * Langkah mendengar: listen (pemahaman), dictation (dikte per kalimat), gap (isi rumpang sambil mendengar).
 * Teks tidak ditampilkan sebelum pengguna menjawab.
 */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, U = Dojo.util;

  function transcriptText(step) {
    if (step.lines) return step.lines.map(function (l) { return (l.who ? l.who + ': ' : '') + l.text; }).join('\n');
    return step.text;
  }
  function spokenText(step) {
    if (step.lines) return step.lines.map(function (l) { return l.text; }).join(' ');
    return step.text;
  }
  function player(step, extra) {
    var o = { sourceUrl: step.sourceUrl, label: 'Putar audio' };
    if (step.lines) o.lines = step.lines;
    Object.keys(extra || {}).forEach(function (k) { o[k] = extra[k]; });
    return ui.audioPlayer(spokenText(step), o);
  }

  Dojo.steps.listen = function (step, ctx) {
    var el = ctx.el;
    el.appendChild(h('p', null, step.task ? Dojo.pick(step.task) : 'Dengarkan dulu tanpa teks. Boleh diputar ulang dan diperlambat.'));
    el.appendChild(player(step));
    var tr = ui.lockedTranscript(transcriptText(step));
    if (step.questions && step.questions.length) {
      el.appendChild(h('h2', null, 'Pertanyaan'));
      Dojo.stepKit.runQuestions(el, step.questions, function (c, total) {
        ctx.record(c, total);
        tr.unlock();
        tr.open = true;
        ctx.ready();
      });
    } else {
      tr.unlock();
      ctx.ready();
    }
    el.appendChild(tr);
  };

  /* Selaraskan kata target dengan kata ketikan (LCS). Mengembalikan status tiap kata target. */
  function alignWords(target, typed) {
    var a = U.words(U.expand(target)), b = U.words(U.expand(typed));
    var m = a.length, n = b.length, i, j;
    var dp = [];
    for (i = 0; i <= m; i++) { dp.push(new Array(n + 1).fill(0)); }
    for (i = m - 1; i >= 0; i--) for (j = n - 1; j >= 0; j--) {
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
    }
    var res = [];
    i = 0; j = 0;
    while (i < m) {
      if (j < n && a[i] === b[j]) { res.push({ w: a[i], ok: true }); i++; j++; }
      else if (j < n && dp[i][j + 1] >= dp[i + 1][j]) { j++; }
      else { res.push({ w: a[i], ok: false }); i++; }
    }
    return res;
  }

  Dojo.steps.dictation = function (step, ctx) {
    var el = ctx.el;
    var items = step.items || [];
    var idx = 0, got = 0, totalWords = 0;
    el.appendChild(h('p', null, 'Dengarkan kalimat, lalu ketik persis yang kamu dengar. Huruf besar dan tanda baca tidak dinilai.'));
    var stage = h('div', { class: 'dictation' });
    el.appendChild(stage);
    function show() {
      ui.clear(stage);
      if (idx >= items.length) {
        ctx.record(got, totalWords);
        stage.appendChild(ui.note('Skor dikte: ' + got + ' dari ' + totalWords + ' kata.', 'ok'));
        ctx.ready();
        return;
      }
      var it = items[idx];
      stage.appendChild(h('p', { class: 'eyebrow' }, 'Kalimat ' + (idx + 1) + ' dari ' + items.length));
      stage.appendChild(ui.audioPlayer(it.text, { label: 'Putar kalimat' }));
      var id = 'dict' + idx;
      var input = h('textarea', { id: id, class: 'dict-input', rows: '2', lang: 'en', spellcheck: 'false', autocapitalize: 'off' });
      stage.appendChild(h('label', { for: id, class: 'question' }, 'Tulis kalimatnya'));
      stage.appendChild(input);
      var check = ui.btn('Periksa', function () {
        if (!input.value.trim()) { input.focus(); return; }
        check.disabled = true;
        input.readOnly = true;
        var res = alignWords(it.text, input.value);
        var ok = res.filter(function (r) { return r.ok; }).length;
        got += ok; totalWords += res.length;
        var line = h('p', { class: 'diff', lang: 'en' });
        res.forEach(function (r) { line.appendChild(h('span', { class: r.ok ? 'w-ok' : 'w-miss' }, r.w)); line.appendChild(document.createTextNode(' ')); });
        var all = ok === res.length;
        var fb = ui.feedback(all, it.text, it.explain || (all ? '' : 'Kata bergaris bawah merah belum tertulis atau keliru.'));
        if (!all) fb.appendChild(line);
        stage.appendChild(fb);
        var nb = ui.btn(idx + 1 < items.length ? 'Kalimat berikutnya' : 'Selesai', function () { idx++; show(); }, 'btn-secondary');
        stage.appendChild(nb);
        nb.focus();
      }, 'btn-secondary');
      stage.appendChild(check);
    }
    show();
  };

  /* Rumpang: teks dengan {{kata}} sebagai bagian kosong. */
  Dojo.steps.gap = function (step, ctx) {
    var el = ctx.el;
    el.appendChild(h('p', null, 'Dengarkan audio, lalu isi kata yang hilang. Putar ulang sesukamu.'));
    el.appendChild(ui.audioPlayer(step.text.replace(/\{\{|\}\}/g, ''), { label: 'Putar audio', sourceUrl: step.sourceUrl }));
    var parts = step.text.split(/(\{\{[^}]+\}\})/);
    var box = h('div', { class: 'passage gap-text', lang: 'en' });
    var inputs = [];
    parts.forEach(function (p) {
      var m = p.match(/^\{\{([^}]+)\}\}$/);
      if (m) {
        var n = inputs.length + 1;
        var inp = h('input', { type: 'text', class: 'gap-input', 'aria-label': 'Rumpang ' + n, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', size: String(Math.max(4, m[1].length + 1)) });
        inp.dataset.answer = m[1];
        inputs.push(inp);
        box.appendChild(inp);
      } else {
        box.appendChild(document.createTextNode(p));
      }
    });
    el.appendChild(box);
    var tr = ui.lockedTranscript(step.text.replace(/\{\{|\}\}/g, ''));
    var check = ui.btn('Periksa', function () {
      check.disabled = true;
      var ok = 0;
      inputs.forEach(function (inp) {
        inp.readOnly = true;
        var right = U.sameAnswer(inp.value, inp.dataset.answer.split('|'));
        if (right) ok++;
        inp.classList.add(right ? 'is-ok' : 'is-bad');
        if (!right) inp.insertAdjacentElement('afterend', h('span', { class: 'gap-fix' }, ' (' + inp.dataset.answer.split('|')[0] + ')'));
      });
      ctx.record(ok, inputs.length);
      var fb = ui.feedback(ok === inputs.length, null, ok + ' dari ' + inputs.length + ' benar. ' + (step.explain || ''));
      el.insertBefore(fb, tr);
      tr.unlock();
      ctx.ready();
    }, 'btn-secondary');
    el.appendChild(check);
    el.appendChild(tr);
  };

  Dojo.listenKit = { alignWords: alignWords };
})();
