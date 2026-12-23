/* Uji asap: buka setiap rute di file:// (atau URL dari argumen), catat galat, ambil tangkapan layar.
   Pakai: node tools/smoke.js [baseUrl] [lebar] */
'use strict';
const path = require('path');
const fs = require('fs');
const { launch, sleep } = require('./cdp');

const root = path.resolve(__dirname, '..');
const base = process.argv[2] || 'file://' + path.join(root, 'index.html');
const width = +(process.argv[3] || 390);
const out = path.join(root, '.test-out');
fs.mkdirSync(out, { recursive: true });

const ROUTES = ['home', 'placement', 'unit/u1', 'session/u1/1', 'cards', 'assessment/u1', 'progress', 'settings', 'privacy', 'about', 'nope'];

(async () => {
  const b = await launch();
  const p = b.page;
  let failed = 0;
  try {
    await p.viewport(width, 800, width < 600);
    await p.goto(base);
    await p.eval('localStorage.clear()');
    for (const r of ROUTES) {
      await p.goto(base.split('#')[0] + '#/' + r);
      await sleep(200);
      const txt = await p.text();
      const overflow = await p.eval('document.documentElement.scrollWidth > window.innerWidth + 1');
      const name = r.replace(/\//g, '_');
      await p.screenshot(path.join(out, `${name}-${width}.png`));
      const problems = [];
      if (!txt.trim()) problems.push('kosong');
      if (overflow) problems.push('melebar horizontal');
      if (/Terjadi kesalahan/.test(txt)) problems.push('galat render: ' + txt.slice(0, 200));
      console.log((problems.length ? 'FAIL ' : 'ok   ') + r + (problems.length ? ' :: ' + problems.join('; ') : ''));
      if (problems.length) failed++;
    }
    if (p.errors.length) { console.log('Galat konsol:\n  ' + p.errors.join('\n  ')); failed++; }
  } finally {
    await b.close();
  }
  process.exit(failed ? 1 : 0);
})();
