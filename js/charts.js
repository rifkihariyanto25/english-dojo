/*
 * Grafik buatan sendiri (SVG dan CSS, tanpa pustaka): cincin progres, donat, grafik area halus, batang mingguan, heatmap.
 * Semua grafik punya padanan teks untuk pembaca layar (aria-label ringkas dan tabel tersembunyi) dan tooltip saat hover atau ketuk.
 */
(function () {
  'use strict';
  var Dojo = window.Dojo;
  var h = Dojo.ui.h, U = Dojo.util;
  var SVGNS = 'http://www.w3.org/2000/svg';
  var DAY = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

  function svg(tag, attrs, kids) {
    var el = document.createElementNS(SVGNS, tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    (kids || []).forEach(function (c) { el.appendChild(c); });
    return el;
  }

  function icon(name, cls) {
    var s = svg('svg', { 'class': 'icon' + (cls ? ' ' + cls : ''), 'aria-hidden': 'true', focusable: 'false' });
    var use = document.createElementNS(SVGNS, 'use');
    use.setAttribute('href', '#i-' + name);
    s.appendChild(use);
    return s;
  }

  /* Tanggal "YYYY-MM-DD" menjadi objek Date lokal, dan label singkat. */
  function toDate(day) { var p = day.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function dayLabel(day) { var d = toDate(day); return DAY[d.getDay()] + ', ' + d.getDate() + ' ' + MON[d.getMonth()]; }

  function secOf(day) {
    var d = Dojo.store.state.daily[day];
    if (!d) return 0;
    return Dojo.STRANDS.reduce(function (a, s) { return a + (d[s] || 0); }, 0);
  }
  function minOf(day) { return U.minutes(secOf(day)); }

  /* Cincin progres. center: [angka, keterangan kecil]. */
  function ring(value, max, label, center, cls) {
    var pct = max ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
    var wrap = h('div', { class: 'ring' + (cls ? ' ' + cls : '') + (pct >= 100 ? ' is-done' : ''), role: 'img', 'aria-label': label });
    wrap.appendChild(svg('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true', focusable: 'false' }, [
      svg('circle', { 'class': 'trk', cx: 50, cy: 50, r: 42 }),
      svg('circle', { 'class': 'val', cx: 50, cy: 50, r: 42, pathLength: 100, 'stroke-dasharray': pct.toFixed(2) + ' 100' })
    ]));
    wrap.appendChild(h('div', { class: 'ring-center', 'aria-hidden': 'true' },
      h('span', { class: 'ring-num' }, String(center[0])), center[1] ? h('span', { class: 'ring-sub' }, center[1]) : null));
    return wrap;
  }

  /* Donat beberapa segmen: segs = [{key, value}], urutan sesuai larik. */
  function donut(segs, total, label, center) {
    var wrap = h('div', { class: 'donut', role: 'img', 'aria-label': label });
    var kids = [svg('circle', { 'class': 'trk', cx: 50, cy: 50, r: 40 })];
    var offset = 0;
    segs.forEach(function (s) {
      var pct = total ? (s.value / total) * 100 : 0;
      if (pct <= 0) return;
      var gap = pct > 3 ? 1 : 0;
      kids.push(svg('circle', { 'class': 'seg-arc c-' + s.key, cx: 50, cy: 50, r: 40, pathLength: 100,
        'stroke-dasharray': Math.max(pct - gap, 0.5).toFixed(2) + ' 100', 'stroke-dashoffset': (-offset).toFixed(2) }));
      offset += pct;
    });
    wrap.appendChild(svg('svg', { viewBox: '0 0 100 100', 'aria-hidden': 'true', focusable: 'false' }, kids));
    wrap.appendChild(h('div', { class: 'ring-center', 'aria-hidden': 'true' },
      h('span', { class: 'ring-num' }, String(center[0])), center[1] ? h('span', { class: 'ring-sub' }, center[1]) : null));
    return wrap;
  }

  /* Kurva halus lewat titik dengan batas kontrol agar tidak melampaui data. */
  function smoothPath(pts) {
    if (!pts.length) return '';
    var d = 'M' + pts[0][0].toFixed(2) + ' ' + pts[0][1].toFixed(2);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      var lo = Math.min(p1[1], p2[1]), hi = Math.max(p1[1], p2[1]);
      var c1y = Math.max(lo, Math.min(hi, p1[1] + (p2[1] - p0[1]) / 6));
      var c2y = Math.max(lo, Math.min(hi, p2[1] - (p3[1] - p1[1]) / 6));
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(2) + ' ' + c1y.toFixed(2) + ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(2) + ' ' + c2y.toFixed(2) + ' ' + p2[0].toFixed(2) + ' ' + p2[1].toFixed(2);
    }
    return d;
  }

  function hiddenTable(caption, head, rows) {
    var t = h('table', null, h('caption', null, caption));
    t.appendChild(h('thead', null, h('tr', null, head.map(function (x) { return h('th', { scope: 'col' }, x); }))));
    var tb = h('tbody');
    rows.forEach(function (r) { tb.appendChild(h('tr', null, r.map(function (x) { return h('td', null, String(x)); }))); });
    t.appendChild(tb);
    return h('div', { class: 'visually-hidden' }, t);
  }

  /* Grafik area: menit belajar per hari, n hari terakhir. */
  function areaChart(days) {
    var vals = days.map(minOf);
    var n = vals.length;
    var max = Math.max.apply(null, vals.concat([10]));
    var niceMax = max <= 20 ? 20 : Math.ceil(max / 10) * 10;
    var pts = vals.map(function (v, i) { return [((i + 0.5) * 100) / n, 100 - (v / niceMax) * 86]; });
    var line = smoothPath(pts);
    var area = line + ' L' + pts[n - 1][0].toFixed(2) + ' 100 L' + pts[0][0].toFixed(2) + ' 100 Z';
    var total = vals.reduce(function (a, b) { return a + b; }, 0);
    var activeDays = vals.filter(function (v) { return v > 0; }).length;
    var summary = 'Menit belajar per hari, ' + n + ' hari terakhir: total ' + total + ' menit, aktif ' + activeDays + ' hari, tertinggi ' + max + ' menit.';
    var root = h('div', { class: 'chart' });
    var plot = h('div', { class: 'plot', role: 'img', 'aria-label': summary });
    plot.appendChild(svg('svg', { viewBox: '0 0 100 100', preserveAspectRatio: 'none', 'aria-hidden': 'true', focusable: 'false' }, [
      svg('line', { 'class': 'gl', x1: 0, x2: 100, y1: 14, y2: 14 }),
      svg('line', { 'class': 'gl', x1: 0, x2: 100, y1: 57, y2: 57 }),
      svg('line', { 'class': 'gl', x1: 0, x2: 100, y1: 100, y2: 100 }),
      svg('path', { 'class': 'area', d: area }),
      svg('path', { 'class': 'line', d: line })
    ]));
    plot.appendChild(h('span', { class: 'plot-ymax', 'aria-hidden': 'true' }, niceMax + ' mnt'));
    var hits = h('div', { class: 'plot-hits', 'aria-hidden': 'true' });
    days.forEach(function (d, i) {
      hits.appendChild(h('span', { class: 'hit', 'data-tip': dayLabel(d) + ': ' + vals[i] + ' menit', 'data-y': pts[i][1].toFixed(1) }));
    });
    plot.appendChild(hits);
    plot.appendChild(h('span', { class: 'plot-dot', hidden: true }));
    root.appendChild(plot);
    var x = h('div', { class: 'xaxis', 'aria-hidden': 'true' });
    days.forEach(function (d, i) { x.appendChild(h('span', null, (i % 3 === (n - 1) % 3) ? String(toDate(d).getDate()) : '')); });
    root.appendChild(x);
    root.appendChild(hiddenTable('Menit belajar per hari', ['Tanggal', 'Menit'], days.map(function (d, i) { return [dayLabel(d), vals[i]]; })));
    attachTips(root);
    return root;
  }

  /* Batang mingguan: Senin sampai Minggu pada minggu berjalan. */
  function weekBars() {
    var today = U.today();
    var dow = (toDate(today).getDay() + 6) % 7;
    var monday = U.addDays(today, -dow);
    var days = [], vals = [];
    for (var i = 0; i < 7; i++) {
      var d = U.addDays(monday, i);
      days.push(d);
      vals.push(d > today ? 0 : minOf(d));
    }
    var max = Math.max.apply(null, vals.concat([10]));
    var total = vals.reduce(function (a, b) { return a + b; }, 0);
    var summary = 'Menit belajar minggu ini: total ' + total + ' menit. ' + days.map(function (d, i) { return DAY[toDate(d).getDay()] + ' ' + vals[i]; }).join(', ') + '.';
    var root = h('div', { class: 'chart' });
    var bars = h('div', { class: 'bars', role: 'img', 'aria-label': summary });
    days.forEach(function (d, i) {
      var col = h('div', { class: 'bar-col' + (d === today ? ' is-today' : '') + (vals[i] === 0 ? ' is-zero' : ''), 'data-tip': (d === today ? 'Hari ini' : dayLabel(d)) + ': ' + vals[i] + ' menit' });
      var bar = h('div', { class: 'bar', style: 'height:' + (vals[i] ? Math.max(4, Math.round((vals[i] / max) * 92)) : 0) + '%' });
      col.appendChild(bar);
      col.__anchor = bar;
      bars.appendChild(col);
    });
    root.appendChild(bars);
    var x = h('div', { class: 'bars-x', 'aria-hidden': 'true' });
    days.forEach(function (d) { x.appendChild(h('span', { class: d === today ? 'is-today' : '' }, DAY[toDate(d).getDay()])); });
    root.appendChild(x);
    root.appendChild(hiddenTable('Menit belajar minggu ini', ['Hari', 'Menit'], days.map(function (d, i) { return [dayLabel(d), vals[i]]; })));
    attachTips(root);
    return { el: root, total: total };
  }

  /* Heatmap aktivitas 12 minggu (kolom = minggu, baris = Senin sampai Minggu). */
  function heatmap(weeks) {
    var today = U.today();
    var dow = (toDate(today).getDay() + 6) % 7;
    var start = U.addDays(U.addDays(today, -dow), -(weeks - 1) * 7);
    var grid = h('div', { class: 'heat', role: 'img' });
    var active = 0, totalMin = 0, count = 0;
    var weekTotals = [];
    for (var w = 0; w < weeks; w++) {
      var wt = 0;
      for (var d = 0; d < 7; d++) {
        var day = U.addDays(start, w * 7 + d);
        var cell;
        if (day > today) {
          cell = h('i', { class: 'fut' });
        } else {
          var sec = secOf(day), m = U.minutes(sec);
          count++;
          var lvl = sec <= 0 ? 0 : m < 10 ? 1 : m < 20 ? 2 : m < 35 ? 3 : 4;
          if (sec > 0) active++;
          totalMin += m; wt += m;
          cell = h('i', { class: lvl ? 'h' + lvl : '', 'data-tip': dayLabel(day) + ': ' + (m ? m + ' menit' : 'tidak belajar') });
        }
        grid.appendChild(cell);
      }
      weekTotals.push([dayLabel(U.addDays(start, w * 7)) + ' dan 6 hari sesudahnya', wt]);
    }
    grid.setAttribute('aria-label', 'Aktivitas ' + weeks + ' minggu terakhir: aktif ' + active + ' dari ' + count + ' hari, total ' + totalMin + ' menit.');
    var root = h('div', { class: 'chart heat-wrap' });
    root.appendChild(grid);
    var legend = h('div', { class: 'heat-legend', 'aria-hidden': 'true' }, 'Sedikit');
    [0, 1, 2, 3, 4].forEach(function (l) { legend.appendChild(h('i', { style: 'background:var(--heat-' + l + ')' })); });
    legend.appendChild(document.createTextNode('Banyak'));
    root.appendChild(legend);
    root.appendChild(hiddenTable('Menit belajar per minggu', ['Minggu', 'Menit'], weekTotals));
    attachTips(root);
    return { el: root, active: active, days: count, minutes: totalMin };
  }

  /* Tooltip: hover, fokus, atau ketuk. Satu tooltip per grafik; ketuk di luar menutupnya. */
  var current = null;
  document.addEventListener('pointerdown', function (e) {
    if (current && !current.root.contains(e.target)) current.hide();
  });
  function attachTips(root) {
    var tip = h('div', { class: 'tip', hidden: true, 'aria-hidden': 'true' });
    root.appendChild(tip);
    var on = null, timer = null;
    function hide() {
      tip.hidden = true;
      if (on) on.classList.remove('is-on');
      on = null;
      var dot = root.querySelector('.plot-dot');
      if (dot) dot.hidden = true;
    }
    function show(el) {
      if (on && on !== el) on.classList.remove('is-on');
      on = el;
      el.classList.add('is-on');
      tip.textContent = el.getAttribute('data-tip');
      tip.hidden = false;
      var rr = root.getBoundingClientRect();
      var anchor = el.__anchor || el;
      var y = el.getAttribute('data-y');
      var dot = root.querySelector('.plot-dot');
      if (y !== null && dot) {
        var plot = dot.parentNode, pr = plot.getBoundingClientRect(), er = el.getBoundingClientRect();
        dot.style.left = (er.left + er.width / 2 - pr.left) + 'px';
        dot.style.top = (pr.height * parseFloat(y) / 100) + 'px';
        dot.hidden = false;
        anchor = dot;
      }
      var ar = anchor.getBoundingClientRect();
      var left = ar.left + ar.width / 2 - rr.left;
      var half = tip.offsetWidth / 2;
      left = Math.max(half, Math.min(rr.width - half, left));
      tip.style.left = left + 'px';
      tip.style.top = (ar.top - rr.top) + 'px';
    }
    function find(e) { return e.target.closest ? e.target.closest('[data-tip]') : null; }
    root.addEventListener('pointerover', function (e) { var el = find(e); if (el && root.contains(el)) { current = { root: root, hide: hide }; clearTimeout(timer); show(el); if (e.pointerType === 'touch') timer = setTimeout(hide, 3000); } });
    root.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'touch') hide(); });
    root.addEventListener('click', function (e) { var el = find(e); if (el) { current = { root: root, hide: hide }; show(el); } });
    root.addEventListener('focusin', function (e) { var el = find(e); if (el) show(el); });
  }

  Dojo.charts = { icon: icon, ring: ring, donut: donut, areaChart: areaChart, weekBars: weekBars, heatmap: heatmap, minOf: minOf, dayLabel: dayLabel, toDate: toDate, svg: svg };
})();
