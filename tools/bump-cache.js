/*
 * Naikkan versi cache service worker bila ada aset yang berubah.
 * Pakai: node tools/bump-cache.js     (jalankan setiap kali berkas di ASSETS, termasuk content/*.js, berubah)
 * - ASSETS_HASH kosong: hanya mengisi hash (rilis pertama).
 * - Hash berubah: CACHE_VERSION naik satu (english-dojo-v1 menjadi v2) dan hash diperbarui.
 * - Hash sama: tidak ada perubahan.
 */
'use strict';
const fs = require('fs');
const L = require('./pwa-lib');

let src = L.readSw();
const assets = L.parseAssets(src);
const now = L.computeHash(assets);
const old = L.parseHash(src);
const ver = L.parseVersion(src);

if (old === now) { console.log('Tidak ada perubahan aset. Versi tetap english-dojo-v' + ver + ' (hash ' + now + ').'); process.exit(0); }
let next = ver;
if (old !== '') next = ver + 1;
src = src.replace(/const CACHE_VERSION = 'english-dojo-v\d+';/, "const CACHE_VERSION = 'english-dojo-v" + next + "';")
         .replace(/const ASSETS_HASH = '[0-9a-f]*';/, "const ASSETS_HASH = '" + now + "';");
fs.writeFileSync(L.swPath, src);
console.log(old === '' ? 'Hash awal diisi: ' + now + ' (versi english-dojo-v' + next + ').' : 'Aset berubah (' + old + ' menjadi ' + now + '). Versi cache: english-dojo-v' + ver + ' menjadi v' + next + '.');
