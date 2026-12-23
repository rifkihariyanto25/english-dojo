/* Validator konten: memeriksa skema tes penempatan dan unit di folder content/. Pakai: node tools/validate-content.js */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const root = path.resolve(__dirname, '..');

const window = { addEventListener() {}, localStorage: { getItem: () => null, setItem() {} } };
window.window = window;
const ctx = vm.createContext(window);
for (const f of ['js/core.js', 'js/storage.js', 'js/content.js']) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const contentFiles = [...html.matchAll(/src="(content\/[^"]+)"/g)].map((m) => m[1]);
for (const f of contentFiles) vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx, { filename: f });
const D = window.Dojo;

const errors = [];
const warns = [];
const err = (where, msg) => errors.push(where + ': ' + msg);
const warn = (where, msg) => warns.push(where + ': ' + msg);

const STEP_TYPES = ['read', 'listen', 'dictation', 'gap', 'vocab', 'review', 'focus', 'write', 'shadow', 'interview', 'speak', 'talk432', 'speedread'];
const STRANDS = ['input', 'focus', 'output', 'fluency'];
const SKILLS = ['reading', 'listening', 'writing', 'speaking'];

function words(s) { return (String(s).match(/[A-Za-z0-9'-]+/g) || []).length; }
function sentences(s) { return String(s).split(/(?<=[.!?])\s+|\n+/).map((x) => x.trim()).filter(Boolean); }

/* Periksa semua string: tanpa em dash, en dash, atau kutip melengkung. */
function scanStrings(obj, where) {
  if (typeof obj === 'string') {
    if (/[\u2013\u2014]/.test(obj)) err(where, 'mengandung em/en dash: ' + obj.slice(0, 60));
    if (/[\u2018\u2019\u201c\u201d]/.test(obj)) err(where, 'mengandung kutip melengkung: ' + obj.slice(0, 60));
    return;
  }
  if (Array.isArray(obj)) obj.forEach((x, i) => scanStrings(x, where + '[' + i + ']'));
  else if (obj && typeof obj === 'object') Object.keys(obj).forEach((k) => scanStrings(obj[k], where + '.' + k));
}

function checkMcq(q, where) {
  if (!q.q && q.q !== '') err(where, 'tanpa pertanyaan');
  if (!Array.isArray(q.options) || q.options.length < 2) return err(where, 'opsi kurang dari 2');
  if (!(Number.isInteger(q.answer) && q.answer >= 0 && q.answer < q.options.length)) err(where, 'indeks jawaban tidak valid');
  if (new Set(q.options.map((o) => o.toLowerCase().trim())).size !== q.options.length) err(where, 'opsi ganda');
  if (!q.explain || q.explain.length < 8) err(where, 'penjelasan kosong atau terlalu pendek');
}

function checkExercise(x, where) {
  const kind = x.kind || 'mcq';
  if (kind === 'mcq') checkMcq(x, where);
  else if (kind === 'type') {
    if (!x.prompt || !x.answer) err(where, 'isian tanpa prompt/jawaban');
    if (!x.explain) err(where, 'isian tanpa penjelasan');
  } else if (kind === 'order') {
    if (!x.answer || words(x.answer) < 2) err(where, 'susun kata tanpa jawaban');
    if (!x.explain) err(where, 'susun kata tanpa penjelasan');
    if (x.words && x.words.join(' ') !== x.answer.replace(/[.?!]$/, '')) err(where, 'words tidak cocok dengan answer');
  } else err(where, 'jenis latihan tidak dikenal: ' + kind);
}

/* Peringatan bila lebih dari 60 persen jawaban benar ada di indeks yang sama (urutan di konten; aplikasi mengacak saat tampil). */
function answerSkew(items, where) {
  const mcq = items.filter((q) => (q.kind || 'mcq') === 'mcq' && Number.isInteger(q.answer));
  if (mcq.length < 5) return;
  const c = {};
  mcq.forEach((q) => { c[q.answer] = (c[q.answer] || 0) + 1; });
  const [idx, n] = Object.entries(c).sort((a, b) => b[1] - a[1])[0];
  if (n / mcq.length > 0.6) warn(where, Math.round((n / mcq.length) * 100) + ' persen jawaban benar ada di indeks ' + idx + ' (' + n + ' dari ' + mcq.length + ' soal pilihan ganda)');
}

/* ---------- Tes penempatan ---------- */
const P = D.content.placement;
if (!P) err('placement', 'tidak ada');
else {
  scanStrings(P, 'placement');
  const n = P.questions.length;
  if (n < 15 || n > 20) err('placement', 'jumlah soal ' + n + ' (harus 15 sampai 20)');
  const lv = {}, sk = {};
  P.questions.forEach((q, i) => {
    const w = 'placement.q' + (i + 1);
    checkMcq(q, w);
    if (!['A1', 'A2', 'B1'].includes(q.level)) err(w, 'level harus A1, A2, atau B1');
    if (!['reading', 'grammar', 'listening'].includes(q.skill)) err(w, 'skill tidak dikenal');
    if (q.skill === 'listening' && !q.audio) err(w, 'soal mendengar tanpa audio');
    if (q.skill === 'reading' && !q.passage) err(w, 'soal membaca tanpa passage');
    if (q.options.length < 3) err(w, 'tes penempatan butuh minimal 3 opsi');
    lv[q.level] = (lv[q.level] || 0) + 1; sk[q.skill] = (sk[q.skill] || 0) + 1;
  });
  answerSkew(P.questions, 'placement');
  ['A1', 'A2', 'B1'].forEach((l) => { if ((lv[l] || 0) < 4) err('placement', 'soal level ' + l + ' kurang dari 4'); });
}

/* ---------- Unit ---------- */
const units = D.content.units;
if (units.length < 3) err('units', 'kurang dari 3 unit');
units.forEach((u) => {
  const W = 'unit ' + u.id;
  scanStrings(u, W);
  ['level', 'title', 'scenario', 'order'].forEach((k) => { if (!u[k]) err(W, 'tanpa ' + k); });
  if (!u.draft) err(W, 'unit harus ditandai draft: true sampai diperiksa manusia');
  if (!u.cando || u.cando.length < 3) err(W, 'can-do kurang dari 3');
  (u.cando || []).forEach((c, i) => { if (!SKILLS.includes(c.skill) || !c.id || !c.text) err(W + '.cando' + i, 'can-do tidak lengkap'); });
  const cards = u.cards || [];
  if (cards.length < 12 || cards.length > 15) err(W, 'kartu ' + cards.length + ' (harus 12 sampai 15)');
  const ids = new Set();
  cards.forEach((c) => {
    const w = W + '.card ' + c.id;
    if (ids.has(c.id)) err(w, 'id ganda'); ids.add(c.id);
    ['en', 'meaning', 'example'].forEach((k) => { if (!c[k]) err(w, 'tanpa ' + k); });
    if (!c.cloze || !/_{3}/.test(c.cloze.text) || !c.cloze.answer) err(w, 'cloze harus punya ___ dan answer');
    else {
      const ans = Array.isArray(c.cloze.answer) ? c.cloze.answer[0] : c.cloze.answer;
      const filled = c.cloze.text.replace(/_{3,}/, ans).toLowerCase();
      if (filled.toLowerCase() !== c.example.toLowerCase()) warn(w, 'cloze terisi tidak sama dengan example: "' + filled + '"');
    }
  });
  const wr = u.writing;
  if (!wr || !wr.task || !wr.model || !wr.rubric || wr.rubric.length < 3 || !wr.frame || !wr.phrases) err(W, 'tugas menulis tidak lengkap');
  else {
    const mw = words(wr.model);
    if (wr.minWords && (mw < wr.minWords || mw > (wr.maxWords || 999))) err(W, 'model jawaban ' + mw + ' kata, di luar target ' + wr.minWords + '-' + wr.maxWords);
  }
  if (!u.shadowing || !u.shadowing.lines || u.shadowing.lines.length < 4) err(W, 'skrip shadowing kurang dari 4 kalimat');
  const iv = u.interview;
  if (!iv || !iv.question || !iv.model || !iv.rubric || !iv.structure) err(W, 'pertanyaan wawancara tidak lengkap');
  if (!u.sessions || u.sessions.length !== 5) err(W, 'harus 5 sesi');
  const introduced = [];
  (u.sessions || []).forEach((s, si) => {
    const ws = W + '.s' + (si + 1);
    if (!s.title) err(ws, 'tanpa judul');
    const seq = s.steps.map((st) => STRANDS.indexOf(st.strand));
    if (seq.some((x) => x < 0)) err(ws, 'strand tidak dikenal');
    for (let i = 1; i < seq.length; i++) if (seq[i] < seq[i - 1]) err(ws, 'urutan untai harus input, focus, output, fluency');
    STRANDS.forEach((k) => { if (!s.steps.some((st) => st.strand === k)) err(ws, 'tidak ada untai ' + k); });
    s.steps.forEach((st, i) => {
      const w = ws + '.step' + (i + 1) + '(' + st.type + ')';
      if (!STEP_TYPES.includes(st.type)) err(w, 'jenis langkah tidak dikenal');
      if (st.questions) st.questions.forEach((q, k) => checkMcq(q, w + '.q' + (k + 1)));
      if (st.exercises) st.exercises.forEach((x, k) => checkExercise(x, w + '.ex' + (k + 1)));
      if (st.type === 'vocab') st.cards.forEach((id) => { if (!ids.has(id)) err(w, 'kartu tidak ada: ' + id); introduced.push(id); });
      if (st.type === 'read' && (!st.text || !st.questions)) err(w, 'baca tanpa teks/soal');
      if (st.type === 'listen' && !(st.text || st.lines)) err(w, 'dengar tanpa teks');
      if (st.type === 'gap' && !/\{\{/.test(st.text)) err(w, 'rumpang tanpa {{ }}');
      if (st.type === 'dictation' && (!st.items || !st.items.length)) err(w, 'dikte tanpa kalimat');
      if (st.type === 'dictation') st.items.forEach((it) => { if (words(it.text) > 9) warn(w, 'kalimat dikte panjang: ' + it.text); });
      if (st.type === 'talk432' && !st.topic) err(w, '4/3/2 tanpa topik');
      if (st.type === 'speak' && (!st.question || !st.model || !st.rubric)) err(w, 'tugas bicara tidak lengkap');
      if (['write', 'shadow', 'interview'].includes(st.type) && st.ref && !u[st.ref]) err(w, 'ref tidak ada: ' + st.ref);
      /* Panjang kalimat rata-rata sebagai pengendali level. */
      const txt = st.text || (st.lines && st.lines.map((l) => l.text).join(' '));
      if (txt && ['read', 'listen', 'speedread', 'gap'].includes(st.type)) {
        const ss = sentences(txt.replace(/\{\{|\}\}/g, '').replace(/^\w+: /gm, ''));
        const avg = ss.reduce((a, x) => a + words(x), 0) / ss.length;
        const lim = u.level === 'A1' ? 9 : 13;
        if (avg > lim) warn(w, 'rata-rata ' + avg.toFixed(1) + ' kata per kalimat (batas ' + lim + ' untuk ' + u.level + ')');
      }
    });
  });
  const missing = cards.filter((c) => !introduced.includes(c.id)).map((c) => c.id);
  if (missing.length) err(W, 'kartu tidak pernah dikenalkan: ' + missing.join(', '));
  if (new Set(introduced).size !== introduced.length) err(W, 'kartu dikenalkan lebih dari sekali');
  if (!u.assessment || u.assessment.questions.length < 10) err(W, 'penilaian unit kurang dari 10 soal');
  else u.assessment.questions.forEach((q, i) => checkExercise(q, W + '.assess' + (i + 1)));
  answerSkew([].concat(
    (u.sessions || []).flatMap((s) => s.steps.flatMap((st) => (st.questions || []).concat(st.exercises || []))),
    (u.assessment && u.assessment.questions) || []), W);
  const types = new Set(u.sessions.flatMap((s) => s.steps.map((x) => x.type)));
  ['read', 'listen', 'dictation', 'gap', 'vocab', 'focus', 'write', 'shadow', 'interview', 'talk432'].forEach((t) => { if (!types.has(t)) err(W, 'tidak memakai langkah ' + t); });
});

if (D.content.problems.length) D.content.problems.forEach((p) => err('registry', p));
warns.forEach((w) => console.log('PERINGATAN ' + w));
errors.forEach((e) => console.log('GALAT ' + e));
console.log(units.length + ' unit, ' + (P ? P.questions.length : 0) + ' soal penempatan. ' + errors.length + ' galat, ' + warns.length + ' peringatan.');
process.exit(errors.length ? 1 : 0);
