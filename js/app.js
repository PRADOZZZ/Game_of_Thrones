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
    if (window.TRONO) TRONO.redesenhar();
  }
  themeBtns.forEach(function (b) { b.addEventListener('click', function () { setTheme(b.dataset.setTheme); }); });

  /* ---------- Navegação ---------- */
  var nav = $('.nav');
  function onScroll() { nav.classList.toggle('solid', scrollY > 40); }
  addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // o menu do celular repete os links da barra, montado aqui para a página não ter a lista duas vezes
  var menuNav = $('#menu-nav');
  if (menuNav) menuNav.innerHTML = '<a href="/">Início</a>' + $$('.nav-links a').map(function (a) {
    var full = { '/lacos': 'Laços e juramentos' }[a.getAttribute('href')] || a.textContent;
    return '<a href="' + a.getAttribute('href') + '"' + (a.hasAttribute('aria-current') ? ' aria-current="page"' : '') + '>' + full + '</a>';
  }).join('');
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


  /* ---------- Salão dos estandartes ---------- */
  var CORES = {
    stark: ['oklch(92% .006 250)', 'oklch(42% .01 250)'], lannister: ['oklch(42% .15 27)', 'oklch(82% .13 85)'],
    targaryen: ['oklch(17% .01 30)', 'oklch(58% .19 27)'], greyjoy: ['oklch(17% .01 250)', 'oklch(80% .12 85)'],
    baratheon: ['oklch(80% .13 85)', 'oklch(20% .01 60)'], tyrell: ['oklch(44% .09 150)', 'oklch(84% .12 88)'],
    martell: ['oklch(68% .15 55)', 'oklch(44% .17 27)'], arryn: ['oklch(48% .09 250)', 'oklch(96% .005 250)'],
    tully: ['oklch(48% .1 250)', 'oklch(90% .01 250)'], bolton: ['oklch(80% .05 15)', 'oklch(42% .15 25)'],
    mormont: ['oklch(42% .08 150)', 'oklch(17% .01 60)'], karstark: ['oklch(17% .01 250)', 'oklch(94% .005 250)'],
    umber: ['oklch(42% .15 27)', 'oklch(92% .01 80)'], reed: ['oklch(54% .04 140)', 'oklch(17% .01 140)'],
    manderly: ['oklch(52% .07 190)', 'oklch(96% .005 190)'], frey: ['oklch(50% .09 250)', 'oklch(78% .01 250)'],
    royce: ['oklch(60% .08 65)', 'oklch(18% .01 60)'], clegane: ['oklch(84% .14 92)', 'oklch(17% .01 60)'],
    tarly: ['oklch(44% .09 150)', 'oklch(90% .02 90)'], hightower: ['oklch(62% .01 250)', 'oklch(97% .005 90)'],
    florent: ['oklch(88% .04 90)', 'oklch(55% .15 45)'], tarth: ['oklch(70% .08 0)', 'oklch(82% .13 85)'],
    velaryon: ['oklch(48% .07 175)', 'oklch(90% .01 250)'], dayne: ['oklch(68% .07 310)', 'oklch(97% .005 310)']
  };
  function salao() {
    var lista = $('#salao-lista'), ban = $('#ban'), cap = $('#ban-cap'), info = $('#salao-info'), atual = null;
    lista.innerHTML = GOT.regions.filter(function (r) { return r[0] !== 'todas' && r[0] !== 'grandes'; }).map(function (r) {
      return '<div class="reg"><p>' + esc(r[1]) + '</p>' + GOT.houses.filter(function (h) { return h.r === r[0]; }).map(function (h) {
        return '<button type="button" data-casa="' + h.id + '" aria-pressed="false">' + esc(h.name) + '</button>';
      }).join('') + '</div>';
    }).join('');
    function mostrar(id, primeira) {
      var h = GOT.houses.filter(function (x) { return x.id === id; })[0]; if (!h || id === atual) return; atual = id;
      $$('button', lista).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.casa === id)); });
      var c = CORES[id] || CORES.stark;
      ban.style.setProperty('--campo', c[0]); ban.style.setProperty('--fig', c[1]);
      ban.innerHTML = GOT_EMBLEM(id);
      cap.textContent = h.sigil;
      var sem = h.motto === 'Lema desconhecido';
      info.innerHTML = '<h2>' + esc(h.name) + '</h2><p class="lema' + (sem ? ' sem' : '') + '">' + (sem ? 'Lema não registrado nos livros' : esc(h.motto)) + '</p>' +
        '<p>' + esc(h.story) + '</p><dl><dt>Sede</dt><dd>' + esc(h.seat) + '</dd><dt>Região</dt><dd>' + esc(h.region) + '</dd><dt>Gente</dt><dd>' + esc(h.people) + '</dd></dl>';
      if (!primeira && !reduce.matches) {
        [ban, info].forEach(function (el, i) { el.classList.remove(i ? 'troca' : 'desce'); void el.offsetWidth; el.classList.add(i ? 'troca' : 'desce'); });
      }
      if (!primeira) history.replaceState(null, '', '#' + id);
    }
    lista.addEventListener('click', function (e) { var b = e.target.closest('button[data-casa]'); if (b) mostrar(b.dataset.casa); });
    var ini = location.hash.slice(1);
    mostrar(CORES[ini] ? ini : 'stark', true);
  }

  /* ---------- A Muralha: 19 castelos, três acendem uma vez ---------- */
  (function muralha() {
    var ol = $('#mur-castelos'); if (!ol) return;
    var vivos = { 2: 'Torre Sombria', 9: 'Castelo Negro', 18: 'Atalaialeste do Mar' }, h = '';
    for (var i = 0; i < 19; i++) h += '<li' + (vivos[i] ? ' class="vivo"' : '') + '>' + (vivos[i] ? '<b>' + vivos[i] + '</b>' : '') + '</li>';
    ol.innerHTML = h;
    var luzes = $$('.vivo', ol);
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return; io.disconnect();
      luzes.forEach(function (l, k) { setTimeout(function () { l.classList.add('aceso'); }, reduce.matches ? 0 : [150, 650, 1000][k]); });
    }, { threshold: 0.6 });
    io.observe(ol);
  })();

  /* ---------- Neve (Gelo) e brasas (Fogo) no canvas: um quadro parado, redesenhado só ao trocar o tema ---------- */
  var fx = !$('#fx') ? null : (function () {
    var c = $('#fx'), ctx = c.getContext('2d'), W = 0, H = 0, dpr = 1, snow = [], sparks = [], running = false, visible = true, raf = 0;
    var fire = 1, target = 1, last = 0;
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2);
      W = c.width = c.clientWidth * dpr; H = c.height = c.clientHeight * dpr;
    }
    function spark(p, fresh) { // faísca: cai devagar, balança no vento, pisca e se apaga
      p.up = Math.random() < 0.22;              // algumas sobem com o calor
      p.x = Math.random(); p.y = fresh ? Math.random() : (p.up ? 1.02 : -0.03);
      p.s = Math.random() * 1.3 + 0.5; p.v = Math.random() * 0.5 + 0.25;
      p.d = Math.random() * 6.283; p.w = Math.random() * 0.6 + 0.4;
      p.life = 0; p.max = Math.random() * 7 + 5; if (fresh) p.life = Math.random() * p.max;
      p.hot = Math.random() < 0.07;             // de vez em quando, uma mais viva
      return p;
    }
    function build() {
      var n = innerWidth < 700 ? 120 : 210, m = innerWidth < 700 ? 70 : 120;
      snow = []; sparks = [];
      for (var i = 0; i < n; i++) snow.push({ x: Math.random(), y: Math.random(), s: Math.random() * 1.6 + 0.4, v: Math.random() * 0.4 + 0.15, d: Math.random() * 6 });
      for (var j = 0; j < m; j++) sparks.push(spark({}, true));
    }
    function frame(t) {
      var dt = last ? Math.min((t - last) / 1000, 0.05) : 0.016; last = t;
      if (running) fire += (target - fire) * Math.min(1, dt * 2.2); else fire = target;
      ctx.clearRect(0, 0, W, H);
      var ice = 1 - fire, i, p, a;
      if (ice > 0.01) {
        ctx.globalCompositeOperation = 'source-over'; ctx.fillStyle = '#e6eef2';
        for (i = 0; i < snow.length; i++) {
          p = snow[i];
          if (running) {
            p.y += p.v * 0.1 * dt; p.x += Math.sin(t / 1400 + p.d) * 0.018 * dt;
            if (p.y > 1.02) { p.y = -0.02; p.x = Math.random(); }
          }
          a = Math.max(0, 1 - p.y * 1.2) * 0.75 * ice;
          if (a <= 0.01) continue;
          ctx.globalAlpha = a; ctx.beginPath(); ctx.arc(p.x * W, p.y * H, p.s * dpr, 0, 6.283); ctx.fill();
        }
      }
      if (fire > 0.01) {
        ctx.globalCompositeOperation = 'lighter';
        var gust = Math.sin(t / 2300) * 0.6 + Math.sin(t / 830) * 0.25;
        for (i = 0; i < sparks.length; i++) {
          p = sparks[i];
          if (running) {
            p.life += dt;
            p.y += (p.up ? -p.v * 1.5 : p.v) * 0.09 * dt;
            p.x += (Math.sin(t / 900 + p.d) * 0.6 + gust) * 0.02 * p.w * dt;
            if (p.life > p.max || p.y > 1.04 || p.y < -0.05 || p.x < -0.05 || p.x > 1.05) spark(p, false);
          }
          var f = p.life / p.max, fade = Math.min(1, f * 6) * (1 - f);          // acende e apaga
          var flick = 0.65 + 0.35 * Math.sin(t / (60 + p.d * 14) + p.d * 9);      // tremula
          a = fade * flick * fire * (p.hot ? 1 : 0.8);
          if (a <= 0.01) continue;
          var x = p.x * W, y = p.y * H, r = p.s * dpr * (p.hot ? 1.5 : 1);
          ctx.globalAlpha = a; ctx.fillStyle = p.hot || f < 0.35 ? '#ffd08a' : '#f07a32';
          ctx.beginPath(); ctx.arc(x, y, r, 0, 6.283); ctx.fill();               // núcleo
        }
        ctx.globalCompositeOperation = 'source-over';
      }
      ctx.globalAlpha = 1;
      if (running) raf = requestAnimationFrame(frame); else last = 0;
    }
    function play() {
      cancelAnimationFrame(raf); last = 0;
      running = false; // desenhado uma vez, parado: nada roda em loop
      raf = requestAnimationFrame(frame);
    }
    new IntersectionObserver(function (e) { visible = e[0].isIntersecting; play(); }).observe(c);
    document.addEventListener('visibilitychange', play);
    reduce.addEventListener && reduce.addEventListener('change', play);
    var rt; addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { size(); play(); }, 150); });
    size(); build();
    return {
      start: play,
      mix: function (theme, instant) { target = theme === 'gelo' ? 0 : 1; if (instant) fire = target; if (!running) play(); }
    };
  })();
  if (fx) fx.mix(doc.dataset.theme || 'fogo', true);
  setTheme(doc.dataset.theme || 'fogo');


  /* ---------- O inverno chega: neve parada e geada desenhadas uma vez ---------- */
  (function inverno() {
    var neve = $('#inv-neve'), geada = $('#inv-geada'); if (!neve) return;
    var r = rng(29);
    neve.setAttribute('viewBox', '0 0 1600 900'); neve.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    for (var i = 0; i < 230; i++) {
      var y = Math.pow(r(), 0.8) * 900;
      svgEl('circle', { cx: (r() * 1600).toFixed(1), cy: y.toFixed(1), r: (0.8 + r() * r() * 3.2).toFixed(2), 'fill-opacity': (0.35 + r() * 0.6).toFixed(2) }, neve);
    }
    geada.setAttribute('viewBox', '0 0 1600 900'); geada.setAttribute('preserveAspectRatio', 'xMidYMid slice');
    // cristais: galhos retos que saem das bordas e se dividem em ângulos de 60 graus, como a geada num vidro
    function galho(x, y, ang, len, nivel) {
      var x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      svgEl('path', { d: 'M' + x.toFixed(1) + ' ' + y.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1), 'stroke-opacity': (1 - nivel * 0.22).toFixed(2) }, geada);
      if (nivel > 3) return;
      var n = 2 + Math.floor(r() * 3);
      for (var k = 1; k <= n; k++) {
        var t = k / (n + 1), px = x + (x2 - x) * t, py = y + (y2 - y) * t, l = len * (0.28 + r() * 0.3);
        galho(px, py, ang - Math.PI / 3, l, nivel + 1);
        if (r() < 0.8) galho(px, py, ang + Math.PI / 3, l, nivel + 1);
      }
    }
    var bordas = [[0, 0, 1600, 0, Math.PI / 2], [0, 900, 1600, 900, -Math.PI / 2], [0, 0, 0, 900, 0], [1600, 0, 1600, 900, Math.PI]];
    bordas.forEach(function (b, bi) {
      var n = bi === 0 ? 9 : 5;
      for (var i = 0; i < n; i++) {
        var t = (i + 0.2 + r() * 0.6) / n;
        galho(b[0] + (b[2] - b[0]) * t, b[1] + (b[3] - b[1]) * t, b[4] + (r() - 0.5) * 0.7, (bi < 2 ? 70 : 90) + r() * 90, 0);
      }
    });
  })();

  if ($('#tl-track')) {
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
    swords: '<path d="M10 10l30 30M46 10L16 40M36 44l8-8M12 36l8 8M40 46l6-6M10 40l6 6"/>',
    ship: '<path d="M8 36h40l-6 10H14z"/><path d="M28 36V8M28 10l14 20H28M28 14L16 30h12"/>',
    eye: '<path d="M6 28c8-11 36-11 44 0-8 11-36 11-44 0z"/><circle cx="28" cy="28" r="6"/><path d="M28 10V4M16 13l-3-5M40 13l3-5"/>',
    volcano: '<path d="M6 48l16-26h12l16 26z"/><path d="M22 22c-2-6 2-10 6-12M34 22c2-6-2-10-6-12M28 20V6"/>',
    sun: '<circle cx="28" cy="28" r="9"/><path d="M28 6v8M28 42v8M6 28h8M42 28h8M12 12l6 6M38 38l6 6M44 12l-6 6M18 38l-6 6"/>',
    shield: '<path d="M14 10h28v16c0 12-8 19-14 22-6-3-14-10-14-22z"/><path d="M28 10v38M14 24h28"/>',
    tower: '<path d="M18 48V20h20v28M14 20h28M18 14v6M28 14v6M38 14v6M24 48V38h8v10"/><path d="M8 48h40"/>',
    wave: '<path d="M4 34c6-6 12-6 18 0s12 6 18 0 10-5 12-3M4 44c6-6 12-6 18 0s12 6 18 0 10-5 12-3"/><path d="M28 26c-4-6-2-14 6-18-2 6 0 10 4 12"/>'
  };
  var track = $('#tl-track');
  // quanto tempo passou desde o marco anterior (ano negativo = antes da Conquista)
  function ano(d, fim) {
    var m = d.replace(/(\d)\.(\d)/g, '$1$2').match(/(\d+)(?: a (\d+))? (a|d)\.C\./); if (!m) return null;
    var n = +((fim && m[2]) || m[1]); return m[3] === 'a' ? -n : n;
  }
  var fmtAno = new Intl.NumberFormat('pt-BR');
  function distancia(i) {
    if (!i) return '';
    var it = GOT.timeline[i], a = ano(it.date), k = i - 1, b = null;
    while (k >= 0 && (b = ano(GOT.timeline[k].date, true)) === null) k--;
    if (a === null || b === null) return 'logo depois';
    var d = a - b, cerca = /~/.test(it.date) || /~/.test(GOT.timeline[k].date);
    if (d <= 0) return 'no mesmo ano';
    return (cerca ? 'cerca de ' : '') + fmtAno.format(d) + (d === 1 ? ' ano depois' : ' anos depois');
  }
  if (!track.children.length) track.innerHTML = GOT.timeline.map(function (it, i) {
    return '<li class="tl-item reveal">' + (i ? '<p class="tl-gap">' + distancia(i) + '</p>' : '') + '<svg class="tl-glyph" viewBox="0 0 56 56" aria-hidden="true">' + glyphs[it.glyph] + '</svg>' +
      '<p class="tl-date mono">' + esc(it.date) + (it.disputa ? ' <span class="tl-disputa">os meistres discordam da data</span>' : '') + '</p><h3>' + esc(it.title) + '</h3><p>' + esc(it.text) + '</p>' +
      (it.onde ? '<p class="tl-onde">Onde aparece: ' + esc(it.onde) + '</p>' : '') +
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

  }

  /* ---------- Casas: salão dos estandartes ---------- */
  if ($('#salao')) salao();

  /* ---------- Mapa ---------- */
  function smooth(pts) { // Catmull-Rom fechado -> Bézier
    var d = 'M' + pts[0][0] + ' ' + pts[0][1], n = pts.length;
    for (var i = 0; i < n; i++) {
      var p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' +
        (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' + p2[0] + ' ' + p2[1];
    }
    return d + 'Z';
  }
  function openCurve(pts) { // Catmull-Rom aberto
    var d = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + ' ' +
        (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + ' ' + p2[0] + ' ' + p2[1];
    }
    return d;
  }
  var GW = window.GEO ? GEO.world : null;
  function toWorld(p) { return [+(p[0] * GW.k + GW.dx).toFixed(1), +(p[1] * GW.k + GW.dy).toFixed(1)]; }
  function label(svg, cls, txt, x, y, rot) {
    var t = svgEl('text', { class: cls, x: x, y: y }, svg);
    if (rot) t.setAttribute('transform', 'rotate(' + rot + ' ' + x + ' ' + y + ')');
    t.textContent = txt; return t;
  }
  function compass(svg, x, y, r) {
    var cp = svgEl('g', { class: 'compass', transform: 'translate(' + x + ' ' + y + ') scale(' + r + ')' }, svg);
    svgEl('circle', { r: 26 }, cp); svgEl('circle', { r: 3 }, cp);
    svgEl('path', { d: 'M0 -40 L6 -6 L0 0 L-6 -6Z M0 40 L6 6 L0 0 L-6 6Z M-40 0 L-6 -6 L0 0 L-6 6Z M40 0 L6 -6 L0 0 L6 6Z' }, cp);
    label(cp, 'sea', 'N', -4, -46);
  }
  // mundo conhecido: relevo em raster (gerado por script próprio) + camada vetorial
  function drawWorld(svg) {
    svgEl('image', { href: 'img/mapa-mundo.webp', x: 0, y: 0, width: 1600, height: 1000, preserveAspectRatio: 'none' }, svg);
    svgEl('path', { class: 'wall', d: 'M' + toWorld(GEO.wall[0]).join(' ') + ' L' + toWorld(GEO.wall[1]).join(' ') }, svg);
    label(svg, 'region big', 'Westeros', 236, 470);
    GW.regions.forEach(function (r) {
      var sea = /^(Mar|Baía|Golfo)/.test(r[0]);
      label(svg, sea ? 'sea' : 'region', r[0], r[1], r[2], sea && r[0] === 'Mar Estreito' ? 90 : 0);
    });
    compass(svg, 1500, 900, 1.3);
  }
  // Westeros em atlas: terreno claro, estradas e nomes
  function drawWesteros(svg) {
    svgEl('image', { href: 'img/mapa-westeros.webp', x: 0, y: 0, width: 500, height: 1000, preserveAspectRatio: 'none' }, svg);
    Object.keys(GEO.roads).forEach(function (k) { svgEl('path', { class: 'road', d: openCurve(GEO.roads[k]) }, svg); });
    svgEl('path', { class: 'wall', d: 'M' + GEO.wall[0].join(' ') + ' L' + GEO.wall[1].join(' ') }, svg);
    GEO.regions.forEach(function (r) { label(svg, 'region atlas', r[0], r[1], r[2]); });
    label(svg, 'sea', 'Mar do Poente', 22, 640, -90);
    label(svg, 'sea', 'Mar Estreito', 482, 300, 90);
    label(svg, 'sea', 'Mar do Verão', 300, 996);
  }
  function worldPos(id) {
    if (GEO.places[id]) return toWorld(GEO.places[id]);
    return GW.places[id];
  }

  (function map() {
    if (!$('#map-svg')) return;
    var svg = $('#map-svg');
    drawWorld(svg);
    // rotas
    var placeById = {};
    GOT.places.forEach(function (p) { placeById[p.id] = p; var w = worldPos(p.id); p.x = w[0]; p.y = w[1]; });
    var routes = {};
    GOT.routes.forEach(function (rt) {
      var pts = rt.stops.map(function (s) { return typeof s === 'string' ? [placeById[s].x, placeById[s].y] : s; });
      routes[rt.id] = svgEl('path', { class: 'route', d: openCurve(pts) }, svg);
    });
    // alfinetes
    var pinsBox = $('#map-pins'), byId = {};
    GOT.places.forEach(function (p) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'pin';
      b.style.left = p.x / 16 + '%'; b.style.top = p.y / 10 + '%';
      if (p.major) b.classList.add('major');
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
    $('#j-list').innerHTML = GOT.routes.map(function (rt) { return '<button type="button" data-route="' + rt.id + '" aria-pressed="false">' + esc(rt.label) + '</button>'; }).join('');
    var jBtns = $$('[data-route]');
    jBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.dataset.route, on = b.getAttribute('aria-pressed') !== 'true';
        jBtns.forEach(function (o) { o.setAttribute('aria-pressed', String(o === b && on)); });
        Object.keys(routes).forEach(function (rk) { routes[rk].classList.toggle('on', rk === k && on); });
        GOT.places.forEach(function (q) { q.el.classList.remove('stop', 'on'); });
        if (!on) return;
        var rt = GOT.routes.filter(function (r) { return r.id === k; })[0];
        var named = rt.stops.filter(function (s) { return typeof s === 'string'; });
        named.forEach(function (id) { byId[id].classList.add('stop'); });
        pRegion.textContent = 'Jornada';
        pName.textContent = rt.label;
        pText.textContent = named.map(function (id) { return placeById[id].name; }).join(' → ') + '. ' + rt.note;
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
      inner.classList.toggle('zoomed', st.s > 1.4);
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

  /* ---------- Juramentos ---------- */
  (function oaths() {
    if (!$('#oath-svg')) return;
    var svg = $('#oath-svg'), box = $('#oath-pins');
    drawWesteros(svg);
    var houseById = {}; GOT.houses.forEach(function (h) { houseById[h.id] = h; });
    var halos = {}, pins = {}, boxes = {}, frameEl = $('#oath-frame'), innerEl = $('#oath-inner'), current = null, gHalo = svgEl('g', {}, svg), gNames = svgEl('g', {}, svg);
    GOT.lieges.forEach(function (l) {
      var seat = GEO.places[l.seat], pts = [seat].concat(l.sworn.map(function (v) { return GEO.sworn[v[0]]; }));
      var xs = pts.map(function (p) { return p[0]; }), ys = pts.map(function (p) { return p[1]; });
      var x0 = Math.min.apply(0, xs), x1 = Math.max.apply(0, xs), y0 = Math.min.apply(0, ys), y1 = Math.max.apply(0, ys);
      halos[l.id] = svgEl('ellipse', { class: 'halo', cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, rx: (x1 - x0) / 2 * 1.25 + 22, ry: (y1 - y0) / 2 * 1.25 + 22 }, gHalo);
      boxes[l.id] = [x0 - 40, y0 - 40, x1 + 40, y1 + 40];
      label(gNames, 'house-name', l.name, seat[0], seat[1] - 10);
      var list = [];
      function pin(name, p, liege) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'vassal' + (liege ? ' liege' : '');
        b.style.left = p[0] / 5 + '%'; b.style.top = p[1] / 10 + '%';
        b.innerHTML = '<i aria-hidden="true"></i><span>' + esc(name) + '</span>';
        b.setAttribute('aria-label', name);
        b.tabIndex = -1;
        box.appendChild(b); list.push(b); return b;
      }
      pin(l.name, seat, true);
      l.sworn.forEach(function (v) {
        var b = pin(v[1], GEO.sworn[v[0]], false);
        b.addEventListener('click', function () { mark(v[0]); });
      });
      pins[l.id] = list;
    });
    var chips = $('#liege-list');
    chips.innerHTML = GOT.lieges.map(function (l) { return '<button type="button" data-l="' + l.id + '" aria-pressed="false">' + esc(l.name) + '<small>' + l.sworn.length + '</small></button>'; }).join('');
    var rName = $('#oath-name'), rRegion = $('#oath-region'), rText = $('#oath-text'), rList = $('#oath-list');
    function mark(id) {
      $$('li', rList).forEach(function (li) { li.classList.toggle('on', li.dataset.id === id); });
      var li = $('li[data-id="' + id + '"]', rList); if (li) rList.scrollTop = li.offsetTop - rList.offsetTop - 40;
    }
    function select(id) {
      var l = GOT.lieges.filter(function (x) { return x.id === id; })[0];
      $$('button', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.l === id)); });
      current = id; frameTo(id, true);
      Object.keys(halos).forEach(function (k) { halos[k].classList.toggle('on', k === id); });
      $$('.house-name', svg).forEach(function (t, i) { t.classList.toggle('dim', GOT.lieges[i].id === id); });
      Object.keys(pins).forEach(function (k) {
        pins[k].forEach(function (b, i) {
          var on = k === id;
          b.classList.toggle('show', on); b.tabIndex = on ? 0 : -1;
          b.style.transitionDelay = on && !reduce.matches ? (i * 40) + 'ms' : '0ms';
        });
      });
      var lh = houseById[l.id];
      rRegion.textContent = l.region + ' · ' + l.sworn.length + ' casas juramentadas';
      rName.textContent = 'Casa ' + l.name;
      rText.textContent = lh ? lh.motto + '. Sede: ' + lh.seat + '.' : '';
      rList.innerHTML = l.sworn.map(function (v) {
        var h = houseById[v[0]], art = h ? GOT_EMBLEM(v[0]) : '<span class="mini" aria-hidden="true">' + esc(v[1][0]) + '</span>';
        var motto = h && h.motto !== 'Lema desconhecido' ? ' · <em>' + esc(h.motto) + '</em>' : '';
        return '<li data-id="' + v[0] + '">' + art + '<div><strong>' + esc(v[1]) + '</strong><span>' + esc(v[2]) + motto + '</span></div></li>';
      }).join('');
      rList.scrollTop = 0;
    }
    // enquadra a região da casa escolhida (só transform)
    function frameTo(id, anim) {
      var W = frameEl.clientWidth, Hf = frameEl.clientHeight, f = W / 500, bx = boxes[id];
      var s = Math.max(1, Math.min(2.2, W / ((bx[2] - bx[0]) * f), Hf / ((bx[3] - bx[1]) * f)));
      var cx = (bx[0] + bx[2]) / 2 * f * s, cy = (bx[1] + bx[3]) / 2 * f * s;
      var tx = Math.min(0, Math.max(W - W * s, W / 2 - cx)), ty = Math.min(0, Math.max(Hf - 2 * W * s, Hf / 2 - cy));
      innerEl.style.transition = anim && !reduce.matches ? '' : 'none';
      innerEl.style.transform = 'translate(' + tx.toFixed(1) + 'px,' + ty.toFixed(1) + 'px) scale(' + s.toFixed(3) + ')';
      innerEl.style.setProperty('--inv', (1 / s).toFixed(3));
    }
    addEventListener('resize', function () { if (current) frameTo(current, false); });
    $$('button', chips).forEach(function (b) { b.addEventListener('click', function () { select(b.dataset.l); }); });
    select('stark');
  })();

  /* abas genéricas (laços) */
  (function tabsLacos() {
    if (!$('#tab-jur')) return;
    var ts = $$('#lacos [role="tab"]');
    function sel(t) {
      ts.forEach(function (o) { var on = o === t; o.setAttribute('aria-selected', String(on)); o.tabIndex = on ? 0 : -1; document.getElementById(o.getAttribute('aria-controls')).hidden = !on; });
      t.focus(); if (window.ScrollTrigger) ScrollTrigger.refresh();
    }
    ts.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(t); });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); sel(ts[(i + (e.key === 'ArrowRight' ? 1 : -1) + ts.length) % ts.length]); } });
    });
  })();

  /* ---------- Laços de sangue ---------- */
  (function graph() {
    if (!$('#graph')) return;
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

  if ($('#quiz-container')) {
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
  var qBox = $('#quiz-container'), cur = 0, score = 0, elos = [];
  // a corrente: elos alternam de frente e de perfil, como numa corrente de verdade
  function corrente(grande) {
    var n = GOT.quiz.length, out = '<svg class="corrente' + (grande ? ' grande' : '') + '" viewBox="0 0 ' + (n * 46 + 14) + ' 44" aria-hidden="true">';
    for (var i = 0; i < n; i++) {
      var x = 30 + i * 46, st = elos[i], cor = st ? GOT.metais[GOT.quiz[i].m].cor : '', cls = st === true ? 'elo forjado' : st === false ? 'elo perdido' : 'elo';
      if (i === cur && st === undefined && !grande) cls += ' atual';
      out += i % 2 === 0
        ? '<ellipse class="' + cls + '" cx="' + x + '" cy="22" rx="27" ry="15"' + (cor ? ' style="--metal:' + cor + '"' : '') + '/>'
        : '<rect class="' + cls + '" x="' + (x - 27) + '" y="18" width="54" height="8" rx="4"' + (cor ? ' style="--metal:' + cor + '"' : '') + '/>';
    }
    return out + '</svg>';
  }
  function startQuiz() { cur = 0; score = 0; elos = []; showQuestion(); }
  function showQuestion() {
    var q = GOT.quiz[cur], n = GOT.quiz.length;
    var mt = GOT.metais[q.m];
    swap(qBox, '<div class="q-top mono"><span>Pergunta ' + (cur + 1) + ' de ' + n + '</span><span>Elo de ' + mt.nome.toLowerCase() + ', ' + mt.saber + '</span></div>' +
      corrente(false) +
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
    elos[cur] = ok;
    var velho = $('.corrente', qBox); velho.outerHTML = corrente(false);
    var last = cur === GOT.quiz.length - 1;
    var slot = $('.explain-slot', qBox);
    slot.innerHTML = '<div class="explain"><strong>' + (ok ? 'Correto! Elo de ' + GOT.metais[q.m].nome.toLowerCase() + ' forjado.' : 'Errado. A resposta é ' + esc(q.o[q.a]) + '.') + '</strong>' + esc(q.e) + '</div>' +
      '<button type="button" class="btn btn-red next" style="margin-top:18px">' + (last ? 'Ver resultado' : 'Próxima pergunta') + '</button>';
    var nx = $('.next', slot);
    nx.addEventListener('click', function () { cur++; if (cur < GOT.quiz.length) showQuestion(); else finish(); });
    nx.focus({ preventScroll: true });
  }
  function finish() {
    var msg = score >= 9 ? 'Incrível! Você é um verdadeiro fã de Game of Thrones.' : score >= 7 ? 'Muito bom! Você conhece bem Westeros.' : score >= 4 ? 'Bom trabalho, mas o Meistre ainda tem lições para você.' : 'Hora de reler os livros. Westeros tem muitas reviravoltas.';
    swap(qBox, '<p class="mono">Sua corrente de meistre</p>' + corrente(true) + '<p class="score" tabindex="-1" id="q-score">' + score + '<small> de ' + GOT.quiz.length + ' elos</small></p><h3>' + msg + '</h3>' +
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

  }

  /* ---------- Modo bastidores ---------- */
  var techBtn = $('#tech-toggle');
  if (techBtn) techBtn.addEventListener('click', function () {
    var on = !doc.classList.contains('tech-on');
    doc.classList.toggle('tech-on', on);
    try { localStorage.setItem('got-bastidores', on ? '1' : '0'); } catch (e) {}
    marcaTech(on);
  });
  function marcaTech(on) { techBtn.setAttribute('aria-pressed', String(on)); techBtn.textContent = on ? 'Esconder os bastidores' : 'Ver os bastidores'; }
  if (techBtn) marcaTech(doc.classList.contains('tech-on'));

  /* ---------- Movimento (GSAP) ---------- */

    function motion() {
    if (!window.gsap || !window.ScrollTrigger) { $$('.reveal').forEach(function (e) { e.classList.remove('reveal'); }); return; }
    gsap.registerPlugin(ScrollTrigger);
    function draw(paths, dur) {
      var ps = typeof paths === 'string' ? $$(paths) : paths;
      ps.forEach(function (p) { var L = p.getTotalLength() || 300; p.style.strokeDasharray = L; p.style.strokeDashoffset = L; });
      return gsap.to(ps, { strokeDashoffset: 0, duration: dur, stagger: 0.15, ease: 'power2.inOut' });
    }
    var mm = gsap.matchMedia();
    mm.add({ ok: '(prefers-reduced-motion: no-preference)', wide: '(min-width: 921px)' }, function (c) {
      if (!c.conditions.ok) { gsap.set('.reveal', { opacity: 1, y: 0 }); return; }
      // abertura
      var tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      // o trono se forja no canvas (js/trono.js); o título sobe enquanto as últimas espadas chegam
      tl.from('.fx', { opacity: 0, duration: 1.2 }, 0.6)
        .from('.h1-in', { yPercent: 110, duration: 1.3, stagger: 0.14, ease: 'power4.out' }, 0.9)
        .add(draw('.hero .scrib path', 1.0), 2.0)
        .from('.h1-sub, .hero .sub', { opacity: 0, y: 14, duration: 0.9, stagger: 0.12 }, 1.5)
        .from('.hero .btn', { opacity: 0, y: 12, duration: 0.8 }, 1.8)
        .from('.hero-foot', { opacity: 0, duration: 0.6 }, 0.1);
      gsap.to('.throne', { yPercent: 12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
      gsap.to('.hero-content', { y: -60, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.hero', start: '30% top', end: 'bottom top', scrub: true } });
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
      ScrollTrigger.batch('.trailer', { start: 'top 88%', once: true, onEnter: function (b) { gsap.from(b, { opacity: 0, y: 14, duration: 0.8, stagger: function (i) { return [0, 0.09, 0.15][i] || 0.2; }, ease: 'power3.out' }); } });
      return function () { $$('.house .e-art path, .house .e-art circle').forEach(function (p) { p.style.strokeDasharray = ''; p.style.strokeDashoffset = ''; }); };
    });

    // o inverno chega: palco preso no topo da seção, guiado pelo scroll nativo, uma única cena de Fogo para Gelo
    mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', function () {
      var sec = $('#inverno'); if (!sec) return; sec.classList.add('palco-on');
      ScrollTrigger.refresh();
      var tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: sec, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
      tl.to('.inv-b1', { opacity: 0, y: -24, duration: 0.8 }, 2.2)
        .fromTo('.inv-corvo', { x: function () { return -innerWidth * 0.3; }, y: 40, rotate: 4 }, { x: function () { return innerWidth * 1.15; }, y: -30, rotate: -6, duration: 3.8 }, 2.4)
        .fromTo('.inv-b2', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6 }, 3.0)
        .to('.inv-b2', { opacity: 0, y: -16, duration: 0.6 }, 5.4)
        .to('.inv-sol', { opacity: 0, y: 60, duration: 2.4 }, 4.4)
        .to('.inv-gelo', { opacity: 1, duration: 2.4 }, 4.2)
        .fromTo('.inv-neve', { opacity: 0, clipPath: 'inset(0% 0% 100% 0%)' }, { opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', duration: 2.6 }, 4.8)
        .fromTo('.inv-geada', { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 2.2 }, 5.2)
        .to('.inv-geada-chao', { opacity: 1, duration: 1.5 }, 5.6)
        .fromTo('.inv-b3', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8 }, 6.1)
        .to({}, { duration: 2.6 }, 7.4);
      return function () { sec.classList.remove('palco-on'); gsap.set('.inv-b1,.inv-b2,.inv-b3,.inv-corvo,.inv-sol,.inv-gelo,.inv-neve,.inv-geada,.inv-geada-chao', { clearProps: 'all' }); };
    });
    addEventListener('load', function () { ScrollTrigger.refresh(); });
  }
  motion();
})();
