/* Kartu Leitner 3 kotak: kotak 1 = 1 hari, kotak 2 = 3 hari, kotak 3 = 7 hari. Salah kembali ke kotak 1. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var U = Dojo.util;
  var INTERVALS = { 1: 1, 2: 3, 3: 7 };

  function cards() { return Dojo.store.state.cards; }

  Dojo.leitner = {
    INTERVALS: INTERVALS,
    /* Kartu baru masuk kotak 1 dan jatuh tempo besok. Kartu lama tidak diubah. */
    introduce: function (id, today) {
      today = today || U.today();
      var c = cards();
      if (c[id]) return c[id];
      c[id] = { box: 1, due: U.addDays(today, INTERVALS[1]), seen: 0, correct: 0, wrong: 0, introducedAt: today };
      return c[id];
    },
    grade: function (id, correct, today) {
      today = today || U.today();
      var c = cards();
      var s = c[id] || Dojo.leitner.introduce(id, today);
      s.seen++;
      if (correct) {
        s.correct++;
        s.box = Math.min(3, s.box + 1);
      } else {
        s.wrong++;
        s.box = 1;
      }
      s.due = U.addDays(today, INTERVALS[s.box]);
      s.last = today;
      return s;
    },
    isDue: function (id, today) {
      var s = cards()[id];
      return !!s && s.due <= (today || U.today());
    },
    /* Id kartu jatuh tempo yang kontennya masih ada, kotak rendah dulu. */
    dueIds: function (today) {
      today = today || U.today();
      var c = cards();
      return Object.keys(c)
        .filter(function (id) { return c[id].due <= today && Dojo.content.card(id); })
        .sort(function (a, b) { return c[a].box - c[b].box || (c[a].due < c[b].due ? -1 : 1); });
    },
    boxCounts: function () {
      var c = cards();
      var out = { 1: 0, 2: 0, 3: 0 };
      Object.keys(c).forEach(function (id) { out[c[id].box] = (out[c[id].box] || 0) + 1; });
      return out;
    }
  };
})();
