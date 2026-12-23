/* Bagian bersama alat PWA: membaca daftar aset service worker dan menghitung hash isinya. */
'use strict';
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const root = path.resolve(__dirname, '..');
const swPath = path.join(root, 'service-worker.js');

function readSw() { return fs.readFileSync(swPath, 'utf8'); }

function parseAssets(src) {
  const m = src.match(/const ASSETS = \[([\s\S]*?)\];/);
  if (!m) throw new Error('ASSETS tidak ditemukan di service-worker.js');
  return [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
}

/* './' berarti index.html; hasilnya jalur relatif terhadap akar proyek, tanpa duplikat. */
function assetFiles(assets) {
  return [...new Set(assets.map((a) => (a === './' ? 'index.html' : a.replace(/^\.\//, ''))))];
}

function computeHash(assets) {
  const h = crypto.createHash('sha256');
  assetFiles(assets).sort().forEach((f) => {
    h.update(f + '\n');
    const full = path.join(root, f);
    h.update(fs.existsSync(full) ? crypto.createHash('sha256').update(fs.readFileSync(full)).digest('hex') : 'HILANG');
    h.update('\n');
  });
  return h.digest('hex').slice(0, 12);
}

function parseVersion(src) {
  const m = src.match(/const CACHE_VERSION = 'english-dojo-v(\d+)';/);
  if (!m) throw new Error('CACHE_VERSION berformat english-dojo-vN tidak ditemukan');
  return +m[1];
}
function parseHash(src) {
  const m = src.match(/const ASSETS_HASH = '([0-9a-f]*)';/);
  if (!m) throw new Error('ASSETS_HASH tidak ditemukan');
  return m[1];
}

module.exports = { root, swPath, readSw, parseAssets, assetFiles, computeHash, parseVersion, parseHash };
