/*
 * Tangkapan layar dashboard (Beranda) di 360, 768, 1024, 1440 px, tema terang dan gelap, data terisi dan kosong.
 * Pakai: node tools/shots.js docs/screens/before [terang|semua]
 * Data contoh dibuat di sini (deterministik, bukan data pribadi) hanya untuk tangkapan layar.
 */
'use strict';
const path = require('path');
const fs = require('fs');
const { launch, sleep } = require('./cdp');

const root = path.resolve(__dirname, '..');
const outDir = path.resolve(process.argv[2] || 'docs/screens/after');
const themes = process.argv[3] === 'terang' ? ['light'] : ['light', 'dark'];
const WIDTHS = [360, 768, 1024, 1440];
fs.mkdirSync(outDir, { recursive: true });

const SEED = `(function () {
  var U = Dojo.util, today = U.today();
  var st = Dojo.store.defaults();
  var daily = {}, secs = { input: 0, focus: 0, output: 0, fluency: 0 };
  var pattern = [0, 22, 35, 0, 28, 41, 18, 30, 0, 25, 38, 44, 20, 33];
  for (var i = 0; i < 84; i++) {
    var m = pattern[i % pattern.length];
    if (i % 11 === 5) m = 0;
    if (i < 3) m = [27, 19, 34][i];
    if (!m) continue;
    var d = U.addDays(today, -i);
    var s = m * 60;
    daily[d] = { input: Math.round(s * 0.32), focus: Math.round(s * 0.3), output: Math.round(s * 0.2), fluency: Math.round(s * 0.18) };
    Object.keys(secs).forEach(function (k) { secs[k] += daily[d][k]; });
  }
  st.daily = daily; st.seconds = secs;
  st.streak = 6; st.lastActiveDay = today;
  st.level.placement = 'A2'; st.level.current = 'A2'; st.level.placedAt = new Date().toISOString();
  st.progress.u1 = { sessionsDone: [1, 2, 3, 4, 5], stepIndex: {}, assessment: { score: 15, total: 18, passedAt: new Date().toISOString() } };
  st.progress.u2 = { sessionsDone: [1, 2], stepIndex: {}, assessment: null };
  var all = Dojo.content.allCards();
  all.slice(0, 16).forEach(function (x, i) {
    st.cards[x.card.id] = { box: 1 + (i % 3), due: U.addDays(today, i < 7 ? -(i % 3) : (i % 5)), seen: 3, correct: 2, wrong: 1, introducedAt: U.addDays(today, -10) };
  });
  st.lastExportAt = new Date().toISOString();
  Dojo.store.importJSON(JSON.stringify(st));
})()`;

(async () => {
  const b = await launch();
  const p = b.page;
  const base = 'file://' + path.join(root, 'index.html');
  try {
    for (const theme of themes) {
      for (const w of WIDTHS) {
        for (const kind of ['isi', 'kosong']) {
          await p.viewport(w, 900, w < 600);
          await p.goto(base + '#/home');
          await p.eval('Dojo.store.reset()');
          if (kind === 'isi') await p.eval(SEED);
          await p.eval('localStorage.setItem("english.ui.v1", JSON.stringify({theme:' + JSON.stringify(theme) + '}))');
          await p.eval('document.documentElement.setAttribute("data-theme", ' + JSON.stringify(theme) + ')');
          await p.reload();
          await sleep(500);
          const name = `home-${kind}-${w}-${theme === 'light' ? 'terang' : 'gelap'}.png`;
          await p.screenshot(path.join(outDir, name));
          console.log('ok   ' + name);
        }
      }
    }
    if (p.errors.length) console.log('Galat konsol:\n  ' + p.errors.join('\n  '));
  } finally {
    await b.close();
  }
})();
