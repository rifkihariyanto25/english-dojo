/* Registri konten. File di folder content/ memanggil Dojo.content.addUnit() dan setPlacement(). */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var units = [];
  var placement = null;
  var problems = [];

  Dojo.content = {
    problems: problems,
    addUnit: function (u) {
      if (!u || !u.id) { problems.push('Unit tanpa id diabaikan.'); return; }
      if (units.some(function (x) { return x.id === u.id; })) { problems.push('Unit ganda: ' + u.id); return; }
      units.push(u);
      units.sort(function (a, b) { return (a.order || 0) - (b.order || 0); });
    },
    setPlacement: function (p) { placement = p; },
    get placement() { return placement; },
    get units() { return units.slice(); },
    unit: function (id) {
      for (var i = 0; i < units.length; i++) if (units[i].id === id) return units[i];
      return null;
    },
    unitsByLevel: function (level) {
      return units.filter(function (u) { return u.level === level; });
    },
    /* Kartu dari semua unit, dengan referensi unit asalnya. */
    allCards: function () {
      var out = [];
      units.forEach(function (u) {
        (u.cards || []).forEach(function (c) { out.push({ card: c, unit: u }); });
      });
      return out;
    },
    card: function (id) {
      var all = Dojo.content.allCards();
      for (var i = 0; i < all.length; i++) if (all[i].card.id === id) return all[i];
      return null;
    },
    allCando: function () {
      var out = [];
      units.forEach(function (u) {
        (u.cando || []).forEach(function (c) { out.push({ cando: c, unit: u }); });
      });
      return out;
    }
  };
})();
