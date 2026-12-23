/* Suara sintetis (Web Speech API, speechSynthesis). Kualitas bergantung pada suara di perangkat. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var synth = window.speechSynthesis;
  var supported = !!(synth && window.SpeechSynthesisUtterance);
  var voices = [];
  var token = 0;

  function refresh() {
    if (!supported) return;
    try { voices = synth.getVoices() || []; } catch (e) { voices = []; }
  }
  if (supported) {
    refresh();
    if (typeof synth.addEventListener === 'function') synth.addEventListener('voiceschanged', refresh);
    else synth.onvoiceschanged = refresh;
  }

  function englishVoices() {
    return voices.filter(function (v) { return /^en([-_]|$)/i.test(v.lang); });
  }

  /* Urutan pilihan bawaan: suara yang dipilih pengguna, lalu en-US, en-GB, en lain. */
  function pickVoice() {
    var en = englishVoices();
    var uri = Dojo.store.state.settings.voiceURI;
    if (uri) {
      for (var i = 0; i < en.length; i++) if (en[i].voiceURI === uri) return en[i];
    }
    var prefs = ['en-US', 'en-GB', 'en-AU', 'en-CA', 'en-IE', 'en-IN'];
    for (var p = 0; p < prefs.length; p++) {
      for (var j = 0; j < en.length; j++) {
        if (en[j].lang.replace('_', '-') === prefs[p] && en[j].localService) return en[j];
      }
    }
    for (var q = 0; q < prefs.length; q++) {
      for (var k = 0; k < en.length; k++) if (en[k].lang.replace('_', '-') === prefs[q]) return en[k];
    }
    return en[0] || null;
  }

  /* Pecah teks panjang per kalimat: Chrome kadang berhenti pada ujaran yang panjang. */
  function chunks(text) {
    var parts = String(text).match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [String(text)];
    return parts.map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function speak(text, opts) {
    opts = opts || {};
    if (!supported) { if (opts.onend) setTimeout(opts.onend, 0); return; }
    stop();
    var my = ++token;
    var list = opts.chunk === false ? [String(text)] : chunks(text);
    var voice = pickVoice();
    var rate = opts.rate || Dojo.store.state.settings.rate || 0.9;
    var i = 0;
    function next() {
      if (my !== token) return;
      if (i >= list.length) { if (opts.onend) opts.onend(); return; }
      var u = new SpeechSynthesisUtterance(list[i]);
      u.lang = voice ? voice.lang : 'en-US';
      if (voice) u.voice = voice;
      u.rate = rate;
      var idx = i;
      u.onstart = function () { if (opts.onsentence) opts.onsentence(idx, list[idx]); };
      u.onend = function () { i++; if (opts.gap) setTimeout(next, opts.gap); else next(); };
      u.onerror = function () { i++; next(); };
      synth.speak(u);
    }
    next();
  }

  /*
   * Dialog: lines = [{who, text}]. Bila ada lebih dari satu suara bahasa Inggris,
   * tiap pembicara mendapat suara berbeda.
   */
  function speakLines(lines, opts) {
    opts = opts || {};
    if (!supported) { if (opts.onend) setTimeout(opts.onend, 0); return; }
    stop();
    var my = ++token;
    var en = englishVoices();
    var main = pickVoice();
    var others = en.filter(function (v) { return !main || v.voiceURI !== main.voiceURI; });
    var who = [];
    lines.forEach(function (l) { if (l.who && who.indexOf(l.who) < 0) who.push(l.who); });
    function voiceFor(name) {
      var k = who.indexOf(name);
      if (k <= 0 || !others.length) return main;
      return others[(k - 1) % others.length];
    }
    var rate = opts.rate || Dojo.store.state.settings.rate || 0.9;
    var i = 0;
    function next() {
      if (my !== token) return;
      if (i >= lines.length) { if (opts.onend) opts.onend(); return; }
      var v = voiceFor(lines[i].who);
      var u = new SpeechSynthesisUtterance(lines[i].text);
      u.lang = v ? v.lang : 'en-US';
      if (v) u.voice = v;
      u.rate = rate;
      u.onend = function () { i++; setTimeout(next, 250); };
      u.onerror = function () { i++; next(); };
      synth.speak(u);
    }
    next();
  }

  function stop() {
    token++;
    if (supported) { try { synth.cancel(); } catch (e) { /* abaikan */ } }
  }

  Dojo.tts = {
    supported: supported,
    speak: speak,
    speakLines: speakLines,
    stop: stop,
    chunks: chunks,
    englishVoices: function () { refresh(); return englishVoices(); },
    hasEnglishVoice: function () { refresh(); return voices.length === 0 || englishVoices().length > 0; },
    currentVoice: function () { refresh(); return pickVoice(); }
  };
})();
