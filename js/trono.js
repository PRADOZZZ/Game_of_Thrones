/* O Trono de Ferro: mil espadas que chegam em brasa e esfriam em ferro. Acontece uma vez, ao abrir a página. */
(function () {
  'use strict';
  var c = document.getElementById('throne');
  if (!c || !c.getContext) return;
  var ctx = c.getContext('2d');
  var reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var conta = document.getElementById('espadas');
  var seed = 7;
  function r() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }

  // ---------- as espadas, no espaço de desenho 1200 x 760 ----------
  var blades = [], CX = 600, CY = 640;
  function add(bx, by, ang, len, w, delay, camada) {
    blades.push({ bx: bx, by: by, ang: ang, len: len, w: w, delay: delay, camada: camada });
  }
  // encosto: leque alto e torto, mais alto à direita, com algumas lâminas que passam muito do resto
  for (var i = 0; i < 540; i++) {
    var t = r() * 2 - 1, ang = t * 1.42 + (r() - 0.5) * 0.16;
    var torto = 1 + 0.28 * Math.sin(ang * 1.7 + 0.9) + (r() - 0.5) * 0.35;
    var len = (170 + Math.pow(1 - Math.abs(t), 1.4) * 470) * torto * (r() < 0.05 ? 1.45 : 1);
    add(CX + (r() - 0.5) * 230, CY - 30 + (r() - 0.5) * 60, ang, Math.min(len, 600), 4 + r() * 6, 0, 0);
  }
  // braços: lâminas deitadas dos dois lados do assento
  for (i = 0; i < 190; i++) {
    var lado = r() < 0.5 ? -1 : 1;
    add(CX + lado * (120 + r() * 60), CY - 10 + (r() - 0.5) * 50, lado * (1.05 + r() * 0.55), 110 + r() * 170, 4 + r() * 5, 0, 2);
  }
  // degraus: espadas quase horizontais empilhadas na base
  for (i = 0; i < 270; i++) {
    var lado2 = r() < 0.5 ? -1 : 1, nivel = Math.floor(r() * 3);
    add(CX + (r() - 0.5) * (200 + nivel * 130), 676 + nivel * 26 + (r() - 0.5) * 10, lado2 * (1.42 + (r() - 0.5) * 0.3), 50 + r() * 100, 3 + r() * 4, 0, 3);
  }
  // ordem de chegada: as grandes do encosto primeiro, depois braços e degraus
  var enc = blades.filter(function (b) { return b.camada === 0; }).sort(function (a, b) { return b.len - a.len; });
  var resto = blades.filter(function (b) { return b.camada !== 0; });
  enc.forEach(function (b, k) { b.delay = Math.pow(k / enc.length, 0.8) * 1250 + r() * 120; });
  resto.forEach(function (b) { b.delay = (b.camada === 2 ? 900 : 1150) + r() * 650; });
  blades = enc.concat(resto.filter(function (b) { return b.camada === 2; }), resto.filter(function (b) { return b.camada === 3; }));
  blades.forEach(function (b) {
    // cada espada vem de longe, na direção em que aponta, girando um pouco
    var dx = Math.sin(b.ang), dy = -Math.cos(b.ang);
    var ox = b.bx - CX, oy = b.by - CY - 120, m = Math.hypot(ox, oy) || 1;
    var dist = 700 + r() * 700;
    b.sx = b.bx + (dx * 0.6 + ox / m * 0.4) * dist;
    b.sy = b.by + (dy * 0.6 + oy / m * 0.4) * dist;
    b.sa = b.ang + (r() - 0.5) * 2.4;
    b.op = 0.35 + r() * 0.5;
  });
  var ASSENTO = 1250, VOO = 720, ESFRIA = 1100;
  var FIM = Math.max.apply(null, blades.map(function (b) { return b.delay; })) + VOO + ESFRIA;

  // ---------- cores ----------
  var BRASA = [255, 132, 58], CLARA = [255, 214, 150];
  function aco() { return document.documentElement.dataset.theme === 'gelo' ? [176, 198, 210] : [168, 164, 158]; }
  function fundo() { return getComputedStyle(document.documentElement).getPropertyValue('--bg').trim() || '#07080a'; }
  function mix(a, b, k) { return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * k) + ',' + Math.round(a[1] + (b[1] - a[1]) * k) + ',' + Math.round(a[2] + (b[2] - a[2]) * k) + ')'; }

  // ---------- desenho ----------
  var W = 0, H = 0, dpr = 1, s = 1, x0 = 0, y0 = 0;
  function medir() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = c.clientWidth; H = c.clientHeight;
    c.width = Math.round(W * dpr); c.height = Math.round(H * dpr);
    s = Math.min(H * 0.86 / 760, Math.max(W * 0.9, 620) / 1200);
    x0 = W / 2 - CX * s; y0 = H - 760 * s + 6;
  }
  function espada(x, y, ang, b, cor, alfa, bg) {
    var L = b.len, w = b.w;
    ctx.save();
    ctx.translate(x0 + x * s, y0 + y * s); ctx.rotate(ang); ctx.scale(s, s);
    ctx.beginPath();
    ctx.moveTo(-w / 2, 0); ctx.lineTo(-w / 2 + 0.6, -L + w * 1.6); ctx.lineTo(0, -L); ctx.lineTo(w / 2 - 0.6, -L + w * 1.6); ctx.lineTo(w / 2, 0); ctx.closePath();
    ctx.globalAlpha = 0.86 * alfa; ctx.fillStyle = bg; ctx.fill();
    ctx.globalAlpha = alfa * b.op; ctx.strokeStyle = cor; ctx.lineWidth = 1 / s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, -L * 0.08); ctx.lineTo(0, -L + w * 2); ctx.globalAlpha = alfa * b.op * 0.45; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-w * 1.9, 0); ctx.lineTo(w * 1.9, 0); ctx.moveTo(0, 0); ctx.lineTo(0, w * 3.4);
    ctx.globalAlpha = alfa * b.op; ctx.lineWidth = 1.6 / s; ctx.stroke();
    ctx.restore();
  }
  function assento(alfa, cor, bg) {
    ctx.save(); ctx.translate(x0, y0); ctx.scale(s, s);
    ctx.beginPath(); ctx.moveTo(510, 598); ctx.lineTo(690, 604); ctx.lineTo(712, 664); ctx.lineTo(492, 662); ctx.closePath();
    ctx.globalAlpha = alfa; ctx.fillStyle = bg; ctx.fill();
    ctx.globalAlpha = alfa * 0.6; ctx.strokeStyle = cor; ctx.lineWidth = 1.2 / s; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(360, 760); ctx.lineTo(840, 760); ctx.globalAlpha = alfa * 0.35; ctx.stroke();
    ctx.restore();
  }
  function ease(p) { return p >= 1 ? 1 : 1 - Math.pow(2, -10 * p); }
  function quadro(t) {
    var st = aco(), bg = fundo(), chegaram = 0;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var assentoFeito = false;
    for (var i = 0; i < blades.length; i++) {
      var b = blades[i];
      if (!assentoFeito && b.camada !== 0) { assento(Math.min(1, Math.max(0, (t - ASSENTO) / 400)), mix(BRASA, st, 1), bg); assentoFeito = true; }
      var p = (t - b.delay) / VOO;
      if (p <= 0) continue;
      var k = ease(Math.min(p, 1));
      var x = b.sx + (b.bx - b.sx) * k, y = b.sy + (b.by - b.sy) * k, a = b.sa + (b.ang - b.sa) * k;
      var frio = Math.min(1, Math.max(0, (t - b.delay - VOO) / ESFRIA));
      var cor = p < 1 ? mix(CLARA, BRASA, k) : mix(BRASA, st, frio);
      espada(x, y, a, b, cor, Math.min(1, p * 3), bg);
      if (p >= 1) chegaram++;
    }
    if (!assentoFeito) assento(1, mix(BRASA, st, 1), bg);
    return chegaram;
  }
  var fmt = new Intl.NumberFormat('pt-BR');
  var t0 = 0, feito = false;
  function passo(now) {
    if (!t0) t0 = now;
    var t = now - t0, n = quadro(t);
    if (conta) conta.textContent = fmt.format(n);
    if (t < FIM) requestAnimationFrame(passo);
    else { feito = true; final(); }
  }
  function final() { medir(); quadro(1e9); if (conta) conta.textContent = fmt.format(blades.length); }
  medir();
  var rt;
  addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { if (feito) final(); else medir(); }, 120); });
  window.TRONO = { redesenhar: function () { if (feito) final(); } };
  if (reduz || document.hidden) { feito = true; final(); return; }
  if (conta) conta.textContent = '0';
  requestAnimationFrame(passo);
})();
