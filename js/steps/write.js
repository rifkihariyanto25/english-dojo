/*
 * Tugas menulis: tugas nyata, kerangka, frasa pembuka, penghitung kata, rubrik penilaian diri,
 * model jawaban (dibuka setelah mencoba), dan tombol "Salin untuk dikoreksi".
 * Data: step.ref = 'writing' (ambil unit.writing) atau field yang sama langsung di step.
 */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, U = Dojo.util;

  function resolve(step, unit) {
    var base = step.ref ? unit[step.ref] : null;
    var out = {};
    [base || {}, step].forEach(function (src) { Object.keys(src).forEach(function (k) { if (k !== 'type' && k !== 'strand' && k !== 'ref') out[k] = src[k]; }); });
    return out;
  }

  /* Susun permintaan koreksi untuk ditempel ke asisten AI. */
  function correctionPrompt(w, text, checks, level) {
    var lines = [];
    lines.push('Tolong koreksi tulisan bahasa Inggris saya.');
    lines.push('Level saya sekitar ' + level + ' (CEFR). Target saya B1 untuk komunikasi kerja sebagai developer, dengan bahasa Inggris standar internasional.');
    lines.push('');
    lines.push('Tugas: ' + Dojo.pick(w.task));
    if (w.minWords) lines.push('Panjang target: ' + w.minWords + ' sampai ' + (w.maxWords || w.minWords * 2) + ' kata.');
    lines.push('');
    lines.push('Rubrik (penilaian diri saya dalam kurung):');
    (w.rubric || []).forEach(function (r, i) {
      lines.push('- ' + Dojo.pick(r.text || r) + ' (' + (checks[i] ? 'sudah' : 'belum yakin') + ')');
    });
    lines.push('');
    lines.push('Tulisan saya:');
    lines.push('"""');
    lines.push(text.trim());
    lines.push('"""');
    lines.push('');
    lines.push('Mohon:');
    lines.push('1. Tandai setiap kesalahan dan jelaskan alasannya dalam bahasa Indonesia yang singkat.');
    lines.push('2. Beri versi perbaikan yang tetap memakai kata-kata saya sebisa mungkin, tidak jauh di atas level saya.');
    lines.push('3. Nilai tiap poin rubrik: ya, sebagian, atau belum.');
    lines.push('4. Sebutkan satu hal terpenting yang perlu saya latih berikutnya, dengan satu contoh kalimat yang benar.');
    lines.push('Jangan memuji berlebihan. Jujur saja soal level saya.');
    return lines.join('\n');
  }

  function insertAt(ta, text) {
    var s = ta.selectionStart != null ? ta.selectionStart : ta.value.length;
    var e = ta.selectionEnd != null ? ta.selectionEnd : ta.value.length;
    var before = ta.value.slice(0, s);
    var sep = before && !/\s$/.test(before) ? ' ' : '';
    ta.value = before + sep + text + ta.value.slice(e);
    var pos = (before + sep + text).length;
    ta.focus();
    try { ta.setSelectionRange(pos, pos); } catch (err) { /* abaikan */ }
    ta.dispatchEvent(new Event('input', { bubbles: true }));
  }

  Dojo.steps.write = function (step, ctx) {
    var el = ctx.el;
    var w = resolve(step, ctx.unit);
    var st = Dojo.store.state;
    var key = ctx.unit.id + ':' + (w.id || 'writing') + (step.draftKey ? ':' + step.draftKey : '');
    var saved = st.writing[key] || {};
    var level = st.level.current || st.level.placement || ctx.unit.level;

    el.appendChild(ui.card([
      h('h2', null, 'Tugas'),
      h('p', null, Dojo.pick(w.task)),
      w.situation ? h('p', { class: 'small muted' }, Dojo.pick(w.situation)) : null,
      w.minWords ? h('p', { class: 'small' }, 'Panjang: ' + w.minWords + ' sampai ' + (w.maxWords || w.minWords * 2) + ' kata.') : null
    ], 'task-card'));
    if (step.revise && saved.text) el.appendChild(ui.note('Draf sebelumnya dimuat. Perbaiki memakai rubrik dan catatan koreksi yang kamu dapat.', 'info'));

    if (w.frame && w.frame.length) {
      var ol = h('ol', { class: 'frame' });
      w.frame.forEach(function (f) { ol.appendChild(h('li', null, Dojo.pick(f))); });
      el.appendChild(h('h2', null, 'Kerangka'));
      el.appendChild(ol);
    }

    var ta = h('textarea', { id: 'write-text', lang: 'en', spellcheck: 'false', 'aria-describedby': 'wc' });
    ta.value = saved.text || '';
    if (w.phrases && w.phrases.length) {
      el.appendChild(h('h2', null, 'Frasa pembuka'));
      el.appendChild(h('p', { class: 'small muted' }, 'Ketuk untuk menyisipkan ke tulisanmu.'));
      var chips = h('div', { class: 'chips phrase-chips' });
      w.phrases.forEach(function (p) {
        chips.appendChild(h('button', { type: 'button', class: 'chip', lang: 'en', on: { click: function () { insertAt(ta, p); } } }, p));
      });
      el.appendChild(chips);
    }

    el.appendChild(h('label', { for: 'write-text', class: 'question' }, 'Tulisanmu'));
    el.appendChild(ta);
    var wc = h('p', { id: 'wc', class: 'small wordcount', 'aria-live': 'polite' });
    el.appendChild(wc);

    var after = h('div', { class: 'after-write' });
    el.appendChild(after);
    var tried = !!saved.tried;
    var saveTimer = null;

    function count() {
      var n = U.wordCount(ta.value);
      var min = w.minWords || 0, max = w.maxWords || 0;
      var msg = n + ' kata';
      if (min && n < min) msg += ' (kurang ' + (min - n) + ' lagi)';
      else if (max && n > max) msg += ' (lebih ' + (n - max) + ', coba ringkas)';
      else if (min) msg += ' (sudah sesuai target)';
      wc.textContent = msg;
      tryBtn.disabled = n < Math.max(3, Math.ceil(min / 2));
    }
    function persist() {
      st.writing[key] = { text: ta.value, checks: saved.checks || [], tried: tried, at: new Date().toISOString() };
      saved = st.writing[key];
      Dojo.store.save();
    }
    ta.addEventListener('input', function () {
      count();
      clearTimeout(saveTimer);
      saveTimer = setTimeout(persist, 600);
    });
    ctx.onCleanup(function () { clearTimeout(saveTimer); persist(); });

    var tryBtn = ui.btn('Saya sudah mencoba', function () { tried = true; persist(); tryBtn.remove(); review(); }, 'btn-secondary');
    after.appendChild(tryBtn);
    after.appendChild(h('p', { class: 'small muted' }, 'Rubrik dan model jawaban terbuka setelah kamu menulis sendiri.'));

    function review() {
      ui.clear(after);
      after.appendChild(h('h2', null, 'Periksa sendiri'));
      var checks = (saved.checks || []).slice();
      var list = h('div', { class: 'checklist' });
      (w.rubric || []).forEach(function (r, i) {
        var id = 'rb' + i;
        var cb = h('input', { type: 'checkbox', id: id });
        cb.checked = !!checks[i];
        cb.addEventListener('change', function () { checks[i] = cb.checked; saved.checks = checks; persist(); });
        list.appendChild(h('div', { class: 'check-row' }, cb, h('label', { for: id }, Dojo.pick(r.text || r))));
      });
      after.appendChild(list);

      var modelBox = h('div', { class: 'model-box' });
      var openModel = ui.btn('Buka model jawaban', function () {
        openModel.remove();
        modelBox.appendChild(h('h2', null, 'Model jawaban'));
        modelBox.appendChild(h('div', { class: 'passage', lang: 'en' }, w.model));
        if (w.modelNotes) modelBox.appendChild(h('p', { class: 'small' }, Dojo.pick(w.modelNotes)));
        modelBox.appendChild(h('p', { class: 'small muted' }, 'Bandingkan: apa yang ada di model tetapi belum ada di tulisanmu? Perbaiki tulisanmu sendiri dulu, jangan menyalin.'));
        var done = (w.rubric || []).length ? checks.filter(Boolean).length : 0;
        ctx.record(done, (w.rubric || []).length);
        ctx.ready();
      }, 'btn-secondary');
      after.appendChild(openModel);
      after.appendChild(modelBox);

      var copyNote = h('p', { class: 'small', 'aria-live': 'polite' });
      var copyBtn = ui.btn('Salin untuk dikoreksi', function () {
        persist();
        var text = correctionPrompt(w, ta.value, checks, level);
        ui.copyText(text).then(function (ok) {
          ui.clear(copyNote);
          if (ok) {
            copyNote.textContent = 'Tersalin. Tempel ke asisten AI pilihanmu. Teks permintaan juga ada di bawah.';
          } else {
            copyNote.textContent = 'Browser menolak menyalin otomatis. Pilih teks di bawah lalu salin manual.';
          }
          var pre = h('textarea', { class: 'prompt-out', readonly: true, rows: '8', 'aria-label': 'Permintaan koreksi' });
          pre.value = text;
          copyNote.appendChild(pre);
        });
      }, 'btn-secondary');
      after.appendChild(h('h2', null, 'Minta koreksi'));
      after.appendChild(h('p', { class: 'small' }, 'Tombol ini menyusun permintaan koreksi (tulisan, rubrik, level) untuk ditempel ke asisten AI. Tulisanmu tidak dikirim ke mana pun oleh aplikasi ini.'));
      after.appendChild(copyBtn);
      after.appendChild(copyNote);
    }

    count();
    if (tried) { tryBtn.remove(); review(); }
  };

  Dojo.writeKit = { correctionPrompt: correctionPrompt, resolve: resolve };
})();
