/* Pemutar sesi: satu langkah per layar, satu tombol "Lanjut", waktu dicatat per untai. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, t = Dojo.t, U = Dojo.util;
  var IDLE_MS = 5 * 60 * 1000;

  var STEP_TITLES = {
    read: 'Baca', listen: 'Dengar', dictation: 'Dikte', gap: 'Isi rumpang', vocab: 'Kartu kosakata',
    review: 'Ulang kartu', focus: 'Fokus bahasa', write: 'Menulis', shadow: 'Shadowing', interview: 'Simulasi wawancara',
    talk432: 'Bicara 4/3/2', speedread: 'Baca cepat', speak: 'Berbicara'
  };

  /* Pencatat waktu: menghitung detik hanya saat halaman terlihat dan pengguna aktif. */
  function timer() {
    var strand = null, pending = 0, perStrand = { input: 0, focus: 0, output: 0, fluency: 0 };
    var last = Date.now();
    function poke() { last = Date.now(); }
    ['pointerdown', 'keydown', 'scroll', 'input'].forEach(function (ev) { document.addEventListener(ev, poke, { passive: true }); });
    var id = setInterval(function () {
      if (!strand || document.visibilityState !== 'visible') return;
      if (Date.now() - last > IDLE_MS && !(Dojo.speech && Dojo.speech.busy())) return;
      pending++;
      perStrand[strand]++;
      if (pending >= 10) flush();
    }, 1000);
    function flush() {
      if (pending && strand) { Dojo.store.addSeconds(strand, pending); Dojo.store.save(); }
      pending = 0;
    }
    return {
      set: function (s) { flush(); strand = s; poke(); },
      flush: flush,
      perStrand: perStrand,
      stop: function () {
        flush();
        clearInterval(id);
        ['pointerdown', 'keydown', 'scroll', 'input'].forEach(function (ev) { document.removeEventListener(ev, poke); });
      }
    };
  }

  Dojo.views.session = {
    render: function (el, params) {
      var u = Dojo.content.unit(params[0]);
      var n = parseInt(params[1], 10);
      if (!u || !u.sessions[n - 1]) return Dojo.views.notfound.render(el);
      var s = u.sessions[n - 1];
      var steps = s.steps;
      var prog = Dojo.store.unitProgress(u.id);
      var idx = prog.stepIndex[n] || 0;
      if (idx >= steps.length) idx = 0;
      var tm = timer();
      var stepCleanups = [];
      var scores = [];

      function runCleanups() {
        stepCleanups.forEach(function (f) { try { f(); } catch (e) { /* abaikan */ } });
        stepCleanups = [];
        Dojo.tts.stop();
        if (Dojo.speech) Dojo.speech.stopAll();
      }

      function overview() {
        ui.clear(el);
        tm.set(null);
        el.appendChild(h('p', { class: 'eyebrow' }, Dojo.pick(u.title) + ' · Sesi ' + n + ' dari ' + u.sessions.length));
        el.appendChild(h('h1', { lang: 'en' }, Dojo.pick(s.title)));
        if (s.goal) el.appendChild(h('p', { class: 'lead' }, Dojo.pick(s.goal)));
        var list = h('ol', { class: 'plan-list' });
        var seen = {};
        steps.forEach(function (st) {
          if (seen[st.strand]) return;
          seen[st.strand] = true;
          list.appendChild(h('li', null, ui.strandBadge(st.strand), ' ', h('span', null, st.summary || STEP_TITLES[st.type] || st.type)));
        });
        el.appendChild(ui.card([h('h2', null, 'Rencana sesi (sekitar ' + (s.minutes || 35) + ' menit)'), list]));
        if (u.draft) el.appendChild(h('p', { class: 'small muted' }, 'Konten unit ini masih draf.'));
        el.appendChild(h('div', { class: 'actions' }, ui.btn(idx > 0 ? 'Lanjutkan dari langkah ' + (idx + 1) : t('btn.start'), function () { Dojo.newAttempt(); show(); }, 'btn-primary btn-block')));
      }

      function show() {
        runCleanups();
        ui.clear(el);
        var st = steps[idx];
        tm.set(st.strand);
        prog.stepIndex[n] = idx;
        Dojo.store.save();

        el.appendChild(h('div', { class: 'step-head' },
          h('p', { class: 'eyebrow' }, Dojo.pick(u.title) + ' · Sesi ' + n),
          h('div', { class: 'row step-meta' }, ui.strandBadge(st.strand), h('span', { class: 'small muted' }, t('i.step', { n: idx + 1, total: steps.length })))));
        el.appendChild(ui.progressBar(idx, steps.length, 'Kemajuan sesi'));
        el.appendChild(h('h1', null, st.title ? Dojo.pick(st.title) : (STEP_TITLES[st.type] || st.type)));
        if (st.intro) el.appendChild(h('p', { class: 'instruction' }, Dojo.pick(st.intro)));

        var body = h('div', { class: 'step-body' });
        el.appendChild(body);
        var nextBtn = ui.btn(t('btn.next'), go, 'btn-primary btn-block');
        nextBtn.id = 'next-btn';
        nextBtn.disabled = true;
        var skip = h('button', { type: 'button', class: 'btn-link skip' }, 'Lewati langkah ini');
        skip.addEventListener('click', go);
        el.appendChild(h('div', { class: 'actions' }, nextBtn, skip));

        var renderer = Dojo.steps[st.type];
        var ctx = {
          unit: u, session: s, sessionNo: n, step: st, index: idx, el: body,
          key: u.id + ':s' + n + ':' + (st.id || idx),
          ready: function () {
            if (!nextBtn.disabled) return;
            nextBtn.disabled = false;
            skip.hidden = true;
          },
          record: function (score, total) {
            Dojo.store.setScore(ctx.key, score, total);
            scores.push({ step: st, score: score, total: total });
            Dojo.store.save();
          },
          onCleanup: function (f) { stepCleanups.push(f); },
          next: go
        };
        if (!renderer) {
          body.appendChild(ui.note('Jenis langkah "' + st.type + '" belum didukung.', 'warn'));
          ctx.ready();
        } else {
          renderer(st, ctx);
        }
        if (st.optional) skip.hidden = false;
      }

      function go() {
        runCleanups();
        idx++;
        if (idx >= steps.length) finish();
        else show();
      }

      function finish() {
        tm.set(null);
        if (prog.sessionsDone.indexOf(n) < 0) prog.sessionsDone.push(n);
        prog.stepIndex[n] = 0;
        Dojo.store.touchDay();
        Dojo.store.save();
        ui.clear(el);
        el.appendChild(h('p', { class: 'eyebrow' }, Dojo.pick(u.title)));
        el.appendChild(h('h1', null, 'Sesi ' + n + ' selesai'));
        var rows = h('ul', { class: 'plain-list' });
        Dojo.STRANDS.forEach(function (k) {
          rows.appendChild(h('li', null, t('strand.' + k) + ': ' + U.minutes(tm.perStrand[k]) + ' menit'));
        });
        el.appendChild(ui.card([h('h2', null, 'Waktu sesi ini'), rows]));
        var scored = scores.filter(function (x) { return x.total; });
        if (scored.length) {
          var sum = scored.reduce(function (a, x) { return a + x.score; }, 0);
          var tot = scored.reduce(function (a, x) { return a + x.total; }, 0);
          el.appendChild(ui.card([h('h2', null, 'Skor latihan'), h('p', null, sum + ' dari ' + tot + ' benar (' + Math.round(sum / tot * 100) + ' persen).')]));
        }
        var nx = Dojo.plan.next();
        el.appendChild(h('div', { class: 'actions' },
          h('a', { class: 'btn btn-primary btn-block', href: nx.hash }, t('btn.next') + ': ' + nx.title),
          h('a', { class: 'btn-link', href: '#/home' }, t('btn.home'))));
      }

      overview();
      return function () { runCleanups(); tm.stop(); };
    }
  };
})();
