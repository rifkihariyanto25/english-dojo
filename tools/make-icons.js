/*
 * Membuat ikon PWA (PNG) tanpa dependensi: rasterisasi sederhana + penyandi PNG dengan zlib bawaan Node.
 * Pakai: node tools/make-icons.js   (menulis icons/icon-192.png, icon-512.png, icon-maskable-512.png)
 * Desain: kotak teal (#0e5a64) dengan huruf "E" putih. Kontras putih di atas teal 7,9:1.
 * Versi "any" memakai sudut membulat dan latar transparan di luarnya; versi maskable memenuhi seluruh
 * kanvas (tanpa sudut), dan huruf berada di dalam area aman 80% di tengah.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const BG = [0x0e, 0x5a, 0x64];
const FG = [0xff, 0xff, 0xff];
const SS = 4; // supersampling 4x4 untuk tepi halus

/* Huruf E dalam koordinat satuan 0..1; seluruhnya di dalam [0.2, 0.8] (area aman 80%). */
const T = 0.1;
const GLYPH = [
  [0.30, 0.25, 0.30 + T, 0.75],            // batang tegak
  [0.30, 0.25, 0.70, 0.25 + T],            // atas
  [0.30, 0.50 - T / 2, 0.64, 0.50 + T / 2], // tengah (sedikit lebih pendek)
  [0.30, 0.75 - T, 0.70, 0.75]             // bawah
];

function inGlyph(x, y) {
  for (const [x0, y0, x1, y1] of GLYPH) if (x >= x0 && x <= x1 && y >= y0 && y <= y1) return true;
  return false;
}
function inRounded(x, y, r) {
  const cx = x < r ? r : x > 1 - r ? 1 - r : x;
  const cy = y < r ? r : y > 1 - r ? 1 - r : y;
  const dx = x - cx, dy = y - cy;
  return dx * dx + dy * dy <= r * r;
}

function render(size, maskable) {
  const buf = Buffer.alloc(size * size * 4);
  const radius = maskable ? 0 : 0.18;
  for (let py = 0; py < size; py++) {
    for (let px = 0; px < size; px++) {
      let a = 0, r = 0, g = 0, b = 0;
      for (let sy = 0; sy < SS; sy++) for (let sx = 0; sx < SS; sx++) {
        const x = (px + (sx + 0.5) / SS) / size, y = (py + (sy + 0.5) / SS) / size;
        if (!maskable && !inRounded(x, y, radius)) continue;
        const c = inGlyph(x, y) ? FG : BG;
        a++; r += c[0]; g += c[1]; b += c[2];
      }
      const o = (py * size + px) * 4;
      if (a) { buf[o] = Math.round(r / a); buf[o + 1] = Math.round(g / a); buf[o + 2] = Math.round(b / a); }
      buf[o + 3] = Math.round((a / (SS * SS)) * 255);
    }
  }
  return buf;
}

const CRC = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function crc32(buf) { let c = 0xffffffff; for (let i = 0; i < buf.length; i++) c = CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8); return (c ^ 0xffffffff) >>> 0; }
function chunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length);
  const td = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  const crc = Buffer.alloc(4); crc.writeUInt32BE(crc32(td));
  return Buffer.concat([len, td, crc]);
}
function png(size, rgba) {
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; ihdr[9] = 6; // 8 bit, RGBA
  const raw = Buffer.alloc((size * 4 + 1) * size);
  for (let y = 0; y < size; y++) {
    raw[y * (size * 4 + 1)] = 0; // filter none
    rgba.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4);
  }
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), chunk('IHDR', ihdr), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

const out = path.resolve(__dirname, '..', 'icons');
fs.mkdirSync(out, { recursive: true });
for (const [name, size, maskable] of [['icon-192.png', 192, false], ['icon-512.png', 512, false], ['icon-maskable-512.png', 512, true]]) {
  fs.writeFileSync(path.join(out, name), png(size, render(size, maskable)));
  console.log('ditulis icons/' + name);
}
