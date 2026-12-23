/* Penilaian unit: soal campuran dengan umpan balik, penilaian diri can-do, lulus bila minimal 70 persen. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, t = Dojo.t;
  var PASS = 0.7;

  var SKILL_LABEL = { reading: 'Membaca', listening: 'Mendengar', grammar: 'Tata bahasa', vocab: 'Kosakata', writing: 'Menulis', speaking: 'Berbicara' };

  /* Komponen penilaian diri can-do: 0 belum, 1 dengan bantuan, 2 bisa sendiri. */
  function candoRater(c) {
    var st = Dojo.store.state;
    var wrap = h('div', { class: 'cando-item' });
    var qid = 'cd-' + c.id;
    wrap.appendChild(h('p', { id: qid, class: 'cando-text' }, Dojo.pick(c.text)));
    var group = h('div', { class: 'seg', role: 'radiogroup', 'aria-labelledby': qid });
    ['Belum bisa', 'Dengan bantuan', 'Bisa sendiri'].forEach(function (label, v) {
      var b = h('button', { type: 'button', class: 'seg-btn', role: 'radio', 'aria-checked': st.cando[c.id] === v ? 'true' : 'false' }, label);
      b.addEventListener('click', function () {
        st.cando[c.id] = v;
        Dojo.store.save();
        Array.prototype.forEach.call(group.children, function (x) { x.setAttribute('aria-checked', 'false'); });
        b.setAttribute('aria-checked', 'true');
      });
      group.appendChild(b);
    });
    wrap.appendChild(group);
    return wrap;
  }

  Dojo.candoRater = candoRater;

  Dojo.views.assessment = {
    render: function (el, params) {
      var u = Dojo.content.unit(params[0]);
      if (!u || !u.assessment) return Dojo.views.notfound.render(el);
      var qs = u.assessment.questions;
      var idx = 0, correct = 0;
      var bySkill = {};
      var startAt = Date.now();

      function intro() {
        el.appendChild(h('p', { class: 'eyebrow' }, Dojo.pick(u.title)));
        el.appendChild(h('h1', null, 'Penilaian unit'));
        el.appendChild(h('p', { class: 'lead' }, qs.length + ' soal campuran, lalu penilaian diri can-do. Lulus bila minimal 70 persen benar.'));
        var p = Dojo.store.state.progress[u.id];
        if (!p || p.sessionsDone.length < u.sessions.length) {
          el.appendChild(ui.note('Kamu belum menyelesaikan semua sesi unit ini. Penilaian tetap boleh dicoba.', 'info'));
        }
        el.appendChild(h('div', { class: 'actions' }, ui.btn(t('btn.start'), function () { Dojo.newAttempt(); question(); }, 'btn-primary btn-block')));
      }

      function question() {
        ui.clear(el);
        var q = qs[idx];
        el.appendChild(h('p', { class: 'eyebrow' }, 'Soal ' + (idx + 1) + ' dari ' + qs.length + ' · ' + (SKILL_LABEL[q.skill] || q.skill)));
        el.appendChild(ui.progressBar(idx, qs.length, 'Kemajuan penilaian'));
        var body = h('div', { class: 'card' });
        if (q.instruction) body.appendChild(h('p', { class: 'instruction' }, q.instruction));
        if (q.passage) body.appendChild(Dojo.stepKit.passage(q.passage));
        if (q.audio || q.lines) body.appendChild(ui.audioPlayer(q.audio || '', { lines: q.lines }));
        var nextBtn = ui.btn(t('btn.next'), function () { idx++; if (idx < qs.length) question(); else cando(); }, 'btn-primary btn-block');
        nextBtn.id = 'next-btn';
        nextBtn.disabled = true;
        body.appendChild(Dojo.stepKit.exercise(q, function (ok, override) {
          var b = bySkill[q.skill] || (bySkill[q.skill] = { score: 0, total: 0 });
          if (override) { correct++; b.score++; return; }
          b.total++;
          if (ok) { correct++; b.score++; }
          nextBtn.disabled = false;
        }));
        el.appendChild(body);
        el.appendChild(h('div', { class: 'actions' }, nextBtn));
      }

      function cando() {
        ui.clear(el);
        el.appendChild(h('h1', null, 'Seberapa bisa kamu sekarang?'));
        el.appendChild(h('p', null, 'Nilai dengan jujur. Penilaian diri ini dipakai di halaman Kemajuan bersama skor latihan.'));
        (u.cando || []).forEach(function (c) {
          el.appendChild(h('div', { class: 'card' }, h('span', { class: 'badge badge-plain' }, t('skill.' + c.skill)), candoRater(c)));
        });
        var b = ui.btn('Lihat hasil', result, 'btn-primary btn-block');
        b.id = 'next-btn';
        el.appendChild(h('div', { class: 'actions' }, b));
      }

      function result() {
        ui.clear(el);
        var st = Dojo.store.state;
        var prog = Dojo.store.unitProgress(u.id);
        var pass = correct / qs.length >= PASS;
        prog.assessment = { score: correct, total: qs.length, at: new Date().toISOString(), passedAt: pass ? new Date().toISOString() : (prog.assessment && prog.assessment.passedAt) || null };
        Object.keys(bySkill).forEach(function (k) { Dojo.store.setScore('assess:' + u.id + ':' + k, bySkill[k].score, bySkill[k].total); });
        Dojo.store.addSeconds('input', Math.min(Math.round((Date.now() - startAt) / 1000), qs.length * 120));
        Dojo.store.save();
        el.appendChild(h('p', { class: 'eyebrow' }, Dojo.pick(u.title)));
        el.appendChild(h('h1', null, pass ? 'Lulus penilaian unit' : 'Belum lulus'));
        el.appendChild(h('p', { class: 'lead' }, correct + ' dari ' + qs.length + ' benar (' + Math.round(correct / qs.length * 100) + ' persen).'));
        var ul = h('ul', { class: 'plain-list' });
        Object.keys(bySkill).forEach(function (k) { ul.appendChild(h('li', null, (SKILL_LABEL[k] || k) + ': ' + bySkill[k].score + ' dari ' + bySkill[k].total)); });
        el.appendChild(ul);
        if (!pass) el.appendChild(h('p', null, 'Ulangi sesi yang terkait dengan bagian yang paling lemah, lalu coba lagi. Tidak ada batas percobaan.'));
        var nx = Dojo.plan.next();
        el.appendChild(h('div', { class: 'actions' },
          pass ? h('a', { class: 'btn btn-primary btn-block', href: nx.hash }, t('btn.next') + ': ' + nx.title)
               : h('a', { class: 'btn btn-primary btn-block', href: '#/unit/' + u.id }, 'Kembali ke unit'),
          h('a', { class: 'btn-link', href: '#/progress' }, 'Lihat kemajuan')));
      }

      intro();
    }
  };
})();
