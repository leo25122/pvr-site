/* The recording on the home page: written again under the visitor's eyes, then measured with two markers, with the gestures PVR has.
   The samples are those of the file (assets/js/recording.js, made by tools/make_recording.py). No library. */
(function () {
  'use strict';
  var box = document.getElementById('rec'), D = window.PVR_RECORDING;
  if (!box || !D) return;
  var cv = box.querySelector('canvas'), ctx = cv.getContext && cv.getContext('2d');
  if (!ctx) return;
  var IT = document.documentElement.lang === 'it';
  // With the animations of Windows switched off (many plant PCs) the recording is still written, but the view changes at once: no zoom, no pan.
  var CUT = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var SANS = 'Barlow, "Segoe UI", sans-serif', HEAD = '"Barlow Semi Condensed", Barlow, "Segoe UI", sans-serif', MONO = 'Consolas, "Cascadia Mono", Menlo, monospace';

  /* ── the samples ──────────────────────────────────────────────────────── */
  var N = D.n, T = new Float64Array(N), S = {}, last = N - 1;
  function unpack(s) {
    var o = new Int32Array(N), k = 0, i = 0;
    while (i < s.length) {
      if (s.charAt(i) === '~') { var e = s.indexOf(';', i); o[k++] = +s.slice(i + 1, e); i = e + 1; }
      else o[k++] = s.charCodeAt(i++) - 80;
    }
    return o;
  }
  (function () {
    var d = unpack(D.t), i, t = -D.step;
    for (i = 0; i < N; i++) { t += D.step + d[i]; T[i] = t; }
    Object.keys(D.analog).forEach(function (k) {
      var q = unpack(D.analog[k].d), v = new Float32Array(N), a = 0;
      for (var j = 0; j < N; j++) { a += q[j]; v[j] = a * D.analog[k].q; }
      S[k] = v;
    });
  })();
  var END = T[last], M = D.told;
  function at(t) {                                   // the last sample not after an instant
    var i = Math.max(0, Math.min(last, Math.floor(t / D.step)));
    while (i < last && T[i + 1] <= t) i++;
    while (i > 0 && T[i] > t) i--;
    return i;
  }
  function near(t) { var i = at(t); return i < last && T[i + 1] - t < t - T[i] ? i + 1 : i; }
  function bit(k, i) { var e = D.bool[k], v = e[0]; for (var j = 1; j < e.length && e[j] <= i; j++) v = 1 - v; return v; }

  var LANES = [
    { k: 'Running', c: '#5fdca0', off: '#ff6a6a' },
    { k: 'Speed', u: 'm/min', c: '#5aaaff', lo: -2, hi: 45, d: 1 },
    { k: 'Motor_Current', u: 'A', c: '#4fd8a4', lo: -3, hi: 18, d: 1 },
    { k: 'Gripper_Cmd', c: '#c3d2e6' },
    { k: 'Gripper_Closed', c: '#6fdcff' },
    { k: 'Air_Pressure', u: 'bar', c: '#ffb84d', lo: 2.9, hi: 6.55, d: 2 }
  ];

  /* ── numbers and hours as the program writes them ─────────────────────── */
  function dec(v, d) { var s = v.toFixed(d); if (+s === 0) s = (0).toFixed(d); return IT ? s.replace('.', ',') : s; }     // never "-0.0"
  var DAY = Math.floor(D.start / 10) - 62135596800e6 + 3600e6;      // the clock of the PC that recorded, one hour from UTC, in microseconds
  function hour(t, digits) {
    var us = (DAY + Math.round(t)) % 86400e6, s = Math.floor(us / 1e6), p = function (n) { return (n < 10 ? '0' : '') + n; };
    return p(Math.floor(s / 3600)) + ':' + p(Math.floor(s / 60) % 60) + ':' + p(s % 60) + (digits ? '.' + ('000000' + us % 1e6).slice(-6).slice(0, digits) : '');
  }
  function span(us) { return us >= 999500 ? [dec(us / 1e6, 1), 's'] : [String(Math.round(us / 1000)), 'ms']; }

  /* ── the view ─────────────────────────────────────────────────────────── */
  var W = 0, H = 0, X0 = 0, XL = 0, narrow = false, dpr = 1, TOP = 34;
  var ALL = [-END * .004, END * 1.012], view = ALL.slice(), marks = [T[M.cycles[1][0]], T[M.cycles[1][1]]], shown = 0;   // shown: how much of the markers is seen, 0..1
  var head = 0, cursor = null, step = -1, dirty = true, big = null;
  function X(t) { return X0 + (t - view[0]) / (view[1] - view[0]) * (W - X0); }
  function timeAt(x) { return view[0] + (x - X0) / (W - X0) * (view[1] - view[0]); }

  function size() {
    var r = cv.getBoundingClientRect();
    W = Math.max(280, Math.round(r.width)); H = Math.max(260, Math.round(r.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    narrow = W < 760;
    XL = narrow ? 14 : Math.max(32, (W - 1200) / 2 + 32);
    X0 = narrow ? 0 : XL + 150;
    var gap = narrow ? 24 : 13, units = 0, y = TOP + (narrow ? 20 : 14), free;
    LANES.forEach(function (l) { units += l.u ? 1 : .36; });
    free = H - y - 14 - gap * (LANES.length - 1);
    LANES.forEach(function (l) { l.y = y; l.h = free / units * (l.u ? 1 : .36); y += l.h + gap; });
    dirty = true;
  }

  /* ── drawing ──────────────────────────────────────────────────────────── */
  function line(x1, y1, x2, y2) { ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
  function pill(x, y, w, h, r) { ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }

  function ruler() {
    var room = narrow ? 92 : 132, us = (view[1] - view[0]) / (W - X0), steps = [1e4, 2e4, 5e4, 1e5, 2e5, 5e5, 1e6, 2e6, 5e6], s = steps[steps.length - 1], i;
    for (i = 0; i < steps.length; i++) if (steps[i] / us >= room) { s = steps[i]; break; }
    var digits = s >= 1e6 ? 0 : s >= 1e5 ? 1 : 2, first = Math.ceil(((DAY + view[0]) / (s / 5))) * (s / 5) - DAY;
    ctx.font = '12px ' + MONO; ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    for (var t = first; t <= view[1]; t += s / 5) {
      var x = Math.round(X(t)) + .5, main = Math.abs((DAY + t) / s - Math.round((DAY + t) / s)) < 1e-6;
      ctx.strokeStyle = main ? 'rgba(255,255,255,.5)' : 'rgba(255,255,255,.2)'; ctx.lineWidth = 1;
      line(x, TOP - (main ? 11 : 5), x, TOP);
      if (!main) continue;
      ctx.strokeStyle = 'rgba(255,255,255,.07)'; line(x, TOP, x, H);
      if (x + 70 < W && !(shown > .5 && marks.some(function (m) { var d = X(m) - x; return d > -16 && d < 84; }))) { ctx.fillStyle = '#a9bbd2'; ctx.fillText(hour(t, digits), x + 6, TOP - 6); }
    }
    ctx.strokeStyle = 'rgba(255,255,255,.34)'; line(narrow ? 0 : X0, TOP + .5, W, TOP + .5);
  }

  function analog(l, upTo) {
    var v = S[l.k], k = l.h / (l.hi - l.lo), base = l.y + l.h, y = function (a) { return base - (a - l.lo) * k; };
    var i = Math.max(0, at(view[0]) - 1), to = Math.min(upTo, at(view[1]) + 1), each = (view[1] - view[0]) / (W - X0) < 1400, n = 0;
    if (to <= i) return null;
    ctx.beginPath();
    if (each) for (; i <= to; i++) { var px = X(T[i]); if (n++) ctx.lineTo(px, y(v[i])); else ctx.moveTo(px, y(v[i])); }
    else {
      // many samples in one column of the screen: the lowest and the highest of them, so that no peak is lost
      var col = -1e9, lo = 0, hi = 0, end = 0, put = function () { if (col < -1e8) return; if (n++) ctx.lineTo(col, y(lo)); else ctx.moveTo(col, y(lo)); if (hi !== lo) ctx.lineTo(col, y(hi)); ctx.lineTo(col, y(end)); };
      for (; i <= to; i++) {
        var c = Math.round(X(T[i]) * dpr) / dpr;
        if (c !== col) { put(); col = c; lo = hi = v[i]; } else { if (v[i] < lo) lo = v[i]; if (v[i] > hi) hi = v[i]; }
        end = v[i];
      }
      put();
    }
    ctx.lineJoin = 'round';
    ctx.strokeStyle = l.c; ctx.globalAlpha = .2; ctx.lineWidth = 6; ctx.stroke();
    ctx.globalAlpha = 1; ctx.lineWidth = 1.7; ctx.stroke();
    var xe = X(T[to]);
    ctx.lineTo(xe, base); ctx.lineTo(X(T[Math.max(0, at(view[0]) - 1)]), base); ctx.closePath();
    var g = ctx.createLinearGradient(0, l.y, 0, base); g.addColorStop(0, l.c); g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.globalAlpha = .13; ctx.fillStyle = g; ctx.fill(); ctx.globalAlpha = 1;
    if (each && (view[1] - view[0]) / (W - X0) < 180) {              // close enough: every sample is a dot, as in PVR
      ctx.fillStyle = l.c;
      for (i = Math.max(0, at(view[0])); i <= to; i++) { ctx.beginPath(); ctx.arc(X(T[i]), y(v[i]), 2, 0, 7); ctx.fill(); }
    }
    return y(v[to]);
  }

  function bits(l, upTo) {
    var e = D.bool[l.k], v = e[0], from = 0, y1 = l.y, y0 = l.y + l.h, x;
    for (var j = 1; j <= e.length; j++) {
      var to = j < e.length ? e[j] : last, stop = Math.min(to, upTo), a = Math.max(X0, X(T[from])), b = Math.min(W, X(T[stop]));
      var c = !v && l.off ? l.off : l.c;
      if (b > a) {
        ctx.fillStyle = ctx.strokeStyle = c;
        if (v || l.off) { ctx.globalAlpha = v ? .2 : .26; ctx.fillRect(a, y1, b - a, l.h); }
        ctx.globalAlpha = v ? 1 : l.off ? 1 : .55; ctx.lineWidth = v || l.off ? 1.8 : 1.2;
        line(a, v ? y1 : y0, b, v ? y1 : y0);
      }
      x = X(T[to]);
      if (to < upTo && j < e.length && x >= X0 && x <= W) { ctx.globalAlpha = 1; ctx.strokeStyle = l.off || l.c; ctx.lineWidth = 1.8; line(x, y0, x, y1); }
      ctx.globalAlpha = 1;
      if (to >= upTo) break;
      from = to; v = 1 - v;
    }
  }

  function labels(i) {
    LANES.forEach(function (l) {
      var v = l.u ? dec(S[l.k][i], l.d) + ' ' + l.u : bit(l.k, i) ? 'TRUE' : 'FALSE', c = l.off && v === 'FALSE' ? l.off : l.c;
      ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic';
      if (narrow) {
        ctx.font = '600 12px ' + SANS; ctx.fillStyle = '#e8eff8'; ctx.fillText(l.k, XL, l.y - 7);
        var w = ctx.measureText(l.k).width; ctx.font = '12px ' + MONO; ctx.fillStyle = c; ctx.fillText(v, XL + w + 9, l.y - 7);
      } else {
        var m = l.y + l.h / 2;
        ctx.font = '600 14px ' + SANS; ctx.fillStyle = '#e8eff8'; ctx.fillText(l.k, XL, l.u ? m - 3 : m - 3);
        ctx.font = (l.u ? 14 : 12.5) + 'px ' + MONO; ctx.fillStyle = c; ctx.fillText(v, XL, l.u ? m + 17 : m + 11);
      }
    });
  }

  function flag(x, y, words, back, ink) {
    ctx.font = '600 13px ' + SANS; ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    var w = ctx.measureText(words).width + 18, left = x + 8 + w > W - 8 ? x - 8 - w : x + 8;
    ctx.fillStyle = back; pill(left, y, w, 24, 3); ctx.fill(); ctx.fillStyle = ink; ctx.fillText(words, left + 9, y + 12.5);
  }

  function measure() {
    var a = X(Math.min(marks[0], marks[1])), b = X(Math.max(marks[0], marks[1])), l = LANES[1], y = l.y + l.h * (narrow ? .86 : .8), s = span(Math.abs(marks[1] - marks[0]));
    ctx.globalAlpha = shown;
    ctx.fillStyle = 'rgba(120,180,255,.13)'; ctx.fillRect(Math.max(X0, a), TOP, Math.min(W, b) - Math.max(X0, a), H - TOP);
    ctx.setLineDash([6, 5]); ctx.lineWidth = 1.5; ctx.strokeStyle = '#fff';
    [a, b].forEach(function (x) { if (x >= X0 && x <= W) line(x, TOP, x, H); });
    ctx.setLineDash([]);
    // the dimension line, as on a drawing
    ctx.lineWidth = 1.2; ctx.fillStyle = '#fff';
    var wide = b - a > 40;
    if (wide) line(a + 1, y, b - 1, y);
    else { line(a - 26, y, a, y); line(b, y, b + 26, y); }
    [[a, wide ? 1 : -1], [b, wide ? -1 : 1]].forEach(function (p) { ctx.beginPath(); ctx.moveTo(p[0], y); ctx.lineTo(p[0] + p[1] * 9, y - 4); ctx.lineTo(p[0] + p[1] * 9, y + 4); ctx.fill(); });
    var f = narrow ? 30 : 46, w1, w2, x;
    ctx.font = '600 ' + f + 'px ' + HEAD; w1 = ctx.measureText(s[0]).width; ctx.font = '500 ' + f * .5 + 'px ' + HEAD; w2 = ctx.measureText(s[1]).width;
    x = b - a > w1 + w2 + 30 ? (a + b - w1 - w2 - 7) / 2 : b + 34 + w1 + w2 < W ? b + 34 : a - 34 - w1 - w2 - 7;
    ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.shadowColor = 'rgba(5,22,46,.95)'; ctx.shadowBlur = 12;
    ctx.font = '600 ' + f + 'px ' + HEAD; ctx.fillText(s[0], x, y - 11); ctx.font = '500 ' + f * .5 + 'px ' + HEAD; ctx.fillText(s[1], x + w1 + 7, y - 11);
    ctx.shadowBlur = 0; ctx.shadowColor = 'transparent'; ctx.globalAlpha = 1;
  }

  function delays() {                                 // how long the gripper took, cycle after cycle
    var l = LANES[4], worst = M.delay[M.delay.length - 1];
    if (big !== 'cause' || !shown) return;
    ctx.globalAlpha = shown;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    M.cycles.forEach(function (c, i) {
      var x0 = X(T[c[0]]), x = X(T[c[1]]), late = M.delay[i] >= worst;
      if (T[c[1]] > head || x < X0 || x > W) return;
      ctx.fillStyle = late ? '#ff8a8a' : '#e8f7ff'; ctx.fillRect(x0, l.y + l.h - 3, x - x0, 3);
      ctx.font = '600 ' + (narrow ? 11.5 : 14) + 'px ' + SANS; ctx.fillText(M.delay[i] + (narrow ? '' : ' ms'), x + 6, l.y + l.h / 2 + 1);
    });
    ctx.globalAlpha = 1;
  }

  function draw() {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    ruler();
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(255,255,255,.09)';
    LANES.forEach(function (l) { var y = Math.round(l.y + l.h) + .5; line(narrow ? 0 : XL, y, W, y); });
    var upTo = at(head), writing = head < END, dots = [];
    ctx.save(); ctx.beginPath(); ctx.rect(X0, 0, W - X0, H); ctx.clip();
    LANES.forEach(function (l) { if (l.u) { var y = analog(l, upTo); if (y !== null) dots.push([y, l.c]); } else bits(l, upTo); });
    delays();
    if (upTo >= M.stop) {
      var xs = X(T[M.stop]);
      ctx.strokeStyle = '#ff6a6a'; ctx.lineWidth = 1.6; line(xs, TOP, xs, H);
    }
    if (shown > 0) measure();
    if (upTo >= M.stop) flag(X(T[M.stop]), LANES[0].y + LANES[0].h / 2 - 12, (IT ? 'Linea ferma ' : 'Line stopped ') + hour(T[M.stop], 3), '#ff6a6a', '#2b0508');
    if (writing) {
      var xh = X(T[upTo]), g = ctx.createLinearGradient(xh - 90, 0, xh, 0);
      g.addColorStop(0, 'rgba(120,190,255,0)'); g.addColorStop(1, 'rgba(120,190,255,.16)'); ctx.fillStyle = g; ctx.fillRect(xh - 90, TOP, 90, H - TOP);
      ctx.strokeStyle = '#dff0ff'; ctx.lineWidth = 1.4; line(xh, TOP, xh, H);
      dots.forEach(function (d) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(xh, d[0], 3.6, 0, 7); ctx.fill(); ctx.strokeStyle = d[1]; ctx.lineWidth = 2; ctx.stroke(); });
    }
    if (cursor !== null && !writing) {
      var i = near(cursor), x = X(T[i]);
      ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 1; line(x, TOP, x, H);
      LANES.forEach(function (l) { if (!l.u) return; ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(x, l.y + l.h - (S[l.k][i] - l.lo) * l.h / (l.hi - l.lo), 3.4, 0, 7); ctx.fill(); ctx.strokeStyle = l.c; ctx.lineWidth = 2; ctx.stroke(); });
      ctx.font = '12px ' + MONO; var words = hour(T[i], 4), w = ctx.measureText(words).width + 14, left = Math.max(X0, Math.min(W - w - 4, x - w / 2));
      ctx.fillStyle = '#fff'; pill(left, 6, w, 20, 2); ctx.fill(); ctx.fillStyle = '#0b1f3a'; ctx.textBaseline = 'middle'; ctx.textAlign = 'left'; ctx.fillText(words, left + 7, 16.5);
    }
    ctx.restore();
    labels(cursor !== null && !writing ? near(cursor) : upTo);
    handles();
  }

  /* ── the two markers, that a hand can take ────────────────────────────── */
  var plot = cv.parentNode, H2 = [].slice.call(box.querySelectorAll('.mk'));
  function handles() {
    H2.forEach(function (h, k) {
      var x = X(marks[k]), on = shown > .5 && x >= X0 - 1 && x <= W + 1;
      h.style.visibility = on ? 'visible' : 'hidden'; h.style.opacity = shown;
      if (!on) return;
      h.style.transform = 'translateX(' + x.toFixed(1) + 'px)';
      h.setAttribute('aria-valuenow', Math.round(marks[k] / 1000)); h.setAttribute('aria-valuetext', hour(marks[k], 4) + ', A–B ' + span(Math.abs(marks[1] - marks[0])).join(' '));
    });
  }
  var EDGES = []; Object.keys(D.bool).forEach(function (k) { D.bool[k].slice(1).forEach(function (i) { EDGES.push(T[i]); }); });
  function place(k, t, snap) {
    t = T[near(Math.max(0, Math.min(END, t)))];
    if (snap) { var reach = (view[1] - view[0]) / (W - X0) * 9; EDGES.forEach(function (e) { if (Math.abs(e - t) < reach) { reach = Math.abs(e - t); t = e; } }); }
    marks[k] = t; dirty = true; wake();
  }
  H2.forEach(function (h, k) {
    h.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      e.preventDefault(); h.focus({ preventScroll: true }); mine(); h.setPointerCapture(e.pointerId);
      var off = e.clientX - cv.getBoundingClientRect().left - X(marks[k]);
      var move = function (m) { place(k, timeAt(m.clientX - cv.getBoundingClientRect().left - off), true); };
      var up = function () { h.removeEventListener('pointermove', move); h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up); };
      h.addEventListener('pointermove', move); h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
    });
    h.addEventListener('keydown', function (e) {
      var by = { ArrowLeft: -1, ArrowDown: -1, ArrowRight: 1, ArrowUp: 1, PageDown: -100, PageUp: 100 }[e.key];
      if (!by) return;
      e.preventDefault(); mine(); place(k, T[Math.max(0, Math.min(last, near(marks[k]) + by * (e.shiftKey ? 10 : 1)))]);
    });
  });

  /* ── the cursor, the zoom and the hand that moves the view ────────────── */
  cv.addEventListener('pointermove', function (e) {
    var x = e.clientX - cv.getBoundingClientRect().left;
    cursor = x >= X0 && head >= END ? Math.max(0, Math.min(END, timeAt(x))) : null; dirty = true; wake();
  });
  cv.addEventListener('pointerleave', function () { cursor = null; dirty = true; wake(); });
  function limit(a, b) {
    var w = Math.max(12000, Math.min(ALL[1] - ALL[0], b - a)), m = (a + b) / 2; a = m - w / 2;
    a = Math.max(ALL[0], Math.min(ALL[1] - w, a)); return [a, a + w];
  }
  cv.addEventListener('wheel', function (e) {
    if (!e.ctrlKey) return;                           // the wheel alone goes on scrolling the page, as everywhere
    e.preventDefault(); mine(); tween = null;
    var t = timeAt(e.clientX - cv.getBoundingClientRect().left), k = Math.pow(1.0016, e.deltaY), v = limit(t - (t - view[0]) * k, t + (view[1] - t) * k); view = v; dirty = true; wake();
  }, { passive: false });
  cv.addEventListener('dblclick', function () { mine(); go(view, ALL, null); });
  cv.addEventListener('pointerdown', function (e) {
    if (e.button || e.pointerType !== 'mouse' || head < END) return;
    mine(); tween = null;
    var x = e.clientX, v = view.slice(), us = (v[1] - v[0]) / (W - X0);
    var move = function (m) { view = limit(v[0] - (m.clientX - x) * us, v[1] - (m.clientX - x) * us); dirty = true; wake(); };
    var up = function () { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up); };
    window.addEventListener('pointermove', move); window.addEventListener('pointerup', up);
  });

  /* ── the four steps ───────────────────────────────────────────────────── */
  var good = M.cycles[1], bad = M.cycles[M.cycles.length - 1];
  var STEPS = [
    { v: ALL, show: 0, big: null, stay: 4200 },
    { v: [T[good[0]] - 190e3, T[good[1]] + 330e3], a: T[good[0]], b: T[good[1]], big: 'good', stay: 5200 },
    { v: [T[bad[0]] - 190e3, T[bad[1]] + 470e3], a: T[bad[0]], b: T[bad[1]], big: 'bad', stay: 6200 },
    { v: ALL, a: T[M.fall], b: T[M.stop], big: 'cause', stay: 7000 }
  ];
  var tween = null, buttons = [].slice.call(box.querySelectorAll('.rec-steps button')), auto = true, due = 0, left = 0, playBtn = box.querySelector('[data-play]'), said = box.querySelector('.rec-said');
  function ease(u) { return u < .5 ? 4 * u * u * u : 1 - Math.pow(2 - 2 * u, 3) / 2; }
  function go(from, to, marksTo) {
    var m0 = marks.slice(), s0 = shown, s1 = marksTo === null ? shown : marksTo ? 1 : 0, now = performance.now(), jump = s0 === 0 && marksTo;
    if (jump) marks = marksTo.slice();                // markers that were not there appear in their place
    if (CUT) { view = to.slice(); if (marksTo) marks = marksTo.slice(); shown = s1; dirty = true; wake(); return; }
    tween = { t: now, ms: 950, a: from.slice(), b: to, m0: jump ? marksTo : m0, m1: marksTo || m0, s0: s0, s1: s1 }; wake();
  }
  function open(i, byHand) {
    var s = STEPS[i]; step = i; big = s.big;
    if (said) said.innerHTML = buttons[i].querySelector('span').innerHTML;
    if (byHand) mine();
    buttons.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i ? 'true' : 'false'); });
    go(view, s.v, s.show === 0 ? false : [s.a, s.b]);
    due = performance.now() + s.stay;
  }
  function mine() {                                   // the visitor took over: nothing moves by itself any more
    if (head < END) head = END;
    if (!auto) return;
    auto = false; bar(0); playState();
  }
  function bar(u) { if (step >= 0) buttons[step].style.setProperty('--p', u); buttons.forEach(function (b, k) { if (k !== step) b.style.setProperty('--p', 0); }); }
  function playState() {
    if (!playBtn) return;
    playBtn.setAttribute('data-play', auto ? 'on' : 'off');
    playBtn.lastChild.textContent = auto ? (IT ? 'Pausa' : 'Pause') : (IT ? 'Rivedi' : 'Play again');
  }
  buttons.forEach(function (b, i) { b.addEventListener('click', function () { open(i, true);  }); });
  if (playBtn) playBtn.addEventListener('click', function () { if (auto) { mine(); return; } auto = true; playState(); restart(); });

  /* ── one beat ─────────────────────────────────────────────────────────── */
  var seen = !('IntersectionObserver' in window), raf = 0, before = 0, WRITE = 5200, led = box.querySelector('.rec-led'), clock = box.querySelector('.rec-clock');
  function restart() { head = 0; view = ALL.slice(); shown = 0; tween = null; cursor = null; step = -1; big = null; buttons.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); }); if (said) said.textContent = ''; bar(0); before = 0; dirty = true; wake(); }
  function beat(now) {
    raf = 0;
    var dt = before ? Math.min(60, now - before) : 16; before = now;
    if (head < END) {
      head = Math.min(END, head + END * dt / WRITE); dirty = true;
      if (head >= END && auto) open(0);
    }
    if (tween) {
      var u = Math.min(1, (now - tween.t) / tween.ms), k = ease(u), w = tween;
      view = [w.a[0] + (w.b[0] - w.a[0]) * k, w.a[1] + (w.b[1] - w.a[1]) * k];
      marks = [w.m0[0] + (w.m1[0] - w.m0[0]) * k, w.m0[1] + (w.m1[1] - w.m0[1]) * k];
      shown = w.s0 + (w.s1 - w.s0) * Math.min(1, u * 1.4);
      dirty = true; if (u >= 1) tween = null;
    }
    if (auto && head >= END && step >= 0) {
      bar(Math.max(0, Math.min(1, 1 - (due - now) / STEPS[step].stay)));
      if (now >= due) { if (step < STEPS.length - 1) open(step + 1); else { auto = false; bar(0); playState(); } }
    }
    if (dirty) { dirty = false; draw(); state(); }
    if (seen && (head < END || tween || auto)) wake(); else before = 0;
  }
  function wake() { if (!raf && seen) raf = requestAnimationFrame(beat); }
  function state() {
    var on = head < END;
    if (led.getAttribute('data-on') !== String(on)) led.setAttribute('data-on', on);
    clock.textContent = hour(cursor !== null && !on ? T[near(cursor)] : Math.min(head, END), 3);
  }

  /* ── start ────────────────────────────────────────────────────────────── */
  size(); draw(); state(); playState();
  box.classList.add('live');
  window.addEventListener('resize', function () { size(); wake(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { dirty = true; wake(); });
  if ('IntersectionObserver' in window) new IntersectionObserver(function (es) {
    var was = seen; seen = es[es.length - 1].isIntersecting;
    if (seen && !was) { if (auto && step >= 0) due = performance.now() + left; before = 0; wake(); }
    if (!seen && was) left = Math.max(1200, due - performance.now());
  }, { threshold: .15 }).observe(plot);
  wake();
  // for the picture shown before the script runs, and for the checks
  box.recording = { open: function (i) { head = END; auto = false; tween = null; var c = CUT; CUT = true; open(i); CUT = c; playState(); dirty = false; draw(); state(); }, told: M, marks: function () { return marks.slice(); }, view: function () { return view.slice(); }, x: X, writing: function () { return head < END; }, step: function () { return step; } };
})();
