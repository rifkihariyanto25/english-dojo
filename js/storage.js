/* Penyimpanan: satu objek di localStorage "english.v1", selalu dibungkus try/catch. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var KEY = 'english.v1';
  var U = Dojo.util;

  function zeroStrands() { return { input: 0, focus: 0, output: 0, fluency: 0 }; }

  function defaults() {
    return {
      version: 1,
      createdAt: new Date().toISOString(),
      settings: { uiLang: 'auto', voiceURI: '', rate: 0.9, micEnabled: true, asrEnabled: false, short432: true },
      level: { placement: null, placedAt: null, current: null, placementScore: null },
      progress: {},
      cards: {},
      seconds: zeroStrands(),
      daily: {},
      cando: {},
      scores: {},
      writing: {},
      lastExportAt: null,
      exportBannerHiddenAt: null,
      lastActiveDay: null,
      streak: 0
    };
  }

  /* Gabungkan data tersimpan dengan bawaan agar field baru selalu ada. */
  function merge(base, saved) {
    if (!saved || typeof saved !== 'object' || Array.isArray(saved)) return base;
    Object.keys(saved).forEach(function (k) {
      var b = base[k], s = saved[k];
      if (b && typeof b === 'object' && !Array.isArray(b) && s && typeof s === 'object' && !Array.isArray(s)) {
        base[k] = merge(b, s);
      } else if (s !== undefined) {
        base[k] = s;
      }
    });
    return base;
  }

  var state = defaults();
  var persistent = true;
  var lastError = null;

  function load() {
    try {
      var raw = window.localStorage.getItem(KEY);
      state = raw ? merge(defaults(), JSON.parse(raw)) : defaults();
      persistent = true;
    } catch (e) {
      lastError = e;
      persistent = false;
      state = defaults();
    }
  }

  function save() {
    try {
      window.localStorage.setItem(KEY, JSON.stringify(state));
      persistent = true;
      return true;
    } catch (e) {
      lastError = e;
      persistent = false;
      return false;
    }
  }

  function validate(obj) {
    if (!obj || typeof obj !== 'object') return 'Berkas bukan objek JSON.';
    if (obj.version !== 1) return 'Versi data tidak dikenali (harus 1).';
    if (obj.settings && typeof obj.settings !== 'object') return 'Bagian settings rusak.';
    if (obj.cards && typeof obj.cards !== 'object') return 'Bagian cards rusak.';
    return null;
  }

  Dojo.store = {
    KEY: KEY,
    get state() { return state; },
    get persistent() { return persistent; },
    get lastError() { return lastError; },
    load: load,
    save: save,
    defaults: defaults,
    reset: function () {
      state = defaults();
      try { window.localStorage.removeItem(KEY); } catch (e) { lastError = e; }
      save();
    },
    exportJSON: function () {
      state.lastExportAt = new Date().toISOString();
      save();
      return JSON.stringify(state, null, 2);
    },
    importJSON: function (text) {
      var obj;
      try { obj = JSON.parse(text); } catch (e) { return { ok: false, error: 'Berkas bukan JSON yang valid.' }; }
      var err = validate(obj);
      if (err) return { ok: false, error: err };
      state = merge(defaults(), obj);
      var ok = save();
      return { ok: true, saved: ok };
    },
    /* Catat waktu belajar per untai, harian, dan perbarui streak. */
    addSeconds: function (strand, sec) {
      if (!sec || Dojo.STRANDS.indexOf(strand) < 0) return;
      var day = U.today();
      state.seconds[strand] = (state.seconds[strand] || 0) + sec;
      if (!state.daily[day]) state.daily[day] = zeroStrands();
      state.daily[day][strand] = (state.daily[day][strand] || 0) + sec;
      Dojo.store.touchDay(day);
    },
    touchDay: function (day) {
      day = day || U.today();
      if (state.lastActiveDay === day) return;
      if (state.lastActiveDay && U.daysBetween(state.lastActiveDay, day) === 1) state.streak = (state.streak || 0) + 1;
      else state.streak = 1;
      state.lastActiveDay = day;
    },
    /* Streak yang ditampilkan: 0 bila hari terakhir aktif lebih dari kemarin. */
    currentStreak: function () {
      if (!state.lastActiveDay) return 0;
      var gap = U.daysBetween(state.lastActiveDay, U.today());
      return gap <= 1 ? state.streak : 0;
    },
    unitProgress: function (unitId) {
      if (!state.progress[unitId]) state.progress[unitId] = { sessionsDone: [], stepIndex: {}, assessment: null };
      return state.progress[unitId];
    },
    setScore: function (key, score, total) {
      state.scores[key] = { score: score, total: total, at: new Date().toISOString() };
    },
    hasData: function () {
      return Object.keys(state.progress).length > 0 || Object.keys(state.cards).length > 0 || !!state.level.placement;
    }
  };

  load();
})();
