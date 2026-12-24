/* Uji alur di Chrome headless. Pakai: node tools/flows.js [baseUrl] [namaAlur...] */
'use strict';
const path = require('path');
const { launch, sleep } = require('./cdp');

const root = path.resolve(__dirname, '..');
const args = process.argv.slice(2);
const base = (args[0] && /^(file|http)/.test(args[0]) ? args.shift() : 'file://' + path.join(root, 'index.html')).split('#')[0];
const only = args;

const flows = {};

/* Mulai dari localStorage kosong (atau berisi data tertentu) dan muat ulang halaman. */
async function fresh(p, hash, data) {
  await p.goto(base + '#/about');
  await p.eval('if (window.Dojo) Dojo.store.save = function () { return true; }');
  await p.eval(data ? 'localStorage.setItem("english.v1", ' + JSON.stringify(typeof data === 'string' ? data : JSON.stringify(data)) + ')' : 'localStorage.clear()');
  await p.eval('location.hash = ' + JSON.stringify(hash || '#/home'));
  await p.reload();
}

flows.placement = async (p) => {
  await fresh(p, '#/placement');
  await p.clickText('Mulai');
  const n = await p.eval('Dojo.content.placement.questions.length');
  let asked = 0;
  for (let i = 0; i < n; i++) {
    if (/Hasil tes penempatan/.test(await p.text())) break;
    // Jawab benar untuk soal A1 dan A2, "tidak tahu" untuk B1.
    const lvl = await p.eval(`Dojo.content.placement.questions[${i}].level`);
    const ans = await p.eval(`Dojo.content.placement.questions[${i}].answer`);
    if (lvl === 'B1') await p.click('.dontknow');
    else await p.click(`.option[data-i="${ans}"]`);
    asked++;
    await p.clickText('Lanjut');
  }
  const txt = await p.text();
  if (!/Hasil tes penempatan/.test(txt)) throw new Error('tidak ada layar hasil');
  const st = await p.eval('JSON.parse(localStorage.getItem("english.v1")).level');
  if (st.placement !== 'A2') throw new Error('level seharusnya A2, didapat ' + st.placement);
  if (asked !== 15 || st.placementScore.stoppedAt !== 'B1') throw new Error('tes harus berhenti setelah 3 "tidak tahu" di B1 (soal ke-15), asked=' + asked + ' stoppedAt=' + st.placementScore.stoppedAt);
  if (!/dihentikan lebih awal/.test(txt)) throw new Error('pesan berhenti lebih awal tidak tampil');
};

flows.placementDontKnowMix = async (p) => {
  // "Tidak tahu" yang tidak berturut-turut tidak menghentikan tes; dihitung salah.
  await fresh(p, '#/placement');
  await p.clickText('Mulai');
  const n = await p.eval('Dojo.content.placement.questions.length');
  for (let i = 0; i < n; i++) {
    if (/Hasil tes penempatan/.test(await p.text())) break;
    if (i % 3 === 2) await p.click('.dontknow'); else await p.eval('document.querySelector(".option").click()');
    await p.clickText('Lanjut');
  }
  const sc = await p.eval('JSON.parse(localStorage.getItem("english.v1")).level.placementScore');
  if (sc.total !== n || sc.stoppedAt) throw new Error('tes harus berjalan sampai selesai, total=' + sc.total);
};

flows.placementStopAtA1 = async (p) => {
  await fresh(p, '#/placement');
  await p.clickText('Mulai');
  for (let i = 0; i < 3; i++) { await p.click('.dontknow'); await p.clickText('Lanjut'); }
  const txt = await p.text();
  const st = await p.eval('JSON.parse(localStorage.getItem("english.v1")).level');
  if (!/Hasil tes penempatan/.test(txt) || st.placement !== 'A1' || st.placementScore.stoppedAt !== 'A1') throw new Error('berhenti di A1 gagal: ' + JSON.stringify(st));
  if (/salah|Belum tepat/i.test(txt.split('Lihat jawaban')[0])) throw new Error('pesan tidak boleh menghakimi');
};

flows.shuffleStable = async (p) => {
  await fresh(p, '#/about');
  await fixture(p);
  await p.eval('location.hash = "#/assessment/tx"');
  await sleep(150);
  await p.clickText('Mulai');
  const order = () => p.eval('[].map.call(document.querySelectorAll(".option"), function(b){return b.getAttribute("data-i");}).join("")');
  const a = await order();
  await p.eval('Dojo.refresh()');
  await sleep(100);
  await p.clickText('Mulai');
  // Render ulang pada hash yang sama tidak memulai percobaan baru, tetapi tombol Mulai memulai percobaan baru: urutan boleh berbeda.
  // Yang dijamin: urutan sama selama satu percobaan.
  const seed1 = await p.eval('Dojo.attempt.seed');
  await p.eval('Dojo.refresh()');
  const seed2 = await p.eval('Dojo.attempt.seed');
  if (seed1 !== seed2) throw new Error('render ulang pada hash yang sama tidak boleh mengganti benih');
  // Urutan stabil: render ulang soal yang sama di percobaan yang sama menghasilkan urutan yang sama.
  const same = await p.eval(`(function(){
    var item = { q: 'Q?', options: ['a','b','c','d'], answer: 2, explain: 'x' };
    function o(){ var w = Dojo.ui.mcq(item); return [].map.call(w.querySelectorAll('.option'), function(b){return b.getAttribute('data-i');}).join(''); }
    return o() === o() && o() === o();
  })()`);
  if (!same) throw new Error('urutan opsi berubah antar render dalam satu percobaan');
  const ordersAcross = await p.eval(`(function(){
    var item = { q: 'Q?', options: ['a','b','c','d'], answer: 2, explain: 'x' }, seen = {};
    for (var i = 0; i < 30; i++) { Dojo.newAttempt(); var w = Dojo.ui.mcq(item); seen[[].map.call(w.querySelectorAll('.option'), function(b){return b.getAttribute('data-i');}).join('')] = 1; }
    return Object.keys(seen).length;
  })()`);
  if (ordersAcross < 5) throw new Error('pengacakan kurang bervariasi antar percobaan: ' + ordersAcross);
  void a;
};

flows.skipPlacement = async (p) => {
  await fresh(p, '#/home');
  await p.clickText('Lewati, mulai dari Unit 1');
  await sleep(100);
  const hero = await p.eval('document.querySelector(".hero").getAttribute("data-hero")');
  const href = await p.eval('document.getElementById("next-btn").getAttribute("href")');
  if (hero !== 'session' || href !== '#/session/u1/1') throw new Error('lewati gagal: ' + hero + ' ' + href);
  if (!/Langkah berikutnya/.test(await p.text())) throw new Error('kartu Langkah berikutnya tidak tampil setelah lewati');
  await p.reload();
  if ((await p.eval('document.querySelector(".hero").getAttribute("data-hero")')) !== 'session') throw new Error('pilihan lewati tidak bertahan setelah muat ulang');
};

flows.newPlayerCard = async (p) => {
  await fresh(p, '#/home');
  const txt = await p.text();
  if (!/Mulai dengan tes penempatan \(sekitar 10 menit\)/.test(txt)) throw new Error('kartu tes tidak tampil untuk pemain baru: ' + txt.slice(0, 200));
  if ((await p.eval('document.querySelector(".hero").getAttribute("data-hero")')) !== 'placement') throw new Error('hero bukan placement');
  if (!(await p.eval('!!document.getElementById("skip-placement") && document.getElementById("next-btn").textContent === "Mulai tes"'))) throw new Error('tombol utama atau tombol lewati tidak ada');
  const heroTxt = await p.eval('document.querySelector(".hero").innerText');
  if (/Unit 1: Memperkenalkan diri di kantor . Sesi 1/.test(heroTxt)) throw new Error('kartu utama tidak boleh langsung Unit 1 Sesi 1');
  // Pemain yang hanya membuka sesi (belum ada sesi selesai) tetap dianggap baru.
  await p.eval('location.hash = "#/session/u1/1"'); await sleep(100);
  await p.clickText('Mulai'); await sleep(100);
  await p.eval('location.hash = "#/home"'); await sleep(150);
  if ((await p.eval('document.querySelector(".hero").getAttribute("data-hero")')) !== 'placement') throw new Error('membuka sesi tanpa menyelesaikannya tidak boleh menghilangkan kartu tes');
  // Kerjakan tes dari kartu.
  await p.click('#next-btn'); await sleep(150);
  if (!/Tes penempatan/.test(await p.text())) throw new Error('tombol utama tidak membuka tes');
  await p.clickText('Mulai');
  const n = await p.eval('Dojo.content.placement.questions.length');
  for (let i = 0; i < n; i++) {
    if (/Hasil tes penempatan/.test(await p.text())) break;
    const ans = await p.eval(`Dojo.content.placement.questions[${i}].answer`);
    await p.click(`.option[data-i="${ans}"]`);
    await p.clickText('Lanjut');
  }
  if (!/Hasil tes penempatan/.test(await p.text())) throw new Error('tes tidak selesai');
  await p.eval('location.hash = "#/home"'); await sleep(150);
  const hero = await p.eval('document.querySelector(".hero").getAttribute("data-hero")');
  if (hero === 'placement' || !/Langkah berikutnya/.test(await p.text())) throw new Error('setelah tes, kartu harus Langkah berikutnya: ' + hero);
};

flows.retestLinks = async (p) => {
  const data = { version: 1, level: { placement: 'A2', current: 'A2', placedAt: '2026-12-01T00:00:00Z', placementScore: { correct: 14, total: 18 } } };
  for (const route of ['#/progress', '#/settings']) {
    await fresh(p, route, data);
    if (!(await p.eval('!!document.querySelector("[data-retest=open]")'))) throw new Error('tautan ulangi tes tidak ada di ' + route);
    if (!(await p.eval('document.querySelector(".inline-confirm").hidden'))) throw new Error('konfirmasi harus tersembunyi sebelum diklik');
    await p.click('[data-retest=open]');
    const msg = await p.eval('document.querySelector(".inline-confirm").hidden ? "" : document.querySelector(".inline-confirm").innerText');
    if (!/akan diganti/.test(msg) || !/level A2/.test(msg)) throw new Error('konfirmasi di tempat tidak tampil di ' + route + ': ' + msg);
    await p.clickText('Batal', '.inline-confirm button');
    if (!(await p.eval('document.querySelector(".inline-confirm").hidden && !document.querySelector("[data-retest=open]").hidden'))) throw new Error('Batal harus menutup konfirmasi di ' + route);
    await p.click('[data-retest=open]');
    await p.click('[data-retest=confirm]'); await sleep(150);
    if (!/Tes penempatan/.test(await p.text()) || !/#\/placement$/.test(await p.eval('location.hash'))) throw new Error('konfirmasi tidak membuka tes di ' + route);
  }
  // Tes ditinggalkan: hasil lama tetap. Diselesaikan: hasil lama diganti.
  const keep = await p.eval('JSON.parse(localStorage.getItem("english.v1")).level.placement');
  if (keep !== 'A2') throw new Error('hasil lama harus tetap bila tes ditinggalkan');
  await p.clickText('Mulai');
  const n = await p.eval('Dojo.content.placement.questions.length');
  for (let i = 0; i < n; i++) {
    if (/Hasil tes penempatan/.test(await p.text())) break;
    await p.click('.dontknow'); await p.clickText('Lanjut');
  }
  const now = await p.eval('JSON.parse(localStorage.getItem("english.v1")).level.placement');
  if (now !== 'A1') throw new Error('hasil lama harus diganti setelah tes selesai, didapat ' + now);
  // Tanpa hasil lama: tautan langsung ke tes.
  await fresh(p, '#/progress');
  if (!(await p.eval('!!document.querySelector("[data-retest=start]")'))) throw new Error('tanpa hasil lama harus ada tautan Kerjakan tes penempatan');
};

flows.corruptStorage = async (p) => {
  await fresh(p, '#/home', '{rusak');
  const txt = await p.text();
  if (!txt.trim()) throw new Error('beranda kosong saat data rusak');
};

/* Muat unit uji ke halaman yang sedang terbuka. */
async function fixture(p) {
  const code = require('fs').readFileSync(path.join(__dirname, 'fixture.js'), 'utf8');
  await p.eval(code);
}

/*
 * Kerjakan layar apa pun yang sedang tampil dengan jawaban sembarang, sampai teks `until` muncul.
 * Opsi pertama dipilih, isian diisi "x", kata disusun sesuai urutan bank.
 */
async function autoplay(p, until, max = 200) {
  const trail = [];
  for (let i = 0; i < max; i++) {
    const txt = await p.text();
    if (until.test(txt)) return i;
    const acted = await p.eval(`(function(){
      function vis(e){ return e && !e.disabled && !e.hidden && e.offsetParent !== null; }
      var nb = document.getElementById('next-btn');
      if (vis(nb) && nb.tagName === 'BUTTON') { nb.click(); return 'next'; }
      var btns = [].slice.call(document.querySelectorAll('#main button')).filter(vis);
      var wt = document.getElementById('write-text');
      if (vis(wt) && !wt.value.trim()) { wt.value = 'Hi everyone, my name is Test. I am a developer on the team and I work on the app every day.'; wt.dispatchEvent(new Event('input', {bubbles:true})); return 'write'; }
      var dict = [].slice.call(document.querySelectorAll('#main .dict-input')).filter(function(e){ return vis(e) && !e.readOnly && !e.value; })[0];
      if (dict) { dict.value = 'test sentence'; return 'dict'; }
      var gaps = [].slice.call(document.querySelectorAll('#main .gap-input')).filter(function(e){ return !e.readOnly && !e.value; });
      if (gaps.length) { gaps.forEach(function(g){ g.value = 'x'; }); return 'gap'; }
      var named = ['Mulai', 'Lanjutkan dari', 'Kartu berikutnya', 'Mulai kuis', 'Soal berikutnya', 'Kalimat berikutnya', 'Ronde berikutnya', 'Selesai lebih cepat', 'Saya siap', 'Selesai', 'Saya sudah mencoba', 'Tahap berikutnya', 'Buka model', 'Saya sudah selesai', 'Lihat hasil'];
      for (var k = 0; k < named.length; k++) {
        var b = btns.filter(function(x){ return x.textContent.trim().indexOf(named[k]) === 0; })[0];
        if (b) { b.click(); return named[k]; }
      }
      var opt = [].slice.call(document.querySelectorAll('#main .option')).filter(vis)[0];
      if (opt) { opt.click(); return 'option'; }
      var inp = [].slice.call(document.querySelectorAll('#main input.text-input')).filter(function(e){ return vis(e) && !e.readOnly; })[0];
      if (inp) { inp.value = 'x'; var c = inp.parentNode.querySelector('button'); c.click(); return 'type'; }
      var w = document.querySelector('#main .order-bank .word');
      if (w) { w.click(); return 'word'; }
      var chk = btns.filter(function(x){ return x.textContent.trim() === 'Periksa'; })[0];
      if (chk) { chk.click(); return 'check'; }
      var skip = btns.filter(function(x){ return /Lewati langkah/.test(x.textContent); })[0];
      if (skip) { skip.click(); return 'skip'; }
      return '';
    })()`);
    if (!acted) throw new Error('macet di layar: ' + (await p.text()).slice(0, 300));
    trail.push(acted);
    await sleep(60);
  }
  throw new Error('autoplay melebihi batas langkah. Aksi terakhir: ' + trail.slice(-12).join(',') + ' | ' + (await p.text()).slice(0, 400));
}

flows.sessionFixture = async (p) => {
  await fresh(p, '#/about');
  await fixture(p);
  await p.eval('location.hash = "#/session/tx/1"');
  await sleep(200);
  await autoplay(p, /Sesi 1 selesai/);
  const st = await p.eval('JSON.parse(localStorage.getItem("english.v1"))');
  if (!st.progress.tx || st.progress.tx.sessionsDone[0] !== 1) throw new Error('sesi tidak tercatat selesai');
  if (Object.keys(st.cards).length !== 3) throw new Error('kartu tidak dikenalkan: ' + Object.keys(st.cards).length);
  if (st.cards['tx-1'].box !== 1) throw new Error('kartu baru harus di kotak 1');
};

flows.listening = async (p) => {
  await fresh(p, '#/about');
  await fixture(p);
  await p.eval('location.hash = "#/session/tx/2"');
  await sleep(150);
  await p.clickText('Mulai');
  const locked = await p.eval('document.querySelector(".transcript").dataset.locked');
  if (locked !== '1') throw new Error('transkrip harus terkunci sebelum menjawab');
  await p.click('.option');
  if ((await p.eval('document.querySelector(".transcript").dataset.locked')) !== '0') throw new Error('transkrip tidak terbuka setelah menjawab');
  await p.click('#next-btn');
  await p.type('.dict-input', 'I am on the QA team');
  await p.clickText('Periksa');
  const t1 = await p.text();
  if (!/Benar/.test(t1)) throw new Error('dikte dengan bentuk panjang harus benar: ' + t1.slice(0, 300));
  await p.clickText('Kalimat berikutnya');
  await p.type('.dict-input', 'see you');
  await p.clickText('Periksa');
  if (!(await p.eval('document.querySelectorAll(".w-miss").length === 1'))) throw new Error('kata yang hilang harus ditandai');
  await p.clickText('Selesai');
  await p.click('#next-btn');
  await p.eval('var i=document.querySelectorAll(".gap-input"); i[0].value="ana"; i[1].value="at home";');
  await p.clickText('Periksa');
  if (!(await p.eval('document.querySelectorAll(".gap-input.is-ok").length === 2'))) throw new Error('jawaban rumpang alternatif harus diterima');
  await p.click('#next-btn');
  await sleep(100);
  if (!/Sesi 2 selesai/.test(await p.text())) throw new Error('sesi 2 tidak selesai');
};

flows.writeSpeak = async (p) => {
  await fresh(p, '#/about');
  await fixture(p);
  await p.eval('location.hash = "#/session/tx/3"');
  await sleep(150);
  await p.clickText('Mulai');
  if (!(await p.eval('document.querySelector(".after-write button").disabled'))) throw new Error('tombol coba harus nonaktif sebelum menulis');
  await p.clickText('Hi team,', '.chip');
  await p.type('#write-text', 'Hi team, I am Ana. I am new on the QA team. Thanks, Ana');
  if (!/kata/.test(await p.eval('document.getElementById("wc").textContent'))) throw new Error('penghitung kata tidak jalan');
  await p.clickText('Saya sudah mencoba');
  await p.eval('document.querySelector(".check-row input").click()');
  await p.clickText('Salin untuk dikoreksi');
  await sleep(300);
  const prompt = await p.eval('document.querySelector(".prompt-out").value');
  if (!/Tulisan saya:/.test(prompt) || !/QA team/.test(prompt) || !/Ada salam\. \(sudah\)/.test(prompt)) throw new Error('permintaan koreksi tidak lengkap: ' + prompt);
  await p.clickText('Buka model jawaban');
  const saved = await p.eval('Dojo.store.state.writing["tx:w1"].text');
  if (!/QA team/.test(saved)) throw new Error('draf tidak tersimpan');
  await p.click('#next-btn');
  // shadowing: 4 tahap
  for (let i = 0; i < 3; i++) await p.clickText('Tahap berikutnya');
  const shadowTxt = await p.text();
  if (!/Rekam dan bandingkan/.test(shadowTxt)) throw new Error('tahap 4 shadowing tidak muncul');
  await p.click('#next-btn');
  // wawancara dengan waktu singkat dari fixture
  await p.clickText('Mulai simulasi');
  await p.waitFor('/Nilai jawabanmu/.test(document.getElementById("main").innerText)', 8000);
  await p.clickText('Buka model jawaban');
  await p.click('#next-btn');
  // 4/3/2
  for (let r = 0; r < 3; r++) {
    await p.clickText('Mulai bicara');
    await p.waitFor('[].some.call(document.querySelectorAll("#main button"), function(b){return /Ronde berikutnya|^Selesai$/.test(b.textContent.trim());})', 6000);
    await p.clickText(r < 2 ? 'Ronde berikutnya' : 'Selesai');
  }
  await p.click('#next-btn');
  await p.clickText('Mulai membaca');
  await p.clickText('Selesai membaca');
  if (!/kata per menit/.test(await p.text())) throw new Error('kecepatan baca tidak muncul');
  await p.click('.option');
  await p.click('#next-btn');
  await sleep(100);
  if (!/Sesi 3 selesai/.test(await p.text())) throw new Error('sesi 3 tidak selesai');
};

flows.noMic = async (p) => {
  await fresh(p, '#/about', { version: 1, settings: { micEnabled: false } });
  await fixture(p);
  await p.eval('location.hash = "#/session/tx/3"');
  await sleep(150);
  await p.clickText('Mulai');
  await p.clickText('Lewati langkah');
  for (let i = 0; i < 3; i++) await p.clickText('Tahap berikutnya');
  if (!/Mode tanpa mikrofon/.test(await p.text())) throw new Error('mode tanpa mikrofon tidak tampil');
  if (await p.eval('document.querySelectorAll(".btn-record").length')) throw new Error('tombol rekam tidak boleh muncul');
  await p.click('#next-btn');
  await p.clickText('Mulai simulasi');
  await p.waitFor('/Nilai jawabanmu/.test(document.getElementById("main").innerText)', 8000);
};

flows.assessment = async (p) => {
  await fresh(p, '#/about');
  await fixture(p);
  await p.eval('location.hash = "#/assessment/tx"');
  await sleep(150);
  await p.clickText('Mulai');
  await p.click('.option[data-i="0"]'); await p.click('#next-btn');
  await p.click('.option[data-i="0"]'); await p.click('#next-btn');
  await p.type('.text-input', 'deploy'); await p.clickText('Periksa'); await p.click('#next-btn');
  await p.clickText('Bisa sendiri', '.seg-btn');
  await p.click('#next-btn');
  await sleep(100);
  const txt = await p.text();
  if (!/Lulus penilaian unit/.test(txt)) throw new Error('harus lulus: ' + txt.slice(0, 200));
  const st = await p.eval('Dojo.store.state');
  if (!st.progress.tx.assessment.passedAt || st.cando['tx-c1'] !== 2) throw new Error('hasil penilaian tidak tersimpan');
  await p.eval('location.hash = "#/progress"');
  await sleep(100);
  if (!/persen benar/.test(await p.text())) throw new Error('halaman kemajuan tidak menampilkan skor');
};

flows.exportImport = async (p) => {
  await fresh(p, '#/settings', { version: 1, streak: 3, lastActiveDay: '2099-01-01', cards: {} });
  const json = await p.eval('Dojo.store.exportJSON()');
  if (JSON.parse(json).streak !== 3) throw new Error('ekspor tidak memuat data');
  const res = await p.eval('JSON.stringify(Dojo.store.importJSON(' + JSON.stringify(JSON.stringify({ version: 1, streak: 9 })) + '))');
  if (!JSON.parse(res).ok || (await p.eval('Dojo.store.state.streak')) !== 9) throw new Error('impor gagal');
  const bad = await p.eval('Dojo.store.importJSON("bukan json").ok');
  if (bad) throw new Error('impor rusak seharusnya ditolak');
  await p.eval('Dojo.refresh()');
  await p.clickText('Ekspor data');
  await p.clickText('Hapus semua data');
  await p.clickText('Ya, hapus semua data');
  await sleep(100);
  if ((await p.eval('Dojo.store.state.streak')) !== 0) throw new Error('hapus data gagal');
};

flows.languageToggle = async (p) => {
  await fresh(p, '#/home', { version: 1, settings: { uiLang: 'en' } });
  const nav = await p.eval('document.querySelector("[data-nav=home]").textContent');
  if (nav !== 'Home') throw new Error('mode Inggris tidak berlaku: ' + nav);
  await fresh(p, '#/home', { version: 1, level: { current: 'B1' } });
  const nav2 = await p.eval('document.querySelector("[data-nav=home]").textContent + "|" + Dojo.t("i.tryfirst")');
  if (!/^Home\|Coba dulu/.test(nav2)) throw new Error('mode campuran otomatis B1 salah: ' + nav2);
};

flows.exportBanner = async (p) => {
  await fresh(p, '#/home', { version: 1, createdAt: '2020-01-01T00:00:00Z', level: { placement: 'A1' } });
  if (!/Simpan cadangan/.test(await p.text())) throw new Error('banner ekspor tidak muncul');
  await p.clickText('Nanti saja');
  await p.eval('Dojo.refresh()');
  if (/Simpan cadangan/.test(await p.text())) throw new Error('banner harus tersembunyi setelah ditunda');
};

/* Kerjakan semua sesi dan penilaian dari konten asli dengan jawaban sembarang. */
flows.realContent = async (p) => {
  await fresh(p, '#/home');
  const units = await p.eval('Dojo.content.units.map(function(u){ return [u.id, u.sessions.length]; })');
  for (const [id, n] of units) {
    for (let s = 1; s <= n; s++) {
      await p.eval('location.hash = "#/session/' + id + '/' + s + '"');
      await sleep(120);
      await autoplay(p, new RegExp('Sesi ' + s + ' selesai'), 600);
    }
    await p.eval('location.hash = "#/assessment/' + id + '"');
    await sleep(120);
    await autoplay(p, /Lulus penilaian unit|Belum lulus/, 300);
  }
  const st = await p.eval('Dojo.store.state');
  const done = Object.keys(st.progress).map((k) => k + ':' + st.progress[k].sessionsDone.length).join(',');
  if (done !== 'u1:5,u2:5,u3:5,u4:5,u5:5') throw new Error('sesi tercatat: ' + done);
  if (Object.keys(st.cards).length !== 70) throw new Error('kartu dikenalkan: ' + Object.keys(st.cards).length);
  for (const r of ['home', 'progress', 'cards', 'unit/u2']) {
    await p.eval('location.hash = "#/' + r + '"');
    await sleep(100);
    if (/Terjadi kesalahan/.test(await p.text())) throw new Error('galat render di ' + r + ' dengan data terisi');
  }
};

flows.cardsReview = async (p) => {
  const today = await p.eval('Dojo.util.today()');
  const data = { version: 1, cards: { 'tx-1': { box: 2, due: today, seen: 1, correct: 1, wrong: 0 }, 'tx-2': { box: 1, due: today, seen: 1, correct: 0, wrong: 1 } } };
  await fresh(p, '#/about', data);
  await fixture(p);
  await p.eval('location.hash = "#/cards"');
  await sleep(150);
  const txt = await p.text();
  if (!/2 kartu jatuh tempo/.test(txt)) throw new Error('jumlah jatuh tempo salah: ' + txt.slice(0, 200));
  await autoplay(p, /dari 2 benar/);
  const st = await p.eval('Dojo.store.state');
  if (st.cards['tx-1'].box !== 1 || st.cards['tx-1'].due <= today) throw new Error('kartu salah harus kembali ke kotak 1 dan dijadwalkan besok');
};

module.exports = { flows, base, fresh, fixture, autoplay };

if (require.main === module) {
  (async () => {
    const b = await launch();
    const p = b.page;
    await p.viewport(390, 800, true);
    let failed = 0;
    const names = Object.keys(flows).filter((n) => !only.length || only.includes(n));
    for (const n of names) {
      const before = p.errors.length;
      try {
        await flows[n](p);
        const errs = p.errors.slice(before);
        if (errs.length) throw new Error('galat konsol: ' + errs.join(' | '));
        console.log('ok   ' + n);
      } catch (e) {
        failed++;
        console.log('FAIL ' + n + ' :: ' + e.message);
      }
    }
    await b.close();
    process.exit(failed ? 1 : 0);
  })();
}
