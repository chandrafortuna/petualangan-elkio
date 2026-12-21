// Benda-benda nyata untuk menghidupkan latar (pohon pisang, bambu, tiang listrik, motor, warung, kerbau, perahu jukung, dll).
// Setiap jenis benda digabung jadi satu geometri per material, lalu dipasang berulang dengan InstancedMesh
// supaya tetap ringan di HP.
import * as THREE from 'three';
import { mat } from './character.js?v=202612210450';

const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
const KEEP = ['position', 'normal', 'uv'];

function merge(list) {
  let n = 0; for (const g of list) n += g.attributes.position.count;
  const out = new THREE.BufferGeometry();
  for (const k of KEEP) {
    const size = k === 'uv' ? 2 : 3, arr = new Float32Array(n * size); let o = 0;
    for (const g of list) { arr.set(g.attributes[k].array, o); o += g.attributes[k].array.length; }
    out.setAttribute(k, new THREE.BufferAttribute(arr, size));
  }
  out.computeBoundingSphere(); return out;
}

/** fn(add) membangun benda; add(geo, material, [x,y,z], [rx,ry,rz,order], [sx,sy,sz]) */
export function makeProp(fn, post) {
  const groups = new Map();
  const add = (geo, material, p = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) => {
    const g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
    for (const k of Object.keys(g.attributes)) if (!KEEP.includes(k)) g.deleteAttribute(k);
    _e.set(r[0], r[1], r[2], r[3] || 'XYZ'); _q.setFromEuler(_e);
    g.applyMatrix4(_m.compose(_v.set(...p), _q, _s.set(...(typeof s === 'number' ? [s, s, s] : s))));
    if (post) g.applyMatrix4(post);
    if (!groups.has(material)) groups.set(material, []);
    groups.get(material).push(g);
  };
  fn(add);
  return [...groups].map(([material, list]) => ({ material, geo: merge(list) }));
}

/** Kumpulkan penempatan, lalu buat InstancedMesh untuk tiap bagian */
export class Placer {
  constructor() { this.items = new Map(); }
  put(prop, x, z, ry = 0, s = 1, y = 0) {
    if (!this.items.has(prop)) this.items.set(prop, []);
    this.items.get(prop).push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(s, s, s)));
  }
  build(parent) {
    for (const [prop, list] of this.items) for (const { material, geo } of prop) {
      const im = new THREE.InstancedMesh(geo, material, list.length);
      list.forEach((m, i) => im.setMatrixAt(i, m));
      im.castShadow = true; im.receiveShadow = true; im.computeBoundingSphere(); parent.add(im);
    }
  }
}

// ---------- bahan ----------
const D = { side: THREE.DoubleSide };
const leafGeoCache = new Map();
/** daun memanjang yang melengkung, pangkal di (0,0,0), tumbuh ke +y lalu melengkung ke -z */
function leafGeo(w, l, curve = 0.8, seg = 6) {
  const key = [w, l, curve, seg].join();
  if (leafGeoCache.has(key)) return leafGeoCache.get(key);
  const g = new THREE.PlaneGeometry(w, l, 2, seg); const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i) + l / 2, t = y / l;
    p.setY(i, y); p.setZ(i, -t * t * curve * l + Math.abs(p.getX(i)) * 0.25);
    p.setX(i, p.getX(i) * (0.25 + Math.sin(t * Math.PI) * 0.9));
  }
  g.computeVertexNormals(); leafGeoCache.set(key, g); return g;
}
export function canvasMat(w, h, draw, opts = {}) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85, ...opts });
}
export function signMat(text, bg = '#1f5fa8', fg = '#ffffff', w = 512, h = 128) {
  return canvasMat(w, h, (g, W, H) => {
    g.fillStyle = bg; g.fillRect(0, 0, W, H); g.strokeStyle = fg; g.lineWidth = 8; g.strokeRect(6, 6, W - 12, H - 12);
    g.fillStyle = fg; g.font = `bold ${Math.round(H * 0.5)}px "Baloo 2", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    const lines = text.split('\n'); lines.forEach((l, i) => g.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * H * 0.42));
  }, { side: THREE.DoubleSide });
}
const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 8) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, ws = 10, hs = 8) => new THREE.SphereGeometry(r, ws, hs);

// =====================================================================
// DESA
export const banana = () => makeProp(add => {
  const trunk = mat('#8a9a4a', { roughness: 0.8 }), leaf = mat('#58b03c', { ...D, roughness: 0.7 }), dry = mat('#a8904a', D);
  add(cyl(0.11, 0.17, 2.3, 8), trunk, [0, 1.15, 0]);
  for (let k = 0; k < 7; k++) add(leafGeo(0.75, 2.3, 0.45), k === 6 ? dry : leaf, [0, 2.2, 0], [-(0.55 + (k % 3) * 0.2), k * 0.9, 0, 'YXZ']);
  // tandan pisang + jantung
  for (let k = 0; k < 6; k++) add(new THREE.CapsuleGeometry(0.045, 0.16, 2, 6), mat('#9ccc3a'), [0.32 + Math.cos(k) * 0.08, 1.75 - k * 0.06, Math.sin(k) * 0.08], [0, 0, 0.5]);
  add(new THREE.ConeGeometry(0.09, 0.25, 8), mat('#7a2d4a'), [0.34, 1.32, 0], [Math.PI, 0, 0]);
});

export const bamboo = () => makeProp(add => {
  const culm = mat('#9db94a', { roughness: 0.6 }), culm2 = mat('#b8c25a', { roughness: 0.6 }), node = mat('#6f8a2a'), leaf = mat('#5a9e3a', { ...D, roughness: 0.8 });
  for (let i = 0; i < 9; i++) {
    const a = i * 2.4, r = 0.25 + (i % 3) * 0.18, h = 5 + (i * 37 % 10) * 0.25, lx = Math.cos(a) * 0.12, lz = Math.sin(a) * 0.12;
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    add(cyl(0.055, 0.07, h, 6), i % 2 ? culm : culm2, [x + lx * h / 2, h / 2, z + lz * h / 2], [lz * 0.9, 0, -lx * 0.9]);
    for (let y = 0.7; y < h - 0.4; y += 0.75) add(cyl(0.075, 0.075, 0.05, 6), node, [x + lx * y, y, z + lz * y], [lz * 0.9, 0, -lx * 0.9]);
    for (let k = 0; k < 4; k++) add(leafGeo(0.18, 0.9, 0.6, 3), leaf, [x + lx * h, h - k * 0.35, z + lz * h], [-1.1, a + k * 1.6, 0, 'YXZ']);
  }
});

/** tiang listrik beton + lampu jalan */
export const powerPole = () => makeProp(add => {
  const conc = mat('#a3a39b', { roughness: 0.9 }), dark = mat('#3a3a3a'), lampM = mat('#fff4c4', { emissive: '#ffe9a0', emissiveIntensity: 0.6 });
  add(cyl(0.09, 0.14, 7.2, 8), conc, [0, 3.6, 0]);
  add(box(1.6, 0.09, 0.09), dark, [0, 6.8, 0]);
  for (const x of [-0.7, 0, 0.7]) add(cyl(0.035, 0.045, 0.14, 6), mat('#e8e8e8'), [x, 6.92, 0]);
  add(box(0.06, 0.06, 0.9), dark, [0, 5.4, 0.45]);
  add(box(0.32, 0.1, 0.22), dark, [0, 5.36, 0.92]);
  add(box(0.26, 0.03, 0.16), lampM, [0, 5.3, 0.92]);
  add(box(0.3, 0.4, 0.22), mat('#7c8088'), [0, 4.2, -0.17]); // kotak meteran
});

export const motor = (c = '#c62828') => makeProp(add => {
  const tire = mat('#1d1d1f', { roughness: 0.7 }), rim = mat('#b8bcc2', { metalness: 0.6, roughness: 0.35 }), body = mat(c, { roughness: 0.35, metalness: 0.2 }), seat = mat('#222', { roughness: 0.6 });
  for (const z of [-0.62, 0.62]) { add(new THREE.TorusGeometry(0.26, 0.075, 8, 18), tire, [0, 0.3, z], [0, Math.PI / 2, 0]); add(cyl(0.14, 0.14, 0.08, 12), rim, [0, 0.3, z], [0, 0, Math.PI / 2]); }
  add(box(0.3, 0.32, 0.8), body, [0, 0.55, -0.12]);
  add(box(0.32, 0.12, 0.7), seat, [0, 0.77, -0.2]);
  add(box(0.28, 0.5, 0.18), body, [0, 0.72, 0.42], [-0.35, 0, 0]);
  add(cyl(0.03, 0.03, 0.62, 6), rim, [0, 0.55, 0.58], [0.35, 0, 0]);
  add(cyl(0.02, 0.02, 0.6, 6), seat, [0, 1.02, 0.47], [0, 0, Math.PI / 2]);
  add(sph(0.08), mat('#fff8d0', { emissive: '#fff2a0', emissiveIntensity: 0.4 }), [0, 0.9, 0.55]);
  add(box(0.06, 0.06, 0.34), rim, [0.17, 0.33, -0.5]); // knalpot
}, new THREE.Matrix4().makeRotationZ(0.12));

export const bicycle = (c = '#2e86c1') => makeProp(add => {
  const tire = mat('#1d1d1f'), frame = mat(c, { roughness: 0.4, metalness: 0.3 }), steel = mat('#c0c4c8', { metalness: 0.6, roughness: 0.3 });
  for (const z of [-0.5, 0.5]) add(new THREE.TorusGeometry(0.3, 0.025, 6, 22), tire, [0, 0.32, z], [0, Math.PI / 2, 0]);
  add(cyl(0.022, 0.022, 0.75), frame, [0, 0.55, 0.02], [Math.PI / 2 - 0.25, 0, 0]);
  add(cyl(0.022, 0.022, 0.55), frame, [0, 0.5, -0.28], [0.5, 0, 0]);
  add(cyl(0.022, 0.022, 0.55), frame, [0, 0.52, 0.42], [-0.35, 0, 0]);
  add(cyl(0.02, 0.02, 0.5), steel, [0, 0.86, 0.48], [0, 0, Math.PI / 2]);
  add(box(0.12, 0.05, 0.24), mat('#222'), [0, 0.82, -0.3]);
  add(box(0.3, 0.03, 0.3), steel, [0, 0.66, -0.58]); // boncengan
}, new THREE.Matrix4().makeRotationZ(0.1));

export const warung = (sign, roofC = '#2e86c1') => makeProp(add => {
  const wood = mat('#9a6a3e'), roof = mat(roofC, { roughness: 0.5, metalness: 0.2, flatShading: true }), counter = mat('#c79a5a');
  for (const [x, z] of [[-1.5, -1], [1.5, -1], [-1.5, 1], [1.5, 1]]) add(cyl(0.07, 0.07, 2.5, 6), wood, [x, 1.25, z]);
  add(box(3.6, 0.08, 2.8), roof, [0, 2.55, 0], [0.12, 0, 0]);
  add(box(3, 0.9, 0.5), counter, [0, 0.45, 0.85]);
  add(box(3.1, 0.06, 0.6), wood, [0, 0.92, 0.85]);
  for (let i = 0; i < 3; i++) add(box(2.8, 0.05, 0.4), wood, [0, 0.6 + i * 0.5, -0.8]);
  const goods = ['#e63b2e', '#f2b632', '#2e86c1', '#3cb44b', '#ffffff', '#ff8a3d'];
  for (let i = 0; i < 18; i++) add(box(0.18, 0.24, 0.16), mat(goods[i % 6]), [-1.2 + (i % 6) * 0.48, 0.75 + Math.floor(i / 6) * 0.5, -0.8]);
  // renceng jajanan tergantung
  for (let i = 0; i < 7; i++) add(box(0.12, 0.6, 0.02), mat(goods[(i + 2) % 6]), [-1.3 + i * 0.43, 1.95, 1.05]);
  for (let i = 0; i < 2; i++) add(cyl(0.16, 0.16, 0.45, 12), mat('#4aa3df', { roughness: 0.2, transparent: true, opacity: 0.85 }), [1.1 - i * 0.36, 1.18, 0.85]);
  add(cyl(0.17, 0.17, 0.4, 10), mat('#5a7f9a'), [-1.85, 0.2, 1.3]); add(cyl(0.17, 0.17, 0.4, 10), mat('#5a7f9a'), [1.85, 0.2, 1.3]); // bangku
  if (sign) add(new THREE.PlaneGeometry(2.6, 0.55), sign, [0, 2.35, 1.42], [-0.12, 0, 0]);
});

export const jemuran = () => makeProp(add => {
  const pole = mat('#8a6a3f'), rope = mat('#eeeeee');
  for (const x of [-2, 2]) add(cyl(0.05, 0.05, 1.9, 6), pole, [x, 0.95, 0]);
  add(cyl(0.01, 0.01, 4, 4), rope, [0, 1.85, 0], [0, 0, Math.PI / 2]);
  const cl = ['#e63b2e', '#ffffff', '#2e86c1', '#f2b632', '#3cb44b', '#c77dff'];
  [[-1.5, 0.5, 0.6], [-0.8, 0.55, 0.45], [-0.1, 0.7, 0.75], [0.7, 0.5, 0.55], [1.4, 0.45, 0.5]].forEach(([x, w, h], i) => {
    add(new THREE.PlaneGeometry(w, h), mat(cl[i % 6], D), [x, 1.84 - h / 2, 0], [0, 0, (i % 2 ? 0.04 : -0.04)]);
  });
  // kemeja bentuk T
  add(new THREE.PlaneGeometry(0.9, 0.18), mat('#2e86c1', D), [-0.1, 1.76, 0.01]);
});

export const kerbau = () => makeProp(add => {
  const hide = mat('#55525a', { roughness: 0.9 }), horn = mat('#d8d0b8', { roughness: 0.5 }), dark = mat('#2a2a2e');
  add(new THREE.CapsuleGeometry(0.48, 1.1, 6, 12), hide, [0, 1.0, 0], [Math.PI / 2, 0, 0], [1, 1, 0.9]);
  add(sph(0.42, 14, 10), hide, [0, 1.08, -0.55], [0, 0, 0], [1.05, 1, 1.05]);
  for (const [x, z] of [[-0.3, 0.55], [0.3, 0.55], [-0.3, -0.5], [0.3, -0.5]]) add(cyl(0.11, 0.09, 0.8, 8), hide, [x, 0.4, z]);
  add(box(0.36, 0.38, 0.5), hide, [0, 1.12, 1.0], [0.35, 0, 0]);
  add(box(0.3, 0.22, 0.22), dark, [0, 0.98, 1.28], [0.35, 0, 0]);
  for (const s of [-1, 1]) {
    add(new THREE.TorusGeometry(0.32, 0.05, 6, 14, Math.PI * 0.9), horn, [s * 0.2, 1.38, 0.88], [0, s * 0.2, s > 0 ? 0 : Math.PI * 0.1]);
    add(sph(0.08), hide, [s * 0.27, 1.28, 0.95], [0, 0, 0], [1.6, 0.6, 1]);
    add(sph(0.035), dark, [s * 0.15, 1.24, 1.18]);
  }
  add(cyl(0.02, 0.03, 0.8, 5), dark, [0, 0.8, -1.05], [0.25, 0, 0]);
});

export const gentong = () => makeProp(add => {
  const clay = mat('#a85a32', { roughness: 0.8 }), pot = mat('#c4683c'), leaf = mat('#3f9a35');
  add(sph(0.45, 14, 10), clay, [0, 0.45, 0], [0, 0, 0], [1, 1.1, 1]);
  add(cyl(0.3, 0.32, 0.12, 14), clay, [0, 0.96, 0]);
  add(cyl(0.34, 0.34, 0.04, 14), mat('#6b4a2a'), [0, 1.03, 0]);
  for (const [x, z, s] of [[0.8, 0.2, 1], [0.7, -0.55, 0.8], [-0.7, 0.4, 0.9]]) {
    add(cyl(0.2 * s, 0.14 * s, 0.3 * s, 10), pot, [x, 0.15 * s, z]);
    add(new THREE.IcosahedronGeometry(0.28 * s, 1), leaf, [x, 0.42 * s, z]);
  }
});

export const kayuBakar = () => makeProp(add => {
  const w1 = mat('#7a5232'), w2 = mat('#9a6a3e'), cut = mat('#d9b27a');
  for (let r = 0; r < 3; r++) for (let i = 0; i < 4 - r; i++) {
    const x = -0.45 + i * 0.3 + r * 0.15, y = 0.14 + r * 0.25;
    add(cyl(0.13, 0.13, 1.4, 8), (i + r) % 2 ? w1 : w2, [x, y, 0], [Math.PI / 2, 0, 0]);
    add(cyl(0.12, 0.12, 0.01, 8), cut, [x, y, 0.705], [Math.PI / 2, 0, 0]);
  }
});

// =====================================================================
// HUTAN
export const fern = () => makeProp(add => {
  const leaf = mat('#3f8f3a', { ...D, roughness: 0.8 }), leaf2 = mat('#53a345', { ...D, roughness: 0.8 });
  for (let k = 0; k < 9; k++) add(leafGeo(0.32, 1.2, 0.9, 5), k % 2 ? leaf : leaf2, [0, 0.05, 0], [-(0.5 + (k % 3) * 0.25), k * 0.7, 0, 'YXZ']);
});

export const bigTree = () => makeProp(add => {
  const bark = mat('#6a4e34', { roughness: 0.95 }), crown = mat('#2c7a35', { roughness: 0.9 }), crown2 = mat('#3a8d3c', { roughness: 0.9 }), vine = mat('#4f6f2a');
  add(cyl(0.55, 0.85, 10, 12), bark, [0, 5, 0]);
  for (let k = 0; k < 5; k++) { const a = k * 1.26; add(new THREE.ConeGeometry(0.9, 2.6, 3), bark, [Math.cos(a) * 0.75, 1.1, Math.sin(a) * 0.75], [0, -a, 0], [0.35, 1, 1.2]); }
  for (let k = 0; k < 3; k++) { const a = k * 2.1; add(cyl(0.18, 0.28, 3.2, 7), bark, [Math.cos(a) * 1.2, 9.2, Math.sin(a) * 1.2], [Math.sin(a) * 0.8, 0, -Math.cos(a) * 0.8]); }
  const blobs = [[0, 11.5, 0, 3.2], [2.4, 10.4, 0.6, 2.3], [-2.3, 10.6, -0.4, 2.4], [0.4, 10.2, 2.4, 2.2], [-0.5, 10.3, -2.4, 2.2], [0, 12.8, 0, 2.2]];
  blobs.forEach(([x, y, z, r], i) => add(new THREE.IcosahedronGeometry(r, 1), i % 2 ? crown : crown2, [x, y, z], [i, i * 2, 0], [1, 0.7, 1]));
  for (let k = 0; k < 7; k++) { const a = k * 0.9 + 0.3, r = 1.6 + (k % 3) * 0.5, L = 3 + (k % 4); add(cyl(0.035, 0.035, L, 4), vine, [Math.cos(a) * r, 9.4 - L / 2, Math.sin(a) * r]); }
});

export const rafflesia = () => makeProp(add => {
  const petal = mat('#b5372c', { roughness: 0.7 }), spot = mat('#f3dcc8'), core = mat('#5a1a18');
  for (let k = 0; k < 5; k++) {
    const a = k * Math.PI * 2 / 5;
    add(sph(0.42, 14, 8), petal, [Math.cos(a) * 0.48, 0.1, Math.sin(a) * 0.48], [0, -a, 0], [1, 0.22, 0.85]);
    for (let j = 0; j < 3; j++) add(sph(0.06, 6, 4), spot, [Math.cos(a + (j - 1) * 0.25) * (0.42 + j * 0.06), 0.19, Math.sin(a + (j - 1) * 0.25) * (0.42 + j * 0.06)], [0, 0, 0], [1, 0.4, 1]);
  }
  add(cyl(0.34, 0.4, 0.3, 16, 1), petal, [0, 0.22, 0]);
  add(cyl(0.26, 0.26, 0.05, 16), core, [0, 0.38, 0]);
});

export const stump = () => makeProp(add => {
  const bark = mat('#6a4e34'), cut = mat('#c9a06a'), shroom = mat('#e8b04a'), moss = mat('#5f9a3a');
  add(cyl(0.5, 0.65, 0.7, 12), bark, [0, 0.35, 0]);
  add(cyl(0.48, 0.48, 0.02, 12), cut, [0, 0.71, 0]);
  add(sph(0.35, 10, 6), moss, [0.3, 0.1, 0.4], [0, 0, 0], [1, 0.35, 1]);
  for (let k = 0; k < 3; k++) add(sph(0.12, 8, 6, ), shroom, [0.5 + k * 0.05, 0.25 + k * 0.12, -0.15 + k * 0.1], [0, 0, 0], [1, 0.35, 1]);
});

export const mossRock = () => makeProp(add => {
  const rock = mat('#7d7a70', { roughness: 0.95, flatShading: true }), moss = mat('#4f8f36', { roughness: 1, flatShading: true });
  add(new THREE.DodecahedronGeometry(1, 0), rock, [0, 0.5, 0], [0.3, 0.6, 0], [1.2, 0.8, 1]);
  add(new THREE.DodecahedronGeometry(0.9, 0), moss, [0.05, 0.78, 0.05], [0.3, 0.6, 0], [1.15, 0.35, 0.95]);
  add(new THREE.DodecahedronGeometry(0.5, 0), rock, [1.1, 0.25, 0.4], [1, 0, 0.5], [1, 0.7, 1]);
});

// =====================================================================
// PANTAI
export const jukung = (c = '#2e86c1') => makeProp(add => {
  const hull = mat('#f4f1ea', { roughness: 0.6 }), stripe = mat(c), bam = mat('#c9a46a'), wood = mat('#8a5a32');
  add(sph(1, 16, 10), hull, [0, 0.35, 0], [0, 0, 0], [0.42, 0.38, 2.6]);
  add(sph(1, 16, 10), stripe, [0, 0.42, 0], [0, 0, 0], [0.43, 0.2, 2.62]);
  add(new THREE.ConeGeometry(0.12, 0.7, 8), stripe, [0, 0.75, 2.45], [-0.9, 0, 0]);
  add(new THREE.ConeGeometry(0.12, 0.7, 8), stripe, [0, 0.75, -2.45], [0.9, 0, 0]);
  for (const s of [-1, 1]) add(cyl(0.07, 0.07, 3.6, 6), bam, [s * 1.6, 0.15, 0], [Math.PI / 2, 0, 0]);
  for (const z of [-0.9, 0.9]) add(new THREE.TorusGeometry(0.85, 0.04, 6, 14, Math.PI), bam, [0, 0.12, z], [0, 0, 0], [1.9, 0.6, 1]);
  add(cyl(0.04, 0.05, 2.6, 6), wood, [0, 1.6, 0.4]);
  add(box(0.5, 0.06, 0.7), wood, [0, 0.62, -0.5]);
});

export const rakIkan = () => makeProp(add => {
  const wood = mat('#8a6a3f'), net = mat('#5a4a3a', { transparent: true, opacity: 0.55 }), fish = mat('#cfd6dc', { metalness: 0.4, roughness: 0.4 });
  for (const [x, z] of [[-1.4, -0.6], [1.4, -0.6], [-1.4, 0.6], [1.4, 0.6]]) add(cyl(0.05, 0.05, 0.8, 6), wood, [x, 0.4, z]);
  add(box(3, 0.03, 1.4), net, [0, 0.8, 0]);
  for (let i = 0; i < 24; i++) add(sph(0.12, 8, 4), fish, [-1.2 + (i % 8) * 0.34, 0.84, -0.45 + Math.floor(i / 8) * 0.45], [0, (i % 3) * 0.3, 0], [0.5, 0.15, 1.3]);
});

export const kelapaStand = sign => makeProp(add => {
  const wood = mat('#9a6a3e'), thatch = mat('#c9a35a', { flatShading: true }), coco = mat('#5f9a2a', { roughness: 0.5 }), coco2 = mat('#6aa832', { roughness: 0.5 });
  for (const [x, z] of [[-1.3, -0.9], [1.3, -0.9], [-1.3, 0.9], [1.3, 0.9]]) add(cyl(0.08, 0.08, 2.4, 6), wood, [x, 1.2, z]);
  add(new THREE.ConeGeometry(2.4, 1.1, 4), thatch, [0, 2.9, 0], [0, Math.PI / 4, 0], [1, 1, 0.8]);
  add(box(2.4, 0.8, 0.6), wood, [0, 0.4, 0.7]);
  for (let i = 0; i < 9; i++) add(sph(0.22, 10, 8), i % 2 ? coco : coco2, [-0.9 + (i % 5) * 0.42, 0.98 + Math.floor(i / 5) * 0.3, 0.7 - Math.floor(i / 5) * 0.08]);
  for (let i = 0; i < 6; i++) add(sph(0.22, 10, 8), coco, [-1.1 + (i % 3) * 0.44, 0.22 + Math.floor(i / 3) * 0.36, -0.6]);
  if (sign) add(new THREE.PlaneGeometry(2.4, 0.5), sign, [0, 2.15, 1.15]);
});

export const driftwood = () => makeProp(add => {
  const w = mat('#b8a588', { roughness: 1 });
  add(cyl(0.12, 0.18, 2.6, 7), w, [0, 0.12, 0], [Math.PI / 2, 0.3, 0]);
  add(cyl(0.06, 0.08, 0.9, 5), w, [0.3, 0.2, 0.6], [Math.PI / 2, -0.8, 0.3]);
});

export const pelampung = () => makeProp(add => {
  add(new THREE.TorusGeometry(0.3, 0.1, 8, 16), mat('#ff6a2a'), [0, 0.1, 0], [Math.PI / 2, 0, 0]);
  add(new THREE.TorusGeometry(0.3, 0.1, 8, 16), mat('#ffffff'), [0.15, 0.3, 0.1], [Math.PI / 2 - 0.3, 0, 0]);
  add(box(0.9, 0.5, 0.6), mat('#3a6ea8'), [-0.8, 0.25, 0]); // kotak ikan
  add(box(0.92, 0.06, 0.62), mat('#ffffff'), [-0.8, 0.51, 0]);
});

// =====================================================================
// 17-AN
const stripeMat = canvasMat(128, 64, (g, w, h) => { for (let x = 0; x < w; x += 16) { g.fillStyle = (x / 16) % 2 ? '#ffffff' : '#e63b2e'; g.fillRect(x, 0, 16, h); } }, { side: THREE.DoubleSide });
export const bazar = (goods = ['#f2b632', '#e63b2e', '#3cb44b']) => makeProp(add => {
  const steel = mat('#d9d9d9', { metalness: 0.5, roughness: 0.4 }), table = mat('#ffffff'), cloth = mat('#e63b2e');
  for (const [x, z] of [[-1.5, -1.2], [1.5, -1.2], [-1.5, 1.2], [1.5, 1.2]]) add(cyl(0.04, 0.04, 2.4, 6), steel, [x, 1.2, z]);
  for (const s of [-1, 1]) add(new THREE.PlaneGeometry(3.3, 1.45), stripeMat, [0, 2.75, s * 0.62], [s * -1.05, 0, 0]);
  add(box(3, 0.08, 0.9), table, [0, 0.8, 0.6]);
  add(box(3, 0.7, 0.02), cloth, [0, 0.45, 1.05]);
  for (let i = 0; i < 10; i++) add(i % 3 ? box(0.22, 0.18, 0.22) : cyl(0.12, 0.12, 0.2, 10), mat(goods[i % goods.length]), [-1.25 + (i % 5) * 0.62, 0.94, 0.4 + Math.floor(i / 5) * 0.35]);
});

export const gerobak = (sign, c = '#2e86c1') => makeProp(add => {
  const body = mat(c, { roughness: 0.4 }), glass = mat('#d8f0ff', { transparent: true, opacity: 0.45, roughness: 0.1 }), tire = mat('#1d1d1f'), steel = mat('#cfd3d8', { metalness: 0.6, roughness: 0.3 });
  add(box(1.6, 0.8, 0.8), body, [0, 0.75, 0]);
  add(box(1.5, 0.55, 0.7), glass, [0, 1.43, 0]);
  add(box(1.7, 0.05, 0.9), body, [0, 1.73, 0]);
  for (const x of [-0.5, 0.5]) for (const z of [-0.46, 0.46]) { add(new THREE.TorusGeometry(0.28, 0.07, 8, 16), tire, [x, 0.3, z]); add(cyl(0.1, 0.1, 0.06, 10), steel, [x, 0.3, z], [Math.PI / 2, 0, 0]); }
  add(cyl(0.025, 0.025, 1.0, 6), steel, [-0.5, 0.3, 0], [Math.PI / 2, 0, 0]); add(cyl(0.025, 0.025, 1.0, 6), steel, [0.5, 0.3, 0], [Math.PI / 2, 0, 0]); // as roda
  add(cyl(0.025, 0.025, 1.2, 6), steel, [1.2, 0.9, 0], [0, 0, Math.PI / 2]);
  add(cyl(0.22, 0.22, 0.35, 14), steel, [-0.45, 1.33, 0]); // panci
  for (let i = 0; i < 6; i++) add(sph(0.06, 8, 6), mat('#a0663c'), [0.2 + (i % 3) * 0.15, 1.22, -0.1 + Math.floor(i / 3) * 0.15]);
  if (sign) add(new THREE.PlaneGeometry(1.5, 0.4), sign, [0, 0.8, 0.41]);
});

export const kursi = c => makeProp(add => {
  const m = mat(c, { roughness: 0.4 });
  add(box(0.45, 0.05, 0.42), m, [0, 0.45, 0]);
  add(box(0.45, 0.45, 0.05), m, [0, 0.7, -0.2], [-0.12, 0, 0]);
  for (const [x, z] of [[-0.19, -0.17], [0.19, -0.17], [-0.19, 0.17], [0.19, 0.17]]) add(cyl(0.025, 0.02, 0.45, 5), m, [x, 0.22, z]);
});

export const speaker = () => makeProp(add => {
  const b = mat('#1d1d20', { roughness: 0.5 }), cone = mat('#3a3a40');
  add(box(0.8, 1.4, 0.7), b, [0, 0.7, 0]); add(box(0.8, 0.7, 0.7), b, [0, 1.75, 0]);
  add(cyl(0.28, 0.28, 0.04, 16), cone, [0, 0.5, 0.35], [Math.PI / 2, 0, 0]);
  add(cyl(0.18, 0.18, 0.04, 16), cone, [0, 1.05, 0.35], [Math.PI / 2, 0, 0]);
  add(cyl(0.12, 0.12, 0.04, 16), cone, [0, 1.75, 0.35], [Math.PI / 2, 0, 0]);
});

export const sepedaHias = () => makeProp(add => {
  for (const { material, geo } of bicycle('#e63b2e')) add(geo, material, [0, 0, 0], [0, 0, -0.1]);
  add(cyl(0.012, 0.012, 1.1, 4), mat('#dddddd'), [0, 1.2, -0.62]);
  add(new THREE.PlaneGeometry(0.4, 0.13), mat('#e63b2e', D), [0, 1.67, -0.62], [0, Math.PI / 2, 0]);
  add(new THREE.PlaneGeometry(0.4, 0.13), mat('#ffffff', D), [0, 1.54, -0.62], [0, Math.PI / 2, 0]);
  for (const z of [-0.5, 0.5]) add(new THREE.TorusGeometry(0.2, 0.03, 6, 16), mat(z < 0 ? '#ffffff' : '#e63b2e'), [0, 0.32, z], [0, Math.PI / 2, 0]);
}, new THREE.Matrix4().makeRotationZ(0.1));

// =====================================================================
// UMUM: gunung di kejauhan
export function addMountains(root, rand, ok = () => true, tint = '#6d9a7a') {
  const m = new THREE.MeshStandardMaterial({ color: tint, roughness: 1, flatShading: true });
  for (let i = 0; i < 9; i++) {
    const a = i / 9 * Math.PI * 2 + rand() * 0.4, d = 125 + rand() * 25, h = 26 + rand() * 30, r = 34 + rand() * 18;
    if (!ok(a)) continue;
    const g = i % 3 === 0 ? new THREE.CylinderGeometry(r * 0.09, r, h, 10, 3) : new THREE.ConeGeometry(r, h, 10, 3); const p = g.attributes.position;
    for (let k = 0; k < p.count; k++) { const y = p.getY(k); if (y > -h / 2 + 0.1 && y < h / 2 - 0.1) { const an = Math.atan2(p.getZ(k), p.getX(k)), j = 0.9 + 0.2 * (0.5 + 0.5 * Math.sin(an * 3 + i * 1.7) * Math.cos(an * 5 + y * 0.2)); p.setX(k, p.getX(k) * j); p.setZ(k, p.getZ(k) * j); } }
    g.computeVertexNormals();
    const mm = new THREE.Mesh(g, m); mm.position.set(Math.cos(a) * d, h / 2 - 3, Math.sin(a) * d); root.add(mm);
  }
}

/** becak: kursi penumpang di depan (+z), sadel pengayuh di belakang (z -0.9) */
export const becak = () => makeProp(add => {
    const body = new THREE.MeshStandardMaterial({ color: '#2e86c1', roughness: 0.5 }), seat = new THREE.MeshStandardMaterial({ color: '#c62828' }), tire = new THREE.MeshStandardMaterial({ color: '#1d1d1f' }), steel = new THREE.MeshStandardMaterial({ color: '#c0c4c8', metalness: 0.6 }), hood = new THREE.MeshStandardMaterial({ color: '#f2b632', side: THREE.DoubleSide });
    for (const x of [-0.6, 0.6]) add(new THREE.TorusGeometry(0.32, 0.04, 6, 18), tire, [x, 0.34, 0.6], [0, Math.PI / 2, 0]);
    add(new THREE.TorusGeometry(0.32, 0.04, 6, 18), tire, [0, 0.34, -1.2], [0, Math.PI / 2, 0]);
    add(box(1.3, 0.5, 0.9), body, [0, 0.75, 0.6]);
    add(box(1.1, 0.12, 0.6), seat, [0, 1.02, 0.5]);
    add(box(1.1, 0.6, 0.1), seat, [0, 1.3, 0.2]);
    add(new THREE.CylinderGeometry(0.65, 0.65, 1.3, 12, 1, true, 0, Math.PI), hood, [0, 1.35, 0.45], [0, 0, Math.PI / 2]);
    add(cyl(0.03, 0.03, 1.6), steel, [0, 0.7, -0.4], [Math.PI / 2, 0, 0]);
    add(box(0.25, 0.06, 0.3), new THREE.MeshStandardMaterial({ color: '#222' }), [0, 1.05, -0.9]);
  });
