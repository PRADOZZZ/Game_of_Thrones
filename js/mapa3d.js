import * as THREE from '../vendor/three.module.min.js';

const frame = document.getElementById('map-frame');
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
const ALT = .075;

function carrega(src) {
  return new Promise((ok, erro) => { const im = new Image(); im.onload = () => ok(im); im.onerror = erro; im.src = src; });
}
const [imCor, imAlt] = await Promise.all([carrega('img/mapa-relevo-cor.webp'), carrega('img/mapa-relevo.webp')]);

// altura em qualquer ponto do mapa, lida da mesma imagem que levanta o relevo
const amostra = document.createElement('canvas');
amostra.width = imAlt.width; amostra.height = imAlt.height;
const actx = amostra.getContext('2d', { willReadFrequently: true });
actx.drawImage(imAlt, 0, 0);
const px = actx.getImageData(0, 0, amostra.width, amostra.height).data;
function altura(x, y) {
  const i = Math.min(amostra.width - 1, Math.max(0, Math.round(x / 1600 * (amostra.width - 1))));
  const j = Math.min(amostra.height - 1, Math.max(0, Math.round(y / 1000 * (amostra.height - 1))));
  return px[(j * amostra.width + i) * 4] / 255 * ALT;
}
const mundo = (x, y, sobe = 0) => new THREE.Vector3(x / 1000 - .8, altura(x, y) + sobe, y / 1000 - .5);

const canvas = document.createElement('canvas');
canvas.className = 'mapa-3d';
canvas.setAttribute('role', 'img');
canvas.setAttribute('aria-label', 'O mapa do mundo conhecido em relevo. Arraste para girar.');
const rotulos = document.createElement('div');
rotulos.className = 'mapa-3d-nomes';
rotulos.setAttribute('aria-hidden', 'true');

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.45;
renderer.setClearColor(0x0a1724);

const cena = new THREE.Scene();
cena.fog = new THREE.Fog(0x0a1724, 2.2, 4.2);
const camera = new THREE.PerspectiveCamera(32, 1, .01, 20);

const cor = new THREE.Texture(imCor); cor.colorSpace = THREE.SRGBColorSpace; cor.anisotropy = 8; cor.needsUpdate = true;
const alt = new THREE.Texture(imAlt); alt.needsUpdate = true;
const geo = new THREE.PlaneGeometry(1.6, 1, 480, 300);
geo.rotateX(-Math.PI / 2);
const terra = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ map: cor, displacementMap: alt, displacementScale: ALT, bumpMap: alt, bumpScale: 3, roughness: .92, metalness: 0 }));
cena.add(terra);
const mar = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.MeshStandardMaterial({ color: 0x0a1724, roughness: .95, metalness: 0 }));
mar.rotation.x = -Math.PI / 2; mar.position.y = -.0005; cena.add(mar);

cena.add(new THREE.HemisphereLight(0x9aa8b8, 0x0b0806, .55));
const fogo = new THREE.DirectionalLight(0xffd6ab, 3.6); fogo.position.set(-1.5, .42, .35); cena.add(fogo);
const frio = new THREE.DirectionalLight(0x9fb3c8, .45); frio.position.set(1, .6, -1); cena.add(frio);

// a Muralha, de gelo, de ponta a ponta do Norte
{
  const a = mundo(85.7, 94.4), b = mundo(352.5, 89.3), m = a.clone().add(b).multiplyScalar(.5);
  const muro = new THREE.Mesh(new THREE.BoxGeometry(a.distanceTo(b), .022, .006), new THREE.MeshStandardMaterial({ color: 0xe9f1f6, roughness: .35, emissive: 0x1a2630 }));
  muro.position.set(m.x, Math.max(a.y, b.y) + .006, m.z);
  muro.rotation.y = -Math.atan2(b.z - a.z, b.x - a.x);
  cena.add(muro);
}

// nomes dos lugares, presos ao chão
const nomes = GOT.places.filter(p => p.major).map(p => {
  const s = document.createElement('span'); s.innerHTML = '<b></b>'; s.append(p.name); rotulos.appendChild(s);
  return { el: s, v: mundo(p.x, p.y, .006) };
});

// câmera em órbita, só se move por interação
const alvo = new THREE.Vector3(0, 0, 0);
const orb = { r: 1.55, fi: .0001, te: 0 };
const largo = () => camera.aspect >= 1;
const fim = () => largo() ? { r: 1.78, fi: .72, te: 0, x: -.03, z: .02 } : { r: 1.25, fi: .66, te: 0, x: -.52, z: .04 };
function poe() {
  const s = Math.sin(orb.fi);
  camera.position.set(alvo.x + orb.r * s * Math.sin(orb.te), alvo.y + orb.r * Math.cos(orb.fi), alvo.z + orb.r * s * Math.cos(orb.te));
  camera.lookAt(alvo);
}
const v = new THREE.Vector3();
function desenha() {
  poe();
  renderer.render(cena, camera);
  const w = canvas.clientWidth, h = canvas.clientHeight;
  nomes.forEach(n => {
    v.copy(n.v).project(camera);
    const dentro = v.z < 1 && Math.abs(v.x) < 1.05 && Math.abs(v.y) < 1.05;
    n.el.style.opacity = dentro ? '' : '0';
    if (dentro) n.el.style.transform = `translate(${((v.x + 1) / 2 * w).toFixed(1)}px,${((1 - v.y) / 2 * h).toFixed(1)}px)`;
  });
}
function mede() {
  const r = frame.getBoundingClientRect();
  if (!r.width) return;
  renderer.setSize(r.width, r.height, false);
  camera.aspect = r.width / r.height;
  camera.updateProjectionMatrix();
  desenha();
}

// pequenas animações de câmera, uma por vez
let anim = 0;
const ease = t => t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
function leva(para, ms = 1600) {
  cancelAnimationFrame(anim);
  const de = { r: orb.r, fi: orb.fi, te: orb.te, x: alvo.x, z: alvo.z }, t0 = performance.now();
  const passo = () => {
    const t = reduz ? 1 : Math.min(1, (performance.now() - t0) / ms), e = ease(t);
    orb.r = de.r + (para.r - de.r) * e; orb.fi = de.fi + (para.fi - de.fi) * e; orb.te = de.te + (para.te - de.te) * e;
    alvo.x = de.x + (para.x - de.x) * e; alvo.z = de.z + (para.z - de.z) * e;
    rota.forEach(m => m.userData.cresce && m.userData.cresce(e));
    desenha();
    if (t < 1) anim = requestAnimationFrame(passo);
  };
  passo();
}

// arrastar gira, roda aproxima
let arr = null;
canvas.addEventListener('pointerdown', e => { arr = { x: e.clientX, y: e.clientY, te: orb.te, fi: orb.fi, ax: alvo.x, az: alvo.z, toque: e.pointerType === 'touch' }; canvas.setPointerCapture(e.pointerId); cancelAnimationFrame(anim); });
canvas.addEventListener('pointermove', e => {
  if (!arr) return;
  const dx = e.clientX - arr.x, dy = e.clientY - arr.y;
  if (arr.toque) {
    // no celular, o dedo arrasta o mapa
    const k = orb.r * 1.1 / canvas.clientHeight;
    alvo.x = Math.max(-.8, Math.min(.8, arr.ax - dx * k));
    alvo.z = Math.max(-.5, Math.min(.5, arr.az - dy * k * 1.4));
  } else {
    orb.te = Math.max(-.7, Math.min(.7, arr.te - dx * .005));
    orb.fi = Math.max(.35, Math.min(1.15, arr.fi - dy * .004));
  }
  desenha();
});
canvas.addEventListener('pointerup', () => { arr = null; });
canvas.addEventListener('wheel', e => { e.preventDefault(); orb.r = Math.max(.55, Math.min(1.9, orb.r * (1 + Math.sign(e.deltaY) * .08))); desenha(); }, { passive: false });

// jornada: o caminho aceso sobre o relevo
let rota = [];
const brasa = new THREE.MeshBasicMaterial({ color: 0xe8793c, fog: false });
const pedra = new THREE.MeshStandardMaterial({ color: 0x1a1512, emissive: 0x7a2a12, roughness: .6 });
function jornada(d) {
  rota.forEach(m => { cena.remove(m); m.geometry.dispose(); });
  rota = [];
  if (!d) { if (ligado) desenha(); return; }
  const curva = new THREE.CatmullRomCurve3(d.pts.map(p => mundo(p[0], p[1], .01)), false, 'centripetal');
  const tubo = new THREE.TubeGeometry(curva, 260, .0032, 6, false);
  const total = tubo.index.count;
  const linha = new THREE.Mesh(tubo, brasa);
  linha.userData.cresce = e => tubo.setDrawRange(0, Math.ceil(total * e / 6) * 6);
  rota.push(linha); cena.add(linha);
  d.stops.forEach(s => {
    const m = new THREE.Mesh(new THREE.OctahedronGeometry(.009), pedra);
    m.position.copy(mundo(s[0], s[1], .02)); rota.push(m); cena.add(m);
  });
  const xs = d.pts.map(p => p[0] / 1000 - .8), zs = d.pts.map(p => p[1] / 1000 - .5);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cz = (Math.min(...zs) + Math.max(...zs)) / 2;
  const tam = Math.max(Math.max(...xs) - Math.min(...xs), (Math.max(...zs) - Math.min(...zs)) * 1.5);
  if (ligado) leva({ r: Math.max(.85, Math.min(2.2, (tam * 1.5 + .35) / Math.min(1, camera.aspect))), fi: .82, te: orb.te, x: cx, z: cz + .05 }, 1700);
}
document.addEventListener('jornada', e => jornada(e.detail));

let ligado = false;
frame.append(canvas, rotulos);
new ResizeObserver(mede).observe(frame);

export function liga(on) {
  ligado = on;
  frame.classList.toggle('em-3d', on);
  frame.parentNode.classList.toggle('em-3d', on);
  if (!on) return;
  mede();
  orb.r = 1.55; orb.fi = .0001; orb.te = 0; alvo.set(0, 0, 0);
  if (window.GOT_JORNADA) jornada(window.GOT_JORNADA); else leva(fim(), 2000);
}
