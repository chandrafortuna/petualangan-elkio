// Pembangun dunia 3D per level: tanah, langit, bangunan, pohon, air, pos misi, koin.
import * as THREE from 'three';
import { mat, buildCharacter, NPCS } from './character.js?v=202612250436';
import * as P from './props.js?v=202612250436';
import { buildTheme } from './world2.js?v=202612250436';
import { makePet, makeBike, makeVehicle, MODELS, propGroup } from './fauna.js?v=202612250436';

export function seeded(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }

function canvasTex(w, h, draw, repeat) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...repeat); }
  return t;
}
function mesh(geo, m, x = 0, y = 0, z = 0, cast = true) {
  const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; return o;
}
export function textPlane(text, { w = 4, h = 1, bg = '#8a5a32', fg = '#fff', font = 'bold 64px "Baloo 2", sans-serif', border = '#5c3a1c' } = {}) {
  const t = canvasTex(512, Math.round(512 * h / w), (g, W, H) => {
    g.fillStyle = border; g.fillRect(0, 0, W, H); g.fillStyle = bg; g.fillRect(8, 8, W - 16, H - 16);
    g.fillStyle = fg; g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('\n'); lines.forEach((l, i) => g.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * 62));
  });
  return new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, side: THREE.DoubleSide }));
}

// ---------- instancing untuk pohon/rumput/bunga ----------
class Batch {
  constructor() { this.items = new Map(); }
  add(key, geo, material, matrix, color) {
    if (!this.items.has(key)) this.items.set(key, { geo, material, list: [] });
    this.items.get(key).list.push([matrix, color]);
  }
  build(parent, cast = true) {
    for (const { geo, material, list } of this.items.values()) {
      const im = new THREE.InstancedMesh(geo, material, list.length);
      list.forEach(([m, c], i) => { im.setMatrixAt(i, m); if (c) im.setColorAt(i, c); });
      im.castShadow = cast; im.receiveShadow = true; parent.add(im);
    }
  }
}
const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), E = new THREE.Euler(), V = new THREE.Vector3(), S = new THREE.Vector3();
function tm(x, y, z, sx = 1, sy = sx, sz = sx, ry = 0, rx = 0, rz = 0) { Q.setFromEuler(E.set(rx, ry, rz)); return new THREE.Matrix4().compose(V.set(x, y, z), Q, S.set(sx, sy, sz)); }

const G = {
  trunk: new THREE.CylinderGeometry(0.16, 0.24, 2, 7),
  blob: new THREE.IcosahedronGeometry(1, 1),
  cone: new THREE.ConeGeometry(1, 1.6, 8),
  tuft: new THREE.ConeGeometry(0.1, 0.32, 5),
  flower: new THREE.SphereGeometry(0.08, 6, 4),
  rock: new THREE.DodecahedronGeometry(1, 0),
  bush: new THREE.IcosahedronGeometry(1, 1),
};
const leafMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.85, flatShading: false });
const trunkMat = mat('#7a5232', { roughness: 0.95 });
const rockMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.95, flatShading: true });
const flowerMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.6 });

// =====================================================================
export function buildWorld(level, opts = {}) {
  const root = new THREE.Group();
  const colliders = [];
  const updaters = [];
  const batch = new Batch();
  const rand = seeded(level.id * 977);
  const theme = level.theme;
  const fadeables = []; // bangunan yang dibuat transparan saat menghalangi kamera
  const acts = []; // area aktivitas yang bisa dimainkan (pianika, basket, ...)
  const keep = []; // titik yang harus kosong (pos, jalan)
  const segs = []; // ruas jalan tanah
  const segDist = (x, z, [ax, az, bx, bz]) => { const dx = bx - ax, dz = bz - az, t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / (dx * dx + dz * dz || 1))); return Math.hypot(x - ax - dx * t, z - az - dz * t); };
  level.posts.forEach(p => keep.push([p.pos[0], p.pos[2], 6]));
  keep.push([level.spawn[0], level.spawn[2], 6]);
  // dek kapal pesiar (level 4): poligon tepi dek, searah jarum jam dilihat dari atas
  const WR = level.R || 54, HR = WR + 4; // radius area jelajah & awal bukit
  const DECK = theme === 'kapal' ? [[-28, 46], [28, 46], [32, 40], [32, -20], [26, -40], [14, -52], [0, -57], [-14, -52], [-26, -40], [-32, -20], [-32, 40]] : null;
  const onDeck = (x, z, m = 0) => {
    if (!DECK) return true;
    let inside = false;
    for (let i = 0, j = DECK.length - 1; i < DECK.length; j = i++) { const [xi, zi] = DECK[i], [xj, zj] = DECK[j]; if ((zi > z) !== (zj > z) && x < (xj - xi) * (z - zi) / (zj - zi) + xi) inside = !inside; }
    if (!inside) return false;
    for (let i = 0; i < DECK.length; i++) { const a = DECK[i], b = DECK[(i + 1) % DECK.length]; if (segDist(x, z, [a[0], a[1], b[0], b[1]]) < m) return false; }
    return true;
  };
  // area yang tidak boleh ditanami pohon/benda acak (jalan raya kota)
  const noGo = theme === 'kota' ? [[-200, 200, 10.4, 20.6], [-40.5, -31.5, -60, 21], [31.5, 40.5, -60, 21]] : [];
  const inNoGo = (x, z, r = 0) => noGo.some(([x0, x1, z0, z1]) => x > x0 - r && x < x1 + r && z > z0 - r && z < z1 + r);
  const isFree = (x, z, r = 1) => !inNoGo(x, z, r) && onDeck(x, z, r + 0.6) && segs.every(sg => segDist(x, z, sg) > r + 1.5) && keep.every(([kx, kz, kr]) => Math.hypot(x - kx, z - kz) > kr + r) && colliders.every(c => c.t === 'c' ? Math.hypot(x - c.x, z - c.z) > c.r + r : c.t === 's' ? segDist(x, z, [c.x0, c.z0, c.x1, c.z1]) > c.r + r : !(x > c.x0 - r && x < c.x1 + r && z > c.z0 - r && z < c.z1 + r));
  const circle = (x, z, r) => colliders.push({ t: 'c', x, z, r });
  const rect = (x0, x1, z0, z1) => colliders.push({ t: 'r', x0, x1, z0, z1 });
  const wall = (x0, z0, x1, z1, r = 0.2) => colliders.push({ t: 's', x0, z0, x1, z1, r }); // penghalang sepanjang garis (pagar)
  const groundFns = []; // tempat yang lebih tinggi dari tanah (jembatan)
  const pets = [], bikes = [];
  const addPet = (kind, x, z, ry, o = {}) => { const p = makePet(kind, x, z, ry, { ...o, id: pets.length }); root.add(p.root); pets.push(p); updaters.push((dt, t) => p.update(dt, t)); return p; };
  const addBike = (x, z, ry, c) => { const b = makeBike(x, z, ry, c, bikes.length); root.add(b.root); bikes.push(b); return b; };
  // motor & gerobak dorong yang bisa dinaiki; saat diparkir punya tabrakan supaya tidak bisa ditembus
  const addVehicle = (kind, x, z, ry, opt = {}) => { const b = makeVehicle(kind, x, z, ry, opt, bikes.length); if (b.V.col) { const [cx, cz] = b.center(); b.col = { t: 'c', x: cx, z: cz, r: b.V.col }; colliders.push(b.col); } root.add(b.root); bikes.push(b); return b; };
  // gerobak yang dulu diletakkan dengan put(prop, x, z, ry): x,z = tengah gerobak, ry = putaran prop (pegangan di +x)
  const addGerobak = (x, z, ry, opt) => { const yaw = ry - Math.PI / 2, f = 1.85; return addVehicle('gerobak', x - Math.sin(yaw) * f, z - Math.cos(yaw) * f, yaw, opt); };

  // ---------- langit ----------
  const skyCols = { desa: ['#3d9be0', '#cdeeff'], mutiara: ['#3d9be0', '#d6efff'], hutan: ['#4aa3c8', '#d9f2e6'], pantai: ['#2f95e8', '#ffeec8'], merdeka: ['#3fa2ea', '#e8f6ff'], kapal: ['#3a9be6', '#dcefff'], kota: ['#4a9be0', '#e6eef7'], stasiun: ['#3d93dc', '#eaf2fb'], pasar: ['#4aa0e6', '#fff3dc'], zoo: ['#46a4dc', '#e2f3d8'], kemah: ['#6aa8cf', '#dfeee6'], candi: ['#e08a4a', '#f6e2c2'], taman: ['#5ab4f0', '#fde8f0'] }[theme];
  const sky = new THREE.Mesh(new THREE.SphereGeometry(400, 24, 12), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, fog: false,
    uniforms: { top: { value: new THREE.Color(skyCols[0]) }, bot: { value: new THREE.Color(skyCols[1]) } },
    vertexShader: 'varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'uniform vec3 top; uniform vec3 bot; varying vec3 p; void main(){ float h = clamp(p.y/260.0,0.0,1.0); gl_FragColor = vec4(mix(bot, top, pow(h,0.6)),1.0);}',
  }));
  root.add(sky);
  // matahari
  const sun = new THREE.Mesh(new THREE.SphereGeometry(14, 16, 12), new THREE.MeshBasicMaterial({ color: '#fff6c8', fog: false }));
  sun.position.set(160, 190, -260); root.add(sun);
  // awan
  const cloudMat = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: 1, emissive: '#ffffff', emissiveIntensity: 0.35 });
  const clouds = new THREE.Group(); root.add(clouds);
  for (let i = 0; i < 14; i++) {
    const c = new THREE.Group();
    const n = 3 + Math.floor(rand() * 3);
    for (let j = 0; j < n; j++) { const s = 3 + rand() * 4; const b = new THREE.Mesh(G.blob, cloudMat); b.scale.set(s * 1.4, s * 0.8, s); b.position.set(j * 4 - n * 2, rand() * 2, rand() * 3); c.add(b); }
    const a = rand() * Math.PI * 2, d = 90 + rand() * 120;
    c.position.set(Math.cos(a) * d, 45 + rand() * 30, Math.sin(a) * d); clouds.add(c);
  }
  updaters.push((dt) => { clouds.rotation.y += dt * 0.005; });

  // ---------- tanah ----------
  const groundCol = { desa: ['#6dbb4c', '#8ccf5a'], mutiara: ['#8fb86a', '#a7c77e'], hutan: ['#4f9a3e', '#6fb04a'], pantai: ['#ecd49a', '#f4e2b4'], merdeka: ['#66b84a', '#86c95a'], kapal: ['#2a86c8', '#3a96d8'], kota: ['#6cb84e', '#86c95a'], stasiun: ['#6cb84e', '#8ccf5a'], pasar: ['#74b84e', '#8ccf5a'], zoo: ['#5fae45', '#80c556'], kemah: ['#4f9a3e', '#6aae48'], candi: ['#6fae48', '#8cc65a'], taman: ['#72c450', '#94d667'] }[theme];
  const SZ = 240, SEG = 96;
  const gGeo = new THREE.PlaneGeometry(SZ, SZ, SEG, SEG); gGeo.rotateX(-Math.PI / 2);
  const pos = gGeo.attributes.position, cols = [];
  const c1 = new THREE.Color(groundCol[0]), c2 = new THREE.Color(groundCol[1]), hill = new THREE.Color(theme === 'pantai' ? '#7fb35a' : '#3f8a3a'), tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i), r = Math.hypot(x, z);
    let h = 0;
    const n = Math.sin(x * 0.11) * Math.cos(z * 0.13) + Math.sin(x * 0.05 + z * 0.07) * 0.8;
    if (r > HR) h = Math.pow((r - HR) / 10, 1.6) * (1.6 + n * 0.6) + n * 1.2;
    if (theme === 'pantai' && z < -18) h = Math.min(h, -0.4 - (-18 - z) * 0.08); // pantai melandai ke laut
    pos.setY(i, h);
    tmp.copy(c1).lerp(c2, (Math.sin(x * 0.3) * Math.sin(z * 0.27) + 1) / 2 * 0.8 + rand() * 0.2);
    if (r > HR + 2) tmp.lerp(hill, Math.min(1, (r - HR - 2) / 25));
    if (theme === 'pantai' && z > 20) tmp.lerp(new THREE.Color('#7ec25a'), Math.min(1, (z - 20) / 10));
    cols.push(tmp.r, tmp.g, tmp.b);
  }
  gGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); gGeo.computeVertexNormals();
  // tekstur halus (helai rumput / butir pasir) supaya tanah tidak polos
  const gTex = canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h);
    const sand = theme === 'pantai';
    for (let i = 0; i < 2600; i++) {
      const x = Math.random() * w, y = Math.random() * h, v = sand ? 205 + Math.random() * 50 : 170 + Math.random() * 85;
      g.fillStyle = `rgb(${v},${v},${v})`;
      if (sand) g.fillRect(x, y, 1.5, 1.5); else { g.save(); g.translate(x, y); g.rotate((Math.random() - 0.5) * 0.8); g.fillRect(0, 0, 1.4, 4 + Math.random() * 5); g.restore(); }
    }
    for (let i = 0; i < (sand ? 0 : 40); i++) { g.fillStyle = `rgba(70,110,40,0.10)`; g.beginPath(); g.arc(Math.random() * w, Math.random() * h, 8 + Math.random() * 18, 0, 6.3); g.fill(); }
  }, [60, 60]);
  const ground = new THREE.Mesh(gGeo, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, map: gTex }));
  ground.receiveShadow = true; root.add(ground);
  if (theme === 'kapal') ground.visible = false; // di kapal: dek & laut dibangun di world2

  // jalan tanah dari spawn ke tiap pos
  const pathMat = new THREE.MeshStandardMaterial({ color: { pantai: '#d9bf86', kota: '#bdb5a6', stasiun: '#bdb5a6', pasar: '#b9ab94', candi: '#9b958a', zoo: '#c9a46a', taman: '#f2c28a' }[theme] || '#c9a46a', roughness: 1, polygonOffset: true, polygonOffsetFactor: -2 });
  const hub = theme === 'hutan' ? [0, 14] : [0, 6];
  const pathSeg = (a, b, w = 2.4) => {
    const dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz); segs.push([a[0], a[1], b[0], b[1]]);
    const pg = new THREE.PlaneGeometry(w, L + w * 0.6); pg.rotateX(-Math.PI / 2);
    const p = new THREE.Mesh(pg, pathMat); p.rotation.y = Math.atan2(dx, dz);
    p.position.set((a[0] + b[0]) / 2, 0.02, (a[1] + b[1]) / 2); p.receiveShadow = true; root.add(p);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(w * 0.7, 16), pathMat); disc.rotation.x = -Math.PI / 2; disc.position.set(b[0], 0.021, b[1]); root.add(disc);
  };
  if (theme !== 'merdeka' && theme !== 'kapal' && theme !== 'mutiara') {
    pathSeg([level.spawn[0], level.spawn[2]], hub);
    level.posts.forEach(p => { if (!(theme === 'hutan' && p.pos[2] < 6)) pathSeg(hub, [p.pos[0], p.pos[2]]); });
    if (theme === 'hutan') { pathSeg(hub, [0, -2]); level.posts.forEach(p => { if (p.pos[2] < 6) pathSeg([0, -2], [p.pos[0], p.pos[2]]); }); }
  }

  // ---------- helper objek ----------
  const addRoundTree = (x, z, s = 1, tint) => {
    batch.add('trunk', G.trunk, trunkMat, tm(x, 1 * s, z, s, s, s));
    const base = new THREE.Color(tint || (theme === 'hutan' ? '#2f7d32' : '#3f9a35'));
    for (let k = 0; k < 3; k++) {
      const c = base.clone().offsetHSL((rand() - 0.5) * 0.04, 0, (rand() - 0.5) * 0.12);
      batch.add('blob', G.blob, leafMat, tm(x + (k - 1) * 0.6 * s, (2.4 + (k === 1 ? 0.7 : 0)) * s, z + (rand() - 0.5) * 0.6 * s, 1.15 * s, 1.05 * s, 1.15 * s, rand() * 3), c);
    }
    circle(x, z, 0.5 * s);
  };
  const addPine = (x, z, s = 1) => {
    batch.add('trunk', G.trunk, trunkMat, tm(x, 0.8 * s, z, s * 0.8, s * 0.8, s * 0.8));
    const c = new THREE.Color('#1f6b3a').offsetHSL((rand() - 0.5) * 0.03, 0, (rand() - 0.5) * 0.08);
    for (let k = 0; k < 3; k++) batch.add('cone', G.cone, leafMat, tm(x, (1.8 + k * 0.9) * s, z, (1.5 - k * 0.38) * s, 1 * s, (1.5 - k * 0.38) * s, rand() * 3), c);
    circle(x, z, 0.5 * s);
  };
  const palmLeafGeo = new THREE.PlaneGeometry(0.5, 2.6, 1, 6); { const p = palmLeafGeo.attributes.position; for (let i = 0; i < p.count; i++) { const y = p.getY(i) + 1.3; p.setY(i, y); p.setZ(i, -Math.pow(y / 2.6, 2) * 1.2); p.setX(i, p.getX(i) * Math.sin((y / 2.6) * Math.PI) * 1.4); } palmLeafGeo.computeVertexNormals(); }
  const palmLeafMat = new THREE.MeshStandardMaterial({ color: '#3f9a35', side: THREE.DoubleSide, roughness: 0.8 });
  const addPalm = (x, z, s = 1) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); root.add(g);
    const lean = (rand() - 0.5) * 0.3;
    for (let k = 0; k < 6; k++) { const seg = mesh(new THREE.CylinderGeometry(0.17 - k * 0.012, 0.2 - k * 0.012, 0.9, 7), mat('#8d6a45'), lean * k * k * 0.15, 0.45 + k * 0.85, 0); g.add(seg); }
    const top = new THREE.Vector3(lean * 25 * 0.15, 5.3, 0);
    for (let k = 0; k < 8; k++) { const l = new THREE.Mesh(palmLeafGeo, palmLeafMat); l.castShadow = true; l.position.copy(top); l.rotation.set(-1.0, k * Math.PI / 4, 0, 'YXZ'); g.add(l); }
    for (let k = 0; k < 3; k++) { const c = mesh(new THREE.SphereGeometry(0.16, 8, 6), mat('#5a3d1e'), top.x + Math.cos(k * 2.1) * 0.22, top.y - 0.2, Math.sin(k * 2.1) * 0.22); g.add(c); }
    circle(x, z, 0.4 * s);
  };
  const addBush = (x, z, s = 1, c = '#3b8f35') => { batch.add('bush', G.bush, leafMat, tm(x, 0.45 * s, z, s, s * 0.7, s), new THREE.Color(c).offsetHSL(0, 0, (rand() - 0.5) * 0.1)); };
  const addRock = (x, z, s = 1, c = '#8f8f88') => { batch.add('rock', G.rock, rockMat, tm(x, 0.3 * s, z, s, s * 0.7, s * 0.9, rand() * 6, rand(), 0), new THREE.Color(c).offsetHSL(0, 0, (rand() - 0.5) * 0.12)); if (s > 0.7) circle(x, z, s * 0.9); };
  const addFlowers = (cx, cz, r, n, palette = ['#ff5a5f', '#ffd23f', '#ffffff', '#c77dff', '#ff9f1c']) => {
    for (let i = 0; i < n; i++) { const a = rand() * 6.28, d = Math.sqrt(rand()) * r, x = cx + Math.cos(a) * d, z = cz + Math.sin(a) * d; batch.add('fl', G.flower, flowerMat, tm(x, 0.12, z), new THREE.Color(palette[i % palette.length])); batch.add('tuft', G.tuft, leafMat, tm(x, 0.06, z, 0.7, 0.4, 0.7), new THREE.Color('#3f8f30')); }
  };
  const addGrass = (n, r0 = 4, r1 = 56) => {
    for (let i = 0; i < n; i++) { const a = rand() * 6.28, d = r0 + rand() * (r1 - r0), x = Math.cos(a) * d, z = Math.sin(a) * d; batch.add('tuft', G.tuft, leafMat, tm(x, 0.1, z, 1.3, 0.6 + rand() * 0.5, 1.3, rand() * 3, (rand() - 0.5) * 0.5), new THREE.Color(theme === 'hutan' ? '#3c8a32' : '#4fa03a').offsetHSL(0, 0, (rand() - 0.5) * 0.15)); }
  };

  const wallTex = (col, door = true) => canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = col; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(0,0,0,.06)'; for (let y = 0; y < h; y += 10) g.fillRect(0, y, w, 1);
    g.fillStyle = '#6b4226'; g.fillRect(0, h - 12, w, 12);
    const win = (x) => { g.fillStyle = '#5a3a22'; g.fillRect(x - 3, 37, 42, 42); g.fillStyle = '#9fd3f0'; g.fillRect(x, 40, 36, 36); g.fillStyle = '#5a3a22'; g.fillRect(x + 17, 40, 3, 36); g.fillRect(x, 57, 36, 3); };
    win(20); win(200);
    if (door) { g.fillStyle = '#7a4a26'; g.fillRect(108, 46, 40, 82); g.fillStyle = '#f2c14e'; g.fillRect(140, 88, 4, 4); }
  });
  const addHouse = (x, z, ry = 0, wall = '#f3e3c3', roof = '#b5452f', w = 5, d = 4, hgt = 2.6) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; root.add(g);
    const wm = new THREE.MeshStandardMaterial({ map: wallTex(wall), roughness: 0.9 });
    const side = mat(wall, { roughness: 0.9 });
    const box = mesh(new THREE.BoxGeometry(w, hgt, d), [side, side, side, side, wm, side], 0, hgt / 2, 0); g.add(box);
    const rf = mesh(new THREE.ConeGeometry(Math.hypot(w, d) / 2 + 0.6, 2.2, 4), mat(roof, { roughness: 0.8, flatShading: true }), 0, hgt + 1.1, 0); rf.rotation.y = Math.PI / 4; rf.scale.z = d / w; g.add(rf);
    const base = mesh(new THREE.BoxGeometry(w + 0.4, 0.3, d + 0.4), mat('#9b8a78'), 0, 0.15, 0); g.add(base);
    const stp = mesh(new THREE.BoxGeometry(1.4, 0.2, 0.6), mat('#9b8a78'), 0, 0.1, d / 2 + 0.4); g.add(stp);
    const R = Math.max(w, d) / 2; circle(x, z, R * 0.95);
    if (w > d * 1.3) { const cx = Math.cos(ry), sx = Math.sin(ry); circle(x + cx * w / 3, z - sx * w / 3, d / 2 + 0.2); circle(x - cx * w / 3, z + sx * w / 3, d / 2 + 0.2); }
    return g;
  };
  const addFence = (x0, z0, x1, z1) => {
    const L = Math.hypot(x1 - x0, z1 - z0), n = Math.max(2, Math.round(L / 1.6)), wood = mat('#a77a4a');
    for (let i = 0; i <= n; i++) { const t = i / n; root.add(mesh(new THREE.BoxGeometry(0.15, 1, 0.15), wood, x0 + (x1 - x0) * t, 0.5, z0 + (z1 - z0) * t)); }
    for (const y of [0.4, 0.8]) { const r = mesh(new THREE.BoxGeometry(0.08, 0.1, L), wood, (x0 + x1) / 2, y, (z0 + z1) / 2); r.rotation.y = Math.atan2(x1 - x0, z1 - z0); root.add(r); }
    wall(x0, z0, x1, z1);
  };
  const addGapura = (x, z, text, c1 = '#e63b2e', c2 = '#ffffff') => {
    const g = new THREE.Group(); g.position.set(x, 0, z); root.add(g);
    for (const s of [-1, 1]) {
      for (let k = 0; k < 4; k++) g.add(mesh(new THREE.BoxGeometry(0.8, 1, 0.8), mat(k % 2 ? c2 : c1), s * 3.4, 0.5 + k, 0));
      circle(x + s * 3.4, z, 0.7);
    }
    const sign = textPlane(text, { w: 7.6, h: 1.3, bg: c1, border: c2, font: 'bold 54px "Baloo 2", sans-serif' }); sign.position.set(0, 4.5, 0.05); g.add(sign);
    const back = sign.clone(); back.rotation.y = Math.PI; back.position.z = -0.05; g.add(back);
  };
  const addFlagPole = (x, z, h = 7, ws = 1) => {
    root.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, h, 8), mat('#d9d9d9', { metalness: 0.6, roughness: 0.3 }), x, h / 2, z));
    root.add(mesh(new THREE.SphereGeometry(0.12, 8, 6), mat('#f2c14e', { metalness: 0.5 }), x, h + 0.05, z));
    root.add(mesh(new THREE.CylinderGeometry(0.5, 0.6, 0.3, 12), mat('#9b9b9b'), x, 0.15, z));
    circle(x, z, 0.6);
    const flag = makeFlag(1.5 * ws, 1 * ws); flag.position.set(x + 0.75 * ws, h - 0.55 * ws, z); root.add(flag);
    updaters.push((dt, t) => waveFlag(flag, t));
    return flag;
  };
  const addBunting = (a, b, h = 3.2) => {
    const n = Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.8);
    const geo = new THREE.BufferGeometry(); const v = [];
    for (let i = 0; i < n; i++) {
      const t0 = i / n, t1 = (i + 0.8) / n, tm_ = (i + 0.4) / n;
      const sag = t => h - Math.sin(t * Math.PI) * 0.6;
      const P = t => [a[0] + (b[0] - a[0]) * t, sag(t), a[1] + (b[1] - a[1]) * t];
      const p0 = P(t0), p1 = P(t1), pm = P(tm_); pm[1] -= 0.55;
      v.push(...p0, ...p1, ...pm);
    }
    geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    const colors = []; for (let i = 0; i < n; i++) { const c = new THREE.Color(i % 2 ? '#ffffff' : '#e63b2e'); for (let k = 0; k < 3; k++) colors.push(c.r, c.g, c.b); }
    geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3)); geo.computeVertexNormals();
    root.add(new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide })));
    for (const p of [a, b]) root.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, h + 0.2, 6), mat('#8a5a32'), p[0], (h + 0.2) / 2, p[1]));
  };

  // ---------- latar jauh: gunung & deretan pohon di bukit ----------
  const hAt = (x, z) => { const r = Math.hypot(x, z), n = Math.sin(x * 0.11) * Math.cos(z * 0.13) + Math.sin(x * 0.05 + z * 0.07) * 0.8; return r > HR ? Math.pow((r - HR) / 10, 1.6) * (1.6 + n * 0.6) + n * 1.2 : 0; };
  if (theme !== 'kapal') P.addMountains(root, rand, theme === 'pantai' ? a => Math.sin(a) > 0.15 : () => true, { desa: '#6f9c7e', mutiara: '#6f9c7e', hutan: '#5c8c68', pantai: '#7ea38c', merdeka: '#6f9c7e', kota: '#8aa4b0', stasiun: '#7f9c8e', pasar: '#7f9c8e', zoo: '#6f9c7e', kemah: '#4f7f66', candi: '#8a9a7e', taman: '#7fae9a' }[theme] || '#6f9c7e');
  if (theme === 'kemah') { P.addMountains(root, rand, () => true, '#5b8a70'); }
  for (let i = 0; i < (theme === 'kapal' ? 0 : 150); i++) {
    const a = rand() * 6.28, d = HR + 4 + rand() * 30, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (theme === 'pantai' && z < -10) continue;
    if (inNoGo(x, z, 2.5)) continue;
    const y = hAt(x, z) - 0.3, s = 1.3 + rand() * 1.2;
    if (theme === 'hutan' || rand() < 0.3) { const c = new THREE.Color('#1f6b3a').offsetHSL(0, 0, (rand() - 0.5) * 0.08); batch.add('trunk', G.trunk, trunkMat, tm(x, y + 0.8 * s, z, s * 0.8)); for (let k = 0; k < 3; k++) batch.add('cone', G.cone, leafMat, tm(x, y + (1.8 + k * 0.9) * s, z, (1.5 - k * 0.38) * s, s, (1.5 - k * 0.38) * s, rand() * 3), c); }
    else { batch.add('trunk', G.trunk, trunkMat, tm(x, y + s, z, s)); const c = new THREE.Color(theme === 'pantai' ? '#4f9a3e' : '#3b8f35').offsetHSL(0, 0, (rand() - 0.5) * 0.12); batch.add('blob', G.blob, leafMat, tm(x, y + 2.6 * s, z, 1.5 * s, 1.3 * s, 1.5 * s, rand() * 3), c); }
  }
  // ---------- benda-benda nyata ----------
  const placer = new P.Placer();
  const put = (prop, x, z, ry = 0, s = 1, col = 0, y = 0) => { placer.put(prop, x, z, ry, s, y); if (col) circle(x, z, col * s); };
  const scatter = (prop, n, r0, r1, col, sMin = 0.9, sMax = 1.15, ok = () => true) => {
    for (let i = 0, k = 0; i < n && k < n * 8; k++) { const a = rand() * 6.28, d = r0 + rand() * (r1 - r0), x = Math.cos(a) * d, z = Math.sin(a) * d; if (!ok(x, z) || !isFree(x, z, Math.max(col, 0.6))) continue; put(prop, x, z, rand() * 6.28, sMin + rand() * (sMax - sMin), col); i++; }
  };
  const wires = [];
  const poleChain = pts => {
    const placed = [];
    pts.forEach((pt, i) => { const nx = pts[Math.min(i + 1, pts.length - 1)], pv = pts[Math.max(i - 1, 0)]; const ry = Math.atan2(nx[0] - pv[0], nx[1] - pv[1]); put(poleProp, pt[0], pt[1], ry, 1, 0.3); placed.push([pt[0], pt[1], ry]); });
    for (let i = 0; i + 1 < placed.length; i++) for (const o of [-0.7, 0, 0.7]) {
      const [ax, az, ar] = placed[i], [bx, bz, br] = placed[i + 1];
      const A = new THREE.Vector3(ax + Math.cos(ar) * o, 6.99, az - Math.sin(ar) * o), B = new THREE.Vector3(bx + Math.cos(br) * o, 6.99, bz - Math.sin(br) * o);
      for (let k = 0; k < 10; k++) { const t0 = k / 10, t1 = (k + 1) / 10; const p0 = A.clone().lerp(B, t0), p1 = A.clone().lerp(B, t1); p0.y -= Math.sin(t0 * Math.PI) * 0.55; p1.y -= Math.sin(t1 * Math.PI) * 0.55; wires.push(p0.x, p0.y, p0.z, p1.x, p1.y, p1.z); }
    }
  };
  const poleProp = theme === 'hutan' ? null : P.powerPole();

  // ======================= TEMA =======================
  if (theme === 'desa') {
    addGapura(0, 28, 'DESA SUKAMAJU', '#2f7d32', '#f2c14e');
    // sawah
    const sawahTex = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#7fc34a'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = '#5ea838'; g.fillRect(0, y, w, 7); } g.fillStyle = 'rgba(120,180,220,.35)'; for (let y = 8; y < h; y += 16) g.fillRect(0, y, w, 3); }, [3, 3]);
    const sawahMat = new THREE.MeshStandardMaterial({ map: sawahTex, roughness: 0.9 });
    for (const [x, z] of [[-34, 2], [-34, 14], [-46, 2], [-46, 14], [-34, -10], [-46, -10]]) {
      const p = mesh(new THREE.BoxGeometry(10.5, 0.15, 10.5), sawahMat, x, 0.08, z, false); root.add(p);
      const dyke = mat('#8a6a3f');
      for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) batch.add('tuft', G.tuft, leafMat, tm(x + i * 2 + rand() * 0.4, 0.35, z + j * 2 + rand() * 0.4, 2.2, 1.6, 2.2), new THREE.Color('#9acd32').offsetHSL(0, 0, (rand() - 0.5) * 0.1));
      rect(x - 5.2, x + 5.2, z - 5.2, z + 5.2);
      root.add(mesh(new THREE.BoxGeometry(11, 0.25, 0.5), dyke, x, 0.12, z + 5.5, false));
    }
    // gubuk di sawah
    const gubuk = new THREE.Group(); gubuk.position.set(-26, 0, -8); root.add(gubuk);
    for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) gubuk.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2, 6), mat('#8a5a32'), a * 1.2, 1.1, b * 1.2));
    gubuk.add(mesh(new THREE.BoxGeometry(2.8, 0.15, 2.8), mat('#c9a46a'), 0, 0.7, 0));
    const roofG = mesh(new THREE.ConeGeometry(2.4, 1.2, 4), mat('#d9b46a', { flatShading: true }), 0, 2.7, 0); roofG.rotation.y = Math.PI / 4; gubuk.add(roofG);
    circle(-26, -8, 1.8);
    // orang-orangan sawah
    const ors = new THREE.Group(); ors.position.set(-40, 0, 8); root.add(ors);
    ors.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.2, 5), mat('#8a5a32'), 0, 1.1, 0));
    ors.add(mesh(new THREE.BoxGeometry(1.6, 0.06, 0.06), mat('#8a5a32'), 0, 1.6, 0));
    ors.add(mesh(new THREE.BoxGeometry(0.6, 0.7, 0.3), mat('#d64b3a'), 0, 1.45, 0));
    ors.add(mesh(new THREE.ConeGeometry(0.5, 0.35, 12), mat('#d9b46a'), 0, 2.35, 0));
    ors.add(mesh(new THREE.SphereGeometry(0.22, 10, 8), mat('#e8d3a8'), 0, 2.08, 0));
    // sekolah
    const sch = addHouse(28, -12, -Math.PI / 2, '#ffffff', '#c0392b', 12, 5, 3);
    const ssign = textPlane('SD SUKAMAJU', { w: 4.5, h: 0.9, bg: '#1f5fa8', border: '#ffffff' }); ssign.position.set(0, 3.5, 2.56); sch.add(ssign);
    addFlagPole(22, -4, 6.5);
    addFence(21, 0, 35, 0); addFence(21, -24, 35, -24);
    // rumah-rumah
    addHouse(-14, -18, 0.3, '#f6e7c8', '#b5452f'); addHouse(14, 18, Math.PI, '#e9f1d8', '#2f6f9e'); addHouse(-16, 26, Math.PI * 0.85, '#f8dcc8', '#8e3b2f');
    addHouse(16, 30, Math.PI, '#f3e3c3', '#556b2f'); addHouse(36, 14, -Math.PI / 2, '#fbe5b6', '#b5452f'); addHouse(-12, 40, Math.PI, '#e6e1f3', '#7b3fa0');
    // rumah joglo kakek
    const jg = new THREE.Group(); jg.position.set(-4, 0, -33); root.add(jg);
    jg.add(mesh(new THREE.BoxGeometry(9, 0.5, 7), mat('#a7967f'), 0, 0.25, 0));
    for (const [a, b] of [[-3.8, -2.8], [3.8, -2.8], [-3.8, 2.8], [3.8, 2.8], [-1.4, -1.2], [1.4, -1.2], [-1.4, 1.2], [1.4, 1.2]]) jg.add(mesh(new THREE.CylinderGeometry(0.16, 0.16, 3, 8), mat('#6b4226'), a, 2, b));
    const j1 = mesh(new THREE.ConeGeometry(6.4, 1.2, 4, 1, true), mat('#7a3a24', { flatShading: true, side: THREE.DoubleSide }), 0, 3.9, 0); j1.rotation.y = Math.PI / 4; j1.scale.z = 0.8; jg.add(j1);
    const j2 = mesh(new THREE.ConeGeometry(2.8, 2.6, 4), mat('#8e432a', { flatShading: true }), 0, 5.6, 0); j2.rotation.y = Math.PI / 4; j2.scale.z = 0.8; jg.add(j2);
    jg.add(mesh(new THREE.BoxGeometry(5, 2.6, 3.6), mat('#c9a46a'), 0, 1.8, -0.6));
    circle(-4, -33, 4.8); circle(-7, -33, 3.5); circle(-1, -33, 3.5);
    // sumur & lumbung
    root.add(mesh(new THREE.CylinderGeometry(0.9, 0.9, 0.9, 14, 1, true), mat('#8f8f88', { side: THREE.DoubleSide }), 8, 0.45, -24)); circle(8, -24, 1.1);
    // gedung KOPDES (Koperasi Desa Merah Putih), menghadap jalan desa
    { const kd = addHouse(-18, 16, Math.PI / 2, '#fdfdfb', '#c62828', 8, 5, 3.2);
      const s1 = textPlane('KOPDES MERAH PUTIH', { w: 5.8, h: 0.8, bg: '#c62828', border: '#ffffff', font: 'bold 40px "Baloo 2", sans-serif' }); s1.position.set(0, 2.75, 2.57); kd.add(s1);
      const s2 = textPlane('Koperasi Desa Sukamaju', { w: 3.4, h: 0.42, bg: '#ffffff', fg: '#c62828', border: '#c62828', font: 'bold 38px "Baloo 2", sans-serif' }); s2.position.set(0, 2.12, 2.6); kd.add(s2);
      // kanopi merah-putih
      for (let i = 0; i < 8; i++) { const a = mesh(new THREE.BoxGeometry(0.75, 0.06, 1.3), mat(i % 2 ? '#ffffff' : '#d32f2f'), -2.62 + i * 0.75, 1.78, 3.05, false); a.rotation.x = 0.32; kd.add(a); }
      for (const x of [-3, 3]) kd.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.6, 6), mat('#9e9e9e'), x, 0.8, 3.6));
      // karung beras, tabung gas hijau, peti telur di teras
      const sack = mat('#f1ead8'), gas = mat('#2e9d4a'), egg = mat('#f3d9b1'), crate = mat('#b07a45');
      for (let i = 0; i < 5; i++) { const sk = mesh(new THREE.CapsuleGeometry(0.26, 0.4, 4, 8), sack, -2.4 + (i % 3) * 0.55, 0.42 + Math.floor(i / 3) * 0.42, 3.5 + Math.floor(i / 3) * 0.1); sk.rotation.z = Math.PI / 2; kd.add(sk); }
      for (let i = 0; i < 4; i++) { kd.add(mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.42, 10), gas, 1.4 + (i % 2) * 0.4, 0.21, 3.35 + Math.floor(i / 2) * 0.4)); kd.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 6), mat('#c62828'), 1.4 + (i % 2) * 0.4, 0.48, 3.35 + Math.floor(i / 2) * 0.4)); }
      for (let i = 0; i < 2; i++) { kd.add(mesh(new THREE.BoxGeometry(0.6, 0.35, 0.45), crate, 2.6, 0.18 + i * 0.36, 3.5)); for (let e = 0; e < 6; e++) kd.add(mesh(new THREE.SphereGeometry(0.06, 6, 5), egg, 2.42 + (e % 3) * 0.18, 0.38 + i * 0.36, 3.4 + Math.floor(e / 3) * 0.18)); }
      rect(-15.6, -13.9, 13, 19); keep.push([-12, 16, 3.5]);
      acts.push({ type: 'kopdes', x: -12.6, z: 16, r: 2.3, label: '🛒 Belanja di Kopdes', face: -Math.PI / 2 });
      const st = textPlane('SEMBAKO\nMURAH', { w: 1.1, h: 0.8, bg: '#ffd23f', fg: '#c62828', border: '#c62828', font: 'bold 52px "Baloo 2", sans-serif' }); st.position.set(-13.3, 0.75, 20.6); st.rotation.y = Math.PI / 2; root.add(st); circle(-13.3, 20.6, 0.4);
      addFlagPole(-13.4, 11.4, 5.5);
      const kp = buildCharacter(NPCS.pedagang2); kp.root.position.set(-14.6, 0, 16); kp.root.rotation.y = Math.PI / 2; root.add(kp.root); circle(-14.6, 16, 0.45); updaters.push(dt => kp.update(dt, 0));
    }
    // pohon kelapa & pohon bulat
    for (let i = 0; i < 60; i++) { const a = rand() * 6.28, d = 22 + rand() * 34, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 2)) (rand() < 0.35 ? addPalm(x, z, 0.9 + rand() * 0.3) : addRoundTree(x, z, 0.9 + rand() * 0.6)); }
    for (let i = 0; i < 25; i++) { const a = rand() * 6.28, d = 8 + rand() * 40, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 1)) addBush(x, z, 0.5 + rand() * 0.5); }
    addFlowers(4, 22, 3, 30); addFlowers(-10, -10, 3, 25); addFlowers(10, -18, 2.5, 20);
    addGrass(500);
    // benda sehari-hari di desa
    poleChain([[-5.5, 46], [-5.5, 36], [-5.5, 26], [-5.5, 17], [-4.6, 10]]); poleChain([[-4.6, 10], [-12, 10.4]]); poleChain([[-4.6, 10], [4.5, 1.2], [11, -2.6]]);
    put(P.warung(P.signMat('WARUNG BU SITI', '#c62828')), 8.5, 13, -Math.PI / 2, 1, 2);
    addVehicle('motor', 6.2, 15.6, 0.4, { color: '#c62828' }); addVehicle('motor', -9, 34, 2.4, { color: '#1f4e8c' }); addVehicle('motor', 11.5, 20.5, -0.8, { color: '#1f4e8c' });
    const bike = P.bicycle('#2e86c1'), bike2 = P.bicycle('#e6a400');
    put(bike, 20.8, -8.4, 0, 1, 0.4); put(bike2, 20.8, -10.4, 0, 1, 0.4); put(bike, -8.6, -16, 1.2, 1, 0.4);
    const jem = P.jemuran(); put(jem, -14.5, -12.2, 0.3, 1, 0.3); put(jem, 21, 26.5, -0.4, 1, 0.3);
    addPet('kerbau', -26.5, 4, -1.4); addPet('kerbau', -25, 12, -1.9, { scale: 0.95 }); addPet('kerbau', -29, 20, 2.6); circle(-29, 20, 1.2);
    addPet('kambing', 30, 20, 1.4, { wander: 1.2 }); addBike(4, 19, 0.4, '#e63b2e'); addBike(-10, -4, 2.2, '#2e86c1');
    const gt = P.gentong(); put(gt, -10.5, -14.6, 0.2, 1, 0.7); put(gt, 11.2, 21.8, 2, 1, 0.7); put(gt, 39, 11.5, 1, 1, 0.7);
    put(P.kayuBakar(), 2.6, -29.5, 0.4, 1, 0.8); put(P.kayuBakar(), -17.5, 28, 1.2, 1, 0.8);
    scatter(P.banana(), 16, 10, 48, 0.4, 0.85, 1.2);
    scatter(P.bamboo(), 6, 26, 52, 0.9, 0.9, 1.2, (x, z) => !(x < -27 && x > -53 && z > -17 && z < 21));

    // ayam berkeliaran
    for (let i = 0; i < 4; i++) addPet('ayam', -6 + i * 3, 10 + rand() * 4, 0, { wander: 2 });
  }

  if (theme === 'hutan') {
    // sungai
    const RZ0 = 4, RZ1 = 9;
    // air sungai di atas permukaan tanah, dengan tekstur arus yang bergerak
    const flowTex = canvasTex(256, 64, (g, w, h) => {
      g.fillStyle = '#2f93cf'; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 70; i++) { g.fillStyle = `rgba(255,255,255,${0.12 + Math.random() * 0.25})`; g.fillRect(Math.random() * w, Math.random() * h, 12 + Math.random() * 40, 1.5); }
      for (let i = 0; i < 30; i++) { g.fillStyle = 'rgba(20,90,140,.25)'; g.fillRect(Math.random() * w, Math.random() * h, 30 + Math.random() * 50, 3); }
    }, [14, 1]);
    const waterMat = new THREE.MeshStandardMaterial({ map: flowTex, color: '#ffffff', roughness: 0.12, metalness: 0.1, transparent: true, opacity: 0.93, polygonOffset: true, polygonOffsetFactor: -4 });
    const river = new THREE.Mesh(new THREE.PlaneGeometry(130, RZ1 - RZ0, 60, 4), waterMat); river.rotation.x = -Math.PI / 2; river.position.set(0, 0.1, (RZ0 + RZ1) / 2); river.receiveShadow = true; root.add(river);
    const bankMat = new THREE.MeshStandardMaterial({ color: '#7a6244', roughness: 1, polygonOffset: true, polygonOffsetFactor: -3 });
    for (const z of [RZ0 - 0.35, RZ1 + 0.35]) { const bk = new THREE.Mesh(new THREE.PlaneGeometry(130, 1.1), bankMat); bk.rotation.x = -Math.PI / 2; bk.position.set(0, 0.05, z); bk.receiveShadow = true; root.add(bk); }
    const rp = river.geometry.attributes.position;
    updaters.push((dt, t) => { flowTex.offset.x -= dt * 0.12; for (let i = 0; i < rp.count; i++) rp.setZ(i, Math.sin(rp.getX(i) * 0.6 + t * 3) * 0.03); rp.needsUpdate = true; });
    rect(-70, -2.2, RZ0 - 0.3, RZ1 + 0.3); rect(2.2, 70, RZ0 - 0.3, RZ1 + 0.3);
    for (let x = -56; x < 56; x += 2.5) { if (Math.abs(x) > 4) { addRock(x + rand(), RZ0 - 0.4, 0.4 + rand() * 0.3, '#7d7a70'); addRock(x + rand(), RZ1 + 0.4, 0.4 + rand() * 0.3, '#7d7a70'); } }
    // jembatan kayu
    // lengkung jembatan: tinggi papan bh(dz), ujungnya menyentuh tanah di kedua tepi
    const BZ = (RZ0 + RZ1) / 2, BS = 3.5, BW = 1.75;
    const bh = dz => Math.abs(dz) >= BS ? 0 : 0.6 * Math.cos(dz / BS * Math.PI / 2);
    groundFns.push((x, z) => (Math.abs(x) < BW + 0.3 && Math.abs(z - BZ) < BS) ? bh(z - BZ) + 0.04 : 0);
    const br = new THREE.Group(); br.position.set(0, 0, BZ); root.add(br);
    for (let i = -7; i <= 7; i++) {
      const dz = i * 0.48, slope = (bh(dz + 0.05) - bh(dz - 0.05)) / 0.1;
      const pl = mesh(new THREE.BoxGeometry(BW * 2 + 0.3, 0.12, 0.5), mat(i % 2 ? '#a0703f' : '#8f6236'), 0, bh(dz) - 0.04, dz); pl.rotation.x = -Math.atan(slope); br.add(pl);
    }
    for (const sx of [-1, 1]) {
      const pts = [];
      for (let i = -6; i <= 6; i += 2) { const dz = i * 0.5; br.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.95, 6), mat('#6b4226'), sx * (BW + 0.15), bh(dz) + 0.45, dz)); pts.push(new THREE.Vector3(sx * (BW + 0.15), bh(dz) + 0.92, dz)); }
      br.add(mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.05, 6), mat('#6b4226')));
      rect(sx < 0 ? -BW - 0.6 : BW, sx < 0 ? -BW : BW + 0.6, BZ - BS + 0.6, BZ + BS - 0.6); // pagar = pembatas
    }
    // air terjun (barat)
    const cliff = mesh(new THREE.BoxGeometry(10, 9, 10), mat('#6f6a5e', { flatShading: true }), -62, 4, 6.5); root.add(cliff);
    const fallTex = canvasTex(64, 256, (g, w, h) => { for (let y = 0; y < h; y += 2) { g.fillStyle = `rgba(${200 + Math.random() * 55},${230 + Math.random() * 25},255,${0.6 + Math.random() * 0.4})`; g.fillRect(0, y, w, 2); } for (let i = 0; i < 40; i++) { g.fillStyle = 'rgba(255,255,255,.9)'; g.fillRect(Math.random() * w, Math.random() * h, 2, 10 + Math.random() * 20); } }, [1, 2]);
    const fall = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 9), new THREE.MeshStandardMaterial({ map: fallTex, transparent: true, emissive: '#ffffff', emissiveIntensity: 0.25 }));
    fall.position.set(-56.9, 4.5, 6.5); fall.rotation.y = Math.PI / 2; root.add(fall);
    updaters.push((dt) => { fallTex.offset.y += dt * 1.5; });
    // pohon rapat
    for (let i = 0; i < 170; i++) { const a = rand() * 6.28, d = 10 + rand() * 48, x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > RZ0 - 2.5 && z < RZ1 + 2.5) continue; if (isFree(x, z, 2.2)) (rand() < 0.45 ? addPine(x, z, 1 + rand() * 0.7) : addRoundTree(x, z, 1 + rand() * 0.7, rand() < 0.5 ? '#2f7d32' : '#3b8a2e')); }
    for (let i = 0; i < 60; i++) { const a = rand() * 6.28, d = 5 + rand() * 50, x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > RZ0 - 1.5 && z < RZ1 + 1.5) continue; if (isFree(x, z, 1)) (rand() < 0.6 ? addBush(x, z, 0.5 + rand() * 0.6, '#2f7d32') : addRock(x, z, 0.3 + rand() * 0.6)); }
    // jamur & batang kayu
    for (let i = 0; i < 18; i++) { const a = rand() * 6.28, d = 6 + rand() * 40, x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > RZ0 - 1 && z < RZ1 + 1) continue; if (!isFree(x, z, 0.6)) continue; root.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.25, 6), mat('#f3ead8'), x, 0.12, z)); root.add(mesh(new THREE.SphereGeometry(0.2, 10, 6, 0, 6.3, 0, 1.6), mat('#d63a2f'), x, 0.22, z)); }
    for (const [x, z, r] of [[-20, -8, 0.6], [24, -14, 1.2], [-30, 22, 2]]) { const lg = mesh(new THREE.CylinderGeometry(0.35, 0.4, 4, 10), mat('#6b4a2a'), x, 0.35, z); lg.rotation.z = Math.PI / 2; lg.rotation.y = r; root.add(lg); circle(x, z, 1.2); }
    // pagar labirin dekoratif dekat relawan
    for (let i = 0; i < 5; i++) { const h = mesh(new THREE.BoxGeometry(i % 2 ? 4 : 1, 1.4, i % 2 ? 1 : 4), mat('#2e6b2a'), 14 + (i % 3) * 3, 0.7, -26 + Math.floor(i / 2) * 3); root.add(h); const hw = i % 2 ? 2 : 0.5, hd = i % 2 ? 0.5 : 2; rect(h.position.x - hw, h.position.x + hw, h.position.z - hd, h.position.z + hd); }
    const sg = textPlane('JAGA KEBERSIHAN\nHUTAN KITA', { w: 3, h: 1.4, bg: '#2e6b2a', border: '#f2c14e', font: 'bold 48px "Baloo 2", sans-serif' }); sg.position.set(3, 1.6, -15); root.add(sg); root.add(mesh(new THREE.BoxGeometry(0.15, 1.6, 0.15), mat('#6b4226'), 3, 0.8, -15.1)); circle(3, -15, 0.4);
    addFlowers(10, 20, 3, 20, ['#ffffff', '#ffd23f', '#c77dff']); addFlowers(-8, -10, 3, 20);
    addGrass(700);
    // tumbuhan hutan tropis
    const offRiver = (x, z) => z < RZ0 - 2.5 || z > RZ1 + 2.5;
    scatter(P.bigTree(), 7, 16, 48, 1.3, 0.85, 1.15, offRiver);
    scatter(P.fern(), 55, 5, 52, 0, 0.8, 1.4, offRiver);
    scatter(P.stump(), 7, 8, 45, 0.6, 0.9, 1.2, offRiver);
    scatter(P.mossRock(), 9, 8, 50, 1.1, 0.7, 1.2, offRiver);
    put(P.rafflesia(), 11, -4, 0.3, 1.1, 0.8);
    { const sg = textPlane('BUNGA RAFFLESIA\nbunga terbesar di dunia', { w: 2.6, h: 1.1, bg: '#7a3a24', border: '#f2c14e', font: 'bold 44px "Baloo 2", sans-serif' }); sg.position.set(12.6, 1.3, -3.2); sg.rotation.y = -0.5; root.add(sg); root.add(mesh(new THREE.BoxGeometry(0.12, 1.3, 0.12), mat('#6b4226'), 12.6, 0.65, -3.25)); }
    { const sg = textPlane('◀ AIR TERJUN', { w: 2.2, h: 0.6, bg: '#6b4226', border: '#f2c14e', font: 'bold 52px "Baloo 2", sans-serif' }); sg.position.set(-4, 1.7, 12); root.add(sg); root.add(mesh(new THREE.BoxGeometry(0.12, 1.7, 0.12), mat('#6b4226'), -4, 0.85, 11.95)); circle(-4, 12, 0.3); }

    // kupu-kupu
    for (let i = 0; i < 6; i++) {
      const bf = makeButterfly(['#ff9f1c', '#c77dff', '#4cc9f0', '#ffd23f'][i % 4]); root.add(bf);
      const ph = rand() * 6, cx = (rand() - 0.5) * 30, cz = 14 + (rand() - 0.5) * 16;
      updaters.push((dt, t) => { const a = t * 0.6 + ph; bf.position.set(cx + Math.cos(a) * 3, 1.2 + Math.sin(t * 2 + ph) * 0.4, cz + Math.sin(a * 1.3) * 3); bf.rotation.y = -a; bf.children[0].rotation.y = Math.sin(t * 20) * 0.9; bf.children[1].rotation.y = -Math.sin(t * 20) * 0.9; });
    }
  }

  if (theme === 'hutan') { addPet('rusa', -18, 26, 0.6, { wander: 1.5 }); addPet('rusa', 22, -8, -1, { wander: 1.5 }); addBike(5, 24, 0.5, '#2fa36a'); addBike(-6, -6, 2.4, '#e6a400'); }
  if (theme === 'pantai') { addPet('kucing', -25, 6, 2, { color: '#f29a3a' }); addPet('kucing', -13, 9, -0.6, { color: '#ffffff' }); addBike(6, 20, 0.3, '#2e86c1'); addBike(-14, -8, 2, '#e63b2e'); }
  if (theme === 'kapal') { addPet('kucing', -9, -19, 0.8, { color: '#f29a3a' }); addPet('kucing', 9, 21, -2.2, { color: '#ffffff' }); addBike(5, 20, 0.4, '#e63b2e'); addBike(-10, -24, 1.4, '#ffffff'); }

  if (theme === 'pantai') {
    // laut
    const seaGeo = new THREE.PlaneGeometry(300, 140, 90, 40); seaGeo.rotateX(-Math.PI / 2);
    const sea = new THREE.Mesh(seaGeo, new THREE.MeshStandardMaterial({ color: '#1f8fd1', roughness: 0.2, metalness: 0.15, transparent: true, opacity: 0.9, flatShading: true }));
    sea.position.set(0, -0.35, -90); root.add(sea);
    const sp = seaGeo.attributes.position;
    updaters.push((dt, t) => { for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), z = sp.getZ(i); sp.setY(i, Math.sin(x * 0.15 + t * 1.2) * 0.18 + Math.cos(z * 0.2 + t) * 0.18); } sp.needsUpdate = true; seaGeo.computeVertexNormals(); });
    const foam = new THREE.Mesh(new THREE.PlaneGeometry(300, 1.2), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.7 }));
    foam.rotation.x = -Math.PI / 2; foam.position.set(0, -0.12, -20.5); root.add(foam);
    updaters.push((dt, t) => { foam.position.z = -20.5 + Math.sin(t * 0.8) * 0.8; foam.material.opacity = 0.5 + Math.sin(t * 0.8) * 0.25; });
    // dermaga kayu (bisa dilewati)
    const PX0 = -9.4, PX1 = -6.6, PZ = -36;
    rect(-200, PX0, -200, -19.5); rect(PX1, 200, -200, -19.5); rect(PX0, PX1, -200, PZ);
    { const plank = [mat('#a0703f'), mat('#8f6236')], post = mat('#6b4a2a'), rail = mat('#6b4226'), cx = (PX0 + PX1) / 2;
      put(P.makeProp(add => {
        for (let z = -16.5, i = 0; z > PZ - 0.2; z -= 0.5, i++) add(new THREE.BoxGeometry(PX1 - PX0 + 0.4, 0.1, 0.44), plank[i % 2], [cx, -0.02, z]);
        for (let z = -17; z > PZ - 0.5; z -= 2.5) for (const x of [PX0 - 0.1, PX1 + 0.1]) { add(new THREE.CylinderGeometry(0.13, 0.13, 2.6, 7), post, [x, -0.9, z]); add(new THREE.BoxGeometry(0.08, 0.8, 0.08), rail, [x, 0.38, z]); }
        for (const x of [PX0 - 0.1, PX1 + 0.1]) add(new THREE.BoxGeometry(0.08, 0.08, -PZ - 17), rail, [x, 0.75, (PZ - 17) / 2]);
        add(new THREE.CylinderGeometry(0.16, 0.2, 0.5, 8), mat('#444'), [PX0 + 0.3, 0.25, PZ + 0.4]);
      }), 0, 0); }
    // mercusuar
    const lh = new THREE.Group(); lh.position.set(34, 0, -15); root.add(lh);
    for (let k = 0; k < 6; k++) lh.add(mesh(new THREE.CylinderGeometry(1.3 - k * 0.12, 1.42 - k * 0.12, 1.6, 16), mat(k % 2 ? '#ffffff' : '#d63a2f'), 0, 0.8 + k * 1.6, 0));
    lh.add(mesh(new THREE.CylinderGeometry(0.75, 0.75, 1, 12), mat('#fff6b0', { emissive: '#ffe066', emissiveIntensity: 0.8 }), 0, 10.1, 0));
    lh.add(mesh(new THREE.ConeGeometry(1.0, 1.2, 12), mat('#2b2b2b'), 0, 11.2, 0));
    circle(34, -15, 1.8);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(1.5, 14, 12, 1, true), new THREE.MeshBasicMaterial({ color: '#fff6b0', transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
    beam.rotation.z = Math.PI / 2; beam.position.set(7, 0, 0); const beamPivot = new THREE.Group(); beamPivot.position.set(34, 10.1, -15); beamPivot.add(beam); root.add(beamPivot);
    updaters.push((dt) => { beamPivot.rotation.y += dt * 0.8; });
    // pondok sejarah (pemandu)
    const pd = addHouse(24, 6, -Math.PI / 2, '#f6e7c8', '#2e86c1', 6, 4.5, 2.8);
    const pdSign = textPlane('PONDOK SEJARAH', { w: 4, h: 0.8, bg: '#2e86c1', border: '#ffffff' }); pdSign.position.set(0, 3.3, 2.31); pd.add(pdSign);
    // tenda pramuka
    const tent = mesh(new THREE.ConeGeometry(2.4, 2.4, 4), mat('#7a8f3a', { flatShading: true }), 6, 1.2, -16); tent.rotation.y = Math.PI / 4; root.add(tent); circle(6, -16, 1.9);
    addFlagPole(-4, -16, 5, 0.8);
    // perahu
    for (const [x, z, r, c] of [[-28, -14, 0.4, '#d63a2f'], [-14, -17, -0.2, '#2e86c1'], [12, -40, 0.1, '#f2c14e'], [-40, -50, 0.5, '#2fa36a']]) {
      const b = makeBoat(c); b.position.set(x, z < -19 ? -0.2 : 0.2, z); b.rotation.y = r; root.add(b);
      if (z < -19) { const ph = rand() * 6; updaters.push((dt, t) => { b.position.y = -0.2 + Math.sin(t * 1.4 + ph) * 0.12; b.rotation.z = Math.sin(t + ph) * 0.06; }); } else circle(x, z, 2.2);
    }
    // payung & kursi
    for (const [x, z, c] of [[-8, 4, '#e63b2e'], [8, -6, '#f2c14e'], [-30, 6, '#2e86c1'], [28, -4, '#2fa36a']]) {
      root.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.6, 6), mat('#eeeeee'), x, 1.3, z));
      const u = mesh(new THREE.ConeGeometry(1.6, 0.6, 8), mat(c, { flatShading: true }), x, 2.6, z); root.add(u); circle(x, z, 0.5);
      root.add(mesh(new THREE.BoxGeometry(0.8, 0.1, 1.8), mat('#ffffff'), x + 1, 0.3, z + 0.5));
    }
    // bintang laut & kerang
    for (let i = 0; i < 20; i++) { const x = (rand() - 0.5) * 80, z = -18 + rand() * 12; if (!isFree(x, z, 0.5)) continue; const st = mesh(new THREE.CylinderGeometry(0.25, 0.25, 0.05, 5), mat(rand() < 0.5 ? '#ff7f50' : '#ffd1dc'), x, 0.03, z, false); st.rotation.y = rand() * 3; root.add(st); }
    for (let i = 0; i < 45; i++) { const a = rand() * 6.28, d = 14 + rand() * 42, x = Math.cos(a) * d, z = Math.sin(a) * d; if (z < -12) continue; if (isFree(x, z, 2)) addPalm(x, z, 0.9 + rand() * 0.4); }
    for (let i = 0; i < 20; i++) { const x = (rand() - 0.5) * 100, z = -20 - rand() * 4; addRock(x, z, 0.4 + rand() * 0.7, '#6f6a5e'); }
    for (let i = 0; i < 20; i++) { const a = rand() * 6.28, d = 20 + rand() * 30, x = Math.cos(a) * d, z = Math.abs(Math.sin(a) * d); if (isFree(x, z, 1)) addBush(x, z, 0.5 + rand() * 0.4, '#4f9a3e'); }
    addGapura(0, 30, 'PANTAI NUSA INDAH', '#2e86c1', '#ffffff');
    // kehidupan nelayan
    const jk = P.jukung('#2e86c1'), jk2 = P.jukung('#e63b2e'), jk3 = P.jukung('#2fa36a');
    put(jk, -34, -13, 0.35, 1, 1.4); put(jk2, 13, -15.5, -0.25, 1, 1.4); put(jk3, 24, -16.5, 0.2, 1, 1.4);
    put(jk2, 22, -32, 1.2, 1, 0, -0.35); put(jk, -24, -38, -0.6, 1, 0, -0.35); put(jk3, -4, -46, 0.4, 1, 0, -0.35);
    const rk = P.rakIkan(); put(rk, -28, 2, 0.2, 1, 1.6); put(rk, -33, -3, -0.3, 1, 1.6);
    put(P.kelapaStand(P.signMat('ES KELAPA MUDA', '#2fa36a')), -10, 12, 0, 1, 1.6);
    put(P.pelampung(), -11.6, -15.5, 0.5, 1, 0.8);
    scatter(P.driftwood(), 7, 14, 50, 0, 0.8, 1.2, (x, z) => z < -12 && z > -19);
    // kepiting
    for (let i = 0; i < 6; i++) {
      const cr = new THREE.Group(); cr.add(mesh(new THREE.SphereGeometry(0.16, 10, 6), mat('#e0482a'), 0, 0.1, 0)); cr.children[0].scale.set(1.3, 0.55, 1);
      for (const s of [-1, 1]) { cr.add(mesh(new THREE.SphereGeometry(0.07, 6, 5), mat('#e0482a'), s * 0.24, 0.12, 0.1)); for (let k = 0; k < 3; k++) { const l = mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.18, 4), mat('#c23a20'), s * 0.2, 0.05, -0.08 + k * 0.08); l.rotation.z = s * 1.1; cr.add(l); } }
      for (const s of [-1, 1]) cr.add(mesh(new THREE.SphereGeometry(0.025, 5, 4), mat('#111'), s * 0.06, 0.2, 0.12));
      const cx = (rand() - 0.5) * 70, cz = -16 - rand() * 3, ph = rand() * 6; root.add(cr);
      updaters.push((dt, t) => { const w = Math.sin(t * 0.7 + ph); cr.position.set(cx + w * 2, 0, cz); cr.position.y = Math.abs(Math.sin(t * 9 + ph)) * 0.02; });
    }
    // burung camar
    for (let i = 0; i < 5; i++) {
      const gull = makeGull(); root.add(gull); const ph = rand() * 6, R = 10 + rand() * 15;
      updaters.push((dt, t) => { const a = t * 0.3 + ph; gull.position.set(Math.cos(a) * R, 9 + Math.sin(t + ph) * 1.5, -24 + Math.sin(a) * R * 0.6); gull.rotation.y = -a; gull.children[0].rotation.z = Math.sin(t * 6 + ph) * 0.5; gull.children[1].rotation.z = -Math.sin(t * 6 + ph) * 0.5; });
    }
  }

  if (theme === 'kapal') {
    // lomba 17-an di dek kapal pesiar (dek, pagar, kolam & area bermain dibangun di world2: kapal)
    const emblem = mesh(new THREE.CircleGeometry(5.2, 40), new THREE.MeshStandardMaterial({ map: canvasTex(512, 512, (g, w, h) => {
      g.fillStyle = '#c99a62'; g.fillRect(0, 0, w, h);
      g.lineWidth = 26; g.strokeStyle = '#e63b2e'; g.beginPath(); g.arc(w / 2, h / 2, 230, 0, 6.3); g.stroke();
      g.lineWidth = 14; g.strokeStyle = '#ffffff'; g.beginPath(); g.arc(w / 2, h / 2, 205, 0, 6.3); g.stroke();
      g.fillStyle = '#e63b2e'; g.font = 'bold 120px "Baloo 2", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('HUT RI', w / 2, h / 2 + 95);
      g.font = 'bold 150px "Baloo 2", sans-serif'; g.fillText('81', w / 2, h / 2 - 70);
    }), roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -2 }), 0, 0.015, 3.2, false);
    emblem.rotation.set(-Math.PI / 2, 0, Math.PI); emblem.receiveShadow = true; root.add(emblem);
    addGapura(0, 30, 'DIRGAHAYU RI', '#e63b2e', '#ffffff');
    // tiang bendera utama (dipakai upacara)
    const bigFlag = addFlagPole(0, -2, 10, 1.6);
    // jalur balap karung
    for (let i = 0; i < 4; i++) { const ln = mesh(new THREE.PlaneGeometry(0.15, 16), mat('#ffffff'), -24 + i * 2, 0.03, 0, false); ln.rotation.x = -Math.PI / 2; root.add(ln); }
    for (let i = 0; i < 3; i++) { const sack = mesh(new THREE.CylinderGeometry(0.35, 0.45, 0.8, 10), mat('#c9a46a'), -23 + i * 2, 0.4, -7); root.add(sack); circle(sack.position.x, sack.position.z, 0.5); }
    // tiang kerupuk
    const kr = new THREE.Group(); kr.position.set(24, 0, 10); root.add(kr);
    for (const s of [-1, 1]) kr.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.6, 6), mat('#8a5a32'), s * 3, 1.3, 0));
    { const bar = mesh(new THREE.CylinderGeometry(0.04, 0.04, 6, 6), mat('#8a5a32'), 0, 2.5, 0); bar.rotation.z = Math.PI / 2; kr.add(bar); }
    for (let i = -2; i <= 2; i++) { const k = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 14), mat('#f4e6b8'), i * 1.2, 1.8, 0); k.rotation.x = Math.PI / 2; kr.add(k); kr.add(mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.45, 3), mat('#ffffff'), i * 1.2, 2.25, 0)); }
    circle(21, 10, 0.4); circle(27, 10, 0.4);
    // tiang panjat pinang
    const pn = new THREE.Group(); pn.position.set(7, 0, -24); root.add(pn);
    pn.add(mesh(new THREE.CylinderGeometry(0.16, 0.22, 9, 10), mat('#5a3d22', { roughness: 0.3, metalness: 0.2 }), 0, 4.5, 0));
    const ring = mesh(new THREE.TorusGeometry(1.2, 0.08, 6, 20), mat('#8a5a32'), 0, 8.8, 0); ring.rotation.x = Math.PI / 2; pn.add(ring);
    const prizeCols = ['#e63b2e', '#2e86c1', '#f2c14e', '#2fa36a', '#c77dff', '#ff9f1c'];
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; const pz = mesh(new THREE.BoxGeometry(0.4, 0.4, 0.4), mat(prizeCols[i]), Math.cos(a) * 1.2, 8.3, Math.sin(a) * 1.2); pn.add(pz); }
    updaters.push((dt, t) => { ring.parent.children.slice(2).forEach((c, i) => c.rotation.y = t + i); });
    circle(7, -24, 0.6);
    // panggung di haluan
    const stg = new THREE.Group(); stg.position.set(0, 0, -36); root.add(stg);
    stg.add(mesh(new THREE.BoxGeometry(14, 1, 6), mat('#7a4a2a'), 0, 0.5, 0));
    stg.add(mesh(new THREE.BoxGeometry(14, 4, 0.3), mat('#e63b2e'), 0, 3, -2.9));
    const banner = textPlane('HUT KE-81\nREPUBLIK INDONESIA', { w: 8, h: 2.2, bg: '#ffffff', fg: '#e63b2e', border: '#e63b2e', font: 'bold 56px "Baloo 2", sans-serif' }); banner.position.set(0, 3.2, -2.7); stg.add(banner);
    for (const s of [-1, 1]) stg.add(mesh(new THREE.BoxGeometry(0.3, 5, 0.3), mat('#f2c14e', { metalness: 0.5, roughness: 0.3 }), s * 7, 2.5, 3));
    stg.add(mesh(new THREE.BoxGeometry(14.3, 0.4, 0.3), mat('#e63b2e'), 0, 5, 3));
    rect(-7.2, 7.2, -39.2, -32.8);
    // kabana (tenda tamu) di tepi dek
    for (const [x, z] of [[-27, -14], [27, -14]]) {
      const t = new THREE.Group(); t.position.set(x, 0, z); root.add(t);
      for (const [a, b] of [[-2.5, -2], [2.5, -2], [-2.5, 2], [2.5, 2]]) t.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.8, 6), mat('#f2c14e', { metalness: 0.5, roughness: 0.3 }), a, 1.4, b));
      const rf = mesh(new THREE.ConeGeometry(4, 1.4, 4), mat('#ffffff', { flatShading: true }), 0, 3.4, 0); rf.rotation.y = Math.PI / 4; rf.scale.z = 0.8; t.add(rf);
      for (let i = 0; i < 6; i++) t.add(mesh(new THREE.BoxGeometry(0.5, 0.5, 0.5), mat('#e63b2e'), -1.8 + (i % 3) * 1.8, 0.25, i < 3 ? -0.8 : 0.8));
      circle(x, z, 3);
    }
    // umbul-umbul merah putih di sepanjang pagar
    { let k = 0; for (const [x, z] of [[-29.5, -6], [-28.5, -24], [29.5, 30], [29.5, -3], [28.5, -24], [-16, -45], [16, -45]]) { if (!isFree(x, z, 0.5)) continue; const ub = makeUmbul(); ub.position.set(x, 0, z); root.add(ub); circle(x, z, 0.4); const ph = k++; updaters.push((dt, t) => { ub.children[1].rotation.y = Math.sin(t * 2 + ph) * 0.3; }); } }
    addBunting([-30, 4], [30, 4], 4.4); addBunting([-30, -10], [30, -10], 4); addBunting([-24, -30], [24, -30], 4.2);
    // tanaman pot
    for (const [x, z] of [[-11, 28], [11, 28], [-11, -30], [11, -30], [-30, -16.5], [30, -19]]) {
      if (!isFree(x, z, 0.8)) continue;
      root.add(mesh(new THREE.CylinderGeometry(0.55, 0.42, 0.8, 12), mat('#f4efe6'), x, 0.4, z)); addPalm(x, z, 0.55);
    }
    // bazar & gerobak jajanan
    const bz = [P.bazar(['#f2b632', '#e63b2e', '#ffffff']), P.bazar(['#3cb44b', '#2e86c1', '#ff8a3d']), P.bazar(['#c77dff', '#f2b632', '#ffffff'])];
    put(bz[0], -29, -1, Math.PI / 2, 0.9, 2); put(bz[1], -29, 5.5, Math.PI / 2, 0.9, 2); put(bz[2], 29, 2.5, -Math.PI / 2, 0.9, 2);
    put(P.gerobak(P.signMat('BAKSO', '#c62828'), '#2e86c1'), -10.5, 16, 0.3, 1, 1);
    put(P.gerobak(P.signMat('ES CENDOL', '#2fa36a'), '#f2b632'), 10.5, 15.5, -0.3, 1, 1);
    // kursi penonton & pengeras suara di depan panggung
    const kR = P.kursi('#d63a2f'), kB = P.kursi('#2e6fc4');
    for (const [z, pr] of [[-27.4, kR], [-26.2, kB], [-25, kR]]) for (let x = -6; x <= 6; x += 0.9) { if (Math.abs(x) < 1) continue; put(pr, x, z, Math.PI, 1); }
    rect(-6.4, -0.8, -27.9, -24.6); rect(0.8, 6.4, -27.9, -24.6);
    const spk = P.speaker(); put(spk, -6.2, -33.6, 0.15, 1, 0, 1); put(spk, 6.2, -33.6, -0.15, 1, 0, 1);
    // penumpang yang menonton
    const crowd = ['warga1', 'warga2', 'warga3', 'warga1', 'warga2'];
    const spots = [[-8, 18.5, 2.6], [-6, 19.5, 2.8], [8, 19, -2.6], [6.5, 20, -2.4], [-23, -2, 1.5], [23, 4, -1.5], [-4, -30, 0], [4, -30, 0]];
    spots.forEach(([x, z, r], i) => { const c = buildCharacter(NPCS[crowd[i % crowd.length]]); c.root.position.set(x, 0, z); c.root.rotation.y = r; root.add(c.root); circle(x, z, 0.5); const ph = i * 1.7; updaters.push((dt, t) => { if (Math.sin(t * 0.5 + ph) > 0.97 && c.cheerT <= 0) c.cheer(1.5); c.update(dt, 0); }); });
    root.userData.bigFlag = bigFlag;
  }

  // ---------- tema level 5–10 ----------
  buildTheme(theme, {
    root, rand, mesh, mat, rect, circle, put, isFree, scatter, updaters, fadeables, groundFns, batch, G, leafMat, tm, textPlane, canvasTex,
    addVehicle, addGerobak, addHouse, addRoundTree, addPalm, addPine, addBush, addRock, addFlowers, addGrass, addFence, wall, deck: DECK, onDeck, addGapura, addFlagPole, addBunting, poleChain,
    addPet, addBike, animal: kind => propGroup(MODELS[kind]()), chicken: makeChicken,
    addAct(a) { acts.push(a); return a; },
    addPerson(key, x, z, ry = 0, y = 0) { const c = buildCharacter(NPCS[key]); c.root.position.set(x, y, z); c.root.rotation.y = ry; root.add(c.root); circle(x, z, 0.45); const ph = rand() * 5; updaters.push((dt, t) => { if (Math.sin(t * 0.4 + ph) > 0.985 && c.cheerT <= 0) c.cheer(1.2); c.update(dt, 0); }); return c; },
    walkers(list) { list.forEach(([key, x0, z0, x1, z1]) => { const c = buildCharacter(NPCS[key]); root.add(c.root); const L = Math.hypot(x1 - x0, z1 - z0); let s = rand() * L, dir = 1; updaters.push((dt) => { s += dir * 1.3 * dt; if (s > L) { s = L; dir = -1; } if (s < 0) { s = 0; dir = 1; } const k = s / L; c.root.position.set(x0 + (x1 - x0) * k, 0, z0 + (z1 - z0) * k); c.root.rotation.y = Math.atan2((x1 - x0) * dir, (z1 - z0) * dir); c.update(dt, 1.3); }); }); },
  });

  // ---------- pos misi ----------
  const posts = level.posts.map((p, i) => {
    const [x, , z] = p.pos;
    const g = new THREE.Group(); g.position.set(x, groundFns.reduce((m, f) => Math.max(m, f(x, z)), 0), z); root.add(g);
    // NPC
    const npc = buildCharacter(NPCS[p.npc]);
    npc.root.position.set(0, 0, 0); g.add(npc.root); circle(x, z, 0.55);
    // tiang bendera bernomor
    const pole = mesh(new THREE.CylinderGeometry(0.05, 0.05, 3.2, 6), mat('#eeeeee'), 1.4, 1.6, -0.6); g.add(pole);
    const ft = canvasTex(128, 96, (c, w, h) => { c.fillStyle = '#e63b2e'; c.fillRect(0, 0, w, h); c.fillStyle = '#fff'; c.font = 'bold 80px "Baloo 2", sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(String(p.n), w / 2, h / 2 + 6); });
    const flag = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.75, 8, 1), new THREE.MeshStandardMaterial({ map: ft, side: THREE.DoubleSide }));
    flag.position.set(1.9, 2.75, -0.6); flag.castShadow = true; g.add(flag); circle(x + 1.4, z - 0.6, 0.3);
    // lingkaran
    const ringM = new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.7, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(2.3, 2.6, 40), ringM); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.04; g.add(ring);
    const beacon = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 40, 16, 1, true), new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }));
    // tanda "!" di atas NPC yang posnya belum selesai
    const alert = new THREE.Sprite(new THREE.SpriteMaterial({ map: alertTex(), depthTest: false }));
    alert.scale.set(0.8, 0.8, 1); alert.position.y = NPCS[p.npc].height + 0.75; alert.renderOrder = 5; g.add(alert);
    beacon.position.set(1.4, 20, -0.6); g.add(beacon);
    // bintang hasil
    const starG = new THREE.Group(); starG.position.set(0, NPCS[p.npc].height + 0.7, 0); g.add(starG);
    const post = { data: p, index: i, x, z, npc, group: g, ring, beacon, flag, starG, alert, stars: 0 };
    // saat pemain sudah di pos (post.near), tanda dan lingkaran diam supaya tidak bikin pusing
    updaters.push((dt, t) => {
      if (post.near) { alert.position.y = NPCS[p.npc].height + 0.85; ring.material.opacity = 0.7; }
      else { alert.position.y = NPCS[p.npc].height + 0.75 + Math.abs(Math.sin(t * 3 + i)) * 0.25; ring.material.opacity = 0.45 + Math.sin(t * 3) * 0.25; }
      waveFlag(flag, t + i, 0.12); starG.rotation.y += dt;
    });
    return post;
  });

  // ---------- area yang bisa dicapai pemain dari titik mulai (supaya koin & balon tidak jatuh di tempat terkurung) ----------
  const RS = 1, RN = 2 * WR + 4, ROFF = WR + 2, PR = 0.42, reach = new Uint8Array(RN * RN);
  {
    const blocked = (x, z) => {
      if (Math.hypot(x, z) > WR) return true;
      for (const c of colliders) {
        if (c.t === 'c') { if (Math.hypot(x - c.x, z - c.z) < c.r + PR) return true; }
        else if (c.t === 's') { if (segDist(x, z, [c.x0, c.z0, c.x1, c.z1]) < c.r + PR) return true; }
        else if (x > c.x0 - PR && x < c.x1 + PR && z > c.z0 - PR && z < c.z1 + PR) return true;
      }
      return false;
    };
    const st = [[Math.round((level.spawn[0] + ROFF) / RS), Math.round((level.spawn[2] + ROFF) / RS)]]; reach[st[0][0] * RN + st[0][1]] = 1;
    while (st.length) { const [i, j] = st.pop(); for (const [a, b] of [[i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]]) { if (a < 0 || b < 0 || a >= RN || b >= RN || reach[a * RN + b]) continue; if (blocked(a * RS - ROFF, b * RS - ROFF)) { reach[a * RN + b] = 2; continue; } reach[a * RN + b] = 1; st.push([a, b]); } }
  }
  const canReach = (x, z) => { const i = Math.round((x + ROFF) / RS), j = Math.round((z + ROFF) / RS); return i >= 0 && j >= 0 && i < RN && j < RN && reach[i * RN + j] === 1; };

  // ---------- koin ----------
  const coinGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.08, 20); coinGeo.rotateX(Math.PI / 2);
  const coinMat = new THREE.MeshStandardMaterial({ color: '#ffcc33', metalness: 0.7, roughness: 0.25, emissive: '#7a5a00', emissiveIntensity: 0.35 });
  const coins = [];
  const crand = seeded(level.id * 31 + 7);
  let tries = 0;
  while (coins.length < 12 && tries++ < 400) {
    const a = crand() * 6.28, d = 6 + crand() * 44, x = Math.cos(a) * d, z = Math.sin(a) * d;
    if (theme === 'pantai' && z < -17) continue;
    if (!isFree(x, z, 1.2) || !onDeck(x, z, 2) || !canReach(x, z)) continue;
    if (coins.some(c => Math.hypot(c.x - x, c.z - z) < 6)) continue;
    const m = new THREE.Mesh(coinGeo, coinMat); m.position.set(x, 0.8, z); m.castShadow = true; root.add(m);
    coins.push({ id: coins.length, x, z, mesh: m, taken: false });
  }
  updaters.push((dt, t) => coins.forEach((c, i) => { if (!c.taken) { c.mesh.rotation.y = t * 2.5 + i; c.mesh.position.y = 0.8 + Math.sin(t * 3 + i) * 0.12; } }));

  // ---------- balon huruf (side quest Berburu Huruf, ditampilkan khusus untuk Kio) ----------
  const hunt = [];
  if (level.hunt) {
    const hrand = seeded(level.id * 53 + 11), cols = ['#e63b2e', '#3fb0ee', '#ffd23f', '#3cb44b', '#ff6f91', '#ff9f1c'];
    let ht = 0;
    level.hunt.word.split('').forEach((ch, i) => {
      let x = 0, z = 0;
      while (ht++ < 600) {
        const a = hrand() * 6.28, d = 10 + hrand() * 36; x = Math.cos(a) * d; z = Math.sin(a) * d;
        if (theme === 'pantai' && z < -17) continue;
        if (!isFree(x, z, 1.2) || !onDeck(x, z, 2.5) || !canReach(x, z) || coins.some(c => Math.hypot(c.x - x, c.z - z) < 3) || hunt.some(h => Math.hypot(h.x - x, h.z - z) < 10)) continue;
        break;
      }
      const g = new THREE.Group(); g.position.set(x, 0, z); g.visible = false; root.add(g);
      const c = cols[i % cols.length];
      const b = mesh(new THREE.SphereGeometry(0.62, 18, 14), new THREE.MeshStandardMaterial({ color: c, roughness: 0.25, emissive: c, emissiveIntensity: 0.25 }), 0, 2.3, 0); b.scale.y = 1.18; g.add(b);
      g.add(mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.7, 4), new THREE.MeshBasicMaterial({ color: '#ffffff' }), 0, 0.85, 0, false));
      const lt = canvasTex(128, 128, (cx, w, h) => { cx.fillStyle = '#ffffff'; cx.beginPath(); cx.arc(64, 64, 60, 0, 7); cx.fill(); cx.lineWidth = 8; cx.strokeStyle = c; cx.stroke(); cx.fillStyle = '#17324d'; cx.font = 'bold 62px "Baloo 2", sans-serif'; cx.textAlign = 'center'; cx.textBaseline = 'middle'; cx.fillText(ch + ch.toLowerCase(), 64, 70); });
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: lt })); sp.scale.set(0.95, 0.95, 1); sp.position.set(0, 2.35, 0); sp.renderOrder = 3; g.add(sp);
      hunt.push({ i, ch, x, z, root: g, taken: false });
    });
    updaters.push((dt, t) => hunt.forEach((h, i) => { if (!h.taken && h.root.visible) { h.root.position.y = Math.sin(t * 2 + i) * 0.2; h.root.rotation.z = Math.sin(t * 1.3 + i) * 0.06; } }));
  }

  placer.build(root);
  if (wires.length) { const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wires, 3)); root.add(new THREE.LineSegments(wg, new THREE.LineBasicMaterial({ color: '#2b2b2b' }))); }
  batch.build(root);
  const groundAt = (x, z) => groundFns.reduce((m, f) => Math.max(m, f(x, z)), 0);
  return { root, colliders, isFree, acts, R: WR, fadeables, fadeAngle: level.fadeAngle || 0, posts, coins, hunt, pets, bikes, groundAt, update: (dt, t, pp) => updaters.forEach(u => u(dt, t, pp)), theme, bigFlag: root.userData.bigFlag };
}

// ---------- benda kecil ----------
let _alertTex = null;
function alertTex() {
  return _alertTex ||= canvasTex(128, 128, (g, w, h) => {
    g.fillStyle = '#ffd23f'; g.strokeStyle = '#17324d'; g.lineWidth = 8;
    g.beginPath(); g.arc(64, 64, 54, 0, 7); g.fill(); g.stroke();
    g.fillStyle = '#17324d'; g.font = 'bold 86px "Baloo 2", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('!', 64, 70);
  });
}
export function makeFlag(w = 1.5, h = 1) {
  const t = canvasTex(128, 86, (g, W, H) => { g.fillStyle = '#e63b2e'; g.fillRect(0, 0, W, H / 2); g.fillStyle = '#ffffff'; g.fillRect(0, H / 2, W, H / 2); });
  const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 12, 4), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide, roughness: 0.8 }));
  f.castShadow = true; f.userData.w = w; return f;
}
export function waveFlag(flag, t, amp = 0.1) {
  const p = flag.geometry.attributes.position, w = flag.userData.w || 1;
  if (!flag.userData.base) flag.userData.base = Float32Array.from(p.array);
  const b = flag.userData.base;
  for (let i = 0; i < p.count; i++) { const x = b[i * 3]; const k = (x + w / 2) / w; p.setZ(i, Math.sin(x * 4 - t * 5) * amp * k * w); }
  p.needsUpdate = true;
}
function makeChicken() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  body.add(mesh(new THREE.SphereGeometry(0.25, 10, 8), mat('#ffffff'), 0, 0.35, 0));
  body.add(mesh(new THREE.SphereGeometry(0.14, 10, 8), mat('#ffffff'), 0, 0.58, 0.18));
  { const _o = mesh(new THREE.ConeGeometry(0.05, 0.12, 6), mat('#f2a33a'), 0, 0.57, 0.34); _o.rotation.x = Math.PI / 2; body.add(_o); }
  body.add(mesh(new THREE.BoxGeometry(0.04, 0.1, 0.14), mat('#e23a2a'), 0, 0.73, 0.18));
  for (const s of [-1, 1]) g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.2, 4), mat('#f2a33a'), s * 0.08, 0.1, 0));
  return g;
}
function makeButterfly(c) {
  const g = new THREE.Group(); const wm = new THREE.MeshStandardMaterial({ color: c, side: THREE.DoubleSide });
  for (const s of [-1, 1]) { const piv = new THREE.Group(); const w = new THREE.Mesh(new THREE.CircleGeometry(0.15, 8), wm); w.position.x = s * 0.14; w.rotation.x = -Math.PI / 2; piv.add(w); g.add(piv); }
  { const _o = new THREE.Mesh(new THREE.CapsuleGeometry(0.02, 0.15, 2, 4), mat('#222')); _o.rotation.x = Math.PI / 2; g.add(_o); }
  return g;
}
function makeGull() {
  const g = new THREE.Group(); const wm = mat('#ffffff', { side: THREE.DoubleSide });
  for (const s of [-1, 1]) { const piv = new THREE.Group(); const w = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.3), wm); w.position.x = s * 0.45; w.rotation.x = -Math.PI / 2; piv.add(w); g.add(piv); }
  { const _o = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.4, 2, 6), mat('#f2f2f2')); _o.rotation.x = Math.PI / 2; g.add(_o); }
  return g;
}
function makeBoat(c) {
  const g = new THREE.Group();
  const hg = new THREE.CylinderGeometry(0.9, 0.9, 4.4, 12, 1, true, -Math.PI / 2, Math.PI); hg.rotateX(Math.PI / 2);
  const hull = mesh(hg, mat(c, { side: THREE.DoubleSide }), 0, 0.6, 0); hull.scale.x = 0.85; g.add(hull);
  g.add(mesh(new THREE.BoxGeometry(1.5, 0.12, 4), mat('#8a5a32'), 0, 0.5, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 3, 6), mat('#6b4226'), 0, 2, 0.4));
  const sail = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 2), mat('#fff8e6', { side: THREE.DoubleSide })); sail.position.set(0, 2.3, -0.3); sail.rotation.y = Math.PI / 2; g.add(sail);
  return g;
}
function makeUmbul() {
  const g = new THREE.Group();
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.05, 5, 6), mat('#d9b46a')); pole.position.y = 2.5; g.add(pole);
  const tex = canvasTex(32, 256, (c, w, h) => { c.fillStyle = '#e63b2e'; c.fillRect(0, 0, w / 2, h); c.fillStyle = '#fff'; c.fillRect(w / 2, 0, w / 2, h); });
  const piv = new THREE.Group(); piv.position.set(0, 4.8, 0); g.add(piv);
  const b = new THREE.Mesh(new THREE.PlaneGeometry(0.35, 2.4), new THREE.MeshStandardMaterial({ map: tex, side: THREE.DoubleSide })); b.position.set(0.2, -1.2, 0); piv.add(b);
  return g;
}
