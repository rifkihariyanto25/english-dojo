/*
 * Uji dashboard (Beranda) di 360, 768, 1024, 1440 px, tema terang dan gelap, data terisi dan kosong:
 * tanpa scroll horizontal, tombol utama terjangkau dan tidak tertutup, target sentuh 44 px, teks isi minimal 16 px,
 * jumlah kotak, satu-satunya gradasi, galat Console, lalu pengaturan kenyamanan dan kunci penyimpanan terpisah.
 * Pakai: node tools/dash-test.js [urlDasar]
 */
'use strict';
const path = require('path');
const { launch, sleep } = require('./cdp');

const base = process.argv[2] || 'file://' + path.resolve(__dirname, '../index.html');
const SEED = require('fs').readFileSync(path.join(__dirname, 'shots.js'), 'utf8').split('const SEED = `')[1].split('`;')[0];
const WIDTHS = [360, 768, 1024, 1440];
const results = [];
function check(name, ok, detail) { results.push(ok); console.log((ok ? 'ok   ' : 'FAIL ') + name + (ok ? '' : ' :: ' + detail)); }

const REACH = `(function(sel){var e=document.querySelector(sel); if(!e) return 'tidak ada'; e.scrollIntoView({block:'center'});
  var r=e.getBoundingClientRect(); if(r.width<1||r.height<1) return 'tidak terlihat';
  var t=document.elementFromPoint(r.left+r.width/2, r.top+r.height/2); return (t===e||e.contains(t))?'ok':'tertutup oleh '+(t&&(t.className||t.tagName));})`;

const AUDIT = `(function(){
  var out = {};
  out.overflow = document.documentElement.scrollWidth - window.innerWidth;
  out.tiles = document.querySelectorAll('.dash > section').length;
  var small = [];
  document.querySelectorAll('.dash a, .dash button, .dash select, .tabbar a, .sidebar a, .sidebar button, .topbar a').forEach(function (e) {
    var r = e.getBoundingClientRect(); var cs = getComputedStyle(e);
    if (r.width < 1 || cs.visibility === 'hidden') return;
    if (r.height < 43.5) small.push((e.className || e.tagName) + ' ' + Math.round(r.height));
  });
  out.small = small;
  var tiny = [];
  var ok = /(^|\\s)(xaxis|bars-x|chip-tag|ring-sub|heat-legend|tip|nav-item|nav-label|plot-ymax|badge)(\\s|$)/;
  document.querySelectorAll('.dash *').forEach(function (e) {
    if (!e.childNodes.length || ![].some.call(e.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })) return;
    var cs = getComputedStyle(e); if (cs.display === 'none') return;
    var par = e; var allowed = false; while (par && par !== document.body) { if (ok.test(par.className && par.className.baseVal === undefined ? par.className : '')) { allowed = true; break; } par = par.parentElement; }
    if (!allowed && parseFloat(cs.fontSize) < 15.99 && !e.closest('.visually-hidden')) tiny.push((e.className || e.tagName) + ' ' + cs.fontSize);
  });
  out.tiny = tiny.slice(0, 5);
  var grads = 0;
  document.querySelectorAll('body *').forEach(function (e) { if (/gradient/.test(getComputedStyle(e).backgroundImage)) grads++; });
  out.gradients = grads;
  out.bodyFont = getComputedStyle(document.body).fontSize;
  return JSON.stringify(out);
})()`;

(async () => {
  const b = await launch();
  const p = b.page;
  try {
    for (const theme of ['light', 'dark']) {
      for (const w of WIDTHS) {
        for (const kind of ['isi', 'kosong']) {
          const tag = `${w}px ${theme === 'light' ? 'terang' : 'gelap'} ${kind}`;
          await p.viewport(w, 900, w < 600);
          await p.goto(base + '#/home');
          await p.eval('Dojo.store.reset(); localStorage.setItem("english.ui.v1", JSON.stringify({theme:' + JSON.stringify(theme) + '}))');
          if (kind === 'isi') await p.eval(SEED);
          await p.reload();
          await sleep(400);
          check(tag + ': tema terpasang', (await p.eval('document.documentElement.getAttribute("data-theme")')) === theme, 'tema salah');
          const a = JSON.parse(await p.eval(AUDIT));
          check(tag + ': tanpa scroll horizontal', a.overflow <= 0, 'lebih ' + a.overflow + 'px');
          check(tag + ': jumlah kotak 6 sampai 9', a.tiles >= 6 && a.tiles <= 9, 'kotak=' + a.tiles);
          check(tag + ': target sentuh minimal 44 px', a.small.length === 0, a.small.join('; '));
          check(tag + ': teks isi minimal 16 px', a.tiny.length === 0 && parseFloat(a.bodyFont) >= 16, a.tiny.join('; ') + ' body=' + a.bodyFont);
          check(tag + ': gradasi hanya di tombol aksi utama', a.gradients === 1, 'gradasi=' + a.gradients);
          const sels = ['#next-btn', '.t-short .shortcut:nth-child(1)', '.t-short .shortcut:nth-child(2)', '.t-short .shortcut:last-child'];
          sels.push(w >= 1024 ? '.sidebar [data-nav=settings]' : '.tabbar [data-nav=settings]');
          sels.push(w >= 1024 ? '.sidebar [data-nav=cards]' : '.tabbar [data-nav=progress]');
          if (w >= 1024) sels.push('#nav-collapse');
          if (kind === 'isi') sels.push('.t-due .btn-primary', '.t-next .row-item a');
          for (const s of sels) {
            const r = await p.eval(REACH + '(' + JSON.stringify(s) + ')');
            check(tag + ': terjangkau ' + s, r === 'ok', r);
          }
          const nav = await p.eval('[].filter.call(document.querySelectorAll("nav"), function(n){return n.getClientRects().length > 0;}).length');
          check(tag + ': tepat satu menu utama tampil', nav === 1, 'nav tampil=' + nav);
          check(tag + ': satu h1 dan landmark main', (await p.eval('document.querySelectorAll("h1").length === 1 && !!document.querySelector("main#main")')), 'heading/landmark');
          if (kind === 'isi') {
            check(tag + ': grafik punya padanan teks', await p.eval('document.querySelectorAll(".dash [role=img][aria-label]").length >= 5 && document.querySelectorAll(".dash .visually-hidden table").length >= 3'), 'padanan teks kurang');
          } else {
            check(tag + ': pemain baru melihat ajakan memulai', /Mulai tes/.test(await p.eval('document.getElementById("next-btn").textContent')) && /Belum ada aktivitas/.test(await p.text()), 'keadaan kosong');
          }
          check(tag + ': tanpa galat Console', p.errors.length === 0, p.errors.join(' | '));
          p.errors.length = 0;
        }
      }
    }

    /* Tooltip grafik: ketuk batang menampilkan teks. */
    await p.viewport(1024, 900, false);
    await p.goto(base + '#/home');
    await p.eval('Dojo.store.reset()'); await p.eval(SEED); await p.reload(); await sleep(300);
    await p.eval('document.querySelector(".bar-col.is-today").click()');
    check('tooltip batang muncul saat diketuk', await p.eval('(function(){var t=document.querySelector(".bars").parentNode.querySelector(".tip"); return !t.hidden && /Hari ini: \\d+ menit/.test(t.textContent);})()'), 'tooltip tidak muncul');
    await p.eval('document.querySelector(".plot-hits .hit:last-child").click()');
    check('tooltip grafik area muncul', await p.eval('(function(){var t=document.querySelector(".plot").parentNode.querySelector(".tip"); return !t.hidden && /menit/.test(t.textContent);})()'), 'tooltip area');

    /* Pengaturan kenyamanan */
    await p.eval('location.hash = "#/settings"'); await sleep(200);
    const before = await p.eval('localStorage.getItem("english.v1")');
    await p.eval('document.querySelector("#ui-theme input[value=dark]").click()'); await sleep(50);
    check('pengaturan: tema gelap diterapkan', (await p.eval('document.documentElement.getAttribute("data-theme")')) === 'dark', 'tema');
    await p.eval('document.querySelector("#ui-text input[value=large]").click()'); await sleep(50);
    check('pengaturan: teks besar memperbesar huruf', (await p.eval('parseFloat(getComputedStyle(document.documentElement).fontSize)')) > 17, 'ukuran tidak berubah');
    await p.eval('document.querySelector("#ui-density input[value=compact]").click()'); await sleep(50);
    check('pengaturan: kepadatan ringkas', (await p.eval('document.documentElement.getAttribute("data-density")')) === 'compact', 'kepadatan');
    await p.eval('document.querySelector("#ui-motion input[value=reduce]").click()'); await sleep(50);
    await p.eval('var g=document.getElementById("set-goal"); g.value="30"; g.dispatchEvent(new Event("change"))');
    const ui = JSON.parse(await p.eval('localStorage.getItem("english.ui.v1")'));
    check('pengaturan: tersimpan di kunci english.ui.v1', ui.theme === 'dark' && ui.text === 'large' && ui.density === 'compact' && ui.motion === 'reduce' && ui.goalMin === 30, JSON.stringify(ui));
    check('pengaturan: english.v1 tidak tersentuh', !/"theme"|goalMin/.test(await p.eval('localStorage.getItem("english.v1")')), 'bocor ke english.v1');
    await p.reload(); await sleep(300);
    check('pengaturan: bertahan setelah muat ulang', (await p.eval('document.documentElement.getAttribute("data-theme") + "|" + document.documentElement.getAttribute("data-text") + "|" + document.documentElement.getAttribute("data-motion")')) === 'dark|large|reduce', 'tidak bertahan');
    await p.eval('location.hash = "#/home"'); await sleep(300);
    check('target harian 30 menit dipakai di cincin', /30/.test(await p.eval('document.querySelector(".goal .ring").getAttribute("aria-label")')), await p.eval('document.querySelector(".goal .ring").getAttribute("aria-label")'));
    await p.viewport(1280, 900, false);
    await p.eval('document.getElementById("nav-collapse").click()'); await sleep(100);
    check('menu samping bisa dilipat', (await p.eval('document.documentElement.getAttribute("data-nav")')) === 'collapsed' && (await p.eval('document.getElementById("nav-collapse").getAttribute("aria-expanded")')) === 'false', 'tidak terlipat');
    check('tanpa galat Console (pengaturan)', p.errors.length === 0, p.errors.join(' | '));
    void before;
  } catch (e) {
    check('uji berjalan tanpa pengecualian', false, e.stack || e.message);
  } finally {
    await b.close();
  }
  const bad = results.filter((x) => !x).length;
  console.log(results.length - bad + ' lolos, ' + bad + ' gagal');
  process.exit(bad ? 1 : 0);
})();
