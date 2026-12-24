/* Tangkapan layar setiap jenis langkah dari konten asli. Pakai: node tools/tour.js [baseUrl] [lebar] */
'use strict';
const path = require('path');
const fs = require('fs');
const { launch, sleep } = require('./cdp');
const F = require('./flows');
const root = path.resolve(__dirname, '..');
const width = +(process.argv[3] || 360);
const out = path.join(root, '.test-out', 'tour-' + width);
fs.mkdirSync(out, { recursive: true });

(async () => {
  const b = await launch();
  const p = b.page;
  await p.viewport(width, 760, width < 600);
  await F.fresh(p, '#/home');
  await p.screenshot(path.join(out, '00-home-empty.png'));
  const seen = new Set();
  const issues = [];
  async function check(name) {
    const r = await p.eval(`(function(){
      var bad = [];
      if (document.documentElement.scrollWidth > window.innerWidth + 1) bad.push('scroll horizontal');
      [].forEach.call(document.querySelectorAll('#main button, #main a.btn, #main .option, #main .chip, #main input, #main select, #main summary, #main .seg-btn'), function(e){
        var r = e.getBoundingClientRect();
        if (r.width && r.height && r.height < 44 && e.type !== 'checkbox' && e.type !== 'range') bad.push('target kecil: ' + (e.textContent || e.className).trim().slice(0,30) + ' ' + Math.round(r.height) + 'px');
        if (r.right > window.innerWidth + 1) bad.push('keluar layar: ' + (e.textContent || e.className).trim().slice(0,30));
      });
      return bad;
    })()`);
    r.forEach((x) => issues.push(name + ': ' + x));
  }
  for (const u of ['u1', 'u2', 'u3', 'u4', 'u5']) {
    for (let s = 1; s <= 5; s++) {
      await p.eval('location.hash = "#/session/' + u + '/' + s + '"');
      await sleep(120);
      await p.clickText('Mulai');
      for (let k = 0; k < 8; k++) {
        const type = await p.eval('(function(){var x=Dojo.content.unit("' + u + '").sessions[' + (s - 1) + '].steps; var i=Dojo.store.state.progress["' + u + '"].stepIndex[' + s + ']; return x[i] ? x[i].type : null;})()');
        if (!type) break;
        const name = u + '-s' + s + '-' + type;
        if (!seen.has(type + u)) { seen.add(type + u); await check(name); await p.screenshot(path.join(out, name + '.png')); }
        const stepNo = await p.eval('Dojo.store.state.progress["' + u + '"].stepIndex[' + s + ']');
        try { await F.autoplay(p, new RegExp('Langkah ' + (stepNo + 2) + ' dari|Sesi ' + s + ' selesai'), 300); } catch (e) { issues.push(name + ': ' + e.message.slice(0, 200)); break; }
        if (k === 0 || type === 'write' || type === 'interview') { await check(name + '-after'); await p.screenshot(path.join(out, name + '-after.png')); }
        if (/selesai/.test(await p.text())) break;
      }
    }
  }
  for (const r of ['home', 'cards', 'progress', 'settings', 'unit/u1', 'assessment/u3']) {
    await p.eval('location.hash = "#/' + r + '"'); await sleep(150);
    await check(r); await p.screenshot(path.join(out, 'z-' + r.replace('/', '_') + '.png'));
  }
  console.log(issues.length ? issues.join('\n') : 'Tidak ada masalah tata letak terdeteksi.');
  if (p.errors.length) console.log('Galat konsol:\n' + p.errors.join('\n'));
  await b.close();
})();
