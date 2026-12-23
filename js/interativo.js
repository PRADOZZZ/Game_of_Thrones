/* Game of Thrones, projeto de fã: casas e mapas interativos. */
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
  /* ---------- Salão dos estandartes ---------- */
  var CORES = {
    stark: ['oklch(97% .004 250)', 'oklch(50% .012 250)'], lannister: ['oklch(42% .15 27)', 'oklch(82% .13 85)'],
    targaryen: ['oklch(17% .01 30)', 'oklch(58% .19 27)'], greyjoy: ['oklch(17% .01 250)', 'oklch(80% .12 85)'],
    baratheon: ['oklch(80% .13 85)', 'oklch(20% .01 60)'], tyrell: ['oklch(44% .09 150)', 'oklch(84% .12 88)'],
    martell: ['oklch(68% .15 55)', 'oklch(44% .17 27)'], arryn: ['oklch(48% .09 250)', 'oklch(96% .005 250)'],
    tully: ['oklch(48% .1 250)', 'oklch(90% .01 250)', 'oklch(46% .16 25)'], bolton: ['oklch(85% .055 15)', 'oklch(40% .17 25)', 'oklch(66% .09 15)'],
    mormont: ['oklch(56% .1 150)', 'oklch(13% .01 60)'], karstark: ['oklch(17% .01 250)', 'oklch(94% .005 250)'],
    umber: ['oklch(42% .15 27)', 'oklch(92% .01 80)'], reed: ['oklch(64% .06 140)', 'oklch(14% .01 140)'],
    manderly: ['oklch(52% .07 190)', 'oklch(96% .005 190)'], frey: ['oklch(50% .09 250)', 'oklch(78% .01 250)'],
    royce: ['oklch(70% .09 70)', 'oklch(14% .01 60)'], clegane: ['oklch(84% .14 92)', 'oklch(17% .01 60)'],
    tarly: ['oklch(44% .09 150)', 'oklch(52% .17 27)'], hightower: ['oklch(62% .01 250)', 'oklch(97% .005 90)'],
    florent: ['oklch(88% .04 90)', 'oklch(55% .15 45)', 'oklch(50% .11 255)'], tarth: ['oklch(70% .08 0)', 'oklch(82% .13 85)'],
    velaryon: ['oklch(48% .07 175)', 'oklch(90% .01 250)'], dayne: ['oklch(68% .07 310)', 'oklch(97% .005 310)'],
    mallister: ['oklch(36% .09 300)', 'oklch(88% .01 250)'], yronwood: ['oklch(76% .07 80)', 'oklch(18% .01 60)'],
    westerling: ['oklch(60% .07 70)', 'oklch(96% .01 90)'], marbrand: ['oklch(46% .01 250)', 'oklch(70% .16 50)'],
    crakehall: ['oklch(40% .06 55)', 'oklch(92% .005 90)'], caron: ['oklch(82% .14 92)', 'oklch(17% .01 60)']
  };
  function pintaEmblema(alvo, id) {
    alvo.innerHTML = GOT_EMBLEM(id);
    var sv = $('svg', alvo), linha = document.createElementNS(NS, 'g');
    linha.setAttribute('class', 'e-linha');
    Array.prototype.slice.call(sv.children).forEach(function (c) { if (!c.classList.contains('e-shield') && !c.classList.contains('e-det')) linha.appendChild(c.cloneNode(true)); });
    sv.appendChild(linha);
  }
  function salao() {
    var elenco = $('#elenco'), filtro = $('#filtro'), ban = $('#ban'), cap = $('#ban-cap'),
      nome = $('#casa-nome'), ficha = $('#casa-ficha'), cronica = $('#cronica'), atual = null;
    var NOMES = {}; GOT.houses.forEach(function (x) { NOMES[x.id] = x.name; });
    var SUSERANO = {}, VASSALOS = {};
    GOT.lieges.forEach(function (l) { l.sworn.forEach(function (sw) { if (NOMES[sw[0]] && l.id !== sw[0]) { SUSERANO[sw[0]] = l.id; (VASSALOS[l.id] = VASSALOS[l.id] || []).push(sw[0]); } }); });
    function botaoCasa(cid) { return '<button type="button" class="ir-casa" data-ir="' + cid + '">' + esc(NOMES[cid]) + '</button>'; }
    ficha.addEventListener('click', function (e) {
      var b = e.target.closest('.ir-casa'); if (!b) return;
      mostrar(b.dataset.ir);

    });
    var regioes = GOT.regions.filter(function (r) { return r[0] !== 'grandes'; });
    filtro.innerHTML = regioes.map(function (r, i) {
      return '<button type="button" data-reg="' + r[0] + '" aria-pressed="' + (i ? 'false' : 'true') + '">' + esc(r[1]) + '</button>';
    }).join('');
    var ordem = regioes.slice(1).map(function (r) { return r[0]; });
    var casas = GOT.houses.slice().sort(function (a, b) { return ordem.indexOf(a.r) - ordem.indexOf(b.r); });
    elenco.innerHTML = casas.map(function (h) {
      var c = CORES[h.id] || CORES.stark;
      return '<li data-r="' + h.r + '"><button type="button" class="tile" data-casa="' + h.id + '" aria-pressed="false" style="--campo:' + c[0] + ';--fig:' + c[1] + (c[2] ? ';--fig2:' + c[2] : '') + '">' +
        '<span class="mini-ban"></span><span class="tile-nome">' + esc(h.name) + '</span></button></li>';
    }).join('');
    $$('.tile', elenco).forEach(function (b) { pintaEmblema($('.mini-ban', b), b.dataset.casa); });

    function mostrar(id, primeira) {
      var h = GOT.houses.filter(function (x) { return x.id === id; })[0]; if (!h || id === atual) return; atual = id;
      $$('.tile', elenco).forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.casa === id)); });
      var t = $('.tile[data-casa="' + id + '"]', elenco);
      if (t && elenco.scrollWidth > elenco.clientWidth + 4) {
        var rt = t.getBoundingClientRect(), re = elenco.getBoundingClientRect();
        elenco.scrollTo({ left: elenco.scrollLeft + rt.left - re.left - (re.width - rt.width) / 2, behavior: primeira || reduce.matches ? 'auto' : 'smooth' });
      }
      var c = CORES[id] || CORES.stark;
      ban.style.setProperty('--campo', c[0]); ban.style.setProperty('--fig', c[1]); ban.style.setProperty('--fig2', c[2] || c[1]);
      pintaEmblema(ban, id);
      cap.textContent = h.sigil;
      var sem = h.motto === 'Lema desconhecido';
      nome.innerHTML = '<h3>' + esc(h.name) + '</h3><p class="lema' + (sem ? ' sem' : '') + '">' + (sem ? 'Lema não registrado nos livros' : esc(h.motto)) + '</p>';
      var lig = SUSERANO[id] ? '<dt>Jura a</dt><dd>' + botaoCasa(SUSERANO[id]) + '</dd>'
        : (VASSALOS[id] ? '<dt>Vassalos</dt><dd class="lista-casas">' + VASSALOS[id].map(botaoCasa).join('') + '</dd>' : '');
      ficha.innerHTML = '<p>' + esc(h.story) + '</p><dl><dt>Sede</dt><dd>' + esc(h.seat) + '</dd><dt>Região</dt><dd>' + esc(h.region) + '</dd>' + lig + '<dt>Gente</dt><dd>' + esc(h.people) + '</dd></dl>';
      var cr = (GOT.cronica || {})[id];
      if (cr && cronica) {
        cronica.innerHTML = '<h3>A crônica dos ' + esc(h.name) + '</h3><ol class="cr-linha">' +
          '<li class="cr-origem"><p class="cr-quando">Origem</p><p>' + esc(cr.origem) + '</p></li>' +
          cr.momentos.map(function (m) { return '<li><p class="cr-quando">' + esc(m[0]) + '</p><p>' + esc(m[1]) + '</p></li>'; }).join('') +
          '<li class="cr-fim"><p class="cr-quando">Como termina</p><p>' + esc(cr.destino) + '</p></li></ol>';
      }
      document.dispatchEvent(new CustomEvent('casa', { detail: { id: id, campo: c[0], fig: c[1], fig2: c[2] || c[1], primeira: !!primeira } }));
      if (!primeira && !reduce.matches) {
        [nome, ficha, cronica].forEach(function (el) { if (!el) return; el.classList.remove('troca'); void el.offsetWidth; el.classList.add('troca'); });
        if (!ban.closest('.tem-3d')) { ban.classList.remove('balanca'); void ban.offsetWidth; ban.classList.add('balanca'); }
      }
      if (!primeira) history.replaceState(null, '', '#' + id);
    }
    elenco.addEventListener('click', function (e) {
      var b = e.target.closest('.tile'); if (!b) return;
      mostrar(b.dataset.casa);
      var r = $('#ban').getBoundingClientRect();
      if (r.top < 40 || r.bottom > innerHeight) $('#ban-wrap').scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    });
    elenco.addEventListener('keydown', function (e) {
      var passo = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (!passo) return;
      var vis = $$('li:not([hidden]) .tile', elenco), i = vis.indexOf(document.activeElement);
      if (i < 0) return; e.preventDefault(); vis[(i + passo + vis.length) % vis.length].focus();
    });
    filtro.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-reg]'); if (!b) return;
      $$('button', filtro).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('li', elenco).forEach(function (li) { li.hidden = b.dataset.reg !== 'todas' && li.dataset.r !== b.dataset.reg; });
    });
    var ini = location.hash.slice(1);
    mostrar(CORES[ini] ? ini : 'stark', true);
    if (CORES[ini]) addEventListener('load', function () { var r = $('#salao').getBoundingClientRect(), y = r.height ? r.top + r.height / 2 - innerHeight / 2 : $('#ban-wrap').getBoundingClientRect().top - 84; scrollTo(0, scrollY + y); });
  }

  /* ---------- Casas: salão dos estandartes ---------- */
  if ($('#salao')) {
    salao();
    var con = navigator.connection || {}, fraco = reduce.matches || con.saveData || (navigator.hardwareConcurrency || 4) < 4 ||
      (innerWidth < 700 && ((navigator.deviceMemory || 4) < 4 || (navigator.hardwareConcurrency || 4) < 6));
    if (!fraco && 'IntersectionObserver' in window) {
      var io3 = new IntersectionObserver(function (es) {
        if (!es[0].isIntersecting) return; io3.disconnect();
        import(new URL('js/pano3d.js', document.baseURI).href).catch(function () {});
      }, { rootMargin: '600px 0px' });
      io3.observe($('#salao'));
    }
  }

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
    label(svg, 'region big', 'Westeros', 236, 340);
    GW.regions.forEach(function (r) {
      var sea = /^(Mar|Baía|Golfo)/.test(r[0]);
      label(svg, sea ? 'sea' : 'region', r[0], r[1], r[2], { 'Mar Estreito': 90, 'Montanhas dos Ossos': 90 }[r[0]] || 0);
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
    var routes = {}, routePts = {};
    GOT.routes.forEach(function (rt) {
      var pts = rt.stops.map(function (s) { return typeof s === 'string' ? [placeById[s].x, placeById[s].y] : s; });
      routePts[rt.id] = pts;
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
    var etapas = $('#etapas'), eLista = $('#etapas-lista'), eAnt = $('#etapa-ant'), eProx = $('#etapa-prox');
    var routeById = {}; GOT.routes.forEach(function (r) { routeById[r.id] = r; });
    var jorn = null, prog = svgEl('path', { class: 'route-prog', d: '' }, svg);
    function cartao(regiao, nome, texto) {
      pRegion.textContent = regiao; pName.textContent = nome || ''; pText.textContent = texto || '';
      pName.hidden = !nome; pText.hidden = !texto;
    }
    function showPlace(p) {
      if (jorn) {
        var i = jorn.named.indexOf(p.id);
        if (i >= 0) { parada(i); return; }
        fechaJornada();
      }
      GOT.places.forEach(function (q) { q.el.classList.toggle('on', q === p); });
      cartao(p.region, p.name, p.text);
    }
    var CASA_DE = { aegon: 'targaryen', ned: 'stark', jon: 'stark', bran: 'stark', arya: 'stark', brienne: 'tarth', theon: 'greyjoy', sam: 'tarly', samwell: 'tarly', tyrion: 'lannister', dany: 'targaryen', daenerys: 'targaryen' };
    $('#j-list').innerHTML = GOT.routes.map(function (rt) { var c = CASA_DE[rt.id]; return '<button type="button" data-route="' + rt.id + '" aria-pressed="false">' + (c ? GOT_EMBLEM(c) : '<i></i>') + '<span>' + esc(rt.label) + '</span></button>'; }).join('');
    function nomeados(k) { return routeById[k].stops.filter(function (s) { return typeof s === 'string'; }); }
    function paradas(k) {
      return nomeados(k).map(function (id) { return [placeById[id].x, placeById[id].y, placeById[id].name]; });
    }
    // fração do caminho em que cada parada fica
    function fracoes(k) {
      var el = routes[k], L = el.getTotalLength(), n = 300, sm = [], de = 0;
      for (var i = 0; i <= n; i++) { var q = el.getPointAtLength(L * i / n); sm.push([q.x, q.y]); }
      return nomeados(k).map(function (id) {
        var p = placeById[id], best = de, bd = 1e9;
        for (var j = de; j <= n; j++) { var d = Math.hypot(sm[j][0] - p.x, sm[j][1] - p.y); if (d < bd - .01) { bd = d; best = j; } }
        de = best; return best / n;
      });
    }
    function avisa(nome, d) { if (nome === 'jornada-parada') window.GOT_PARADA = d; if (nome === 'jornada' && !d) window.GOT_PARADA = null; document.dispatchEvent(new CustomEvent(nome, { detail: d })); }
    function desenhaAte(f, ms) {
      prog.style.transition = reduce.matches ? 'none' : 'stroke-dashoffset ' + (ms || 1100) + 'ms cubic-bezier(.65,0,.35,1)';
      prog.style.strokeDashoffset = (jorn.L * (1 - f)).toFixed(1);
    }
    function enquadra(pts, sMax) {
      var t = tam(), xs = pts.map(function (q) { return q[0]; }), ys = pts.map(function (q) { return q[1]; });
      var bw = (Math.max.apply(null, xs) - Math.min.apply(null, xs) + 160) / 1600 * t.iw, bh = (Math.max.apply(null, ys) - Math.min.apply(null, ys) + 140) / 1000 * t.ih;
      st.s = Math.max(Math.min(1, t.w / t.iw), Math.min(sMax || 4, t.w / bw, t.h / bh));
      centra((Math.min.apply(null, xs) + Math.max.apply(null, xs)) / 2, (Math.min.apply(null, ys) + Math.max.apply(null, ys)) / 2);
    }
    function marcaLista(i) {
      $$('button', eLista).forEach(function (b, j) {
        if (j === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        b.classList.toggle('feita', j < i);
      });
    }
    function visaoGeral(ms) {
      jorn.i = -1;
      GOT.places.forEach(function (q) { q.el.classList.remove('on'); });
      cartao('Jornada · ' + jorn.named.length + ' paradas', jorn.rt.who, jorn.rt.note);
      marcaLista(-1);
      eAnt.disabled = true; eProx.textContent = 'Seguir a viagem';
      desenhaAte(1, ms || 1600);
      enquadra(routePts[jorn.k], 2);
      avisa('jornada-parada', { i: -1, f: 1 });
    }
    function parada(i) {
      jorn.i = i;
      var id = jorn.named[i], p = placeById[id], ult = i === jorn.named.length - 1;
      GOT.places.forEach(function (q) { q.el.classList.toggle('on', q === p); });
      cartao('Parada ' + (i + 1) + ' de ' + jorn.named.length + ' · ' + jorn.rt.who, p.name, (jorn.rt.passos || {})[id] || p.text);
      marcaLista(i);
      eAnt.disabled = false; eProx.textContent = ult ? 'Ver a viagem inteira' : 'Próxima parada';
      desenhaAte(jorn.f[i]);
      st.s = Math.max(st.s, tam().w < 600 ? 1.6 : 1.9);
      centra(p.x, p.y);
      avisa('jornada-parada', { i: i, f: jorn.f[i], x: p.x, y: p.y });
    }
    eProx.addEventListener('click', function () { if (!jorn) return; if (jorn.i >= jorn.named.length - 1) visaoGeral(); else parada(jorn.i + 1); });
    eAnt.addEventListener('click', function () { if (!jorn) return; if (jorn.i <= 0) visaoGeral(); else parada(jorn.i - 1); });
    eLista.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && jorn) parada(+b.dataset.i); });
    function fechaJornada() {
      jorn = null; etapas.hidden = true;
      jBtns.forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      Object.keys(routes).forEach(function (rk) { routes[rk].classList.remove('on'); });
      prog.setAttribute('d', '');
      GOT.places.forEach(function (q) { q.el.classList.remove('stop', 'on'); });
      cartao('Toque num lugar ou escolha uma jornada');
      window.GOT_JORNADA = null; avisa('jornada', null);
    }
    function abreJornada(k) {
      jBtns.forEach(function (o) { o.setAttribute('aria-pressed', String(o.dataset.route === k)); });
      Object.keys(routes).forEach(function (rk) { routes[rk].classList.toggle('on', rk === k); });
      jorn = { k: k, rt: routeById[k], named: nomeados(k), f: fracoes(k), i: -1, L: routes[k].getTotalLength() };
      prog.setAttribute('d', routes[k].getAttribute('d'));
      prog.style.transition = 'none'; prog.style.strokeDasharray = jorn.L.toFixed(1); prog.style.strokeDashoffset = jorn.L.toFixed(1);
      prog.getBoundingClientRect();
      GOT.places.forEach(function (q) { q.el.classList.remove('stop', 'on'); });
      jorn.named.forEach(function (id) { byId[id].classList.add('stop'); });
      eLista.innerHTML = jorn.named.map(function (id, i) { return '<li><button type="button" data-i="' + i + '">' + esc(placeById[id].name) + '</button></li>'; }).join('');
      etapas.hidden = false;
      window.GOT_JORNADA = { pts: routePts[k], stops: paradas(k), f: jorn.f };
      avisa('jornada', window.GOT_JORNADA);
      var fr = frame.getBoundingClientRect();
      if (fr.top < 0 || fr.bottom > innerHeight) { frame.style.scrollMarginTop = '64px'; frame.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' }); }
      visaoGeral();
    }
    var jBtns = $$('[data-route]');
    jBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (b.getAttribute('aria-pressed') === 'true') fechaJornada(); else abreJornada(b.dataset.route);
      });
    });

    // relevo: 3D de verdade onde o aparelho aguenta, inclinação leve no resto
    var rel = $('#relevo');
    if (rel) {
      var con = navigator.connection || {}, leve = reduce.matches || con.saveData || (navigator.hardwareConcurrency || 4) < 4 ||
        (navigator.deviceMemory || 8) < 3, m3 = null;
      rel.addEventListener('click', function () {
        var on = rel.getAttribute('aria-pressed') !== 'true';
        rel.setAttribute('aria-pressed', String(on));
        rel.textContent = on ? 'Ver o mapa plano' : 'Ver em relevo';
        if (leve) { $('#map-frame').classList.toggle('inclinado', on); return; }
        $('.map-palco').classList.toggle('em-3d', on);
        if (m3) { m3.liga(on); return; }
        rel.disabled = true;
        import(new URL('js/mapa3d.js', document.baseURI).href).then(function (m) { m3 = m; m.liga(true); })
          .catch(function () { leve = true; $('#map-frame').classList.add('inclinado'); })
          .then(function () { rel.disabled = false; });
      });
    }

    // zoom e arrasto (só transform)
    var frame = $('#map-frame'), inner = $('#map-inner'), st = { s: 1, x: 0, y: 0 }, dragged = false;
    function tam() {
      var w = frame.clientWidth, h = frame.clientHeight, iw = Math.max(w, h * 1.6);
      return { w: w, h: h, iw: iw, ih: iw / 1.6 };
    }
    function clamp() {
      var t = tam();
      inner.style.width = t.iw + 'px'; inner.style.height = t.ih + 'px';
      st.s = Math.min(4, Math.max(Math.min(1, t.w / t.iw), st.s));
      var W = t.iw * st.s, H = t.ih * st.s;
      st.x = W <= t.w ? (t.w - W) / 2 : Math.min(0, Math.max(t.w - W, st.x));
      st.y = H <= t.h ? (t.h - H) / 2 : Math.min(0, Math.max(t.h - H, st.y));
    }
    function centra(x, y) {
      var t = tam();
      st.x = t.w / 2 - x / 1600 * t.iw * st.s; st.y = t.h / 2 - y / 1000 * t.ih * st.s; apply(true);
    }
    function apply(anim) {
      clamp();
      inner.style.transition = anim && !reduce.matches ? 'transform .5s cubic-bezier(.16,1,.3,1)' : 'none';
      inner.style.transform = 'translate(' + st.x + 'px,' + st.y + 'px) scale(' + st.s + ')';
      inner.style.setProperty('--inv', (1 / st.s).toFixed(3));
      inner.classList.toggle('zoomed', st.s > 1.4);
      var t = tam();
      GOT.places.forEach(function (p) {
        if (p.lw == null) p.lw = p.el.lastChild.offsetWidth;
        var x = st.x + p.x / 1600 * t.iw * st.s;
        p.el.classList.toggle('esq', x + 22 + p.lw > t.w - 6);
      });
    }
    function zoomAt(f, px, py, anim) {
      var ns = Math.min(4, Math.max(Math.min(1, frame.clientWidth / tam().iw), st.s * f));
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
      if (e.target.closest('.map-ctl')) return;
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
    apply(false);
    if ('ResizeObserver' in window) new ResizeObserver(function () { apply(false); }).observe(frame);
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
      var s = Math.max(1, Math.min(1.8, W / ((bx[2] - bx[0]) * f), Hf / ((bx[3] - bx[1]) * f)));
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

  /* abas do mapa */
  (function abas() {
    var ts = $$('#mapas [role="tab"]'); if (!ts.length) return;
    function sel(t, foco) {
      ts.forEach(function (o) { var on = o === t; o.setAttribute('aria-selected', String(on)); o.tabIndex = on ? 0 : -1; document.getElementById(o.getAttribute('aria-controls')).hidden = !on; });
      if (foco) t.focus();
      dispatchEvent(new Event('resize'));
    }
    ts.forEach(function (t, i) {
      t.addEventListener('click', function () { sel(t); });
      t.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); sel(ts[(i + (e.key === 'ArrowRight' ? 1 : -1) + ts.length) % ts.length], true); } });
    });
  })();
})();
