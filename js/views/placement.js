/* Tes penempatan A1 sampai B1: satu soal per layar, tanpa umpan balik sampai selesai. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, t = Dojo.t;
  var PASS = 0.7;

  /* Level = level tertinggi dengan ketepatan minimal 70 persen, asalkan semua level di bawahnya juga lulus. */
  function score(questions, answers, stopLevel) {
    var by = {};
    questions.forEach(function (q, i) {
      var b = by[q.level] || (by[q.level] = { correct: 0, total: 0 });
      b.total++;
      if (answers[i] === q.answer) b.correct++;
    });
    var level = null;
    var stopIdx = stopLevel ? Dojo.LEVELS.indexOf(stopLevel) : 99;
    var tested = Dojo.LEVELS.filter(function (lv) { return by[lv] && Dojo.LEVELS.indexOf(lv) < stopIdx; });
    for (var i = 0; i < tested.length; i++) {
      var b = by[tested[i]];
      if (b.correct / b.total >= PASS) level = tested[i];
      else break;
    }
    var correct = questions.reduce(function (a, q, i) { return a + (answers[i] === q.answer ? 1 : 0); }, 0);
    return { byLevel: by, level: level, correct: correct, total: questions.length, stopLevel: stopLevel || null };
  }

  /* Unit awal: unit pertama dengan level sama dengan hasil; bila tidak ada, unit terakhir di bawahnya. */
  function startUnitFor(level) {
    var units = Dojo.content.units;
    if (!units.length) return null;
    if (!level) return units[0].id;
    var idx = Dojo.LEVELS.indexOf(level);
    for (var i = 0; i < units.length; i++) if (units[i].level === level) return units[i].id;
    var best = units[0];
    units.forEach(function (u) { if (Dojo.LEVELS.indexOf(u.level) <= idx) best = u; });
    return best.id;
  }

  Dojo.placement = { score: score, startUnitFor: startUnitFor, PASS: PASS };

  Dojo.views.placement = {
    render: function (el) {
      var P = Dojo.content.placement;
      if (!P || !P.questions || !P.questions.length) {
        el.appendChild(h('h1', null, 'Tes penempatan'));
        el.appendChild(ui.note('Soal tes penempatan belum tersedia.', 'warn'));
        return;
      }
      var qs = P.questions;
      var answers = [];
      var idx = -1;
      var dkRun = { level: null, n: 0 };
      var stopLevel = null;

      function intro() {
        ui.clear(el);
        el.appendChild(h('h1', null, 'Tes penempatan'));
        el.appendChild(h('p', { class: 'lead' }, qs.length + ' soal: membaca, tata bahasa, dan mendengar. Sekitar 10 menit.'));
        el.appendChild(h('ul', { class: 'plain-list' },
          h('li', null, 'Jawab sendiri, tanpa kamus.'),
          h('li', null, 'Bila tidak tahu, tekan "Saya tidak tahu" di bawah pilihan. Itu hanya dihitung sebagai belum bisa dan membantu menentukan titik mulai yang tepat. Menebak membuat hasil kurang akurat.'),
          h('li', null, 'Bila tiga soal berturut-turut di level yang sama kamu jawab "tidak tahu", tes berhenti lebih awal.'),
          h('li', null, 'Soal mendengar memakai suara perangkat. Nyalakan suara.')));
        el.appendChild(ui.btn(t('btn.start'), function () { Dojo.newAttempt(); idx = 0; question(); }, 'btn-primary btn-block'));
      }

      function question() {
        ui.clear(el);
        var q = qs[idx];
        var chosen = null;
        el.appendChild(h('p', { class: 'eyebrow' }, 'Soal ' + (idx + 1) + ' dari ' + qs.length));
        el.appendChild(ui.progressBar(idx, qs.length, 'Kemajuan tes'));
        var body = h('div', { class: 'card' });
        if (q.instruction) body.appendChild(h('p', { class: 'instruction' }, q.instruction));
        if (q.passage) body.appendChild(h('div', { class: 'passage', lang: 'en' }, q.passage));
        if (q.audio) body.appendChild(ui.audioPlayer(q.audio, { speeds: false }));
        var nextBtn = ui.btn(t('btn.next'), function () {
          answers[idx] = chosen;
          if (chosen === -1) {
            dkRun = dkRun.level === q.level ? { level: q.level, n: dkRun.n + 1 } : { level: q.level, n: 1 };
          } else {
            dkRun = { level: null, n: 0 };
          }
          idx++;
          if (dkRun.n >= 3) { stopLevel = dkRun.level; result(); return; }
          if (idx < qs.length) question(); else result();
        }, 'btn-primary btn-block');
        nextBtn.disabled = true;
        body.appendChild(ui.mcq(q, function (_c, orig) { chosen = orig; nextBtn.disabled = false; nextBtn.focus(); }, { reveal: false, dontKnow: true }));
        el.appendChild(body);
        el.appendChild(h('div', { class: 'actions' }, nextBtn));
      }

      function result() {
        ui.clear(el);
        var asked = qs.slice(0, answers.length);
        var r = score(asked, answers, stopLevel);
        var st = Dojo.store.state;
        var level = r.level || 'A1';
        var startUnit = startUnitFor(r.level);
        st.level.placement = level;
        st.level.current = level;
        st.level.placedAt = new Date().toISOString();
        st.level.placementScore = { correct: r.correct, total: r.total, byLevel: r.byLevel, stoppedAt: stopLevel };
        st.level.startUnit = startUnit;
        Dojo.store.touchDay();
        Dojo.store.save();
        var su = Dojo.content.unit(startUnit);

        el.appendChild(h('h1', null, 'Hasil tes penempatan'));
        el.appendChild(h('p', { class: 'lead' }, 'Perkiraan level: ', h('strong', null, r.level ? level : 'A1 awal')));
        var expl = r.level === 'B1'
          ? 'Tes ini hanya mengukur sampai B1. Unit yang tersedia saat ini A1 sampai A2, jadi pakai unit itu sebagai pengulangan cepat.'
          : !r.level ? 'Kamu belum mencapai 70 persen di soal A1. Itu wajar. Mulai dari Unit 1 dan ikuti urutannya.'
          : 'Hasil ini perkiraan kasar dari ' + r.total + ' soal, bukan sertifikat.';
        el.appendChild(h('p', null, expl));
        if (stopLevel) {
          el.appendChild(h('p', null, 'Tes dihentikan lebih awal di level ' + stopLevel + ' karena tiga soal berturut-turut belum diketahui. Itu wajar. Level ditetapkan dari soal di bawahnya, dan kamu bisa mengulang tes kapan saja dari Pengaturan.'));
        }
        var rows = h('ul', { class: 'plain-list' });
        Dojo.LEVELS.forEach(function (lv) {
          var b = r.byLevel[lv];
          if (b) rows.appendChild(h('li', null, lv + ': ' + b.correct + ' dari ' + b.total + ' benar'));
        });
        el.appendChild(rows);
        if (su) el.appendChild(h('p', null, 'Mulai dari: ', h('strong', null, Dojo.pick(su.title))));
        el.appendChild(h('div', { class: 'actions' }, h('a', { class: 'btn btn-primary btn-block', href: '#/home' }, t('btn.next'))));

        var rev = h('details', { class: 'card' }, h('summary', null, 'Lihat jawaban dan penjelasan'));
        asked.forEach(function (q, i) {
          var ok = answers[i] === q.answer;
          var lead = ok ? 'Benar. ' : answers[i] === -1 ? 'Kamu menjawab tidak tahu. ' : 'Belum tepat. ';
          rev.appendChild(h('div', { class: 'review-item' },
            h('p', { lang: 'en' }, h('strong', null, (i + 1) + '. '), q.q),
            h('p', null, lead + 'Jawaban: ', h('strong', { lang: 'en' }, q.options[q.answer])),
            h('p', { class: 'explain' }, q.explain)));
        });
        el.appendChild(rev);
      }

      intro();
    }
  };
})();
