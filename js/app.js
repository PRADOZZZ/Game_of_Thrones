/* Game of Thrones · tributo de fã · NBK's Web
   Sem dependências além do GSAP (servido localmente). */
(function () {
  'use strict';
  var doc = document.documentElement;
  doc.classList.add('js');
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)');
  var NS = 'http://www.w3.org/2000/svg';
  function svgEl(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- Tema gelo / fogo ---------- */
  var themeBtns = $$('[data-set-theme]');
  function setTheme(t) {
    doc.dataset.theme = t;
    themeBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.setTheme === t)); });
    try { localStorage.setItem('got-tema', t); } catch (e) {}
    if (fx) fx.mix(t);
  }
  themeBtns.forEach(function (b) { b.addEventListener('click', function () { setTheme(b.dataset.setTheme); }); });

  /* ---------- Navegação ---------- */
  var nav = $('.nav');
  function onScroll() { nav.classList.toggle('solid', scrollY > 40); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var menuBtn = $('.menu-btn'), menu = $('#menu');
  function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    $('.sr', menuBtn).textContent = open ? 'Fechar menu' : 'Abrir menu';
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('a', menu).focus();
  }
  menuBtn.addEventListener('click', function () { setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'); });
  $$('a', menu).forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

  var links = $$('.nav-links a');
  var spy = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      links.forEach(function (a) { a.classList.toggle('on', a.hash === '#' + en.target.id); });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main > section[id]').forEach(function (s) { spy.observe(s); });

  /* ---------- Trono em SVG ---------- */
  (function throne() {
    var svg = $('#throne'), r = rng(11), cx = 600, cy = 700, blades = [];
    for (var i = 0; i < 120; i++) {
      var t = r() * 2 - 1;
      blades.push({ ang: t * Math.PI * 0.46 + (r() - 0.5) * 0.08, len: 180 + Math.pow(1 - Math.abs(t), 1.6) * 520 * (0.55 + r() * 0.45), w: 5 + r() * 7, ox: (r() - 0.5) * 260, oy: (r() - 0.5) * 60, op: 0.1 + r() * 0.26 });
    }
    blades.sort(function (a, b) { return b.len - a.len; });
    var g = svgEl('g', { class: 'blades' }, svg);
    blades.forEach(function (b) {
      var bx = cx + b.ox * 0.6, by = cy + b.oy * 0.3, dx = Math.sin(b.ang), dy = -Math.cos(b.ang), px = -dy, py = dx;
      var tip = [bx + dx * b.len, by + dy * b.len], base = [bx + dx * b.len * 0.18, by + dy * b.len * 0.18];
      var pts = [[base[0] + px * b.w / 2, base[1] + py * b.w / 2], [tip[0] + px, tip[1] + py], [tip[0] + dx * 16, tip[1] + dy * 16], [tip[0] - px, tip[1] - py], [base[0] - px * b.w / 2, base[1] - py * b.w / 2]];
      var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L') + 'Z';
      var op = b.op.toFixed(2), q = b.w * 1.9;
      var blade = svgEl('g', { class: 'blade' }, g);
      svgEl('path', { d: d, 'stroke-opacity': op, fill: 'var(--bg)', 'fill-opacity': 0.85 }, blade);
      svgEl('path', { d: 'M' + base[0].toFixed(1) + ' ' + base[1].toFixed(1) + ' L' + tip[0].toFixed(1) + ' ' + tip[1].toFixed(1), 'stroke-opacity': (b.op * 0.45).toFixed(2), 'stroke-width': 0.6 }, blade);
      svgEl('path', { d: 'M' + (base[0] + px * q).toFixed(1) + ' ' + (base[1] + py * q).toFixed(1) + ' L' + (base[0] - px * q).toFixed(1) + ' ' + (base[1] - py * q).toFixed(1), 'stroke-opacity': op, 'stroke-width': 1.4 }, blade);
      svgEl('path', { d: 'M' + base[0].toFixed(1) + ' ' + base[1].toFixed(1) + ' L' + (base[0] - dx * 24).toFixed(1) + ' ' + (base[1] - dy * 24).toFixed(1), 'stroke-opacity': op, 'stroke-width': 2.4 }, blade);
    });
    svgEl('path', { d: 'M470 640 L730 640 L760 700 L440 700Z', fill: 'var(--bg)', 'stroke-opacity': 0.4 }, svg);
    svgEl('path', { d: 'M400 700 H800 M360 730 H840 M320 760 H880', 'stroke-opacity': 0.3 }, svg);
  })();

  /* ---------- Neve e brasas (canvas) ---------- */
  var fx = (function () {
    var c = $('#fx'), ctx = c.getContext('2d'), W = 0, H = 0, dpr = 1, ps = [], running = false, visible = true, raf = 0, snowShare = 0.4;
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = c.width = c.clientWidth * dpr; H = c.height = c.clientHeight * dpr;
    }
    function build() {
      ps = [];
      var n = innerWidth < 700 ? 130 : 230;
      for (var i = 0; i < n; i++) ps.push({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + 0.4, v: Math.random() * 0.4 + 0.15, d: Math.random() * 6, k: Math.random() });
    }
    function frame(t) {
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < ps.length; i++) {
        var p = ps[i], snow = p.k < snowShare;
        if (running) {
          p.y += (snow ? p.v : -p.v * 1.6) * 0.0016;
          p.x += Math.sin(t / 1400 + p.d) * 0.0003;
          if (p.y > 1.02) p.y = -0.02; if (p.y < -0.02) p.y = 1.02;
        }
        var a = snow ? Math.max(0, 1 - p.y * 1.2) * 0.75 : Math.max(0, (p.y - 0.3) / 0.7);
        if (a <= 0.01) continue;
        ctx.globalAlpha = a;
        ctx.fillStyle = snow ? '#e6eef2' : '#e0582a';
        ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s * dpr, 0, 6.283); ctx.fill();
      }
      if (running) raf = requestAnimationFrame(frame);
    }
    function play() {
      cancelAnimationFrame(raf);
      running = visible && !reduce.matches && !document.hidden;
      raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; play(); }).observe(c);
    document.addEventListener('visibilitychange', play);
    reduce.addEventListener && reduce.addEventListener('change', play);
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); play(); }, 150); });
    size(); build();
    return {
      start: play,
      mix: function (theme) { snowShare = theme === 'gelo' ? 0.78 : 0.4; if (!running) play(); }
    };
  })();
  fx.mix(doc.dataset.theme);
  setTheme(doc.dataset.theme || 'fogo');

  /* ---------- Linha do tempo ---------- */
  var glyphs = {
    tree: '<path d="M28 50V22M28 30l-9-8M28 26l8-9M28 38l-12-4M28 36l11-5"/><circle cx="28" cy="18" r="12"/>',
    moon: '<circle cx="28" cy="28" r="16"/><path d="M34 13a16 16 0 0 1 0 30 12 12 0 0 0 0-30z"/>',
    wall: '<path d="M6 44h44M6 36h44M6 28h44M6 20h44M14 20v8M30 20v8M46 20v8M22 28v8M38 28v8M14 36v8M30 36v8M46 36v8"/>',
    star: '<path d="M28 8l5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z"/>',
    crown: '<path d="M10 40l-2-22 11 9 9-15 9 15 11-9-2 22z"/><path d="M10 46h36"/>',
    flames: '<path d="M20 48c-8-5-8-15-2-22 0 5 2 7 4 7-3-7 0-14 1-21 5 7 8 14 5 22 3 0 4-2 4-5 4 8 1 16-12 19z"/><path d="M38 48c-5-4-5-10-1-15 1 4 2 5 4 5"/>',
    hammer: '<path d="M14 16h20v12H14zM24 28v22M34 22h8"/>',
    pin: '<path d="M28 50s14-14 14-26a14 14 0 0 0-28 0c0 12 14 26 14 26z"/><circle cx="28" cy="24" r="5"/>',
    swords: '<path d="M10 10l30 30M46 10L16 40M36 44l8-8M12 36l8 8M40 46l6-6M10 40l6 6"/>'
  };
  var track = $('#tl-track');
  track.innerHTML = GOT.timeline.map(function (it, i) {
    return '<li class="tl-item reveal"><svg class="tl-glyph" viewBox="0 0 56 56" aria-hidden="true">' + glyphs[it.glyph] + '</svg>' +
      '<p class="tl-date mono">' + esc(it.date) + '</p><h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p>' +
      '<button type="button" class="expand-btn" aria-expanded="false" aria-controls="tl-x' + i + '"><span>Saiba Mais</span><i aria-hidden="true"></i></button>' +
      '<div class="extra-info" id="tl-x' + i + '"><div><p>' + esc(it.more) + '</p></div></div></li>';
  }).join('');
  $$('.expand-btn', track).forEach(function (b) {
    b.addEventListener('click', function () {
      var open = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(open));
      $('span', b).textContent = open ? 'Ocultar' : 'Saiba Mais';
      document.getElementById(b.getAttribute('aria-controls')).classList.toggle('open', open);
      if (window.ScrollTrigger) setTimeout(function () { ScrollTrigger.refresh(); }, 520);
    });
  });

  (function scroller() {
    var tr = $('#tl-track'), bar = $('#tl-bar'), prev = $('#tl-prev'), next = $('#tl-next'), hint = $('.tl-hint');
    function wide() { return innerWidth > 920; }
    function update() {
      var max = tr.scrollWidth - tr.clientWidth, p = max > 0 ? tr.scrollLeft / max : 0;
      bar.style.transform = 'scaleX(' + Math.max(0.04, p).toFixed(3) + ')';
      prev.disabled = tr.scrollLeft < 4; next.disabled = tr.scrollLeft > max - 4;
      if (tr.scrollLeft > 30) hint.style.opacity = '0';
    }
    function step(dir) {
      var item = $('.tl-item', tr), w = item ? item.getBoundingClientRect().width + 28 : 380;
      tr.scrollBy({ left: dir * w, behavior: reduce.matches ? 'auto' : 'smooth' });
    }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    tr.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    // arrastar com o mouse (toque e trackpad já rolam de forma nativa)
    var d = null, moved = false;
    tr.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || !wide() || e.target.closest('button')) return;
      d = { x: e.clientX, l: tr.scrollLeft }; moved = false;
    });
    addEventListener('pointermove', function (e) {
      if (!d) return;
      var dx = e.clientX - d.x;
      if (!moved && Math.abs(dx) > 5) { moved = true; tr.classList.add('drag'); }
      if (moved) tr.scrollLeft = d.l - dx;
    });
    addEventListener('pointerup', function () {
      if (!d) return;
      d = null;
      if (moved) { tr.classList.remove('drag'); var l = tr.scrollLeft; tr.scrollLeft = l; }
    });
    tr.addEventListener('click', function (e) { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    update();
  })();

  /* ---------- Casas ---------- */
  $('#houses').innerHTML = GOT.houses.map(function (h) {
    return '<li class="house reveal"><div class="card" id="card-' + h.id + '">' +
      '<button type="button" class="flip" aria-pressed="false" aria-label="Virar o cartão da Casa ' + esc(h.name) + '"></button>' +
      '<div class="face front">' + GOT_EMBLEM(h.id) +
        '<div><h3>' + esc(h.name) + '</h3><p class="motto">' + esc(h.motto) + '</p><p class="seat mono"><span>' + esc(h.seat) + '</span><span>' + esc(h.region) + '</span></p></div>' +
        '<span class="flip-hint mono" aria-hidden="true">Virar ↻</span></div>' +
      '<div class="face back" aria-hidden="true"><p class="mono">Casa ' + esc(h.name) + '</p><p>' + esc(h.story) + '</p>' +
        '<p><span class="mono">Brasão</span><br>' + esc(h.sigil) + '</p><p><span class="mono">Nomes</span><br>' + esc(h.people) + '</p></div>' +
    '</div></li>';
  }).join('');
  $$('.house').forEach(function (li) {
    var card = $('.card', li), btn = $('.flip', li), front = $('.front', li), back = $('.back', li);
    btn.addEventListener('click', function () {
      var on = !card.classList.contains('flipped');
      card.classList.toggle('flipped', on);
      btn.setAttribute('aria-pressed', String(on));
      front.setAttribute('aria-hidden', String(on));
      back.setAttribute('aria-hidden', String(!on));
    });
  });

  /* ---------- Mapa ---------- */
  (function map() {
    var svg = $('#map-svg');
    function smooth(pts) { // Catmull-Rom fechado -> Bézier
      var d = 'M' + pts[0][0] + ' ' + pts[0][1], n = pts.length;
      for (var i = 0; i < n; i++) {
        var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
        d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' +
          (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' + p2[0] + ' ' + p2[1];
      }
      return d + 'Z';
    }
    var r = rng(5);
    for (var y = 20; y < 800; y += 22) svgEl('path', { class: 'sea-line', d: 'M0 ' + y + ' H1000', 'stroke-opacity': 0.5 }, svg);
    var westeros = [[110,40],[200,24],[300,30],[392,46],[402,90],[372,120],[386,160],[360,200],[332,214],[346,258],[322,290],[332,330],[366,344],[352,380],[322,400],[346,430],[360,470],[330,500],[350,540],[382,574],[342,600],[372,640],[332,682],[250,700],[170,690],[120,662],[140,622],[108,590],[90,540],[70,480],[84,430],[60,380],[80,330],[52,292],[70,250],[56,200],[76,150],[62,100],[90,60]];
    var essos = [[600,-20],[1020,-20],[1020,820],[640,820],[602,700],[652,640],[612,580],[642,520],[600,460],[626,384],[586,322],[622,262],[600,200],[644,150],[612,90],[622,40]];
    function rough(pts, amp) { // costa irregular: subdivide e desloca na perpendicular
      var out = [];
      for (var i = 0; i < pts.length; i++) {
        var a = pts[i], b = pts[(i + 1) % pts.length], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, n = Math.max(1, Math.round(L / 14));
        for (var k = 0; k < n; k++) {
          var t = k / n, j = k === 0 ? 0 : (r() - 0.5) * amp;
          out.push([+(a[0] + dx * t - dy / L * j).toFixed(1), +(a[1] + dy * t + dx / L * j).toFixed(1)]);
        }
      }
      return out;
    }
    westeros = rough(westeros, 9); essos = rough(essos, 9);
    svgEl('path', { class: 'land', d: smooth(westeros) }, svg);
    svgEl('path', { class: 'land', d: smooth(essos) }, svg);
    [[44,298,16,11],[384,430,12,9],[668,150,14,10],[200,740,30,8]].forEach(function (i) { svgEl('ellipse', { class: 'land', cx: i[0], cy: i[1], rx: i[2], ry: i[3] }, svg); });
    // hachura de costa
    svgEl('path', { class: 'hatch', d: smooth(westeros), transform: 'translate(-4 4)', 'stroke-dasharray': '1 5' }, svg);
    // montanhas
    var mts = [[150,90,7],[300,70,6],[270,320,6],[300,300,5],[110,370,5],[240,590,7],[300,610,4],[900,420,6],[760,200,5]];
    mts.forEach(function (m) {
      for (var k = 0; k < m[2]; k++) {
        var x = m[0] + (r() - 0.5) * 70, yy = m[1] + (r() - 0.5) * 34, s = 6 + r() * 5;
        svgEl('path', { class: 'mount', d: 'M' + (x - s).toFixed(1) + ' ' + yy.toFixed(1) + ' L' + x.toFixed(1) + ' ' + (yy - s * 1.2).toFixed(1) + ' L' + (x + s).toFixed(1) + ' ' + yy.toFixed(1) }, svg);
      }
    });
    // rios
    ['M196 362 C 230 380, 260 420, 302 452', 'M150 320 C 170 340, 180 350, 196 362', 'M120 470 C 170 470, 240 470, 300 456', 'M770 180 C 740 340, 700 480, 666 612'].forEach(function (d) { svgEl('path', { class: 'river', d: d }, svg); });
    // a Muralha
    svgEl('path', { class: 'wall', d: 'M68 122 L370 120' }, svg);
    // regiões e mares
    [['O Norte',150,180],['Terras Fluviais',150,330],['O Vale',300,365],['O Oeste',70,445],['A Campina',140,560],['Terras da Tempestade',290,515],['Dorne',230,640],['Essos',820,240]].forEach(function (t) {
      svgEl('text', { class: 'region', x: t[1], y: t[2] }, svg).textContent = t[0];
    });
    [['Mar Estreito',470,300,90],['Mar do Poente',18,520,-90],['Mar do Verão',420,760,0]].forEach(function (t) {
      svgEl('text', { class: 'sea', x: t[1], y: t[2], transform: 'rotate(' + t[3] + ' ' + t[1] + ' ' + t[2] + ')' }, svg).textContent = t[0];
    });
    // rosa dos ventos
    var cp = svgEl('g', { class: 'compass', transform: 'translate(500 640)' }, svg);
    svgEl('circle', { r: 26 }, cp); svgEl('circle', { r: 3 }, cp);
    svgEl('path', { d: 'M0 -40 L6 -6 L0 0 L-6 -6Z M0 40 L6 6 L0 0 L-6 6Z M-40 0 L-6 -6 L0 0 L-6 6Z M40 0 L6 -6 L0 0 L6 6Z' }, cp);
    svgEl('text', { class: 'sea', x: -4, y: -46 }, cp).textContent = 'N';
    // rotas
    var routes = {};
    Object.keys(GOT.routes).forEach(function (k) { routes[k] = svgEl('path', { class: 'route', d: GOT.routes[k].d }, svg); });

    // alfinetes
    var pinsBox = $('#map-pins'), byId = {};
    GOT.places.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'pin';
      b.style.left = p.x / 10 + '%'; b.style.top = p.y / 8 + '%';
      b.innerHTML = '<i aria-hidden="true"></i><span>' + esc(p.name) + '</span>';
      b.setAttribute('aria-label', p.name + ', ' + p.region);
      b.addEventListener('click', function () { if (!dragged) showPlace(p); });
      pinsBox.appendChild(b); byId[p.id] = b; p.el = b;
    });
    var pName = $('#place-name'), pRegion = $('#place-region'), pText = $('#place-text');
    function showPlace(p) {
      GOT.places.forEach(function (q) { q.el.classList.toggle('on', q === p); });
      pRegion.textContent = p.region; pName.textContent = p.name; pText.textContent = p.text;
    }
    var jBtns = $$('[data-route]');
    jBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.route, on = b.getAttribute('aria-pressed') !== 'true';
        jBtns.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b && on)); });
        Object.keys(routes).forEach(function (rk) { routes[rk].classList.toggle('on', rk === k && on); });
        GOT.places.forEach(function (q) { q.el.classList.remove('stop', 'on'); });
        if (!on) return;
        var rt = GOT.routes[k];
        rt.stops.forEach(function (id) { byId[id].classList.add('stop'); });
        pRegion.textContent = 'Jornada';
        pName.textContent = rt.label;
        pText.textContent = rt.stops.map(function (id) { return GOT.places.filter(function (p) { return p.id === id; })[0].name; }).join(' → ');
        if (window.gsap && !reduce.matches) {
          var len = routes[k].getTotalLength();
          gsap.fromTo(routes[k], { strokeDashoffset: len }, { strokeDashoffset: 0, duration: 1.6, ease: 'power2.inOut' });
        }
      });
    });

    // zoom e arrasto (só transform)
    var frame = $('#map-frame'), inner = $('#map-inner'), st = { s: 1, x: 0, y: 0 }, dragged = false;
    function clamp() {
      var w = frame.clientWidth, h = frame.clientHeight;
      st.s = Math.min(4, Math.max(1, st.s));
      st.x = Math.min(0, Math.max(w - w * st.s, st.x));
      st.y = Math.min(0, Math.max(h - h * st.s, st.y));
    }
    function apply(anim) {
      clamp();
      inner.style.transition = anim && !reduce.matches ? 'transform .5s cubic-bezier(.16,1,.3,1)' : 'none';
      inner.style.transform = 'translate(' + st.x + 'px,' + st.y + 'px) scale(' + st.s + ')';
      inner.style.setProperty('--inv', (1 / st.s).toFixed(3));
    }
    function zoomAt(f, px, py, anim) {
      var ns = Math.min(4, Math.max(1, st.s * f));
      st.x = px - (px - st.x) * (ns / st.s); st.y = py - (py - st.y) * (ns / st.s); st.s = ns; apply(anim);
    }
    $$('[data-zoom]').forEach(function (b) {
      b.addEventListener('click', function () {
        var z = +b.dataset.zoom;
        if (!z) { st = { s: 1, x: 0, y: 0 }; apply(true); return; }
        zoomAt(z > 0 ? 1.5 : 1 / 1.5, frame.clientWidth / 2, frame.clientHeight / 2, true);
      });
    });
    frame.addEventListener('wheel', function (e) {
      if (!e.ctrlKey && !e.metaKey) return; // não sequestra a rolagem da página
      e.preventDefault();
      var r0 = frame.getBoundingClientRect();
      zoomAt(Math.exp(-e.deltaY * 0.01), e.clientX - r0.left, e.clientY - r0.top, false);
    }, { passive: false });
    var pts = {}, start = null, pinch = null;
    frame.addEventListener('pointerdown', function (e) {
      if (e.target.closest('.map-zoom')) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 1) { start = { x: e.clientX, y: e.clientY, sx: st.x, sy: st.y }; dragged = false; }
      if (ids.length === 2) { var a = pts[ids[0]], b = pts[ids[1]]; pinch = { d: Math.hypot(a.x - b.x, a.y - b.y), s: st.s }; }
    });
    frame.addEventListener('pointermove', function (e) {
      if (!pts[e.pointerId]) return;
      pts[e.pointerId] = { x: e.clientX, y: e.clientY };
      var ids = Object.keys(pts);
      if (ids.length === 2 && pinch) {
        var a = pts[ids[0]], b = pts[ids[1]], r0 = frame.getBoundingClientRect();
        zoomAt((pinch.s * Math.hypot(a.x - b.x, a.y - b.y) / pinch.d) / st.s, (a.x + b.x) / 2 - r0.left, (a.y + b.y) / 2 - r0.top, false);
        dragged = true; return;
      }
      if (!start || st.s === 1 && ids.length === 1 && Math.abs(e.clientX - start.x) + Math.abs(e.clientY - start.y) < 6) return;
      if (Math.abs(e.clientX - start.x) + Math.abs(e.clientY - start.y) > 5) {
        if (!dragged) { try { frame.setPointerCapture(e.pointerId); } catch (er) {} }
        dragged = true; frame.classList.add('drag');
      }
      st.x = start.sx + e.clientX - start.x; st.y = start.sy + e.clientY - start.y; apply(false);
    });
    function up(e) {
      delete pts[e.pointerId];
      if (Object.keys(pts).length < 2) pinch = null;
      if (!Object.keys(pts).length) { start = null; frame.classList.remove('drag'); setTimeout(function () { dragged = false; }, 0); }
    }
    frame.addEventListener('pointerup', up); frame.addEventListener('pointercancel', up);
    addEventListener('resize', function () { apply(false); });
  })();

  /* ---------- Laços de sangue ---------- */
  (function graph() {
    var svg = $('#graph'), box = $('#graph-nodes'), wrap = $('.graph-wrap');
    var people = {}, nodes = {}, paths = [], selected = null, filter = 'todas', portrait = null;
    GOT.people.forEach(function (p) { people[p.id] = p; });
    var houseName = { stark: 'Stark', tully: 'Tully', greyjoy: 'Greyjoy', lannister: 'Lannister', baratheon: 'Baratheon', targaryen: 'Targaryen', tyrell: 'Tyrell', martell: 'Martell' };
    var typeName = { sangue: 'sangue', casamento: 'casamento', segredo: 'segredo', conflito: 'conflito' };
    function pos(p) { return portrait ? { x: p.y, y: p.x } : { x: p.x, y: p.y }; }
    function render() {
      var nowPortrait = innerWidth < 700;
      if (nowPortrait === portrait) return;
      portrait = nowPortrait;
      var W = portrait ? 640 : 1000, H = portrait ? 1000 : 640;
      svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H);
      wrap.style.aspectRatio = W + '/' + H;
      svg.innerHTML = ''; paths = [];
      GOT.links.forEach(function (l) {
        var a = pos(people[l[0]]), b = pos(people[l[1]]), mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, dx = b.x - a.x, dy = b.y - a.y;
        var bend = 0.12;
        var d = 'M' + a.x + ' ' + a.y + ' Q' + (mx - dy * bend).toFixed(1) + ' ' + (my + dx * bend).toFixed(1) + ' ' + b.x + ' ' + b.y;
        paths.push({ el: svgEl('path', { d: d, class: l[2] }, svg), l: l });
      });
      GOT.people.forEach(function (p) {
        var n = nodes[p.id], q = pos(p);
        if (!n) {
          n = document.createElement('button'); n.type = 'button'; n.className = 'node'; n.dataset.house = p.house;
          n.innerHTML = '<b aria-hidden="true"></b>' + esc(p.name);
          n.addEventListener('mouseenter', function () { focus(p.id, false); });
          n.addEventListener('mouseleave', function () { focus(selected, false); });
          n.addEventListener('focus', function () { focus(p.id, true); });
          n.addEventListener('click', function () { selected = selected === p.id ? null : p.id; focus(selected, true); });
          box.appendChild(n); nodes[p.id] = n;
        }
        n.style.left = (q.x / W * 100) + '%'; n.style.top = (q.y / H * 100) + '%';
      });
      applyFilter();
      focus(selected, false);
    }
    var gHouse = $('#g-house'), gName = $('#g-name'), gLinks = $('#g-links');
    function focus(id, announce) {
      var on = !!id;
      svg.classList.toggle('focus', on); wrap.classList.toggle('focus', on);
      Object.keys(nodes).forEach(function (k) { nodes[k].classList.remove('hot', 'me'); nodes[k].setAttribute('aria-pressed', String(k === selected)); });
      paths.forEach(function (p) { p.el.classList.remove('hot'); });
      if (!on) return;
      var list = [];
      nodes[id].classList.add('hot', 'me');
      paths.forEach(function (p) {
        var l = p.l, other = l[0] === id ? l[1] : l[1] === id ? l[0] : null;
        if (!other) return;
        p.el.classList.add('hot'); nodes[other].classList.add('hot');
        list.push('<li><strong>' + esc(people[other].name) + '</strong>: ' + esc(l[3]) + ' <span class="mono">· ' + typeName[l[2]] + '</span></li>');
      });
      {
        gHouse.textContent = 'Casa ' + houseName[people[id].house];
        gName.textContent = people[id].name;
        gLinks.innerHTML = list.join('');
      }
    }
    var fBox = $('#graph-filters');
    var houses = ['todas'].concat(Object.keys(houseName));
    fBox.innerHTML = houses.map(function (h) { return '<button type="button" data-f="' + h + '" aria-pressed="' + (h === 'todas') + '">' + (h === 'todas' ? 'Todas' : houseName[h]) + '</button>'; }).join('');
    $$('button', fBox).forEach(function (b) {
      b.addEventListener('click', function () {
        filter = b.dataset.f;
        $$('button', fBox).forEach(function (o) { o.setAttribute('aria-pressed', String(o === b)); });
        applyFilter();
      });
    });
    function applyFilter() {
      GOT.people.forEach(function (p) { nodes[p.id].classList.toggle('dim', filter !== 'todas' && p.house !== filter); });
      paths.forEach(function (p) {
        var keep = filter === 'todas' || people[p.l[0]].house === filter || people[p.l[1]].house === filter;
        p.el.style.display = keep ? '' : 'none';
      });
    }
    render();
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(render, 150); });
  })();

  /* ---------- Trailers sob demanda ---------- */
  $$('.facade').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = document.createElement('iframe');
      f.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(b.dataset.yt) + '?autoplay=1&rel=0';
      f.title = b.getAttribute('aria-label').replace('Assistir ao ', '');
      f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
      f.allowFullscreen = true;
      b.parentNode.replaceChild(f, b);
      f.focus();
    });
  });

  /* ---------- Quiz ---------- */
  var tabs = $$('.quiz-tabs [role="tab"]');
  function selectTab(t) {
    tabs.forEach(function (o) {
      var on = o === t;
      o.setAttribute('aria-selected', String(on)); o.tabIndex = on ? 0 : -1;
      document.getElementById(o.getAttribute('aria-controls')).hidden = !on;
    });
    t.focus();
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { selectTab(t); });
    t.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); selectTab(tabs[(i + (e.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length]); }
    });
  });
  function swap(box, html) {
    box.innerHTML = html;
    if (window.gsap && !reduce.matches) gsap.fromTo(box.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: 'power3.out' });
  }

  // Você é um verdadeiro fã?
  var qBox = $('#quiz-container'), cur = 0, score = 0;
  function startQuiz() { cur = 0; score = 0; showQuestion(); }
  function showQuestion() {
    var q = GOT.quiz[cur], n = GOT.quiz.length;
    swap(qBox, '<div class="q-top mono"><span>Pergunta ' + (cur + 1) + ' de ' + n + '</span><span>' + score + ' acerto' + (score === 1 ? '' : 's') + '</span></div>' +
      '<div class="q-bar" aria-hidden="true"><i style="transform:scaleX(' + (cur / n) + ')"></i></div>' +
      '<h3 id="q-text" tabindex="-1">' + esc(q.q) + '</h3>' +
      '<div class="options" role="group" aria-labelledby="q-text">' + q.o.map(function (o, i) { return '<button type="button" class="option" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd>' + esc(o) + '</button>'; }).join('') + '</div>' +
      '<div class="explain-slot" aria-live="polite"></div>');
    $$('.option', qBox).forEach(function (b) { b.addEventListener('click', function () { answer(+b.dataset.i); }); });
    $('#q-text').focus({ preventScroll: true });
  }
  function answer(i) {
    var q = GOT.quiz[cur], opts = $$('.option', qBox);
    if (opts[0].disabled) return;
    opts.forEach(function (b, k) { b.disabled = true; if (k === q.a) b.classList.add('right'); else if (k === i) b.classList.add('wrong'); });
    var ok = i === q.a; if (ok) score++;
    var last = cur === GOT.quiz.length - 1;
    var slot = $('.explain-slot', qBox);
    slot.innerHTML = '<div class="explain"><strong>' + (ok ? 'Correto!' : 'Errado. A resposta é ' + esc(q.o[q.a]) + '.') + '</strong>' + esc(q.e) + '</div>' +
      '<button type="button" class="btn btn-red next" style="margin-top:18px">' + (last ? 'Ver resultado' : 'Próxima pergunta') + '</button>';
    $('.q-bar i', qBox).style.transform = 'scaleX(' + ((cur + 1) / GOT.quiz.length) + ')';
    var nx = $('.next', slot);
    nx.addEventListener('click', function () { cur++; if (cur < GOT.quiz.length) showQuestion(); else finish(); });
    nx.focus({ preventScroll: true });
  }
  function finish() {
    var msg = score >= 9 ? 'Incrível! Você é um verdadeiro fã de Game of Thrones.' : score >= 7 ? 'Muito bom! Você conhece bem Westeros.' : score >= 4 ? 'Bom trabalho, mas o Meistre ainda tem lições para você.' : 'Hora de reler os livros. Westeros tem muitas reviravoltas.';
    swap(qBox, '<p class="mono">Quiz terminado</p><p class="score" tabindex="-1" id="q-score">' + score + '<small>/' + GOT.quiz.length + '</small></p><h3>' + msg + '</h3>' +
      '<div class="result-actions"><button type="button" class="btn btn-red" id="restart-quiz">Reiniciar Quiz</button><button type="button" class="btn btn-line" id="go-house">Descobrir minha casa</button></div>');
    $('#q-score').focus({ preventScroll: true });
    $('#restart-quiz').addEventListener('click', startQuiz);
    $('#go-house').addEventListener('click', function () { selectTab(tabs[1]); });
  }
  $('#start-quiz').addEventListener('click', startQuiz);
  qBox.addEventListener('keydown', function (e) {
    var k = +e.key; if (!k || k > 4) return;
    var b = $$('.option', qBox)[k - 1]; if (b && !b.disabled) b.click();
  });

  // Qual casa é a sua?
  var hBox = $('#house-quiz'), hq = 0, tally = {};
  function startHouse() { hq = 0; tally = {}; showHouseQ(); }
  function showHouseQ() {
    var q = GOT.houseQuiz[hq], n = GOT.houseQuiz.length;
    swap(hBox, '<div class="q-top mono"><span>Escolha ' + (hq + 1) + ' de ' + n + '</span></div>' +
      '<div class="q-bar" aria-hidden="true"><i style="transform:scaleX(' + (hq / n) + ')"></i></div>' +
      '<h3 id="h-text" tabindex="-1">' + esc(q.q) + '</h3>' +
      '<div class="options" role="group" aria-labelledby="h-text">' + q.o.map(function (o, i) { return '<button type="button" class="option" data-i="' + i + '"><kbd>' + (i + 1) + '</kbd>' + esc(o[0]) + '</button>'; }).join('') + '</div>');
    $$('.option', hBox).forEach(function (b) {
      b.addEventListener('click', function () {
        var pts = q.o[+b.dataset.i][1];
        for (var h in pts) tally[h] = (tally[h] || 0) + pts[h];
        hq++; if (hq < GOT.houseQuiz.length) showHouseQ(); else houseResult();
      });
    });
    $('#h-text').focus({ preventScroll: true });
  }
  function houseResult() {
    var best = GOT.houses.slice().sort(function (a, b) { return (tally[b.id] || 0) - (tally[a.id] || 0); })[0];
    swap(hBox, '<div class="result">' + GOT_EMBLEM(best.id) + '<div><p class="mono">Sua casa é</p><h3 id="h-res" tabindex="-1">Casa ' + esc(best.name) + '</h3>' +
      '<p class="motto">' + esc(best.motto) + '</p><p style="margin-top:12px">' + esc(best.story) + '</p></div></div>' +
      '<div class="result-actions"><button type="button" class="btn btn-red" id="restart-house">Refazer</button><a class="btn btn-line" href="#card-' + best.id + '">Ver o cartão da casa</a></div>');
    $('#h-res').focus({ preventScroll: true });
    $('#restart-house').addEventListener('click', startHouse);
  }
  $('#start-house').addEventListener('click', startHouse);
  hBox.addEventListener('keydown', function (e) {
    var k = +e.key; if (!k || k > 4) return;
    var b = $$('.option', hBox)[k - 1]; if (b) b.click();
  });

  /* ---------- Modo bastidores ---------- */
  var techBtn = $('#tech-toggle');
  techBtn.addEventListener('click', function () {
    var on = !document.body.classList.contains('tech-on');
    document.body.classList.toggle('tech-on', on);
    techBtn.setAttribute('aria-pressed', String(on));
    techBtn.textContent = on ? 'Desligar modo bastidores' : 'Ligar modo bastidores';
  });

  /* ---------- Movimento (GSAP) ---------- */
  function motion() {
    if (!window.gsap || !window.ScrollTrigger) { $$('.reveal').forEach(function (e) { e.classList.remove('reveal'); }); return; }
    gsap.registerPlugin(ScrollTrigger);
    $$('.s-head').forEach(function (h) { h.classList.add('reveal-head'); });
    var mm = gsap.matchMedia();
    mm.add({ ok: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 921px)' }, function (c) {
      if (!c.conditions.ok) { gsap.set('.reveal', { opacity: 1, y: 0 }); return; }
      // abertura
      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.from('.blade', { opacity: 0, scale: 0.6, transformOrigin: '50% 100%', duration: 1.4, stagger: { each: 0.006, from: 'center' } })
        .from('.h1-line', { opacity: 0, y: 40, duration: 1.1 }, 0.25)
        .from('.h1-sub, .hero .sub', { opacity: 0, y: 16, duration: 0.9, stagger: 0.12 }, 0.6)
        .from('.hero .btn, .hero-foot', { opacity: 0, y: 12, duration: 0.8, stagger: 0.1 }, 0.85);
      gsap.to('.throne', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-content', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
      // títulos de seção
      $$('.s-head').forEach(function (h) {
        gsap.from(h.children, { opacity: 0, y: 24, duration: 0.9, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: h, start: 'top 82%', once: true } });
      });
      // linha do tempo (sem fixar a página)
      if (c.conditions.wide) {
        ScrollTrigger.batch('.tl-item', { start: 'top 90%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }); } });
      } else {
        gsap.fromTo('.tl-progress', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '#tl', start: 'top 70%', end: 'bottom 70%', scrub: true } });
        ScrollTrigger.batch('.tl-item', { start: 'top 88%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.08, ease: 'power3.out' }); } });
      }
      ScrollTrigger.batch('.house', { start: 'top 90%', once: true, onEnter: function (b) { gsap.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.06, ease: 'power3.out' }); } });
      // emblemas: o traço se desenha ao entrar
      $$('.house .e-art').forEach(function (g) {
        var ps = $$('path,circle', g);
        ps.forEach(function (p) { var L = p.getTotalLength ? p.getTotalLength() : 200; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
        ScrollTrigger.create({ trigger: g.closest('.house'), start: 'top 85%', once: true, onEnter: function () { gsap.to(ps, { strokeDashoffset: 0, duration: 1.4, stagger: 0.05, ease: 'power2.inOut', onComplete: function () { ps.forEach(function (p) { p.style.strokeDasharray = ''; }); } }); } });
      });
      ['.trailer', '.quiz', '.bast-list li', '.map-ui', '.graph-ui'].forEach(function (sel) {
        ScrollTrigger.batch(sel, { start: 'top 88%', once: true, onEnter: function (b) { gsap.from(b, { opacity: 0, y: 24, duration: 0.8, stagger: 0.08, ease: 'power3.out' }); } });
      });
      return function () { $$('.house .e-art path, .house .e-art circle').forEach(function (p) { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; }); };
    });
    addEventListener('load', function () { ScrollTrigger.refresh(); });
  }
  motion();
})();
