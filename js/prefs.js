/*
 * Preferensi tampilan dan kenyamanan, disimpan di localStorage dengan kunci terpisah "english.ui.v1"
 * (kunci data belajar "english.v1" tidak disentuh). Dimuat di <head> agar tema terpasang sebelum halaman digambar.
 * Bawaan: tema terang; gerak mengikuti pengaturan sistem.
 */
(function () {
  'use strict';
  var KEY = 'english.ui.v1';
  var DEFAULTS = { theme: 'light', text: 'normal', density: 'comfortable', motion: 'system', goalMin: 20, nav: 'open' };
  var ENUMS = {
    theme: ['light', 'dark', 'system'],
    text: ['normal', 'large'],
    density: ['comfortable', 'compact'],
    motion: ['system', 'reduce', 'full'],
    nav: ['open', 'collapsed']
  };
  var GOALS = [10, 15, 20, 30, 45, 60];

  function sanitize(obj) {
    var out = {};
    Object.keys(DEFAULTS).forEach(function (k) { out[k] = DEFAULTS[k]; });
    if (!obj || typeof obj !== 'object') return out;
    Object.keys(ENUMS).forEach(function (k) {
      if (ENUMS[k].indexOf(obj[k]) >= 0) out[k] = obj[k];
    });
    if (GOALS.indexOf(obj.goalMin) >= 0) out.goalMin = obj.goalMin;
    return out;
  }

  var win = window;
  var prefs = sanitize(null);
  var originalMeta = null;

  function load() {
    try {
      var raw = win.localStorage.getItem(KEY);
      prefs = sanitize(raw ? JSON.parse(raw) : null);
    } catch (e) {
      prefs = sanitize(null);
    }
    return prefs;
  }
  function save() {
    try { win.localStorage.setItem(KEY, JSON.stringify(prefs)); return true; } catch (e) { return false; }
  }

  function systemDark() {
    try { return !!(win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)').matches); } catch (e) { return false; }
  }
  function resolveTheme(p, sysDark) {
    if (p.theme === 'system') return sysDark ? 'dark' : 'light';
    return p.theme === 'dark' ? 'dark' : 'light';
  }

  function apply(p, root, doc) {
    p = p || prefs;
    doc = doc || win.document;
    root = root || (doc && doc.documentElement);
    if (!root) return;
    var theme = resolveTheme(p, systemDark());
    root.setAttribute('data-theme', theme);
    root.setAttribute('data-text', p.text);
    root.setAttribute('data-density', p.density);
    root.setAttribute('data-motion', p.motion);
    root.setAttribute('data-nav', p.nav);
    try {
      var meta = doc.querySelector('meta[name="theme-color"]');
      if (meta) {
        if (originalMeta === null) originalMeta = meta.getAttribute('content');
        meta.setAttribute('content', theme === 'dark' ? '#1c1f23' : originalMeta);
      }
    } catch (e) { /* abaikan */ }
  }

  function set(key, value) {
    var next = {};
    Object.keys(prefs).forEach(function (k) { next[k] = prefs[k]; });
    next[key] = value;
    prefs = sanitize(next);
    save();
    apply();
    return prefs;
  }

  win.DojoPrefs = {
    KEY: KEY, DEFAULTS: DEFAULTS, ENUMS: ENUMS, GOALS: GOALS,
    sanitize: sanitize, resolveTheme: resolveTheme, load: load, save: save, apply: apply, set: set,
    get: function () { return prefs; }
  };

  load();
  if (win.document && win.document.documentElement) {
    apply();
    try {
      var mq = win.matchMedia && win.matchMedia('(prefers-color-scheme: dark)');
      if (mq && mq.addEventListener) mq.addEventListener('change', function () { if (prefs.theme === 'system') apply(); });
    } catch (e) { /* abaikan */ }
  }
})();
