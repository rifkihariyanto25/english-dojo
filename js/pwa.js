/*
 * PWA: mendaftarkan service worker hanya di https atau localhost/127.0.0.1 (bukan di file://),
 * menautkan manifest, dan menampilkan pesan "Versi baru tersedia" tanpa memuat ulang otomatis.
 */
(function () {
  'use strict';
  var Dojo = (window.Dojo = window.Dojo || {});
  var SW_URL = 'service-worker.js';

  function canRegister(loc, nav) {
    if (!loc || !nav || !('serviceWorker' in nav)) return false;
    if (loc.protocol === 'https:') return true;
    if (loc.protocol === 'http:') return loc.hostname === 'localhost' || loc.hostname === '127.0.0.1' || loc.hostname === '[::1]';
    return false;
  }

  /* Manifest hanya ditautkan di http(s); di file:// Chrome menolak memuatnya dan mencatat galat CORS. */
  function shouldLinkManifest(loc) {
    return !!loc && (loc.protocol === 'https:' || loc.protocol === 'http:');
  }
  function linkManifest(env) {
    if (!shouldLinkManifest(env.location)) return false;
    var doc = env.document;
    if (doc.querySelector('link[rel="manifest"]')) return true;
    var link = doc.createElement('link');
    link.rel = 'manifest';
    link.href = 'manifest.json';
    doc.head.appendChild(link);
    return true;
  }

  /* Ada versi baru yang menunggu dan halaman ini sudah dikendalikan versi lama. */
  function shouldPrompt(reg, controller) {
    return !!(reg && reg.waiting && controller);
  }

  function showUpdate(doc, reg, onReload) {
    var bar = doc.getElementById('update-bar');
    if (!bar || !bar.hidden) return;
    while (bar.firstChild) bar.removeChild(bar.firstChild);
    var msg = doc.createElement('span');
    msg.textContent = 'Versi baru tersedia.';
    var reload = doc.createElement('button');
    reload.type = 'button';
    reload.className = 'btn btn-secondary btn-small';
    reload.textContent = 'Muat ulang';
    reload.addEventListener('click', function () {
      reload.disabled = true;
      onReload(reg);
    });
    var later = doc.createElement('button');
    later.type = 'button';
    later.className = 'btn-link';
    later.textContent = 'Nanti';
    later.addEventListener('click', function () { bar.hidden = true; });
    bar.appendChild(msg);
    bar.appendChild(reload);
    bar.appendChild(later);
    bar.hidden = false;
  }

  function init(env) {
    env = env || { window: window, location: window.location, navigator: window.navigator, document: document };
    linkManifest(env);
    if (!canRegister(env.location, env.navigator)) return null;
    var nav = env.navigator;
    var reloading = false;

    function applyUpdate(reg) {
      if (!reg.waiting) return;
      nav.serviceWorker.addEventListener('controllerchange', function () {
        if (reloading) return;
        reloading = true;
        env.location.reload();
      });
      reg.waiting.postMessage({ type: 'SKIP_WAITING' });
    }
    function prompt(reg) { showUpdate(env.document, reg, applyUpdate); }

    return nav.serviceWorker.register(SW_URL).then(function (reg) {
      if (shouldPrompt(reg, nav.serviceWorker.controller)) prompt(reg);
      reg.addEventListener('updatefound', function () {
        var worker = reg.installing;
        if (!worker) return;
        worker.addEventListener('statechange', function () {
          if (worker.state === 'installed' && nav.serviceWorker.controller) prompt(reg);
        });
      });
      return reg;
    }, function () { return null; });
  }

  Dojo.pwa = { canRegister: canRegister, shouldLinkManifest: shouldLinkManifest, linkManifest: linkManifest, shouldPrompt: shouldPrompt, init: init, SW_URL: SW_URL };

  if (typeof window.addEventListener === 'function' && window.document && !window.__DOJO_PWA_NO_AUTO) {
    if (document.readyState === 'complete') init();
    else window.addEventListener('load', function () { init(); });
  }
})();
