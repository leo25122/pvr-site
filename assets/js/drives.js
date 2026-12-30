/* "Is your drive there?" (drives.html). The drives are the rows of the table below it, written from the program's own list by the
   product's tools: without this script the table is there and says the same. No library. */
(function () {
  'use strict';
  var box = document.getElementById('dr'), table = document.querySelector('#dr-all tbody');
  if (!box || !table) return;
  var IT = document.documentElement.lang === 'it', NS = 'http://www.w3.org/2000/svg';
  var L = IT ? {
    ask: 'Scrivi la sigla del tuo drive', hint: 'ACS580, G120, PowerFlex 525', all: 'Tutti', yes: 'Sì, PVR lo legge', way: 'Come ci si collega', set: 'Nel drive', par: 'Parametri',
    care: 'Prima di collegarti', auto: 'La serie la riconosce PVR', pick: 'La famiglia si sceglie in S7 setup',
    pc: 'PC con PVR', gw: 'gateway Modbus', mod: 'modulo', drive: 'drive', eth: 'Ethernet', ser: 'RS-485', port: 'porta', none: 'Non è fra quelli che PVR conosce per nome',
    noneT: 'Se il tuo drive parla Modbus/TCP, o ha una porta seriale Modbus dietro un gateway, lo leggi lo stesso: scrivi i numeri di registro del suo manuale, per esempio R1234. Un drive che parla solo PROFINET o EtherNet/IP si legge attraverso il PLC.',
    write: 'Chiedici del tuo drive', sim: 'La lettura dei drive è stata provata con drive simulati: sul tuo confronta i primi valori con il pannello.', found: ' modelli', one: ' modello'
  } : {
    ask: 'Type the model of your drive', hint: 'ACS580, G120, PowerFlex 525', all: 'All', yes: 'Yes, PVR reads it', way: 'How it is connected', set: 'In the drive', par: 'Parameters',
    care: 'Before connecting', auto: 'PVR recognises the range by itself', pick: 'Its family is chosen in S7 setup',
    pc: 'PC with PVR', gw: 'Modbus gateway', mod: 'module', drive: 'drive', eth: 'Ethernet', ser: 'RS-485', port: 'port', none: 'It is not among those PVR knows by name',
    noneT: 'If your drive speaks Modbus/TCP, or has a Modbus serial port behind a gateway, you can still read it: type the register numbers of its manual, for example R1234. A drive that speaks only PROFINET or EtherNet/IP is read through the PLC.',
    write: 'Ask us about your drive', sim: 'The reading of drives was tested with simulated drives: on yours compare the first values with the panel.', found: ' models', one: ' model'
  };
  var norm = function (s) { return s.toLowerCase().replace(/[^a-z0-9]/g, ''); };
  var ITEMS = [], MAKERS = [];
  Array.prototype.forEach.call(table.rows, function (r) {
    var d = r.dataset, c = r.cells, maker = d.maker;
    if (MAKERS.indexOf(maker) < 0) MAKERS.push(maker);
    d.drive.split('|').forEach(function (m) {
      ITEMS.push({ model: m, maker: maker, via: d.via, auto: 'auto' in d, way: c[1].textContent, par: c[2].textContent, set: c[3].querySelector('span').textContent, care: c[3].querySelector('em').textContent, key: norm(m), words: norm(maker + ' ' + m + ' ' + d.also), short: norm(m.replace(/^\S+[ -]/, '')) });
    });
  });

  /* ── the page of the search ───────────────────────────────────────────── */
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  var ask = el('div', 'dr-ask'), label = el('label', 'dr-label', L.ask), input = el('input'), chips = el('div', 'dr-makers'), list = el('ul', 'dr-list'), card = el('div', 'dr-card'), sum = el('p', 'dr-sum');
  label.htmlFor = input.id = 'dr-q'; input.type = 'search'; input.placeholder = L.hint; input.autocomplete = 'off'; input.spellcheck = false; input.setAttribute('role', 'combobox');
  input.setAttribute('aria-controls', 'dr-list'); input.setAttribute('aria-expanded', 'true'); input.setAttribute('aria-autocomplete', 'list'); list.id = 'dr-list'; list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', L.ask);
  card.setAttribute('aria-live', 'polite'); sum.setAttribute('role', 'status');
  [''].concat(MAKERS).forEach(function (m) {
    var b = el('button', '', m || L.all); b.type = 'button'; b.setAttribute('aria-pressed', m ? 'false' : 'true');
    b.addEventListener('click', function () { maker = m; input.value = ''; mark(); show(); }); chips.appendChild(b);
  });
  ask.appendChild(label); ask.appendChild(input); ask.appendChild(chips); ask.appendChild(sum); ask.appendChild(list); box.appendChild(ask); box.appendChild(card);
  var maker = '', shown = [], at = -1;
  function mark() { Array.prototype.forEach.call(chips.children, function (b, i) { b.setAttribute('aria-pressed', String((i ? MAKERS[i - 1] : '') === maker)); }); }

  function score(i, q) {                             // smaller = better; -1 = not this one
    if (i.key === q || i.short === q) return 0;
    if (i.key.indexOf(q) === 0 || i.short.indexOf(q) === 0) return 1;
    if (i.key.indexOf(q) > 0) return 2;
    if (i.words.indexOf(q) >= 0) return 3;
    if (q.length > 3 && i.key.length > 3 && q.indexOf(i.key) === 0) return 4;      // "acs58001026a4": the type code on the plate
    if (q.length > 3 && i.short.length > 3 && q.indexOf(i.short) === 0) return 4;
    return -1;
  }
  function show(keep) {
    var q = norm(input.value), hits;
    if (q) { hits = ITEMS.map(function (i, n) { return [score(i, q), n, i]; }).filter(function (x) { return x[0] >= 0; }); hits.sort(function (a, b) { return a[0] - b[0] || a[1] - b[1]; }); shown = hits.map(function (x) { return x[2]; }); }
    else shown = ITEMS.filter(function (i) { return !maker || i.maker === maker; });
    list.textContent = '';
    shown.forEach(function (i, n) {
      var li = el('li'), b = el('b', '', i.model); li.id = 'dr-' + n; li.setAttribute('role', 'option'); li.appendChild(b); li.appendChild(el('span', '', i.maker));
      li.addEventListener('mousedown', function (e) { e.preventDefault(); }); li.addEventListener('click', function () { choose(n); }); list.appendChild(li);
    });
    list.scrollTop = 0; sum.textContent = shown.length + (shown.length === 1 ? L.one : L.found);
    if (keep) return;
    if (shown.length) choose(0, true); else nobody();
  }
  function choose(n, quiet) {
    var old = list.children[at]; if (old) old.removeAttribute('aria-selected');
    at = n; var li = list.children[n]; if (!li) return;
    li.setAttribute('aria-selected', 'true'); input.setAttribute('aria-activedescendant', li.id);
    var a = li.offsetTop, b = a + li.offsetHeight; if (a < list.scrollTop) list.scrollTop = a; else if (b > list.scrollTop + list.clientHeight) list.scrollTop = b - list.clientHeight;
    var x = li.offsetLeft; if (!quiet && list.scrollWidth > list.clientWidth + 2) list.scrollLeft = x - 20;
    draw(shown[n]);
  }
  input.addEventListener('input', function () { if (maker) { maker = ''; mark(); } show(); });
  input.addEventListener('keydown', function (e) {
    var d = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (d && shown.length) { e.preventDefault(); choose((at + d + shown.length) % shown.length); }
  });

  /* ── the answer: the way to the drive, drawn ──────────────────────────── */
  function s(tag, a, to) { var e = document.createElementNS(NS, tag); for (var k in a) e.setAttribute(k, a[k]); if (to) to.appendChild(e); return e; }
  function txt(g, x, y, t, cls, anchor) { var e = s('text', { x: x, y: y, 'text-anchor': anchor || 'middle', 'class': cls || '' }, g); e.textContent = t; return e; }
  function scheme(i) {
    var g = s('svg', { viewBox: '0 0 760 236', 'class': 'dr-way via-' + i.via, 'aria-hidden': 'true' }), Y = 104, gw = i.via === 'gw', mod = i.via === 'abb' || i.via === 'mod';
    // the PC, with the values that arrive
    s('rect', { x: 24, y: 44, width: 170, height: 112, rx: 5, 'class': 'st' }, g); s('path', { d: 'M88 156 L82 178 H136 L130 156', 'class': 'st' }, g); s('path', { d: 'M66 178 H152', 'class': 'st' }, g);
    s('path', { d: 'M36 78 H182 M36 104 H182 M36 130 H182', 'class': 'gr' }, g);
    var cl = s('clipPath', { id: 'dr-clip' }, g); s('rect', { x: 33, y: 48, width: 152, height: 104 }, cl); var tr = s('g', { 'clip-path': 'url(#dr-clip)' }, g), run = s('g', { 'class': 'run' }, tr);
    [0, 160].forEach(function (o) {
      s('path', { d: 'M' + (30 + o) + ' 138 L' + (54 + o) + ' 138 L' + (74 + o) + ' 66 H' + (134 + o) + ' L' + (152 + o) + ' 138 H' + (190 + o), 'class': 'v1' }, run);
      s('path', { d: 'M' + (30 + o) + ' 132 L' + (54 + o) + ' 132 L' + (57 + o) + ' 72 L' + (74 + o) + ' 78 L' + (78 + o) + ' 108 H' + (134 + o) + ' L' + (137 + o) + ' 120 L' + (152 + o) + ' 132 H' + (190 + o), 'class': 'v2' }, run);
    });
    // the drive, its module, the motor
    var X = 536; s('rect', { x: X, y: 34, width: 104, height: 146, rx: 4, 'class': 'st' }, g); s('rect', { x: X + 18, y: 48, width: 68, height: 40, rx: 2, 'class': 'st th' }, g);
    s('path', { d: 'M' + (X + 26) + ' 76 L' + (X + 38) + ' 76 L' + (X + 46) + ' 60 H' + (X + 62) + ' L' + (X + 70) + ' 76 H' + (X + 78), 'class': 'v1 still' }, g);
    for (var k = 0; k < 6; k++) s('path', { d: 'M' + (X + 22 + k * 12) + ' 142 V170', 'class': 'st th' }, g);
    s('path', { d: 'M640 96 H680 M640 104 H676 M640 112 H680', 'class': 'st th' }, g); s('circle', { cx: 708, cy: 104, r: 30, 'class': 'st' }, g); txt(g, 708, 112, 'M', 'mo'); s('path', { d: 'M738 104 H752', 'class': 'st' }, g);
    if (mod) { s('rect', { x: X - 30, y: Y - 22, width: 30, height: 44, rx: 2, 'class': 'st md' }, g); }
    // the way between them
    var end = mod ? X - 30 : X, mid = 352;
    if (gw) {
      s('path', { d: 'M194 ' + Y + ' H' + (mid - 44), 'class': 'ln' }, g); s('rect', { x: mid - 44, y: Y - 28, width: 88, height: 56, rx: 4, 'class': 'st md' }, g);
      for (k = 0; k < 4; k++) s('circle', { cx: mid - 24 + k * 16, cy: Y - 12, r: 2.6, 'class': 'led' + (k < 2 ? ' on' : '') }, g);
      var p = 'M' + (mid + 44) + ' ' + (Y - 5), q = 'M' + (mid + 44) + ' ' + (Y + 5), n = Math.round((X - mid - 44) / 28), w = (X - mid - 44) / n;
      for (k = 0; k < n; k++) { p += ' q' + w / 2 + ' ' + (k % 2 ? -10 : 10) * 1 + ' ' + w + ' ' + (k % 2 ? -10 : 10); q += ' q' + w / 2 + ' ' + (k % 2 ? 10 : -10) + ' ' + w + ' ' + (k % 2 ? 10 : -10); }
      s('path', { d: p, 'class': 'tw' }, g); s('path', { d: q, 'class': 'tw' }, g);
      txt(g, (194 + mid - 44) / 2, Y - 14, L.eth, 'lb'); txt(g, (194 + mid - 44) / 2, Y + 26, L.port + ' 502', 'lb dim'); txt(g, (mid + 44 + X) / 2, Y - 18, L.ser, 'lb'); txt(g, mid, Y + 52, L.gw, 'nm');
    } else {
      s('path', { d: 'M194 ' + Y + ' H' + end, 'class': 'ln' }, g); [194, end - 14].forEach(function (x) { s('rect', { x: x, y: Y - 7, width: 14, height: 14, rx: 1.5, 'class': 'pl' }, g); });
      txt(g, (194 + end) / 2, Y - 14, L.eth + (i.via === 's7' ? ' · S7' : ' · Modbus/TCP'), 'lb'); txt(g, (194 + end) / 2, Y + 26, L.port + (i.via === 's7' ? ' 102' : ' 502'), 'lb dim');
      if (mod) txt(g, X - 15, Y - 32, L.mod, 'nm sm');
    }
    txt(g, 109, 204, L.pc, 'nm'); txt(g, X + 52, 204, i.model, 'nm');
    // the values that travel: speed, current, torque
    var from = end - 16, to = 206; [['d1', 0], ['d2', -.5], ['d3', -1], ['d1', -1.5], ['d2', -2], ['d3', -2.5]].forEach(function (d) {
      var c = s('circle', { cx: from, cy: Y, r: 4.6, 'class': 'dot ' + d[0], style: '--w:' + (to - from) + 'px;animation-delay:' + d[1] + 's' }, g); c.setAttribute('data-x', '');
    });
    if (gw) { var cover = s('rect', { x: mid - 44, y: Y - 28, width: 88, height: 56, rx: 4, 'class': 'cv' }, g); for (k = 0; k < 4; k++) s('circle', { cx: mid - 24 + k * 16, cy: Y - 12, r: 2.6, 'class': 'led' + (k < 2 ? ' on' : '') }, g); cover.setAttribute('data-x', ''); }
    return g;
  }
  function facts(rows) {
    var dl = el('dl'); rows.forEach(function (r) { if (!r[1]) return; var d = el('div'); d.appendChild(el('dt', '', r[0])); var dd = el('dd', '', r[1].charAt(0).toUpperCase() + r[1].slice(1)); d.appendChild(dd); dl.appendChild(d); }); return dl;
  }
  function draw(i) {
    card.textContent = ''; card.classList.remove('no');
    var h = el('div', 'dr-top'); h.appendChild(el('p', 'dr-yes', L.yes)); var n = el('p', 'dr-name'); n.appendChild(el('span', '', i.maker)); n.appendChild(document.createTextNode(' ' + i.model)); h.appendChild(n); card.appendChild(h);
    card.appendChild(scheme(i)); card.appendChild(facts([[L.way, i.way], [L.set, i.set], [L.care, i.care], [L.par, i.par + '. ' + (i.auto ? L.auto : L.pick) + '.']])); card.appendChild(el('p', 'dr-foot', L.sim));
  }
  function nobody() {
    at = -1; input.removeAttribute('aria-activedescendant'); card.textContent = ''; card.classList.add('no');
    card.appendChild(el('p', 'dr-name', L.none)); card.appendChild(el('p', 'dr-text', L.noneT)); var a = el('a', 'btn', L.write); a.href = 'support.html'; card.appendChild(a);
  }
  box.hidden = false; document.getElementById('dr-all').open = false;
  var start = ITEMS.map(function (i) { return i.model; }).indexOf('ACS580');
  show(true); choose(Math.max(0, start), true); list.scrollTop = 0;
})();
