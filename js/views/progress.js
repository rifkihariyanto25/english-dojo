/* Kemajuan: can-do CEFR per keterampilan (penilaian diri + skor latihan), waktu per untai, kartu. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, t = Dojo.t, U = Dojo.util;

  /* Jenis langkah yang menjadi bukti tiap keterampilan. */
  var STEP_SKILL = { read: 'reading', speedread: 'reading', listen: 'listening', dictation: 'listening', gap: 'listening',
    write: 'writing', shadow: 'speaking', interview: 'speaking', talk432: 'speaking', speak: 'speaking' };

  /*
   * Sasaran B1 dan B2 untuk konteks kerja. Rumusan sendiri yang terinspirasi skala CEFR,
   * bukan kutipan deskriptor resmi. Unit untuk level ini belum ada.
   */
  var TARGETS = [
    { id: 't-b1-r', level: 'B1', skill: 'reading', text: 'Saya bisa memahami dokumentasi teknis yang lugas dan email kerja tentang topik yang saya kenal.' },
    { id: 't-b1-l', level: 'B1', skill: 'listening', text: 'Saya bisa menangkap poin utama rapat atau presentasi bila bicaranya jelas dan topiknya akrab.' },
    { id: 't-b1-w', level: 'B1', skill: 'writing', text: 'Saya bisa menulis email, laporan bug, dan pembaruan status yang runtut tentang pekerjaan saya.' },
    { id: 't-b1-s', level: 'B1', skill: 'speaking', text: 'Saya bisa menjelaskan pengalaman kerja dan alasan keputusan teknis dalam wawancara, walau kadang berhenti mencari kata.' },
    { id: 't-b2-r', level: 'B2', skill: 'reading', text: 'Saya bisa membaca spesifikasi dan diskusi teknis yang panjang dengan cepat dan menangkap detail penting.' },
    { id: 't-b2-l', level: 'B2', skill: 'listening', text: 'Saya bisa mengikuti diskusi rapat dengan klien yang berbicara pada kecepatan normal.' },
    { id: 't-b2-w', level: 'B2', skill: 'writing', text: 'Saya bisa menulis proposal atau penjelasan teknis yang jelas, termasuk kelebihan dan kekurangan pilihan.' },
    { id: 't-b2-s', level: 'B2', skill: 'speaking', text: 'Saya bisa berdiskusi dengan klien secara lancar, menanggapi pertanyaan tak terduga, dan membela pendapat.' }
  ];

  function skillScores(unit) {
    var sc = Dojo.store.state.scores;
    var out = {};
    unit.sessions.forEach(function (s, si) {
      s.steps.forEach(function (st, i) {
        var skill = STEP_SKILL[st.type];
        if (!skill) return;
        var r = sc[unit.id + ':s' + (si + 1) + ':' + (st.id || i)];
        if (!r || !r.total) return;
        var o = out[skill] || (out[skill] = { score: 0, total: 0 });
        o.score += r.score; o.total += r.total;
      });
    });
    ['reading', 'listening'].forEach(function (k) {
      var a = sc['assess:' + unit.id + ':' + k];
      if (a && a.total) { var o = out[k] || (out[k] = { score: 0, total: 0 }); o.score += a.score; o.total += a.total; }
    });
    return out;
  }

  Dojo.views.progress = {
    render: function (el) {
      var st = Dojo.store.state;
      el.appendChild(h('h1', null, 'Kemajuan'));
      var lv = st.level.current || st.level.placement;
      el.appendChild(h('p', { class: 'lead' }, lv ? 'Level kerjamu saat ini: ' + lv + '. Target: B1 kuat menuju B2.' : 'Belum ada level. Kerjakan tes penempatan untuk menentukan titik mulai.'));
      if (st.level.placementScore) {
        el.appendChild(h('p', { class: 'small muted' }, 'Tes penempatan: ' + st.level.placementScore.correct + ' dari ' + st.level.placementScore.total + ' benar.'));
      }
      el.appendChild(ui.retestControl());

      el.appendChild(h('p', null, 'Can-do adalah pernyataan "saya bisa..." per keterampilan. Nilai dirimu, lalu lihat skor latihan sebagai bukti. Bila penilaian diri tinggi tetapi skor rendah, percayai skornya dan ulangi latihannya. Buka tiap keterampilan untuk menilai diri.'));

      Dojo.SKILLS.forEach(function (skill) {
        var tot = { score: 0, total: 0 };
        Dojo.content.units.forEach(function (u) { var x = skillScores(u)[skill]; if (x) { tot.score += x.score; tot.total += x.total; } });
        var sec = h('details', { class: 'card skill-card' }, h('summary', null, h('span', null, t('skill.' + skill)),
          h('span', { class: 'summary-meta' }, tot.total ? Math.round(tot.score / tot.total * 100) + ' persen benar' : 'belum ada skor')));
        var any = false;
        Dojo.content.units.forEach(function (u) {
          var items = (u.cando || []).filter(function (c) { return c.skill === skill; });
          if (!items.length) return;
          any = true;
          var sc = skillScores(u)[skill];
          sec.appendChild(h('h3', null, u.level + ' · ' + Dojo.pick(u.title)));
          sec.appendChild(h('p', { class: 'small muted' }, sc ? 'Skor latihan: ' + sc.score + ' dari ' + sc.total + ' (' + Math.round(sc.score / sc.total * 100) + ' persen)' : 'Belum ada skor latihan.'));
          items.forEach(function (c) { sec.appendChild(Dojo.candoRater(c)); });
        });
        var tg = TARGETS.filter(function (x) { return x.skill === skill; });
        var d = h('div', { class: 'targets' }, h('h3', null, 'Sasaran B1 dan B2'));
        tg.forEach(function (x) { d.appendChild(h('p', null, h('strong', null, x.level + ': '), x.text)); });
        d.appendChild(h('p', { class: 'small muted' }, 'Unit untuk level ini belum tersedia. Rumusan sasaran ditulis sendiri berdasarkan skala CEFR, bukan kutipan resmi.'));
        if (!any) sec.appendChild(h('p', { class: 'small muted' }, 'Belum ada can-do untuk keterampilan ini.'));
        sec.appendChild(d);
        el.appendChild(sec);
      });

      var total = Dojo.STRANDS.reduce(function (a, s) { return a + (st.seconds[s] || 0); }, 0);
      var rows = h('ul', { class: 'plain-list' });
      Dojo.STRANDS.forEach(function (s) {
        rows.appendChild(h('li', null, t('strand.' + s) + ': ' + U.minutes(st.seconds[s]) + ' menit' + (total ? ' (' + Math.round((st.seconds[s] || 0) / total * 100) + ' persen)' : '')));
      });
      el.appendChild(ui.card([h('h2', null, 'Waktu per untai'), rows, h('p', { class: 'small muted' }, 'Waktu dihitung hanya saat layar sesi terlihat dan kamu aktif.')]));

      var counts = Dojo.leitner.boxCounts();
      el.appendChild(ui.card([h('h2', null, 'Kartu'), h('p', null, 'Kotak 1: ' + counts[1] + ' · Kotak 2: ' + counts[2] + ' · Kotak 3: ' + counts[3]),
        h('p', { class: 'small muted' }, 'Kartu di kotak 3 sudah diingat dengan benar minimal dua kali berturut-turut dengan jarak.')]));

      var units = h('ul', { class: 'plain-list' });
      Dojo.content.units.forEach(function (u) {
        var p = st.progress[u.id];
        var a = p && p.assessment;
        units.appendChild(h('li', null, Dojo.pick(u.title) + ': ' + (p ? p.sessionsDone.length : 0) + '/' + u.sessions.length + ' sesi' + (a ? ', penilaian ' + a.score + '/' + a.total + (a.passedAt ? ' (lulus)' : '') : '')));
      });
      el.appendChild(ui.card([h('h2', null, 'Unit'), units]));
    }
  };

  Dojo.progressKit = { skillScores: skillScores, TARGETS: TARGETS };
})();
