/*
 * Mikrofon dan pengenalan suara.
 * - Rekaman (MediaRecorder) hanya disimpan di memori halaman sebagai blob URL; tidak pernah diunggah atau disimpan.
 * - Pengenalan suara (Web Speech API) opsional dan mati secara default, karena sebagian browser memprosesnya di server.
 */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  var active = { rec: null, stream: null, recog: null };
  var urls = [];

  function caps() {
    var secure = !!window.isSecureContext;
    var hasMedia = !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder);
    var st = Dojo.store.state.settings;
    var reason = '';
    if (!secure) reason = 'Mikrofon hanya bisa dipakai bila aplikasi dibuka lewat localhost atau https.';
    else if (!hasMedia) reason = 'Browser ini tidak mendukung perekaman suara.';
    else if (!st.micEnabled) reason = 'Mikrofon dimatikan di Pengaturan.';
    return {
      secure: secure,
      micSupported: secure && hasMedia,
      mic: secure && hasMedia && st.micEnabled,
      asrSupported: secure && !!SR,
      asr: secure && !!SR && st.micEnabled && st.asrEnabled,
      reason: reason
    };
  }

  function releaseStream() {
    if (active.stream) { active.stream.getTracks().forEach(function (t) { t.stop(); }); active.stream = null; }
  }

  /* Mulai merekam. Mengembalikan Promise yang selesai saat perekaman berjalan. */
  function startRecording() {
    stopAll();
    return navigator.mediaDevices.getUserMedia({ audio: true }).then(function (stream) {
      active.stream = stream;
      var chunks = [];
      var rec = new MediaRecorder(stream);
      rec.ondataavailable = function (e) { if (e.data && e.data.size) chunks.push(e.data); };
      rec.chunks = chunks;
      active.rec = rec;
      rec.start();
      return rec;
    });
  }

  /* Hentikan rekaman. Mengembalikan Promise berisi blob URL (atau null). */
  function stopRecording() {
    var rec = active.rec;
    if (!rec) return Promise.resolve(null);
    return new Promise(function (resolve) {
      rec.onstop = function () {
        releaseStream();
        active.rec = null;
        if (!rec.chunks.length) { resolve(null); return; }
        var blob = new Blob(rec.chunks, { type: rec.mimeType || 'audio/webm' });
        var url = URL.createObjectURL(blob);
        urls.push(url);
        resolve(url);
      };
      try { rec.stop(); } catch (e) { releaseStream(); active.rec = null; resolve(null); }
    });
  }

  /* Pengenalan suara satu kalimat. cb(err, teks). */
  function recognize(cb) {
    if (!caps().asr) { cb(new Error('Pengenalan suara tidak aktif.')); return null; }
    var r = new SR();
    r.lang = 'en-US';
    r.interimResults = false;
    r.maxAlternatives = 1;
    var done = false;
    r.onresult = function (e) {
      done = true;
      var txt = e.results && e.results[0] && e.results[0][0] ? e.results[0][0].transcript : '';
      cb(null, txt);
    };
    r.onerror = function (e) { if (!done) { done = true; cb(new Error(e.error || 'galat')); } };
    r.onend = function () { active.recog = null; if (!done) { done = true; cb(new Error('Tidak ada suara yang terdengar.')); } };
    active.recog = r;
    try { r.start(); } catch (e) { cb(e); return null; }
    return r;
  }

  function stopAll() {
    if (active.rec) { try { active.rec.onstop = null; active.rec.stop(); } catch (e) { /* abaikan */ } active.rec = null; }
    if (active.recog) { try { active.recog.abort(); } catch (e) { /* abaikan */ } active.recog = null; }
    releaseStream();
  }

  /* Hapus semua rekaman dari memori (dipanggil saat pindah halaman). */
  function forget() {
    urls.forEach(function (u) { try { URL.revokeObjectURL(u); } catch (e) { /* abaikan */ } });
    urls = [];
  }

  Dojo.speech = {
    caps: caps,
    startRecording: startRecording,
    stopRecording: stopRecording,
    recognize: recognize,
    stopAll: function () { stopAll(); forget(); },
    busy: function () { return !!active.rec; }
  };

  var ui = Dojo.ui;

  /*
   * Komponen perekam: tombol Rekam/Berhenti, pemutar rekaman, tombol rekam ulang.
   * Bila mikrofon tidak tersedia, tampilkan petunjuk mode tanpa mikrofon.
   * opts.maxSeconds, opts.onStop(url), opts.label
   */
  Dojo.ui.recorder = function (opts) {
    opts = opts || {};
    var h = ui.h;
    var wrap = h('div', { class: 'recorder' });
    var c = caps();
    if (!c.mic) {
      wrap.appendChild(ui.note('Mode tanpa mikrofon: ucapkan keras-keras tanpa merekam, lalu nilai dirimu dengan daftar di bawah. ' + c.reason, 'info'));
      wrap.noMic = true;
      return wrap;
    }
    var btn = h('button', { type: 'button', class: 'btn btn-record', 'aria-pressed': 'false' });
    var status = h('span', { class: 'rec-status', 'aria-live': 'polite' });
    var out = h('div', { class: 'rec-out' });
    var recording = false, timer = null, started = 0;
    function label() { btn.textContent = recording ? '■ Berhenti merekam' : '● ' + (opts.label || 'Rekam suaraku'); btn.setAttribute('aria-pressed', recording ? 'true' : 'false'); }
    function tick() {
      var sec = Math.floor((Date.now() - started) / 1000);
      status.textContent = 'Merekam ' + Dojo.util.fmtTime(sec);
      if (opts.maxSeconds && sec >= opts.maxSeconds) stop();
    }
    function start() {
      Dojo.tts.stop();
      btn.disabled = true;
      startRecording().then(function () {
        recording = true; started = Date.now(); btn.disabled = false; label();
        timer = setInterval(tick, 250); tick();
      }, function (err) {
        btn.disabled = false;
        ui.clear(out);
        out.appendChild(ui.note('Mikrofon tidak bisa dipakai (' + (err && err.name || 'galat') + '). Izinkan mikrofon di browser, atau lanjutkan dengan mode tanpa mikrofon.', 'warn'));
      });
    }
    function stop() {
      if (!recording) return;
      recording = false; clearInterval(timer); label();
      status.textContent = '';
      stopRecording().then(function (url) {
        ui.clear(out);
        if (!url) { out.appendChild(ui.note('Rekaman kosong. Coba lagi.', 'warn')); return; }
        out.appendChild(h('p', { class: 'small' }, 'Rekamanmu (hanya di perangkat ini, hilang saat pindah halaman):'));
        out.appendChild(h('audio', { controls: true, src: url, class: 'rec-audio' }));
        if (opts.onStop) opts.onStop(url);
      });
    }
    btn.addEventListener('click', function () { if (recording) stop(); else start(); });
    label();
    wrap.appendChild(h('div', { class: 'row' }, btn, status));
    wrap.appendChild(out);
    wrap.start = start;
    wrap.stop = stop;
    wrap.isRecording = function () { return recording; };
    return wrap;
  };
})();
