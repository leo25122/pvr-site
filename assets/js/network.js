/* "The recording stays on its PC" (network.html): a drawing one can touch. The PC of the line records; the visitor pulls the network cable, or
   closes the window, and sees that the recording goes on. A drawing, not a picture of the program: it says so under it. No library. */
(function () {
  'use strict';
  var box = document.getElementById('net'); if (!box) return;
  var cv = document.createElement('canvas'), ctx = cv.getContext && cv.getContext('2d'); if (!ctx) return;
  var IT = document.documentElement.lang === 'it', CUT = !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  var L = IT ? {
    line: 'PC della linea', you: 'Il tuo PC, con PVR', web: 'Un browser', plc: 'PLC', drive: 'drive', rec: 'REC', rows: ' righe nel file', live: 'in diretta', out: 'rete assente', back: 'di nuovo in diretta', shut: 'finestra chiusa',
    b: ['Tutto collegato', 'Stacca il cavo', 'Chiudi la tua finestra'], net: 'rete di impianto',
    t: ['Il PC della linea legge il PLC e il drive e scrive il file. Sul tuo schermo arrivano gli stessi valori, e lavori con la finestra Live come se fossi lì.',
      'La registrazione non se ne accorge: ogni riga continua ad andare nel file. La tua finestra lo dice, e torna da sola quando torna la rete.',
      'Non si ferma niente. La registrazione continua sul suo PC e la ritrovi nell\'elenco, anche da un altro posto.'],
    alt: 'Schema: un PC accanto alla macchina legge un PLC e un drive e registra; un altro PC con PVR e un browser seguono la registrazione attraverso la rete di impianto.'
  } : {
    line: 'PC of the line', you: 'Your PC, with PVR', web: 'A browser', plc: 'PLC', drive: 'drive', rec: 'REC', rows: ' rows in the file', live: 'live', out: 'no network', back: 'live again', shut: 'window closed',
    b: ['All connected', 'Pull the cable', 'Close your window'], net: 'plant network',
    t: ['The PC of the line reads the PLC and the drive and writes the file. The same values reach your screen, and you work with the Live window as if you were there.',
      'The recording does not notice: every row still goes into the file. Your window says so, and comes back by itself when the network does.',
      'Nothing stops. The recording goes on on its PC, and you find it in the list, from another place too.'],
    alt: 'Drawing: a PC beside the machine reads a PLC and a drive and records; another PC with PVR and a browser follow the recording over the plant network.'
  };
  var SANS = 'Barlow, "Segoe UI", sans-serif', MONO = 'Consolas, "Cascadia Mono", Menlo, monospace';
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var bar = el('div', 'net-bar'), say = el('p', 'net-say', L.t[0]); say.setAttribute('role', 'status'); cv.setAttribute('role', 'img'); cv.setAttribute('aria-label', L.alt);
  var state = 0, touched = false, outs = [], shuts = [], T0 = 754.2, t = 0;                    // t: seconds since the page began to draw; outs, shuts: [from, to] with nothing on the right
  L.b.forEach(function (x, i) { var b = el('button', '', x); b.type = 'button'; b.setAttribute('aria-pressed', String(i === 0)); b.addEventListener('click', function () { touched = true; set(i); }); bar.appendChild(b); });
  box.appendChild(cv); box.appendChild(bar); box.appendChild(say); box.hidden = false;
  function set(i) {
    if (i === state) { if (!i) return; i = 0; }
    if (state === 1) outs[outs.length - 1][1] = t; if (state === 2) shuts[shuts.length - 1][1] = t;
    if (i === 1) outs.push([t, Infinity]); if (i === 2) shuts.push([t, Infinity]);
    state = i; Array.prototype.forEach.call(bar.children, function (b, k) { b.setAttribute('aria-pressed', String(k === i)); }); say.textContent = L.t[i]; if (CUT) draw();
  }

  /* ── the two signals: a working cycle of six seconds ──────────────────── */
  function speed(x) { x = ((x % 6) + 6) % 6; return x < .5 ? 0 : x < 1.3 ? (x - .5) / .8 : x < 4.4 ? 1 : x < 5 ? 1 - (x - 4.4) / .6 : 0; }
  function amps(x) { var c = ((x % 6) + 6) % 6, n = Math.sin(x * 23.7) * .012 + Math.sin(x * 51.3) * .01; return (c < .5 ? .04 : c < 1.3 ? .92 - (c - .5) * .1 : c < 2.4 ? .34 : c < 3.6 ? .62 : c < 4.4 ? .36 : c < 5 ? .14 : .04) + n; }

  /* ── drawing ──────────────────────────────────────────────────────────── */
  var W = 0, H = 0, K = 1, small = false;
  function size() { var r = box.clientWidth; K = Math.min(2, window.devicePixelRatio || 1); small = r < 720; W = small ? 390 : 1180; H = small ? 640 : 404; cv.width = Math.round(r * K); cv.height = Math.round(r * H / W * K); cv.style.height = r * H / W + 'px'; ctx.setTransform(cv.width / W, 0, 0, cv.width / W, 0, 0); }
  function line(c, w, f, dash) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.setLineDash(dash || []); ctx.beginPath(); f(); ctx.stroke(); ctx.setLineDash([]); }
  function rr(x, y, w, h, r) { ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); }
  function text(s, x, y, c, f, a) { ctx.fillStyle = c; ctx.font = f; ctx.textAlign = a || 'center'; ctx.fillText(s, x, y); }
  function dead(x, list) { for (var i = 0; i < list.length; i++) if (x >= list[i][0] && x < list[i][1]) return true; return false; }
  function chart(x, y, w, h, gone, from) {                                                    // the last eight seconds; "gone": where nothing arrived
    ctx.save(); ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    line('rgba(255,255,255,.1)', 1, function () { for (var i = 1; i < 4; i++) { ctx.moveTo(x, y + h * i / 4); ctx.lineTo(x + w, y + h * i / 4); } });
    [[speed, '#5aaaff', 2, .1], [amps, '#4fd8a4', 1.6, .1]].forEach(function (g) {
      line(g[1], g[2], function () {
        var on = false; for (var p = 0; p <= w; p += 1.5) { var s = t - 8 * (1 - p / w); if (s < from || gone(s)) { on = false; continue; } var Y = y + h - h * (g[3] + .78 * g[0](s)); if (on) ctx.lineTo(x + p, Y); else ctx.moveTo(x + p, Y); on = true; }
      });
    });
    ctx.restore();
  }
  function screen(x, y, w, h, c) { ctx.fillStyle = 'rgba(4,16,34,.75)'; ctx.beginPath(); rr(x, y, w, h, 6); ctx.fill(); line(c, 1.8, function () { rr(x, y, w, h, 6); ctx.moveTo(x + w * .42, y + h); ctx.lineTo(x + w * .39, y + h + 16); ctx.moveTo(x + w * .58, y + h); ctx.lineTo(x + w * .61, y + h + 16); ctx.moveTo(x + w * .3, y + h + 16); ctx.lineTo(x + w * .7, y + h + 16); }); }
  function dots(P, on, seed, c) {                                                             // values travelling along a broken line
    if (!on) return; var len = 0, i, seg = []; for (i = 1; i < P.length; i++) { seg.push(Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); len += seg[i - 1]; }
    for (var k = 0; k < 4; k++) { var d = ((t * 92 + seed + k * len / 4) % len + len) % len; for (i = 0; i < seg.length && d > seg[i]; i++) d -= seg[i]; if (i >= seg.length) continue; var f = d / seg[i]; ctx.fillStyle = c[k % c.length]; ctx.beginPath(); ctx.arc(P[i][0] + (P[i + 1][0] - P[i][0]) * f, P[i][1] + (P[i + 1][1] - P[i][1]) * f, 3.6, 0, 7); ctx.fill(); }
  }
  var pull = 0;                                                                               // 0 = plugged in, 1 = pulled out
  function draw() {
    var goal = state === 1 ? 1 : 0; pull = CUT ? goal : pull + (goal - pull) * .16; if (Math.abs(goal - pull) < .004) pull = goal;
    ctx.clearRect(0, 0, W, H); var netOn = state !== 1, C = ['#5aaaff', '#4fd8a4', '#ffb84d'], g = small
      ? { plc: [48, 40], dr: [238, 40], pc: [74, 196, 242, 142], you: [22, 482, 164, 96], web: [226, 482, 142, 96], hub: [195, 432], v: true }
      : { plc: [44, 74], dr: [44, 222], pc: [286, 84, 292, 178], you: [900, 34, 236, 128], web: [930, 252, 176, 104], hub: [742, 173], v: false };
    // the machine
    var a = g.plc, d = g.dr, i;
    line('#dbe6f3', 1.7, function () { rr(a[0], a[1], 104, 74, 4); for (i = 1; i < 5; i++) { ctx.moveTo(a[0] + i * 20.8, a[1]); ctx.lineTo(a[0] + i * 20.8, a[1] + 74); } });
    for (i = 0; i < 5; i++) { ctx.fillStyle = i === 0 || Math.floor(t * 3 + i * 1.7) % 3 ? '#6fd0a0' : 'rgba(255,255,255,.22)'; ctx.fillRect(a[0] + 6 + i * 20.8, a[1] + 9, 8, 4); }
    line('#dbe6f3', 1.7, function () { rr(d[0] + 10, d[1], 62, 92, 4); ctx.rect(d[0] + 20, d[1] + 10, 42, 22); for (i = 0; i < 5; i++) { ctx.moveTo(d[0] + 22 + i * 9.5, d[1] + 62); ctx.lineTo(d[0] + 22 + i * 9.5, d[1] + 84); } });
    line('#5aaaff', 1.4, function () { ctx.moveTo(d[0] + 24, d[1] + 27); ctx.lineTo(d[0] + 32, d[1] + 27); ctx.lineTo(d[0] + 37, d[1] + 16); ctx.lineTo(d[0] + 47, d[1] + 16); ctx.lineTo(d[0] + 52, d[1] + 27); ctx.lineTo(d[0] + 58, d[1] + 27); });
    text(L.plc, a[0] + 52, a[1] + 94, '#fff', '600 15px ' + SANS); text(L.drive, d[0] + 41, d[1] + 112, '#fff', '600 15px ' + SANS);
    // the PC of the line, and its ways to the machine
    var p = g.pc, cx = p[0] + p[2] / 2, wa, wd;
    if (g.v) { wa = [[a[0] + 52, a[1] + 102], [a[0] + 52, 172], [cx - 30, 172], [cx - 30, p[1]]]; wd = [[d[0] + 41, d[1] + 120], [d[0] + 41, 180], [cx + 30, 180], [cx + 30, p[1]]]; }
    else { wa = [[a[0] + 104, a[1] + 37], [216, a[1] + 37], [216, p[1] + 58], [p[0], p[1] + 58]]; wd = [[d[0] + 72, d[1] + 46], [216, d[1] + 46], [216, p[1] + 108], [p[0], p[1] + 108]]; }
    [wa, wd].forEach(function (w) { line('#5aaaff', 2, function () { w.forEach(function (q, k) { if (k) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); }); });
    dots(wa, true, 0, C); dots(wd, true, 60, C);
    screen(p[0], p[1], p[2], p[3], '#dbe6f3'); chart(p[0] + 10, p[1] + 34, p[2] - 20, p[3] - 44, function () { return false; }, -1e9);
    var s = T0 + t, two = function (n) { n = Math.floor(n); return (n < 10 ? '0' : '') + n; }, hms = two(s / 3600) + ':' + two(s / 60 % 60) + ':' + two(s % 60), rows = String(Math.floor(s * 100)).replace(/\B(?=(\d{3})+$)/g, IT ? '.' : ',');
    ctx.fillStyle = Math.floor(t * 1.6) % 2 ? '#ff6a6a' : '#b3261e'; ctx.beginPath(); ctx.arc(p[0] + 18, p[1] + 18, 5, 0, 7); ctx.fill();
    text(L.rec, p[0] + 30, p[1] + 23, '#fff', '600 14px ' + SANS, 'left'); text(hms, p[0] + p[2] - 12, p[1] + 23, '#fff', '500 14px ' + MONO, 'right');
    var by = p[1] + p[3] + 40; text(L.line, cx, by, '#fff', '600 16px ' + SANS); text(rows + L.rows, cx, by + 23, '#6fd0a0', '500 14.5px ' + MONO);
    // the plant network: a cable one can pull
    var h = g.hub, D = pull * 26, u = g.you, w = g.web, off = '#5b6d84', col = netOn ? '#5aaaff' : off, wy, ww;
    if (g.v) {
      line('#5aaaff', 2.2, function () { ctx.moveTo(cx, by + 36); ctx.lineTo(cx, h[1] - 14); }); dots([[cx, by + 36], [cx, h[1] - 14]], netOn, 0, C);
      wy = [[cx, h[1] + 6 + D], [cx, h[1] + 24 + D * .4], [u[0] + u[2] / 2, h[1] + 24 + D * .4], [u[0] + u[2] / 2, u[1]]]; ww = [[cx, h[1] + 6 + D], [cx, h[1] + 24 + D * .4], [w[0] + w[2] / 2, h[1] + 24 + D * .4], [w[0] + w[2] / 2, w[1]]];
    } else {
      line('#5aaaff', 2.2, function () { ctx.moveTo(p[0] + p[2], h[1]); ctx.lineTo(h[0] - 14, h[1]); }); dots([[p[0] + p[2], h[1]], [h[0] - 14, h[1]]], netOn, 0, C);
      wy = [[h[0] + 10 + D, h[1] + D * .7], [820, h[1]], [820, u[1] + 64], [u[0], u[1] + 64]]; ww = [[h[0] + 10 + D, h[1] + D * .7], [820, h[1]], [820, w[1] + 52], [w[0], w[1] + 52]];
      text(L.net, (p[0] + p[2] + h[0]) / 2 - 4, h[1] - 14, '#8cc1f5', '500 14.5px ' + SANS);
    }
    var winOn = netOn && state !== 2;
    [[wy, winOn], [ww, netOn]].forEach(function (q) { line(q[1] ? '#5aaaff' : off, 2.2, function () { q[0].forEach(function (z, k) { if (k) ctx.lineTo(z[0], z[1]); else ctx.moveTo(z[0], z[1]); }); }, netOn && !q[1] ? [5, 6] : []); });
    dots(wy, winOn && pull < .05, 30, C); dots(ww, netOn && pull < .05, 80, C);
    ctx.fillStyle = '#5aaaff'; if (g.v) { ctx.fillRect(cx - 9, h[1] - 16, 18, 14); ctx.fillStyle = netOn ? '#8cc1f5' : '#ffb84d'; ctx.fillRect(cx - 7, h[1] - 2 + D, 14, 12); } else { ctx.fillRect(h[0] - 16, h[1] - 9, 14, 18); ctx.fillStyle = netOn ? '#8cc1f5' : '#ffb84d'; ctx.save(); ctx.translate(h[0] - 2 + D, h[1] + D * .7); ctx.rotate(pull * .5); ctx.fillRect(0, -7, 14, 14); ctx.restore(); }
    // your PC and the browser
    var gone = function (z) { return dead(z, outs); }, goneYou = function (z) { return dead(z, outs) || dead(z, shuts); };
    screen(u[0], u[1], u[2], u[3], winOn ? '#dbe6f3' : off); if (state !== 2) chart(u[0] + 8, u[1] + 28, u[2] - 16, u[3] - 36, goneYou, -1e9);
    line(netOn ? '#dbe6f3' : off, 1.8, function () { rr(w[0], w[1], w[2], w[3], 10); ctx.moveTo(w[0], w[1] + 22); ctx.lineTo(w[0] + w[2], w[1] + 22); }); chart(w[0] + 8, w[1] + 28, w[2] - 16, w[3] - 36, gone, -1e9);
    [[u, state === 2 ? L.shut : netOn ? L.live : L.out, winOn, u[1] + 19], [w, netOn ? L.live : L.out, netOn, w[1] + 16]].forEach(function (q) { ctx.fillStyle = q[2] ? '#6fd0a0' : '#ffb84d'; ctx.beginPath(); ctx.arc(q[0][0] + 15, q[3] - 5, 4, 0, 7); ctx.fill(); text(q[1], q[0][0] + 25, q[3], q[2] ? '#c9d5e3' : '#ffcf87', '500 13.5px ' + SANS, 'left'); });
    text(L.you, u[0] + u[2] / 2, u[1] + u[3] + 38, '#fff', '600 15px ' + SANS); text(L.web, w[0] + w[2] / 2, w[1] + w[3] + (g.v ? 38 : 24), '#fff', '600 15px ' + SANS);
  }

  /* ── it moves only while it is seen ───────────────────────────────────── */
  var seen = false, last = 0, begun = 0;
  function step(now) {
    if (!seen) { last = 0; return; }
    var dt = last ? Math.min(.05, (now - last) / 1000) : 0; last = now; t += dt;
    if (!touched) { begun += dt; if (state === 0 && begun > 4.5 && begun < 5) set(1); else if (state === 1 && begun > 10.5) { set(0); touched = true; } }      // shown once, by itself, to who only looks
    draw(); requestAnimationFrame(step);
  }
  size(); draw(); window.addEventListener('resize', function () { size(); draw(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(draw);
  if (!CUT) { if ('IntersectionObserver' in window) new IntersectionObserver(function (e) { var s = e[0].isIntersecting; if (s && !seen) { seen = true; requestAnimationFrame(step); } else if (!s) seen = false; }, { threshold: .3 }).observe(cv); else { seen = true; requestAnimationFrame(step); } }
  window.PVR_NET = { set: set, state: function () { return state; }, go: function (s) { t += s; draw(); } };
})();
