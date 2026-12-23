/* Uji logika murni di Node (tanpa browser): utilitas, Leitner, skor penempatan, penyimpanan. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const root = path.resolve(__dirname, '..');

function makeEnv(stored) {
  const mem = Object.assign({}, stored || {});
  const window = {
    localStorage: { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); }, removeItem: (k) => { delete mem[k]; } },
    addEventListener() {}, console
  };
  window.window = window;
  const ctx = vm.createContext(window);
  for (const f of ['js/core.js', 'js/storage.js', 'js/content.js', 'js/leitner.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
  }
  return { Dojo: window.Dojo, mem, ctx };
}

let n = 0;
function test(name, fn) { fn(); n++; console.log('ok   ' + name); }

test('normalize dan sameAnswer', () => {
  const { Dojo } = makeEnv();
  assert.ok(Dojo.util.sameAnswer("I'm  Dina.", 'I am Dina'));
  assert.ok(Dojo.util.sameAnswer('Nice to MEET you!', ['nice to meet you']));
  assert.ok(!Dojo.util.sameAnswer('meat', 'meet'));
  assert.strictEqual(Dojo.util.wordCount("Hi, I'm Dina. I work here."), 6);
});

test('tanggal', () => {
  const { Dojo } = makeEnv();
  assert.strictEqual(Dojo.util.addDays('2026-12-30', 3), '2027-01-02');
  assert.strictEqual(Dojo.util.daysBetween('2026-02-27', '2026-03-01'), 2);
});

test('Leitner 1/3/7 dan salah kembali ke kotak 1', () => {
  const { Dojo } = makeEnv();
  const L = Dojo.leitner;
  L.introduce('a', '2026-01-01');
  assert.deepStrictEqual([Dojo.store.state.cards.a.box, Dojo.store.state.cards.a.due], [1, '2026-01-02']);
  L.grade('a', true, '2026-01-02');
  assert.deepStrictEqual([Dojo.store.state.cards.a.box, Dojo.store.state.cards.a.due], [2, '2026-01-05']);
  L.grade('a', true, '2026-01-05');
  assert.deepStrictEqual([Dojo.store.state.cards.a.box, Dojo.store.state.cards.a.due], [3, '2026-01-12']);
  L.grade('a', true, '2026-01-12');
  assert.deepStrictEqual([Dojo.store.state.cards.a.box, Dojo.store.state.cards.a.due], [3, '2026-01-19']);
  L.grade('a', false, '2026-01-19');
  assert.deepStrictEqual([Dojo.store.state.cards.a.box, Dojo.store.state.cards.a.due], [1, '2026-01-20']);
  L.introduce('a', '2026-02-01');
  assert.strictEqual(Dojo.store.state.cards.a.box, 1, 'introduce tidak menimpa kartu lama');
});

test('streak', () => {
  const { Dojo } = makeEnv();
  Dojo.store.touchDay('2026-01-01'); Dojo.store.touchDay('2026-01-02'); Dojo.store.touchDay('2026-01-02');
  assert.strictEqual(Dojo.store.state.streak, 2);
  Dojo.store.touchDay('2026-01-05');
  assert.strictEqual(Dojo.store.state.streak, 1);
});

test('penyimpanan: data rusak, impor, ekspor', () => {
  const { Dojo, mem } = makeEnv({ 'english.v1': '{rusak' });
  assert.strictEqual(Dojo.store.persistent, false);
  assert.strictEqual(Dojo.store.state.version, 1);
  const bad = Dojo.store.importJSON('{"version":2}');
  assert.strictEqual(bad.ok, false);
  const good = Dojo.store.importJSON(JSON.stringify({ version: 1, streak: 4, settings: { rate: 1 } }));
  assert.ok(good.ok);
  assert.strictEqual(Dojo.store.state.streak, 4);
  assert.strictEqual(Dojo.store.state.settings.uiLang, 'auto', 'field bawaan tetap ada setelah impor');
  const out = JSON.parse(Dojo.store.exportJSON());
  assert.ok(out.lastExportAt);
  assert.ok(JSON.parse(mem['english.v1']).lastExportAt);
});

test('penyimpanan: localStorage melempar galat', () => {
  const window = { localStorage: { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } }, addEventListener() {} };
  window.window = window;
  const ctx = vm.createContext(window);
  for (const f of ['js/core.js', 'js/storage.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx);
  assert.strictEqual(window.Dojo.store.persistent, false);
  assert.strictEqual(window.Dojo.store.save(), false);
});

test('skor tes penempatan', () => {
  const { Dojo, ctx } = makeEnv();
  ctx.document = {};
  Dojo.ui = {};
  vm.runInContext(fs.readFileSync(path.join(root, 'js/views/placement.js'), 'utf8'), ctx);
  const qs = [];
  ['A1', 'A1', 'A1', 'A2', 'A2', 'A2', 'B1', 'B1', 'B1'].forEach((lv) => qs.push({ level: lv, answer: 0 }));
  const S = Dojo.placement.score;
  assert.strictEqual(S(qs, [0, 0, 0, 0, 0, 0, 1, 1, 1]).level, 'A2');
  assert.strictEqual(S(qs, [0, 0, 1, 0, 0, 0, 0, 0, 0]).level, null, 'A1 2/3 = 67% belum lulus');
  assert.strictEqual(S(qs, [0, 0, 0, 1, 1, 0, 0, 0, 0]).level, 'A1', 'B1 benar tapi A2 gagal tetap A1');
  assert.strictEqual(S(qs, [0, 0, 0, 0, 0, 0, 0, 0, 0]).level, 'B1');
});

test('penempatan berhenti lebih awal: level dari level di bawahnya', () => {
  const { Dojo, ctx } = makeEnv();
  ctx.document = {}; Dojo.ui = {};
  vm.runInContext(fs.readFileSync(path.join(root, 'js/views/placement.js'), 'utf8'), ctx);
  const qs = [];
  ['A1', 'A1', 'A1', 'A2', 'A2', 'A2', 'B1', 'B1', 'B1'].forEach((lv) => qs.push({ level: lv, answer: 0 }));
  const S = Dojo.placement.score;
  // A1 benar semua, A2 tiga kali "tidak tahu" (-1): berhenti di A2, level A1.
  const r = S(qs.slice(0, 6), [0, 0, 0, -1, -1, -1], 'A2');
  assert.strictEqual(r.level, 'A1');
  assert.strictEqual(r.stopLevel, 'A2');
  // "Tidak tahu" dihitung salah.
  assert.strictEqual(S(qs, [0, 0, -1, 0, 0, 0, 0, 0, 0]).level, null, 'A1 2/3 dengan satu tidak tahu belum lulus');
  // Berhenti di A1: tidak ada level.
  assert.strictEqual(S(qs.slice(0, 3), [-1, -1, -1], 'A1').level, null);
});

test('pengacakan berbenih: stabil, valid, bervariasi', () => {
  const { Dojo } = makeEnv();
  const P = Dojo.util.permutation;
  const a = P(4, 'seed#q1'), b = P(4, 'seed#q1');
  assert.strictEqual(a.join(''), b.join(''), 'benih sama harus menghasilkan urutan sama');
  assert.strictEqual(JSON.stringify(Array.from(a).sort()), '[0,1,2,3]', 'harus permutasi valid');
  const seen = new Set();
  for (let i = 0; i < 200; i++) seen.add(P(4, 's' + i + '#q1').join(''));
  assert.ok(seen.size >= 20, 'variasi urutan: ' + seen.size);
  // Posisi jawaban benar menyebar merata.
  const pos = [0, 0, 0];
  for (let i = 0; i < 3000; i++) pos[P(3, 'k' + i).indexOf(0)]++;
  pos.forEach((c) => assert.ok(c > 800 && c < 1200, 'sebaran posisi: ' + pos));
});

function loadPwa() {
  const win = { addEventListener() {}, console };
  win.window = win;
  const ctx = vm.createContext(win);
  vm.runInContext(fs.readFileSync(path.join(root, 'js/pwa.js'), 'utf8'), ctx, { filename: 'js/pwa.js' });
  return win.Dojo.pwa;
}
const loc = (protocol, hostname) => ({ protocol, hostname });
const swNav = { serviceWorker: {} };

test('PWA: SW hanya didaftarkan di https atau localhost', () => {
  const P = loadPwa();
  assert.strictEqual(P.canRegister(loc('https:', 'contoh.netlify.app'), swNav), true);
  assert.strictEqual(P.canRegister(loc('http:', 'localhost'), swNav), true);
  assert.strictEqual(P.canRegister(loc('http:', '127.0.0.1'), swNav), true);
  assert.strictEqual(P.canRegister(loc('http:', '[::1]'), swNav), true);
  assert.strictEqual(P.canRegister(loc('http:', '192.168.1.5'), swNav), false, 'http di IP jaringan tidak aman');
  assert.strictEqual(P.canRegister(loc('http:', 'contoh.com'), swNav), false);
  assert.strictEqual(P.canRegister(loc('file:', ''), swNav), false, 'file:// tidak boleh');
  assert.strictEqual(P.canRegister(loc('https:', 'contoh.com'), {}), false, 'tanpa dukungan serviceWorker');
  assert.strictEqual(P.canRegister(null, swNav), false);
});

test('PWA: init mendaftarkan service-worker.js hanya bila diizinkan', () => {
  const P = loadPwa();
  const calls = [];
  const mkEnv = (l) => {
    const head = []; 
    return {
      location: l, head,
      navigator: { serviceWorker: { controller: null, register: (u) => { calls.push(u); return { then: () => {} }; }, addEventListener() {} } },
      document: { querySelector: () => null, createElement: () => ({}), head: { appendChild: (x) => head.push(x) } }
    };
  };
  assert.strictEqual(P.init(mkEnv(loc('file:', ''))), null);
  assert.strictEqual(calls.length, 0, 'file:// tidak boleh mendaftar');
  const envFile = mkEnv(loc('file:', ''));
  P.init(envFile);
  assert.strictEqual(envFile.head.length, 0, 'file:// tidak boleh menautkan manifest');
  P.init(mkEnv(loc('http:', 'localhost')));
  assert.deepStrictEqual(Array.from(calls), ['service-worker.js']);
  const envHttps = mkEnv(loc('https:', 'contoh.app'));
  P.init(envHttps);
  assert.strictEqual(envHttps.head.length, 1, 'https menautkan manifest');
  assert.strictEqual(envHttps.head[0].href, 'manifest.json');
});

test('PWA: pesan versi baru hanya bila ada worker menunggu dan sudah dikendalikan', () => {
  const P = loadPwa();
  assert.strictEqual(P.shouldPrompt({ waiting: {} }, {}), true);
  assert.strictEqual(P.shouldPrompt({ waiting: {} }, null), false, 'pemasangan pertama tidak perlu pesan');
  assert.strictEqual(P.shouldPrompt({ waiting: null }, {}), false);
  assert.strictEqual(P.shouldPrompt(null, {}), false);
});

function loadPrefs(stored) {
  const mem = Object.assign({}, stored || {});
  const win = { localStorage: { getItem: (k) => (k in mem ? mem[k] : null), setItem: (k, v) => { mem[k] = String(v); } }, console };
  win.window = win;
  vm.runInContext(fs.readFileSync(path.join(root, 'js/prefs.js'), 'utf8'), vm.createContext(win), { filename: 'js/prefs.js' });
  return { P: win.DojoPrefs, mem };
}

test('preferensi tampilan: bawaan terang, nilai rusak ditolak, kunci terpisah', () => {
  const { P, mem } = loadPrefs();
  assert.strictEqual(P.get().theme, 'light', 'tema bawaan harus terang');
  assert.strictEqual(P.get().motion, 'system');
  assert.strictEqual(P.get().goalMin, 20);
  const bad = P.sanitize({ theme: 'neon', text: 'raksasa', goalMin: 7, density: 'compact' });
  assert.strictEqual(bad.theme, 'light'); assert.strictEqual(bad.text, 'normal'); assert.strictEqual(bad.goalMin, 20); assert.strictEqual(bad.density, 'compact');
  P.set('theme', 'dark'); P.set('goalMin', 30);
  assert.strictEqual(P.KEY, 'english.ui.v1');
  assert.deepStrictEqual(Object.keys(mem), ['english.ui.v1'], 'hanya kunci english.ui.v1 yang ditulis');
  assert.strictEqual(JSON.parse(mem['english.ui.v1']).theme, 'dark');
  const again = loadPrefs(mem);
  assert.strictEqual(again.P.get().theme, 'dark'); assert.strictEqual(again.P.get().goalMin, 30);
  assert.strictEqual(loadPrefs({ 'english.ui.v1': '{rusak' }).P.get().theme, 'light', 'JSON rusak jatuh ke bawaan');
});

test('preferensi tampilan: tema sistem mengikuti prefers-color-scheme', () => {
  const { P } = loadPrefs();
  assert.strictEqual(P.resolveTheme({ theme: 'system' }, true), 'dark');
  assert.strictEqual(P.resolveTheme({ theme: 'system' }, false), 'light');
  assert.strictEqual(P.resolveTheme({ theme: 'light' }, true), 'light', 'pilihan eksplisit dihormati');
  assert.strictEqual(P.resolveTheme({ theme: 'dark' }, false), 'dark');
});

console.log(n + ' uji lolos');
