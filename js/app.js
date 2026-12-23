/* Router hash dan inisialisasi. Rute: #/home, #/placement, #/unit/u1, #/session/u1/2, #/cards, #/assessment/u1, ... */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui;
  var cleanup = null;
  var lastHash = null;
  var main = document.getElementById('main');

  var TITLES = {
    home: 'nav.home', cards: 'nav.cards', progress: 'nav.progress', settings: 'nav.settings',
    privacy: 'nav.privacy', about: 'nav.about'
  };

  var PAGE_NAMES = { placement: 'Tes penempatan', unit: 'Unit', session: 'Sesi belajar', assessment: 'Penilaian unit' };

  function parse() {
    var raw = (location.hash || '').replace(/^#\/?/, '');
    var parts = raw.split('/').filter(Boolean).map(function (p) {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return { name: parts[0] || 'home', params: parts.slice(1) };
  }

  function updateChrome(name) {
    var links = document.querySelectorAll('[data-nav]');
    Array.prototype.forEach.call(links, function (a) {
      var key = a.getAttribute('data-nav');
      var lab = a.querySelector('.nav-label');
      (lab || a).textContent = Dojo.t('nav.' + key);
      if (key === name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    var foot = document.querySelectorAll('.footer a');
    if (foot.length === 2) { foot[0].textContent = Dojo.t('nav.privacy'); foot[1].textContent = Dojo.t('nav.about'); }
    var now = new Date();
    var dayFull = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
    var monFull = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
    var dateText = dayFull[now.getDay()] + ', ' + now.getDate() + ' ' + monFull[now.getMonth()] + ' ' + now.getFullYear();
    var hello = document.getElementById('top-hello');
    if (hello) hello.textContent = name === 'home' ? Dojo.greeting(now) : (PAGE_NAMES[name] || (TITLES[name] ? Dojo.t(TITLES[name]) : 'English Dojo'));
    var shortDate = dayFull[now.getDay()].slice(0, 3) + ', ' + now.getDate() + ' ' + monFull[now.getMonth()].slice(0, 3);
    var d1 = document.getElementById('top-date'), d2 = document.getElementById('top-date-m');
    if (d1) d1.textContent = dateText;
    if (d2) d2.textContent = shortDate;
    document.documentElement.lang = Dojo.uiMode() === 'en' ? 'en' : 'id';
    var skip = document.querySelector('.skip-link');
    if (skip) skip.textContent = Dojo.uiMode() === 'en' ? 'Skip to content' : 'Lewati ke isi';
  }

  function stopMedia() {
    if (Dojo.tts) Dojo.tts.stop();
    if (Dojo.speech) Dojo.speech.stopAll();
  }

  function route() {
    if (cleanup) { try { cleanup(); } catch (e) { /* abaikan */ } cleanup = null; }
    stopMedia();
    var r = parse();
    if (location.hash !== lastHash) { Dojo.newAttempt(); lastHash = location.hash; }
    var view = Dojo.views[r.name] || Dojo.views.notfound;
    ui.notice('');
    ui.clear(main);
    main.className = 'page-' + r.name;
    updateChrome(r.name);
    try {
      cleanup = view.render(main, r.params) || null;
    } catch (e) {
      ui.clear(main);
      main.appendChild(ui.note('Terjadi kesalahan saat membuka layar ini: ' + e.message, 'error'));
      main.appendChild(ui.h('p', null, ui.h('a', { href: '#/home' }, 'Kembali ke beranda')));
      if (window.console) console.error(e);
    }
    var titleKey = TITLES[r.name];
    document.title = (titleKey ? Dojo.t(titleKey) + ' · ' : '') + 'English Dojo';
    if (!Dojo.store.persistent) {
      ui.notice('Penyimpanan browser tidak bisa dipakai, jadi kemajuan hanya tersimpan sampai halaman ditutup. Gunakan Ekspor di Pengaturan untuk menyimpannya.', 'warn');
    }
    window.scrollTo(0, 0);
    try { main.focus({ preventScroll: true }); } catch (e) { main.focus(); }
  }

  Dojo.views.notfound = {
    render: function (el) {
      el.appendChild(ui.h('h1', null, 'Halaman tidak ditemukan'));
      el.appendChild(ui.h('p', null, ui.h('a', { href: '#/home' }, 'Kembali ke beranda')));
    }
  };

  Dojo.go = function (hash) {
    if (location.hash === hash) route();
    else location.hash = hash;
  };
  Dojo.refresh = route;

  /* Menu samping desktop: lipat dan buka, disimpan di preferensi tampilan. */
  var collapse = document.getElementById('nav-collapse');
  if (collapse && window.DojoPrefs) {
    var syncCollapse = function () {
      var closed = window.DojoPrefs.get().nav === 'collapsed';
      collapse.setAttribute('aria-expanded', closed ? 'false' : 'true');
      collapse.setAttribute('aria-label', closed ? 'Buka menu samping' : 'Lipat menu samping');
      collapse.querySelector('.nav-label').textContent = closed ? 'Buka menu' : 'Lipat menu';
    };
    collapse.addEventListener('click', function () {
      window.DojoPrefs.set('nav', window.DojoPrefs.get().nav === 'collapsed' ? 'open' : 'collapsed');
      syncCollapse();
    });
    syncCollapse();
  }

  /* Simpan sebelum halaman ditutup. */
  window.addEventListener('pagehide', function () { Dojo.store.save(); });
  window.addEventListener('hashchange', route);
  if (Dojo.content.problems.length && window.console) console.warn('Masalah konten:', Dojo.content.problems);
  route();
})();
