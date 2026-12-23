/*
 * Uji PWA di Chrome headless dengan server statis bawaan Node (tanpa paket):
 * pendaftaran SW di localhost, manifest valid dan dapat dipasang, cache terisi, aplikasi tetap terbuka
 * setelah server dimatikan, alur "Versi baru tersedia" tanpa muat ulang otomatis, dan file:// tanpa galat.
 * Pakai: node tools/pwa-test.js
 */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');
const { launch, sleep } = require('./cdp');

const root = path.resolve(__dirname, '..');
const PORT = 5611;
const CUR = fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8').match(/const CACHE_VERSION = '(english-dojo-v\d+)';/)[1];
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.png': 'image/png' };

function serve(opts = {}) {
  const sockets = new Set();
  const server = http.createServer((req, res) => {
    let rel = decodeURIComponent(new URL(req.url, 'http://x').pathname);
    if (rel.endsWith('/')) rel += 'index.html';
    const file = path.join(root, rel);
    if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); res.end('tidak ada'); return; }
    let body = fs.readFileSync(file);
    if (opts.swVersion && rel === '/service-worker.js') body = Buffer.from(body.toString().replace("'" + CUR + "'", "'english-dojo-" + opts.swVersion + "'"));
    res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-cache' });
    res.end(body);
  });
  server.on('connection', (s) => { sockets.add(s); s.on('close', () => sockets.delete(s)); });
  return new Promise((resolve) => server.listen(PORT, '127.0.0.1', () => resolve({
    stop: () => new Promise((r) => { sockets.forEach((s) => s.destroy()); server.close(() => r()); })
  })));
}

const results = [];
function check(name, ok, detail) {
  results.push(ok);
  console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok ? '' : ' :: ' + detail));
}

(async () => {
  const assets = [...fs.readFileSync(path.join(root, 'service-worker.js'), 'utf8').match(/'\.\/[^']*'/g)].length;
  let srv = await serve();
  const b = await launch(9344);
  const p = b.page;
  const base = 'http://127.0.0.1:' + PORT + '/';
  try {
    /* 1. file:// tanpa galat dan tanpa SW */
    await p.goto('file://' + path.join(root, 'index.html') + '#/home');
    await sleep(800);
    check('file://: tanpa galat Console', p.errors.length === 0, p.errors.join(' | '));
    check('file://: SW tidak didaftarkan dan manifest tidak ditautkan', await p.eval('Dojo.pwa.canRegister(location, navigator) === false && Dojo.pwa.init() === null && !document.querySelector("link[rel=manifest]")'), 'terdaftar atau manifest tertaut');
    check('file://: aplikasi tampil', (await p.text()).length > 50, 'kosong');

    /* 2. localhost: pendaftaran, manifest, cache */
    p.errors.length = 0;
    await p.goto(base + 'index.html#/home');
    await p.waitFor('navigator.serviceWorker.getRegistration().then(function(r){return !!(r && r.active);})', 8000).catch(() => {});
    await sleep(500);
    check('localhost: service worker aktif', await p.eval('navigator.serviceWorker.getRegistration().then(function(r){return !!(r && r.active);})'), 'tidak aktif');
    const cached = await p.eval('caches.open("' + CUR + '").then(function(c){return c.keys();}).then(function(k){return k.length;})');
    check('localhost: cache berisi semua aset (' + assets + ')', cached >= assets - 1, 'cache=' + cached);
    const m = await p.send('Page.getAppManifest');
    check('localhost: manifest terbaca tanpa galat', !m.errors.length && /English Dojo/.test(m.data), JSON.stringify(m.errors));
    let inst = [];
    try { inst = (await p.send('Page.getInstallabilityErrors')).installabilityErrors; } catch (e) { inst = [{ errorId: 'tidak-didukung: ' + e.message }]; }
    check('localhost: tidak ada galat kelayakan pasang', inst.length === 0, JSON.stringify(inst));
    check('localhost: bilah versi baru tidak tampil pada pemasangan pertama', await p.eval('document.getElementById("update-bar").hidden'), 'tampil');
    check('localhost: tanpa galat Console', p.errors.length === 0, p.errors.join(' | '));

    /* Data pengguna untuk memeriksa bahwa penyimpanan tetap ada saat offline. */
    await p.eval('Dojo.store.state.streak = 7; Dojo.store.save(); 1');

    /* 3. server dimatikan: aplikasi tetap terbuka */
    await srv.stop();
    await p.reload();
    check('offline: muat ulang index.html', (await p.text()).length > 50 && /English|Selamat|Mulai/.test(await p.text()), 'kosong');
    await p.eval('location.hash = "#/progress"'); await sleep(200);
    check('offline: rute hash berfungsi (#/progress)', /Kemajuan/.test(await p.text()), (await p.text()).slice(0, 80));
    await p.goto(base + 'index.html?x=1#/about'); await sleep(200);
    check('offline: query diabaikan, #/about terbuka', /Tentang English Dojo/.test(await p.text()), (await p.text()).slice(0, 80));
    await p.goto(base + '#/settings'); await sleep(200);
    check('offline: alamat akar (/) terbuka', /Pengaturan/.test(await p.text()), (await p.text()).slice(0, 80));
    await p.goto(base + 'halaman-tidak-ada'); await sleep(300);
    check('offline: navigasi tak dikenal jatuh ke index.html', (await p.eval('!!window.Dojo && !!document.getElementById("main")')), 'bukan shell aplikasi');
    await p.goto(base + 'index.html#/home'); await sleep(200);
    check('offline: data localStorage tetap ada', (await p.eval('Dojo.store.state.streak')) === 7, 'streak=' + await p.eval('Dojo.store.state.streak'));
    check('offline: soal tes penempatan termuat dari cache', (await p.eval('Dojo.content.placement.questions.length')) === 18, 'soal tidak termuat');
    check('offline: tanpa galat Console', p.errors.length === 0, p.errors.join(' | '));

    /* 4. versi baru: pesan tampil, tidak memuat ulang otomatis, tombol memuat ulang */
    srv = await serve({ swVersion: 'v2' });
    await p.eval('window.__marker = 123; navigator.serviceWorker.getRegistration().then(function(r){ return r.update(); }); 1');
    await p.waitFor('!document.getElementById("update-bar").hidden', 10000).catch(() => {});
    check('versi baru: pesan "Versi baru tersedia" tampil', await p.eval('!document.getElementById("update-bar").hidden && /Versi baru tersedia/.test(document.getElementById("update-bar").innerText)'), 'tidak tampil');
    await sleep(1500);
    check('versi baru: halaman tidak dimuat ulang otomatis', (await p.eval('window.__marker')) === 123, 'marker hilang');
    check('versi baru: cache lama belum dihapus sebelum diterapkan', await p.eval('caches.keys().then(function(k){return k.indexOf("' + CUR + '") >= 0;})'), 'v1 hilang');
    await p.eval('[].filter.call(document.querySelectorAll("#update-bar button"), function(b){return b.textContent === "Muat ulang";})[0].click(); 1');
    await sleep(2500);
    await p.waitFor('document.readyState === "complete" && !!window.Dojo', 8000).catch(() => {});
    check('versi baru: tombol Muat ulang memuat ulang halaman', (await p.eval('window.__marker')) === undefined, 'marker masih ada');
    const keys = await p.eval('caches.keys().then(function(k){return k.sort().join(",");})');
    check('versi baru: cache lama dihapus saat activate', keys === 'english-dojo-v2', keys);
    check('versi baru: tanpa galat Console', p.errors.length === 0, p.errors.join(' | '));
  } catch (e) {
    check('uji berjalan tanpa pengecualian', false, e.stack || e.message);
  } finally {
    await srv.stop().catch(() => {});
    await b.close();
  }
  const bad = results.filter((x) => !x).length;
  console.log(results.length - bad + ' lolos, ' + bad + ' gagal');
  process.exit(bad ? 1 : 0);
})();
