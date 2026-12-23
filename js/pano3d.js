import * as THREE from '../vendor/three.module.min.js';

const wrap = document.getElementById('ban-wrap');
const ban = document.getElementById('ban');

function oklch(str) {
  const m = str.match(/oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+)\)/);
  if (!m) return '#888';
  const L = +m[1] / 100, C = +m[2], h = +m[3] * Math.PI / 180;
  const a = C * Math.cos(h), b = C * Math.sin(h);
  const l = (L + .3963377774 * a + .2158037573 * b) ** 3;
  const mm = (L - .1055613458 * a - .0638541728 * b) ** 3;
  const s = (L - .0894841775 * a - 1.291485548 * b) ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * mm + .2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * mm - .3413193965 * s,
    -.0041960863 * l - .7034186147 * mm + 1.707614701 * s];
  return 'rgb(' + lin.map(v => {
    v = Math.min(1, Math.max(0, v));
    return Math.round(255 * (v <= .0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - .055));
  }).join(',') + ')';
}
function escurece(rgb, f) {
  return 'rgb(' + rgb.match(/\d+/g).map(v => Math.round(v * f)).join(',') + ')';
}
function carrega(src) {
  return new Promise((ok, erro) => { const im = new Image(); im.onload = () => ok(im); im.onerror = erro; im.src = src; });
}

const W = 600, H = 1000;
const tecido = await carrega('img/tecido.webp');

function cobre(ctx) {
  const e = Math.max(W / tecido.width, H / tecido.height);
  ctx.drawImage(tecido, (W - tecido.width * e) / 2, (H - tecido.height * e) / 2, tecido.width * e, tecido.height * e);
}
async function pinta(ctx, d) {
  const campo = oklch(d.campo), fig = oklch(d.fig), fig2 = oklch(d.fig2 || d.fig);
  ctx.globalCompositeOperation = 'source-over';
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = campo; ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .8;
  cobre(ctx);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  const sv = ban.querySelector('svg').cloneNode(true);
  sv.setAttribute('width', '512'); sv.setAttribute('height', '512');
  sv.insertAdjacentHTML('afterbegin', '<style>*{fill:' + fig + ';fill-rule:evenodd;stroke:' + fig + ';stroke-width:3;stroke-linecap:round;stroke-linejoin:round}' +
    '.e-ico{stroke:none}.e-tr{fill:none;stroke-width:6.5}.e-tr{stroke-width:7.5}.e-tr.fino,.e-2s.fino{stroke-width:2.6}.e-linha .e-tr{stroke:none}.e-2{fill:' + fig2 + ';stroke:' + fig2 + '}.e-2s{fill:none;stroke:' + fig2 + ';stroke-width:5.5;stroke-linecap:butt}.e-shield{display:none}.e-linha .e-ico{fill:none}.e-det,.e-det *,.e-linha,.e-linha *{fill:none;stroke:' + escurece(campo, .5) + ';stroke-width:.9}</style>');
  const im = await carrega('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(sv)));
  const lado = W * .84;
  ctx.drawImage(im, (W - lado) / 2, H * .39 - lado / 2, lado, lado);
  ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = .4;
  cobre(ctx);
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  const g = ctx.createLinearGradient(0, 0, 0, H * .05);
  g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,.08)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H * .05);
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = '#000'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, H); ctx.lineTo(W / 2, H * .86); ctx.lineTo(0, H); ctx.closePath(); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';
}

const canvas = document.createElement('canvas');
canvas.className = 'pano-3d';
canvas.setAttribute('aria-hidden', 'true');
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const cena = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(16, 1, .1, 50);
const ALTO = 5 / 3;
const geo = new THREE.PlaneGeometry(1, ALTO, 36, 60);
const base = geo.attributes.position.array.slice();

const tela = document.createElement('canvas'); tela.width = W; tela.height = H;
const ctx = tela.getContext('2d'); 
const mapa = new THREE.CanvasTexture(tela);
mapa.colorSpace = THREE.SRGBColorSpace;
mapa.anisotropy = 4;
const relevo = new THREE.Texture(tecido);
relevo.wrapS = relevo.wrapT = THREE.RepeatWrapping; relevo.repeat.set(1, 1); relevo.needsUpdate = true;
const mat = new THREE.MeshStandardMaterial({ map: mapa, bumpMap: relevo, bumpScale: 1.2, roughness: .9, metalness: 0, side: THREE.DoubleSide, alphaTest: .5 });
const pano = new THREE.Mesh(geo, mat);
cena.add(pano);

cena.add(new THREE.HemisphereLight(0xa4afba, 0x1a120c, 1.05));
const fogo = new THREE.DirectionalLight(0xffd9b4, 2.3); fogo.position.set(-2.2, .9, 1.6); cena.add(fogo);
const janela = new THREE.DirectionalLight(0xa9bfd6, .8); janela.position.set(1.8, 1.2, 1.4); cena.add(janela);

let k = 1;
function mede() {
  const rb = ban.getBoundingClientRect(), rw = wrap.getBoundingClientRect();
  if (!rb.width) return;
  const mx = Math.round(rb.width * .3), my = Math.round(rb.height * .14);
  const l = rb.left - rw.left - mx, t = rb.top - rw.top - my;
  const cw = rb.width + mx * 2, ch = rb.height + my * 2;
  Object.assign(canvas.style, { left: l + 'px', top: t + 'px', width: cw + 'px', height: ch + 'px' });
  renderer.setSize(cw, ch, false);
  k = rb.width;
  camera.aspect = cw / ch;
  const altoVisto = ch / k;
  camera.position.set(0, 0, altoVisto / 2 / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)));
  camera.updateProjectionMatrix();
  desenha(tempo());
}

let t0 = -1e9, forca = 0, lado = 1, quadro = 0;
const tempo = () => (performance.now() - t0) / 1000;
function desenha(t) {
  const p = geo.attributes.position.array;
  const env = forca * Math.exp(-t / 1.05);
  for (let i = 0; i < p.length; i += 3) {
    const x = base[i], y = base[i + 1];
    const s = (ALTO / 2 - y) / ALTO;
    const dobra = .022 * Math.sin(x * 13 + 1.3) * (.3 + .7 * s) + .01 * Math.sin(x * 29 - 2) * s;
    const onda = env * Math.pow(s, 1.25) * (.075 * Math.sin(8.5 * s - 7.5 * t + 2.4 * x) + .035 * Math.sin(5 * x + 5.5 * t) * s);
    const giro = env * lado * .11 * s * s * Math.sin(5.2 * t);
    p[i] = x + giro * .9;
    p[i + 2] = dobra + onda - Math.abs(giro) * .3;
  }
  geo.attributes.position.needsUpdate = true;
  geo.computeVertexNormals();
  renderer.render(cena, camera);
}
function anima() {
  const t = tempo();
  desenha(t);
  quadro = t < 4.2 ? requestAnimationFrame(anima) : 0;
}
async function troca(d) {
  await pinta(ctx, d);
  mapa.needsUpdate = true;
  if (d.primeira) { desenha(9); return; }
  t0 = performance.now(); forca = 1; lado = -lado;
  if (!quadro) quadro = requestAnimationFrame(anima);
}

wrap.appendChild(canvas);
wrap.classList.add('tem-3d');
mede();
new ResizeObserver(mede).observe(wrap);
await troca({ campo: ban.style.getPropertyValue('--campo'), fig: ban.style.getPropertyValue('--fig'), fig2: ban.style.getPropertyValue('--fig2'), primeira: true });
document.addEventListener('casa', e => troca(e.detail));

let visto = false;
new IntersectionObserver((es, io) => {
  if (es[0].isIntersecting && !visto) { visto = true; io.disconnect(); t0 = performance.now(); forca = .8; if (!quadro) quadro = requestAnimationFrame(anima); }
}, { threshold: .5 }).observe(wrap);
