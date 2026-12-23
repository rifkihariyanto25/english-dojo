/* Beranda (dashboard), ringkasan unit, dan logika "langkah berikutnya". */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var ui = Dojo.ui, h = ui.h, t = Dojo.t, U = Dojo.util;

  function sessionDone(unitId, n) {
    var p = Dojo.store.state.progress[unitId];
    return !!p && p.sessionsDone.indexOf(n) >= 0;
  }
  function unitPassed(unitId) {
    var p = Dojo.store.state.progress[unitId];
    return !!(p && p.assessment && p.assessment.passedAt);
  }
  function unitStatus(u) {
    if (unitPassed(u.id)) return 'done';
    var p = Dojo.store.state.progress[u.id];
    if (p && (p.sessionsDone.length || Object.keys(p.stepIndex || {}).length)) return 'active';
    return 'new';
  }

  /* Pemain baru: belum ada hasil tes, belum melewati tes, dan belum ada sesi selesai atau unit lulus. */
  function isNewPlayer() {
    var st = Dojo.store.state;
    if (st.level.placement || st.level.skipped) return false;
    return !Object.keys(st.progress).some(function (id) {
      var p = st.progress[id];
      return (p.sessionsDone && p.sessionsDone.length) || (p.assessment && p.assessment.passedAt);
    });
  }

  /* Langkah berikutnya yang disarankan. */
  function next() {
    var st = Dojo.store.state;
    var units = Dojo.content.units;
    if (isNewPlayer()) {
      var pq = Dojo.content.placement ? Dojo.content.placement.questions.length : 0;
      return { kind: 'placement', hash: '#/placement', title: 'Mulai dengan tes penempatan (sekitar 10 menit)', meta: pq ? pq + ' soal membaca, tata bahasa, dan mendengar. Hasilnya menentukan titik mulai yang pas.' : 'Hasilnya menentukan titik mulai yang pas.' };
    }
    var start = 0;
    if (st.level.startUnit) {
      for (var i = 0; i < units.length; i++) if (units[i].id === st.level.startUnit) start = i;
    }
    for (var k = start; k < units.length; k++) {
      var u = units[k];
      if (unitPassed(u.id)) continue;
      for (var n = 1; n <= u.sessions.length; n++) {
        if (!sessionDone(u.id, n)) {
          var s = u.sessions[n - 1];
          return { kind: 'session', hash: '#/session/' + u.id + '/' + n, unit: u, n: n,
            title: Dojo.pick(u.title) + ' · Sesi ' + n, sub: Dojo.pick(s.title), meta: 'Sekitar ' + (s.minutes || 35) + ' menit' };
        }
      }
      return { kind: 'assessment', hash: '#/assessment/' + u.id, unit: u,
        title: Dojo.pick(u.title) + ' · Penilaian unit', meta: 'Sekitar 15 menit' };
    }
    /* Unit setelah titik awal selesai; cek unit sebelum titik awal. */
    for (var j = 0; j < start; j++) {
      if (!unitPassed(units[j].id)) return { kind: 'unit', hash: '#/unit/' + units[j].id, unit: units[j], title: Dojo.pick(units[j].title), meta: 'Unit sebelumnya yang belum selesai' };
    }
    return { kind: 'done', hash: '#/cards', title: 'Semua unit yang tersedia sudah selesai', meta: 'Ulangi kartu dan latihan wawancara sambil menunggu unit baru' };
  }

  Dojo.plan = { isNewPlayer: isNewPlayer, next: next, sessionDone: sessionDone, unitPassed: unitPassed, unitStatus: unitStatus };

  function statusLabel(s) {
    return s === 'done' ? 'Selesai' : s === 'active' ? 'Sedang dipelajari' : 'Belum mulai';
  }

  function exportBanner() {
    var st = Dojo.store.state;
    if (!Dojo.store.hasData()) return null;
    var ref = st.lastExportAt || st.createdAt;
    var days = U.daysBetween(U.today(new Date(ref)), U.today());
    if (days < 7) return null;
    if (st.exportBannerHiddenAt && U.daysBetween(U.today(new Date(st.exportBannerHiddenAt)), U.today()) < 7) return null;
    var box = h('div', { class: 'banner', role: 'status' },
      h('p', null, st.lastExportAt ? 'Sudah ' + days + ' hari sejak ekspor terakhir. Simpan cadangan kemajuanmu.' : 'Kemajuanmu hanya tersimpan di browser ini. Simpan cadangan sekali seminggu.'),
      h('div', { class: 'row' },
        h('a', { class: 'btn btn-secondary', href: '#/settings' }, 'Ekspor sekarang'),
        ui.btn('Nanti saja', function () { st.exportBannerHiddenAt = new Date().toISOString(); Dojo.store.save(); box.remove(); }, 'btn-link')));
    return box;
  }

  function levelMap() {
    var wrap = h('div', { class: 'level-map' });
    var st = Dojo.store.state;
    var cur = st.level.current || st.level.placement;
    Dojo.LEVELS.forEach(function (lv) {
      var units = Dojo.content.unitsByLevel(lv);
      var sec = h('div', { class: 'level' + (lv === cur ? ' is-current' : '') },
        h('h3', { class: 'level-name' }, lv, lv === cur ? h('span', { class: 'badge badge-plain' }, 'Levelmu') : null));
      if (!units.length) {
        sec.appendChild(h('p', { class: 'small muted' }, 'Unit untuk level ini belum tersedia.'));
      } else {
        var list = h('ul', { class: 'unit-list' });
        units.forEach(function (u) {
          var s = unitStatus(u);
          var done = (st.progress[u.id] ? st.progress[u.id].sessionsDone.length : 0);
          list.appendChild(h('li', null,
            h('a', { class: 'unit-link status-' + s, href: '#/unit/' + u.id },
              h('span', { class: 'unit-title' }, Dojo.pick(u.title)),
              h('span', { class: 'unit-meta' }, statusLabel(s) + ' · ' + done + '/' + u.sessions.length + ' sesi'))));
        });
        sec.appendChild(list);
      }
      wrap.appendChild(sec);
    });
    return wrap;
  }

  function greeting(date) {
    var hr = (date || new Date()).getHours();
    return hr < 11 ? 'Selamat pagi' : hr < 15 ? 'Selamat siang' : hr < 18 ? 'Selamat sore' : 'Selamat malam';
  }
  Dojo.greeting = greeting;

  var SPEAK_STEPS = ['shadow', 'interview', 'talk432', 'speak'];
  function goalMinutes() { return (window.DojoPrefs && window.DojoPrefs.get().goalMin) || 20; }

  function stat(icon, label, num, extra, href, cls) {
    var body = [
      h('span', { class: 'stat-top' }, Dojo.charts.icon(icon), h('span', null, label)),
      h('span', { class: 'stat-num' }, num)
    ];
    if (extra) body.push(extra);
    return h(href ? 'a' : 'div', { class: 'stat' + (cls ? ' ' + cls : ''), href: href || null }, body);
  }

  function shortcut(icon, title, sub, href, id) {
    return h('a', { class: 'shortcut', href: href, id: id || null }, Dojo.charts.icon(icon), h('span', { class: 'shortcut-title' }, title), h('span', { class: 'shortcut-sub' }, sub));
  }

  function speakingSession(nx) {
    var units = Dojo.content.units, fallback = null;
    for (var a = 0; a < units.length; a++) {
      for (var b = 0; b < units[a].sessions.length; b++) {
        var has = (units[a].sessions[b].steps || []).some(function (x) { return SPEAK_STEPS.indexOf(x.type) >= 0; });
        if (!has) continue;
        var cand = { hash: '#/session/' + units[a].id + '/' + (b + 1), label: Dojo.pick(units[a].title) + ', sesi ' + (b + 1) };
        if (!sessionDone(units[a].id, b + 1)) return cand;
        if (!fallback) fallback = cand;
      }
    }
    return fallback;
  }

  /* Tiga sesi berikutnya, dimulai dari langkah yang disarankan. */
  function upcoming(nx, isNew) {
    var units = Dojo.content.units, st = Dojo.store.state, out = [];
    var start = 0;
    if (!isNew && st.level.startUnit) for (var i = 0; i < units.length; i++) if (units[i].id === st.level.startUnit) start = i;
    for (var k = start; k < units.length && out.length < 3; k++) {
      var u = units[k];
      if (unitPassed(u.id)) continue;
      for (var n = 1; n <= u.sessions.length && out.length < 3; n++) {
        if (sessionDone(u.id, n)) continue;
        var s = u.sessions[n - 1], p = st.progress[u.id];
        var partial = !!(p && p.stepIndex && p.stepIndex[n] > 0);
        out.push({ hash: '#/session/' + u.id + '/' + n, title: Dojo.pick(u.title) + ' · Sesi ' + n, sub: Dojo.pick(s.title), min: s.minutes || 35, partial: partial });
      }
      if (out.length < 3 && u.sessions.every(function (_x, ix) { return sessionDone(u.id, ix + 1); })) {
        out.push({ hash: '#/assessment/' + u.id, title: Dojo.pick(u.title) + ' · Penilaian unit', sub: 'Tes akhir unit', min: 15, assess: true });
      }
    }
    return out;
  }

  function emptyState(icon, title, text, extra) {
    return h('div', { class: 'empty-state' }, Dojo.charts.icon(icon), h('div', null, h('strong', null, title), text ? h('p', null, text) : null, extra || null));
  }

  function heroTile(nx, isNew, todayMin, goal) {
    var st = Dojo.store.state;
    var isPlacement = nx.kind === 'placement';
    var main = h('div', { class: 'hero-main' },
      h('p', { class: 'hero-greet' }, greeting() + '.'),
      h('p', { class: 'eyebrow' }, isPlacement ? 'Selamat datang' : 'Langkah berikutnya'),
      h('h1', null, nx.title),
      nx.sub ? h('p', { class: 'lead', lang: 'en' }, nx.sub) : null,
      h('p', { class: 'muted' }, nx.meta));
    var actions = h('div', { class: 'hero-actions' },
      h('a', { class: 'btn btn-primary btn-hero', href: nx.hash, id: 'next-btn' }, isPlacement ? 'Mulai tes' : 'Lanjut belajar'));
    if (isPlacement) {
      actions.appendChild(h('button', { type: 'button', class: 'btn btn-secondary btn-hero', id: 'skip-placement', on: { click: function () {
        var first = Dojo.content.units[0];
        st.level.skipped = true;
        st.level.current = st.level.current || 'A1';
        if (first) st.level.startUnit = first.id;
        Dojo.store.save();
        Dojo.refresh();
      } } }, 'Lewati, mulai dari Unit 1'));
    }
    main.appendChild(actions);
    var inner = h('div', { class: 'hero-in' }, main);
    var tile = h('section', { class: 'tile hero', 'data-hero': nx.kind, 'aria-labelledby': 'hero-title' }, inner);
    main.querySelector('h1').id = 'hero-title';
    if (!isNew) {
      var done = todayMin >= goal;
      var label = 'Target harian: ' + todayMin + ' dari ' + goal + ' menit' + (done ? ', tercapai' : '') + '.';
      inner.appendChild(h('div', { class: 'goal' },
        Dojo.charts.ring(todayMin, goal, label, [todayMin, 'mnt']),
        h('p', { class: 'goal-text' }, h('strong', null, 'Target hari ini'), done ? 'Tercapai: ' + todayMin + ' dari ' + goal + ' menit.' : todayMin + ' dari ' + goal + ' menit. Sisa ' + (goal - todayMin) + '.')));
    }
    return tile;
  }

  Dojo.views.home = {
    render: function (el) {
      var st = Dojo.store.state, U2 = Dojo.util, C = Dojo.charts;
      var nx = next();
      var isNew = isNewPlayer();
      var today = U2.today();
      var goal = goalMinutes();
      var todayMin = C.minOf(today), yMin = C.minOf(U2.addDays(today, -1));
      var due = Dojo.leitner.dueIds();
      var hasActivity = Object.keys(st.daily).some(function (d) { return C.minOf(d) > 0; });
      var totalSec = Dojo.STRANDS.reduce(function (a, k) { return a + (st.seconds[k] || 0); }, 0);

      var banner = exportBanner();
      if (banner) el.appendChild(banner);

      var dash = h('div', { class: 'dash' + (hasActivity ? '' : ' is-empty') });
      el.appendChild(dash);

      dash.appendChild(heroTile(nx, isNew, todayMin, goal));

      /* Statistik */
      var delta = null;
      if (yMin > 0 || todayMin > 0) {
        if (yMin > 0) {
          var dd = todayMin - yMin;
          delta = h('span', { class: 'stat-delta' + (dd > 0 ? ' is-up' : '') }, (dd >= 0 ? '+' : '') + dd + ' mnt dari kemarin');
        } else {
          delta = h('span', { class: 'stat-delta' }, 'Kemarin belum belajar');
        }
      }
      var cur = st.level.current || st.level.placement;
      dash.appendChild(h('section', { class: 't-stats', 'aria-label': 'Ringkasan' }, h('div', { class: 'stats' },
        stat('flame', 'Hari beruntun', String(Dojo.store.currentStreak()), null, null),
        stat('cards', 'Kartu jatuh tempo', String(due.length), null, '#/cards', due.length ? 'stat-alert' : ''),
        stat('clock', 'Menit hari ini', String(todayMin), delta, null),
        stat('award', 'Level CEFR', cur || 'Belum', h('span', { class: 'stat-delta' }, cur ? 'Lihat kemajuan' : 'Ikuti tes penempatan'), cur ? '#/progress' : '#/placement'))));

      /* Pintasan */
      var sp = speakingSession(nx);
      var firstUnit = Dojo.content.units[0];
      var shorts = h('div', { class: 'shortcuts' },
        isNew && firstUnit
          ? shortcut('book', 'Buka Unit 1', Dojo.pick(firstUnit.title), '#/unit/' + firstUnit.id, 'sc-session')
          : shortcut('book', 'Sesi hari ini', nx.kind === 'session' ? 'Unit ' + nx.unit.order + ', sesi ' + nx.n : nx.title, nx.hash, 'sc-session'),
        shortcut('cards', 'Ulasan kartu', due.length ? due.length + ' kartu jatuh tempo' : 'Tidak ada yang jatuh tempo', '#/cards', 'sc-cards'),
        sp ? shortcut('mic', 'Latihan bicara', sp.label, sp.hash, 'sc-speak') : null,
        shortcut('test', 'Tes penempatan', st.level.placement ? 'Level terakhir ' + st.level.placement : 'Perkiraan level awalmu', '#/placement', 'sc-placement'));
      dash.appendChild(h('section', { class: 'tile t-short', 'aria-labelledby': 'h-short' }, h('div', { class: 'tile-head' }, h('h2', { id: 'h-short' }, 'Mulai dari sini')), shorts));

      /* Ulasan jatuh tempo */
      var dueTile = h('section', { class: 'tile t-due', 'aria-labelledby': 'h-due' });
      var dh = h('div', { class: 'tile-head' }, h('h2', { id: 'h-due' }, 'Ulasan jatuh tempo'));
      if (due.length) dh.appendChild(h('a', { class: 'btn btn-primary btn-small', href: '#/cards' }, 'Ulas ' + due.length + ' kartu'));
      dueTile.appendChild(dh);
      if (due.length) {
        var rows = h('ul', { class: 'rows' });
        due.slice(0, 4).forEach(function (id) {
          var c = Dojo.content.card(id).card, sc = st.cards[id];
          rows.appendChild(h('li', { class: 'row-item' },
            h('span', { class: 'row-ico' }, C.icon('cards')),
            h('span', { class: 'row-main' }, h('span', { class: 'row-title', lang: 'en' }, c.en), h('span', { class: 'row-sub', style: 'display:block' }, c.meaning)),
            h('span', { class: 'chip-tag' }, 'Kotak ' + sc.box)));
        });
        dueTile.appendChild(rows);
        if (due.length > 4) dueTile.appendChild(h('p', { class: 'small muted', style: 'margin:.5rem 0 0' }, '+' + (due.length - 4) + ' kartu lain.'));
      } else {
        var known = Object.keys(st.cards).filter(function (id) { return Dojo.content.card(id); });
        var nextDue = known.map(function (id) { return st.cards[id].due; }).sort()[0];
        dueTile.appendChild(emptyState('check', 'Tidak ada kartu jatuh tempo',
          nextDue ? 'Kartu berikutnya jatuh tempo ' + C.dayLabel(nextDue) + ' (' + Math.max(0, U2.daysBetween(today, nextDue)) + ' hari lagi).' : 'Kartu baru muncul saat kamu mengerjakan sesi.',
          h('a', { class: 'btn-link', href: '#/cards' }, 'Lihat semua kartu')));
      }
      dash.appendChild(dueTile);

      /* Sesi berikutnya + progres unit */
      var nextTile = h('section', { class: 'tile t-next', 'aria-labelledby': 'h-next' }, h('div', { class: 'tile-head' }, h('h2', { id: 'h-next' }, 'Sesi berikutnya')));
      var focusUnit = nx.unit || (isNew ? firstUnit : null);
      if (focusUnit && !isNew) {
        var dn = (st.progress[focusUnit.id] ? st.progress[focusUnit.id].sessionsDone.length : 0), tot = focusUnit.sessions.length;
        nextTile.appendChild(h('div', { class: 'unit-now' },
          C.ring(dn, tot, 'Progres ' + Dojo.pick(focusUnit.title) + ': ' + dn + ' dari ' + tot + ' sesi selesai.', [dn + '/' + tot, 'sesi']),
          h('p', { class: 'goal-text', style: 'margin:0' }, h('strong', null, Dojo.pick(focusUnit.title)), dn + ' dari ' + tot + ' sesi selesai')));
      }
      var queue = upcoming(nx, isNew);
      if (queue.length) {
        var qr = h('ul', { class: 'rows' });
        queue.forEach(function (q) {
          qr.appendChild(h('li', { class: 'row-item' },
            h('span', { class: 'row-ico' }, C.icon(q.assess ? 'test' : 'book')),
            h('span', { class: 'row-main' }, h('span', { class: 'row-title' }, q.title), h('span', { class: 'row-sub', lang: q.assess ? null : 'en', style: 'display:block' }, q.sub + ' · ' + q.min + ' menit')),
            h('a', { class: 'btn btn-secondary btn-small', href: q.hash, 'aria-label': (q.partial ? 'Lanjutkan ' : 'Mulai ') + q.title }, q.partial ? 'Lanjutkan' : 'Mulai')));
        });
        nextTile.appendChild(qr);
      } else {
        nextTile.appendChild(emptyState('check', 'Semua unit yang tersedia sudah selesai', 'Ulangi kartu sambil menunggu unit baru.'));
      }
      dash.appendChild(nextTile);

      /* Aktivitas */
      var actTile = h('section', { class: 'tile t-act', 'aria-labelledby': 'h-act' }, h('div', { class: 'tile-head' }, h('h2', { id: 'h-act' }, 'Aktivitas belajar')));
      if (hasActivity) {
        var days = [];
        for (var i = 13; i >= 0; i--) days.push(U2.addDays(today, -i));
        var wk = C.weekBars();
        actTile.appendChild(h('div', { class: 'chart-pair' },
          h('div', null, h('p', { class: 'chart-title' }, 'Menit per hari'), h('p', { class: 'chart-note' }, '14 hari terakhir'), C.areaChart(days)),
          h('div', null, h('p', { class: 'chart-title' }, 'Minggu ini'), h('p', { class: 'chart-note' }, wk.total + ' menit sejak Senin'), wk.el)));
      } else {
        actTile.appendChild(emptyState('progress', 'Belum ada aktivitas', 'Grafik menit belajar, keseimbangan empat untai, dan konsistensi 12 minggu muncul di sini setelah sesi pertamamu.'));
      }
      dash.appendChild(actTile);

      if (hasActivity) {
        /* Keseimbangan empat untai */
        var strandTile = h('section', { class: 'tile t-strand', 'aria-labelledby': 'h-strand' }, h('div', { class: 'tile-head' }, h('h2', { id: 'h-strand' }, 'Keseimbangan empat untai')));
        strandTile.appendChild(h('p', { class: 'tile-sub' }, 'Total waktu belajar'));
        var segs = Dojo.STRANDS.map(function (k) { return { key: k, value: st.seconds[k] || 0 }; });
        var legend = h('ul', { class: 'legend' });
        var parts = [];
        Dojo.STRANDS.forEach(function (k) {
          var sec = st.seconds[k] || 0, pct = totalSec ? Math.round((sec / totalSec) * 100) : 0;
          parts.push(t('strand.' + k) + ' ' + pct + ' persen');
          legend.appendChild(h('li', null, h('span', { class: 'sw c-' + k }), h('span', null, t('strand.' + k)), h('span', { class: 'v' }, U2.minutes(sec) + ' mnt · ' + pct + '%')));
        });
        strandTile.appendChild(h('div', { class: 'donut-wrap' },
          C.donut(segs, totalSec, 'Keseimbangan empat untai: ' + parts.join(', ') + '.', [U2.minutes(totalSec), 'menit']), legend));
        if (totalSec >= 30 * 60) {
          var low = Dojo.STRANDS.filter(function (k) { return (st.seconds[k] || 0) / totalSec < 0.15; });
          strandTile.appendChild(h('p', { class: 'small muted', style: 'margin:.75rem 0 0' }, low.length ? 'Tertinggal: ' + low.map(function (k) { return t('strand.' + k); }).join(', ') + '. Idealnya tiap untai sekitar 25 persen.' : 'Keempat untai seimbang. Idealnya tiap untai sekitar 25 persen.'));
        } else {
          strandTile.appendChild(h('p', { class: 'small muted', style: 'margin:.75rem 0 0' }, 'Idealnya tiap untai sekitar 25 persen waktu belajar.'));
        }
        dash.appendChild(strandTile);

        /* Heatmap */
        var heat = C.heatmap(12);
        dash.appendChild(h('section', { class: 'tile t-heat', 'aria-labelledby': 'h-heat' },
          h('div', { class: 'tile-head' }, h('h2', { id: 'h-heat' }, 'Konsistensi 12 minggu')),
          h('p', { class: 'tile-sub' }, 'Aktif ' + heat.active + ' dari ' + heat.days + ' hari. Kolom paling kanan adalah minggu ini.'), heat.el));
      }

      /* Peta level */
      dash.appendChild(h('section', { class: 'tile t-level', 'aria-labelledby': 'h-level' }, h('div', { class: 'tile-head' }, h('h2', { id: 'h-level' }, 'Peta level')), levelMap()));
      return null;
    }
  };

  /* Ringkasan satu unit: sesi, can-do, dan penilaian. */
  Dojo.views.unit = {
    render: function (el, params) {
      var u = Dojo.content.unit(params[0]);
      if (!u) return Dojo.views.notfound.render(el);
      var st = Dojo.store.state;
      el.appendChild(h('p', { class: 'eyebrow' }, u.level + ' · Unit ' + (u.order || '')));
      el.appendChild(h('h1', null, Dojo.pick(u.title)));
      if (u.scenario) el.appendChild(h('p', { class: 'lead' }, Dojo.pick(u.scenario)));
      if (u.draft) el.appendChild(ui.note('Isi unit ini masih draf dan perlu diperiksa pengajar manusia.', 'info'));
      var list = h('ol', { class: 'session-list' });
      u.sessions.forEach(function (s, i) {
        var n = i + 1;
        var done = sessionDone(u.id, n);
        list.appendChild(h('li', null, h('a', { class: 'session-link' + (done ? ' is-done' : ''), href: '#/session/' + u.id + '/' + n },
          h('span', null, 'Sesi ' + n + ': ', h('span', { lang: 'en' }, Dojo.pick(s.title))),
          h('span', { class: 'unit-meta' }, done ? 'Selesai' : 'Sekitar ' + (s.minutes || 35) + ' menit'))));
      });
      el.appendChild(ui.card([h('h2', null, 'Sesi'), list]));
      var p = st.progress[u.id];
      var a = p && p.assessment;
      el.appendChild(ui.card([
        h('h2', null, 'Penilaian unit'),
        h('p', null, a ? 'Skor terakhir: ' + a.score + '/' + a.total + (a.passedAt ? ' (lulus)' : ' (belum lulus, minimal 70 persen)') : 'Kerjakan setelah sesi 5. Lulus bila skor minimal 70 persen.'),
        h('a', { class: 'btn btn-secondary', href: '#/assessment/' + u.id }, a ? 'Ulangi penilaian' : 'Buka penilaian')]));
      var cd = h('ul', { class: 'cando-list' });
      (u.cando || []).forEach(function (c) {
        cd.appendChild(h('li', null, h('span', { class: 'badge badge-plain' }, t('skill.' + c.skill)), ' ', Dojo.pick(c.text)));
      });
      el.appendChild(ui.card([h('h2', null, 'Yang dilatih (can-do)'), cd]));
    }
  };
})();
