/* Layar Kartu: ulang kartu jatuh tempo, lalu daftar semua kartu yang sudah dikenalkan. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, U = Dojo.util;

  Dojo.views.cards = {
    render: function (el) {
      var st = Dojo.store.state;
      var due = Dojo.leitner.dueIds();
      el.appendChild(h('h1', null, 'Kartu kosakata'));
      var counts = Dojo.leitner.boxCounts();
      el.appendChild(h('p', null, 'Kotak 1 (ulang tiap hari): ' + counts[1] + ' · Kotak 2 (3 hari): ' + counts[2] + ' · Kotak 3 (7 hari): ' + counts[3]));

      var stage = h('section', { class: 'card' });
      el.appendChild(stage);
      if (due.length) {
        stage.appendChild(h('h2', null, due.length + ' kartu jatuh tempo'));
        stage.appendChild(h('p', null, 'Benar: kartu naik satu kotak. Salah: kartu kembali ke kotak 1.'));
        var start = ui.btn(Dojo.t('btn.start'), function () {
          ui.clear(stage);
          var tStart = Date.now();
          var cards = due.map(function (id) { return Dojo.content.card(id).card; });
          var pool = Dojo.content.allCards().map(function (x) { return x.card; });
          Dojo.vocab.quiz(stage, cards, pool, { mode: 'review' }, function (ok, total) {
            Dojo.store.addSeconds('focus', Math.min(Math.round((Date.now() - tStart) / 1000), total * 90));
            Dojo.store.save();
            stage.appendChild(ui.note(ok + ' dari ' + total + ' benar. Kartu berikutnya dijadwalkan otomatis.', 'ok'));
            stage.appendChild(h('a', { class: 'btn btn-primary btn-block', href: '#/home' }, Dojo.t('btn.next')));
          });
        }, 'btn-primary btn-block');
        stage.appendChild(start);
      } else {
        stage.appendChild(h('h2', null, 'Tidak ada kartu jatuh tempo'));
        var ids = Object.keys(st.cards).filter(function (id) { return Dojo.content.card(id); });
        if (!ids.length) {
          stage.appendChild(h('p', null, 'Kartu baru dikenalkan di dalam sesi. Mulai sesi untuk mendapat kartu pertama.'));
          stage.appendChild(h('a', { class: 'btn btn-primary btn-block', href: Dojo.plan.next().hash }, Dojo.t('btn.next')));
        } else {
          var next = ids.map(function (id) { return st.cards[id].due; }).sort()[0];
          stage.appendChild(h('p', null, 'Jadwal berikutnya: ' + next + ' (' + U.daysBetween(U.today(), next) + ' hari lagi).'));
        }
      }

      /* Daftar kartu per unit. */
      Dojo.content.units.forEach(function (u) {
        var known = (u.cards || []).filter(function (c) { return st.cards[c.id]; });
        if (!known.length) return;
        var d = h('details', { class: 'card' }, h('summary', null, Dojo.pick(u.title) + ' (' + known.length + ' kartu)'));
        var list = h('ul', { class: 'card-list' });
        known.forEach(function (c) {
          var s = st.cards[c.id];
          list.appendChild(h('li', null,
            h('span', { lang: 'en', class: 'card-list-en' }, c.en), ' ',
            h('span', { class: 'muted' }, c.meaning), ' ',
            h('span', { class: 'badge badge-plain' }, 'Kotak ' + s.box)));
        });
        d.appendChild(list);
        el.appendChild(d);
      });
    }
  };
})();
