/* Inti: namespace, utilitas, dan teks antarmuka (i18n). */
(function () {
  'use strict';
  var Dojo = (window.Dojo = window.Dojo || {});
  Dojo.views = {};
  Dojo.steps = {};

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  Dojo.util = {
    today: function (d) {
      d = d || new Date();
      return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
    },
    addDays: function (dateStr, n) {
      var p = dateStr.split('-');
      var d = new Date(+p[0], +p[1] - 1, +p[2]);
      d.setDate(d.getDate() + n);
      return Dojo.util.today(d);
    },
    daysBetween: function (a, b) {
      var pa = a.split('-'), pb = b.split('-');
      var da = Date.UTC(+pa[0], +pa[1] - 1, +pa[2]);
      var db = Date.UTC(+pb[0], +pb[1] - 1, +pb[2]);
      return Math.round((db - da) / 86400000);
    },
    shuffle: function (arr, rnd) {
      rnd = rnd || Math.random;
      var a = arr.slice();
      for (var i = a.length - 1; i > 0; i--) {
        var j = Math.floor(rnd() * (i + 1));
        var t = a[i]; a[i] = a[j]; a[j] = t;
      }
      return a;
    },
    /* Normalisasi jawaban ketik: huruf kecil, kutip lurus, tanpa tanda baca, spasi tunggal. */
    normalize: function (s) {
      return String(s || '')
        .toLowerCase()
        .replace(/[\u2018\u2019\u02bc]/g, "'")
        .replace(/[\u201c\u201d]/g, '"')
        .replace(/[.,!?;:"()\[\]]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    },
    /* Bentuk penuh untuk perbandingan: I'm = I am, dst. */
    expand: function (s) {
      return Dojo.util.normalize(s)
        .replace(/\b(i)'m\b/g, '$1 am')
        .replace(/\b(\w+)'re\b/g, '$1 are')
        .replace(/\b(\w+)'s\b/g, '$1 is')
        .replace(/\b(\w+)'ll\b/g, '$1 will')
        .replace(/\b(\w+)'ve\b/g, '$1 have')
        .replace(/\b(\w+)'d\b/g, '$1 would')
        .replace(/\bcan't\b/g, 'cannot')
        .replace(/\bwon't\b/g, 'will not')
        .replace(/\b(\w+)n't\b/g, '$1 not');
    },
    sameAnswer: function (given, accepted) {
      var list = Array.isArray(accepted) ? accepted : [accepted];
      var g = Dojo.util.expand(given);
      for (var i = 0; i < list.length; i++) {
        if (g === Dojo.util.expand(list[i])) return true;
      }
      return false;
    },
    wordCount: function (s) {
      var m = String(s || '').trim().match(/[A-Za-z0-9\u00C0-\u024F'\u2019-]+/g);
      return m ? m.length : 0;
    },
    words: function (s) {
      return Dojo.util.normalize(s).split(' ').filter(Boolean);
    },
    fmtTime: function (sec) {
      sec = Math.max(0, Math.round(sec));
      return Math.floor(sec / 60) + ':' + pad(sec % 60);
    },
    minutes: function (sec) { return Math.round((sec || 0) / 60); },
    clamp: function (n, a, b) { return Math.max(a, Math.min(b, n)); },
    /* Hash FNV-1a 32 bit dari string. */
    hashStr: function (str) {
      var x = 2166136261;
      str = String(str);
      for (var i = 0; i < str.length; i++) { x ^= str.charCodeAt(i); x = Math.imul(x, 16777619) >>> 0; }
      return x >>> 0;
    },
    /* Pengacak berbenih (mulberry32): benih sama menghasilkan urutan sama. */
    seededRandom: function (seedStr) {
      var a = Dojo.util.hashStr(seedStr);
      return function () {
        a = (a + 0x6D2B79F5) >>> 0;
        var t = a;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    },
    /* Permutasi indeks 0..n-1 yang stabil untuk benih tertentu. perm[tampil] = indeks asli. */
    permutation: function (n, seedStr) {
      var idx = [];
      for (var i = 0; i < n; i++) idx.push(i);
      return Dojo.util.shuffle(idx, Dojo.util.seededRandom(seedStr));
    }
  };

  /*
   * Percobaan: benih pengacakan opsi. Tetap sama selama layar yang sama dirender ulang,
   * dan berganti saat pengguna pindah layar atau memulai ulang tes, penilaian, atau sesi.
   */
  Dojo.attempt = { seed: 'init' };
  Dojo.newAttempt = function () {
    Dojo.attempt.seed = Math.random().toString(36).slice(2) + Date.now().toString(36);
  };
  Dojo.newAttempt();

  Dojo.LEVELS = ['A1', 'A2', 'B1', 'B2'];
  Dojo.STRANDS = ['input', 'focus', 'output', 'fluency'];
  Dojo.SKILLS = ['reading', 'listening', 'writing', 'speaking'];

  /* Teks antarmuka. Kunci berawalan "i." adalah instruksi: pada mode campuran tetap bahasa Indonesia. */
  var STR = {
    'nav.home': { id: 'Beranda', en: 'Home' },
    'nav.cards': { id: 'Kartu', en: 'Cards' },
    'nav.progress': { id: 'Kemajuan', en: 'Progress' },
    'nav.settings': { id: 'Pengaturan', en: 'Settings' },
    'nav.privacy': { id: 'Privasi', en: 'Privacy' },
    'nav.about': { id: 'Tentang', en: 'About' },
    'btn.next': { id: 'Lanjut', en: 'Continue' },
    'btn.check': { id: 'Periksa', en: 'Check' },
    'btn.play': { id: 'Putar', en: 'Play' },
    'btn.stop': { id: 'Berhenti', en: 'Stop' },
    'btn.back': { id: 'Kembali', en: 'Back' },
    'btn.home': { id: 'Ke beranda', en: 'Go home' },
    'btn.start': { id: 'Mulai', en: 'Start' },
    'btn.retry': { id: 'Coba lagi', en: 'Try again' },
    'btn.show': { id: 'Tampilkan', en: 'Show' },
    'btn.record': { id: 'Rekam', en: 'Record' },
    'btn.dontknow': { id: 'Saya tidak tahu', en: "I don't know" },
    'strand.input': { id: 'Input bermakna', en: 'Meaningful input' },
    'strand.focus': { id: 'Fokus bahasa', en: 'Language focus' },
    'strand.output': { id: 'Output bermakna', en: 'Meaningful output' },
    'strand.fluency': { id: 'Kelancaran', en: 'Fluency' },
    'skill.reading': { id: 'Membaca', en: 'Reading' },
    'skill.listening': { id: 'Mendengar', en: 'Listening' },
    'skill.writing': { id: 'Menulis', en: 'Writing' },
    'skill.speaking': { id: 'Berbicara', en: 'Speaking' },
    'fb.correct': { id: 'Benar.', en: 'Correct.' },
    'fb.wrong': { id: 'Belum tepat.', en: 'Not quite.' },
    'fb.answer': { id: 'Jawaban:', en: 'Answer:' },
    'i.tryfirst': { id: 'Coba dulu sendiri. Jawaban muncul setelah kamu menjawab.', en: 'Try first. The answer appears after you respond.' },
    'i.step': { id: 'Langkah {n} dari {total}', en: 'Step {n} of {total}' }
  };

  Dojo.uiMode = function () {
    var st = Dojo.store && Dojo.store.state;
    var pref = st ? st.settings.uiLang : 'auto';
    if (pref && pref !== 'auto') return pref;
    var lvl = st && st.level ? (st.level.current || st.level.placement) : null;
    if (lvl === 'B2') return 'en';
    if (lvl === 'B1') return 'mix';
    return 'id';
  };

  Dojo.t = function (key, vars) {
    var e = STR[key];
    if (!e) return key;
    var mode = Dojo.uiMode();
    var s;
    if (mode === 'en') s = e.en;
    else if (mode === 'mix') s = key.indexOf('i.') === 0 ? e.id : e.en;
    else s = e.id;
    if (vars) {
      Object.keys(vars).forEach(function (k) { s = s.replace('{' + k + '}', vars[k]); });
    }
    return s;
  };

  /* Pilih teks dari objek {id, en} atau string biasa. */
  Dojo.pick = function (obj) {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    var mode = Dojo.uiMode();
    if (mode === 'en' && obj.en) return obj.en;
    return obj.id || obj.en || '';
  };
})();
