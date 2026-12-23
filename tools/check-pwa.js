/* Validator PWA: manifest, ikon, daftar aset service worker, dan kesegaran versi cache. Pakai: node tools/check-pwa.js */
'use strict';
const fs = require('fs');
const path = require('path');
const L = require('./pwa-lib');

const errors = [];
const err = (m) => errors.push(m);
const exists = (rel) => fs.existsSync(path.join(L.root, rel));
const isRel = (u) => typeof u === 'string' && !/^([a-z]+:)?\/\//i.test(u) && !u.startsWith('/');

function pngSize(file) {
  const b = fs.readFileSync(file);
  if (b.slice(1, 4).toString() !== 'PNG') return null;
  return [b.readUInt32BE(16), b.readUInt32BE(20)];
}

/* ---- manifest ---- */
let man = null;
try { man = JSON.parse(fs.readFileSync(path.join(L.root, 'manifest.json'), 'utf8')); } catch (e) { err('manifest.json tidak bisa dibaca atau bukan JSON: ' + e.message); }
if (man) {
  const eq = { name: 'English Dojo', short_name: 'English Dojo', start_url: './index.html', scope: './', display: 'standalone', lang: 'id' };
  Object.keys(eq).forEach((k) => { if (man[k] !== eq[k]) err('manifest.' + k + ' harus "' + eq[k] + '", didapat ' + JSON.stringify(man[k])); });
  ['theme_color', 'background_color'].forEach((k) => { if (!/^#[0-9a-f]{6}$/i.test(man[k] || '')) err('manifest.' + k + ' harus warna heksadesimal 6 digit'); });
  if (!isRel(man.start_url) || !exists(man.start_url.replace(/^\.\//, ''))) err('start_url tidak relatif atau berkas tidak ada');
  const icons = man.icons || [];
  [['192x192', 'any'], ['512x512', 'any'], ['512x512', 'maskable']].forEach(([sz, purpose]) => {
    const ic = icons.find((i) => i.sizes === sz && i.purpose === purpose);
    if (!ic) return err('ikon ' + sz + ' purpose ' + purpose + ' tidak ada di manifest');
    if (!isRel(ic.src)) return err('jalur ikon harus relatif: ' + ic.src);
    if (!exists(ic.src)) return err('berkas ikon tidak ada: ' + ic.src);
    const dim = pngSize(path.join(L.root, ic.src));
    const want = sz.split('x').map(Number);
    if (!dim || dim[0] !== want[0] || dim[1] !== want[1]) err('ukuran PNG ' + ic.src + ' tidak sama dengan ' + sz + ': ' + JSON.stringify(dim));
    if (ic.type !== 'image/png') err('type ikon harus image/png: ' + ic.src);
  });
  icons.forEach((i) => { if (!isRel(i.src) || !exists(i.src)) err('rujukan ikon bermasalah: ' + i.src); });
}

/* ---- service worker ---- */
const sw = L.readSw();
let assets = [];
try { assets = L.parseAssets(sw); } catch (e) { err(e.message); }
if (new Set(assets).size !== assets.length) err('ASSETS berisi duplikat');
assets.forEach((a) => { if (!isRel(a)) err('aset harus relatif: ' + a); });
L.assetFiles(assets).forEach((f) => { if (!exists(f)) err('aset di cache SW tidak ada di disk: ' + f); });

const html = fs.readFileSync(path.join(L.root, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="([^"#]+)"/g)].map((m) => m[1]).filter((u) => !u.startsWith('data:') && !u.startsWith('#'));
refs.forEach((u) => {
  if (/^([a-z]+:)?\/\//i.test(u)) return err('index.html merujuk sumber luar (tidak boleh): ' + u);
  if (!assets.includes('./' + u)) err('index.html merujuk berkas yang tidak ada di cache SW: ' + u);
});
['./index.html', './manifest.json', './js/pwa.js'].forEach((a) => { if (!assets.includes(a)) err('wajib ada di ASSETS: ' + a); });
if (man) (man.icons || []).forEach((i) => { if (!assets.includes('./' + i.src)) err('ikon manifest belum ada di ASSETS: ' + i.src); });
['js', 'content', 'css', 'icons'].forEach((dir) => {
  const walk = (d) => fs.readdirSync(path.join(L.root, d), { withFileTypes: true }).forEach((e) => {
    const rel = d + '/' + e.name;
    if (e.isDirectory()) return walk(rel);
    if (!assets.includes('./' + rel)) err('berkas aplikasi belum ada di ASSETS: ' + rel);
  });
  walk(dir);
});

/* ---- index.html ---- */
if (!/<meta name="viewport" content="width=device-width, initial-scale=1">/.test(html)) err('meta viewport tidak sesuai');
const tc = html.match(/<meta name="theme-color" content="(#[0-9a-f]{6})"/i);
if (!tc) err('meta theme-color tidak ada'); else if (man && tc[1].toLowerCase() !== man.theme_color.toLowerCase()) err('theme-color index.html berbeda dari manifest');
if (/<link rel="manifest"/.test(html)) err('manifest tidak boleh ditautkan statis (file:// mencatat galat); biarkan js/pwa.js yang menautkannya');
if (!/<link rel="apple-touch-icon" href="icons\/icon-192\.png">/.test(html)) err('apple-touch-icon tidak ada');

/* ---- tidak ada jaringan luar ---- */
['js/pwa.js', 'service-worker.js'].forEach((f) => {
  const t = fs.readFileSync(path.join(L.root, f), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\/\/.*$/gm, '');
  if (/https?:\/\//.test(t)) err(f + ' memuat alamat http(s) literal');
});

/* ---- versi cache ---- */
try {
  const want = L.computeHash(assets), have = L.parseHash(sw);
  if (have === '') err('ASSETS_HASH kosong: jalankan node tools/bump-cache.js');
  else if (want !== have) err('aset berubah sejak versi cache terakhir (hash ' + have + ' menjadi ' + want + '). Jalankan: node tools/bump-cache.js');
} catch (e) { err(e.message); }

errors.forEach((e) => console.log('GALAT ' + e));
console.log('PWA: ' + assets.length + ' aset di cache, versi english-dojo-v' + L.parseVersion(sw) + ', ' + errors.length + ' galat.');
process.exit(errors.length ? 1 : 0);
