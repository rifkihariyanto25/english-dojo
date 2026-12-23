/* Rasio kontras WCAG untuk pasangan warna utama di css/style.css, tema terang (:root) dan gelap ([data-theme="dark"]). */
'use strict';
const fs = require('fs');
const css = fs.readFileSync(require('path').join(__dirname, '../css/style.css'), 'utf8');
function block(sel) {
  const i = css.indexOf(sel + ' {');
  if (i < 0) throw new Error('blok tidak ada: ' + sel);
  const j = css.indexOf('}', i);
  const v = {};
  css.slice(i, j).replace(/--([\w-]+):\s*(#[0-9a-f]{6})/gi, (_, k, c) => { v[k] = c; });
  return v;
}
const lum = (hex) => { const n = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)); return 0.2126 * n[0] + 0.7152 * n[1] + 0.0722 * n[2]; };
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
/* [depan, belakang, minimum]; nama tanpa # adalah variabel CSS. Teks biasa 4,5; elemen non-teks 3. */
const pairs = [
  ['text', 'bg', 4.5], ['text', 'surface', 4.5], ['text', 'surface-2', 4.5], ['muted', 'bg', 4.5], ['muted', 'surface', 4.5], ['muted', 'surface-2', 4.5],
  ['primary', 'surface', 4.5], ['primary', 'bg', 4.5], ['primary', 'primary-soft', 4.5], ['muted', 'primary-soft', 4.5], ['text', 'primary-soft', 4.5],
  ['on-primary', 'primary', 4.5], ['on-primary', 'primary-hi', 4.5], ['on-primary', 'primary-hover', 4.5],
  ['ok', 'ok-soft', 4.5], ['bad', 'bad-soft', 4.5], ['warn', 'warn-soft', 4.5], ['text', 'warn-soft', 4.5], ['text', 'bad-soft', 4.5], ['text', 'ok-soft', 4.5], ['muted', 'warn-soft', 4.5],
  ['ok', 'surface', 4.5], ['bad', 'surface', 4.5], ['on-bad', 'bad', 4.5],
  ['#ffffff', 's-input', 4.5], ['#ffffff', 's-focus', 4.5], ['#ffffff', 's-output', 4.5], ['#ffffff', 's-fluency', 4.5],
  ['disabled-fg', 'disabled-bg', 4.5], ['text', 'passage', 4.5], ['text', 'hl', 4.5], ['bg', 'text', 4.5],
  ['focus', 'surface', 3], ['focus', 'bg', 3], ['field-line', 'surface', 3],
  ['c-input', 'surface', 3], ['c-focus', 'surface', 3], ['c-output', 'surface', 3], ['c-fluency', 'surface', 3], ['primary', 'track', 3], ['heat-4', 'surface', 3]
];
let bad = 0;
for (const [name, sel] of [['terang', ':root'], ['gelap', '[data-theme="dark"]']]) {
  const base = block(':root');
  const v = name === 'terang' ? base : Object.assign({}, base, block(sel));
  console.log('== tema ' + name);
  for (const [a, b, need] of pairs) {
    const ca = a[0] === '#' ? a : v[a], cb = b[0] === '#' ? b : v[b];
    if (!ca || !cb) { console.log('FAIL variabel tidak ada: ' + a + ' / ' + b); bad++; continue; }
    const r = ratio(ca, cb);
    if (r < need) bad++;
    console.log((r >= need ? 'ok  ' : 'FAIL') + ` ${a} on ${b}: ${r.toFixed(2)} (min ${need})`);
  }
}
console.log(bad ? bad + ' pasangan gagal' : 'Semua pasangan lolos');
process.exit(bad ? 1 : 0);
