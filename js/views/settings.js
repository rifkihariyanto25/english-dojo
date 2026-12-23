/* Pengaturan: bahasa pengantar, suara, data (ekspor/impor), dan opsi lanjutan yang disembunyikan. */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h;

  function field(label, id, control, help) {
    return h('div', { class: 'field' }, h('label', { for: id, class: 'field-label' }, label), control, help ? h('p', { class: 'small muted' }, help) : null);
  }
  function toggle(label, id, checked, onChange, help) {
    var cb = h('input', { type: 'checkbox', id: id });
    cb.checked = !!checked;
    cb.addEventListener('change', function () { onChange(cb.checked); });
    return h('div', { class: 'field' }, h('div', { class: 'check-row' }, cb, h('label', { for: id }, label)), help ? h('p', { class: 'small muted' }, help) : null);
  }

  /* Grup radio bergaya segmen: native (keyboard dan pembaca layar bekerja), nilai langsung diterapkan. */
  function radioGroup(name, legend, options, value, onChange, help) {
    var set = h('div', { class: 'seg-set' });
    options.forEach(function (o) {
      var input = h('input', { type: 'radio', name: name, value: o[0] });
      input.checked = o[0] === value;
      input.addEventListener('change', function () { if (input.checked) onChange(o[0]); });
      set.appendChild(h('label', null, input, h('span', { class: 'seg-face' }, o[1])));
    });
    return h('fieldset', { class: 'seg-radio', id: 'ui-' + name }, h('legend', null, legend), set, help ? h('p', { class: 'small muted', style: 'margin:.35rem 0 0' }, help) : null);
  }

  function originLabel() {
    if (location.protocol === 'file:') return 'file:// (' + decodeURIComponent(location.pathname.replace(/[^/]*$/, '')) + ')';
    return location.origin;
  }

  Dojo.views.settings = {
    render: function (el) {
      var st = Dojo.store.state;
      var s = st.settings;
      function save(msg) { var ok = Dojo.store.save(); ui.notice(ok ? (msg || 'Tersimpan.') : 'Gagal menyimpan ke browser.', ok ? 'ok' : 'error'); }

      el.appendChild(h('h1', null, 'Pengaturan'));

      /* Bahasa pengantar */
      var lang = h('select', { id: 'set-lang' });
      [['auto', 'Otomatis sesuai level'], ['id', 'Bahasa Indonesia'], ['mix', 'Campuran'], ['en', 'English']].forEach(function (o) {
        var opt = h('option', { value: o[0] }, o[1]);
        if (s.uiLang === o[0]) opt.selected = true;
        lang.appendChild(opt);
      });
      lang.addEventListener('change', function () { s.uiLang = lang.value; save(); Dojo.refresh(); });
      el.appendChild(ui.card([h('h2', null, 'Bahasa pengantar'), field('Bahasa antarmuka', 'set-lang', lang, 'Otomatis: A1 dan A2 bahasa Indonesia, B1 campuran, B2 Inggris. Penjelasan soal tetap dalam bahasa Indonesia. Mode Inggris saat ini baru menerjemahkan menu, tombol, dan label utama.')]));

      /* Tampilan dan kenyamanan (kunci penyimpanan terpisah: english.ui.v1) */
      var P = window.DojoPrefs;
      if (P) {
        var cur = P.get();
        var goal = h('select', { id: 'set-goal' });
        P.GOALS.forEach(function (m) {
          var opt = h('option', { value: String(m) }, m + ' menit per hari');
          if (cur.goalMin === m) opt.selected = true;
          goal.appendChild(opt);
        });
        goal.addEventListener('change', function () { P.set('goalMin', parseInt(goal.value, 10)); });
        el.appendChild(ui.card([
          h('h2', null, 'Tampilan dan kenyamanan'),
          radioGroup('theme', 'Tema', [['light', 'Terang'], ['dark', 'Gelap'], ['system', 'Ikuti sistem']], cur.theme, function (v) { P.set('theme', v); }, 'Terang adalah tampilan bawaan. Gelap memakai abu gelap yang lembut.'),
          radioGroup('text', 'Ukuran teks', [['normal', 'Normal'], ['large', 'Besar']], cur.text, function (v) { P.set('text', v); }),
          radioGroup('density', 'Kepadatan', [['comfortable', 'Nyaman'], ['compact', 'Ringkas']], cur.density, function (v) { P.set('density', v); }, 'Ringkas merapatkan jarak antar kotak. Target sentuh tetap cukup besar.'),
          radioGroup('motion', 'Gerak', [['system', 'Ikuti sistem'], ['reduce', 'Kurangi gerak'], ['full', 'Normal']], cur.motion, function (v) { P.set('motion', v); }, 'Bawaan mengikuti pengaturan sistem perangkat. Gerak di aplikasi ini hanya animasi masuk singkat.'),
          field('Target belajar harian', 'set-goal', goal, 'Dipakai untuk cincin target di Beranda.'),
          h('p', { class: 'small muted' }, 'Pengaturan tampilan tersimpan di perangkat ini dengan kunci terpisah dan tidak ikut berkas Ekspor.')
        ]));
      }

      /* Tes penempatan */
      var plc = h('section', { class: 'card' }, h('h2', null, 'Tes penempatan'),
        h('p', null, st.level.placement ? 'Hasil terakhir: level ' + st.level.placement + '.' : (st.level.skipped ? 'Kamu melewati tes dan mulai dari Unit 1.' : 'Belum pernah mengerjakan tes.')),
        ui.retestControl());
      el.appendChild(plc);

      /* Suara */
      var voiceCard = h('section', { class: 'card' }, h('h2', null, 'Suara (TTS)'));
      if (!Dojo.tts.supported) {
        voiceCard.appendChild(ui.note('Browser ini tidak mendukung suara sintetis. Latihan mendengar tetap bisa memakai transkrip.', 'warn'));
      } else {
        var vs = h('select', { id: 'set-voice' });
        function fillVoices() {
          ui.clear(vs);
          vs.appendChild(h('option', { value: '' }, 'Pilihan otomatis'));
          Dojo.tts.englishVoices().forEach(function (v) {
            var o = h('option', { value: v.voiceURI }, v.name + ' (' + v.lang + ')' + (v.localService ? '' : ', online'));
            if (v.voiceURI === s.voiceURI) o.selected = true;
            vs.appendChild(o);
          });
        }
        fillVoices();
        var vtimer = setTimeout(fillVoices, 700);
        vs.addEventListener('change', function () { s.voiceURI = vs.value; save(); });
        voiceCard.appendChild(field('Suara bahasa Inggris', 'set-voice', vs, 'Daftar suara berasal dari perangkatmu. Suara bertanda online dikirim ke layanan penyedia browser.'));
        var rate = h('input', { type: 'range', id: 'set-rate', min: '0.6', max: '1.2', step: '0.05', value: String(s.rate) });
        var rateOut = h('output', { for: 'set-rate' }, String(s.rate).replace('.', ','));
        rate.addEventListener('input', function () { rateOut.textContent = rate.value.replace('.', ','); });
        rate.addEventListener('change', function () { s.rate = parseFloat(rate.value); save(); });
        voiceCard.appendChild(field('Kecepatan bawaan', 'set-rate', h('div', { class: 'row' }, rate, rateOut), '1 = normal. Untuk A1 dan A2 coba 0,8 sampai 0,9.'));
        voiceCard.appendChild(ui.btn('▶ Coba suara', function () { Dojo.tts.speak('Hello. I am a software developer. Nice to meet you.'); }, 'btn-secondary'));
      }
      el.appendChild(voiceCard);

      /* Data */
      var dataCard = h('section', { class: 'card' }, h('h2', null, 'Data dan cadangan'));
      dataCard.appendChild(ui.note('Data tersimpan per alamat (origin). Saat ini: ' + originLabel() + '. Membuka file langsung (file://) dan lewat Live Server (http://127.0.0.1:5500) memakai penyimpanan yang berbeda. Buka aplikasi selalu dengan cara yang sama, atau pindahkan data dengan Ekspor lalu Impor.', 'warn'));
      dataCard.appendChild(h('p', { class: 'small' }, st.lastExportAt ? 'Ekspor terakhir: ' + new Date(st.lastExportAt).toLocaleString('id-ID') : 'Belum pernah ekspor.'));
      dataCard.appendChild(h('p', { class: 'small' }, Dojo.store.persistent ? 'Penyimpanan browser aktif.' : 'Penyimpanan browser tidak tersedia. Data hilang saat halaman ditutup kecuali diekspor.'));
      var exp = ui.btn('Ekspor data (JSON)', function () {
        var json = Dojo.store.exportJSON();
        var blob = new Blob([json], { type: 'application/json' });
        var a = h('a', { href: URL.createObjectURL(blob), download: 'english-dojo-' + Dojo.util.today() + '.json' });
        document.body.appendChild(a);
        a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
        ui.notice('Berkas cadangan diunduh. Simpan di tempat aman.', 'ok');
      }, 'btn-secondary');
      var file = h('input', { type: 'file', id: 'import-file', accept: 'application/json,.json', class: 'file-input' });
      file.addEventListener('change', function () {
        var f = file.files && file.files[0];
        if (!f) return;
        var r = new FileReader();
        r.onload = function () {
          var res = Dojo.store.importJSON(String(r.result));
          if (res.ok) { Dojo.refresh(); ui.notice('Data berhasil diimpor.', 'ok'); }
          else ui.notice('Impor gagal: ' + res.error, 'error');
        };
        r.onerror = function () { ui.notice('Berkas tidak bisa dibaca.', 'error'); };
        r.readAsText(f);
      });
      dataCard.appendChild(h('div', { class: 'row' }, exp));
      dataCard.appendChild(field('Impor dari berkas cadangan', 'import-file', file, 'Impor menimpa data di browser ini.'));
      el.appendChild(dataCard);

      /* Lanjutan */
      var adv = h('details', { class: 'card' }, h('summary', null, 'Pengaturan lanjutan'));
      var caps = Dojo.speech.caps();
      adv.appendChild(toggle('Gunakan mikrofon untuk merekam latihan', 'set-mic', s.micEnabled, function (v) { s.micEnabled = v; save(); },
        caps.micSupported ? 'Rekaman hanya disimpan sementara di memori halaman.' : 'Tidak tersedia di sini: ' + (caps.secure ? 'browser tidak mendukung perekaman.' : 'buka lewat localhost atau https.') + ' Mode tanpa mikrofon tetap bisa dipakai.'));
      adv.appendChild(toggle('Cek ucapan otomatis (pengenalan suara)', 'set-asr', s.asrEnabled, function (v) { s.asrEnabled = v; save(); },
        caps.asrSupported ? 'Mati secara bawaan. Di Chrome dan Edge, suara untuk fitur ini dikirim ke server penyedia browser untuk dikenali. Lihat halaman Privasi.' : 'Browser ini tidak mendukung pengenalan suara.'));
      adv.appendChild(toggle('4/3/2 versi pendek (2, 1,5, dan 1 menit)', 'set-432', s.short432 !== false, function (v) { s.short432 = v; save(); }, 'Disarankan untuk A1 dan A2.'));
      var lv = h('select', { id: 'set-level' });
      [''].concat(Dojo.LEVELS).forEach(function (x) {
        var o = h('option', { value: x }, x || 'Belum ditentukan');
        if ((st.level.current || '') === x) o.selected = true;
        lv.appendChild(o);
      });
      lv.addEventListener('change', function () { st.level.current = lv.value || null; save(); });
      adv.appendChild(field('Level kerja saat ini', 'set-level', lv, 'Biasanya diisi tes penempatan. Ubah bila guru atau tes lain menunjukkan level berbeda.'));

      var del = h('div', { class: 'danger-zone' });
      var delBtn = ui.btn('Hapus semua data', function () {
        delBtn.hidden = true;
        var yes = ui.btn('Ya, hapus semua data di browser ini', function () { Dojo.store.reset(); Dojo.go('#/home'); }, 'btn-danger');
        var no = ui.btn('Batal', function () { yes.remove(); no.remove(); msg.remove(); delBtn.hidden = false; }, 'btn-link');
        var msg = h('p', { class: 'small' }, 'Tindakan ini tidak bisa dibatalkan. Ekspor dulu bila ingin menyimpan cadangan.');
        del.appendChild(msg); del.appendChild(yes); del.appendChild(no);
      }, 'btn-link danger-link');
      del.appendChild(delBtn);
      adv.appendChild(del);
      el.appendChild(adv);

      return function () { if (typeof vtimer !== 'undefined') clearTimeout(vtimer); };
    }
  };
})();
