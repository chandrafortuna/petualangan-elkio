// Hewan yang bisa diberi makan + sepeda yang bisa dinaiki.
// Hewan dibuat dari bentuk sederhana (digabung per bahan), lalu dibungkus Group supaya bisa dianimasikan.
import * as THREE from 'three';
import { mat } from './character.js?v=202612210418';
import * as P from './props.js?v=202612210418';

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 8) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, ws = 12, hs = 9) => new THREE.SphereGeometry(r, ws, hs);
const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 6, 12);
const eye = mat('#141414', { roughness: 0.3 });

/** ubah definisi makeProp menjadi Group mesh biasa */
export function propGroup(prop) {
  const g = new THREE.Group();
  for (const { material, geo } of prop) { const m = new THREE.Mesh(geo, material); m.castShadow = true; m.receiveShadow = true; g.add(m); }
  return g;
}
const legs4 = (add, m, x, zf, zb, h, r, y0 = 0) => { for (const [a, b] of [[-x, zf], [x, zf], [-x, zb], [x, zb]]) add(cyl(r, r * 0.8, h, 7), m, [a, y0 + h / 2, b]); };
const eyes = (add, x, y, z, r = 0.035) => { for (const s of [-1, 1]) add(sph(r, 6, 5), eye, [s * x, y, z]); };

const spotMat = (base, spot, n = 40, r = [6, 14]) => P.canvasMat(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.fillStyle = spot; for (let i = 0; i < n; i++) { g.beginPath(); g.ellipse(Math.random() * w, Math.random() * h, r[0] + Math.random() * (r[1] - r[0]), r[0] + Math.random() * (r[1] - r[0]) * 0.7, Math.random() * 3, 0, 7); g.fill(); } });
const stripeMat = (base, s) => P.canvasMat(128, 128, (g, w, h) => { g.fillStyle = base; g.fillRect(0, 0, w, h); g.fillStyle = s; for (let x = 4; x < w; x += 16) { g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + 8, h / 2, x - 2, h); g.lineTo(x + 5, h); g.quadraticCurveTo(x + 13, h / 2, x + 6, 0); g.fill(); } });

export const MODELS = {
  rusa: () => P.makeProp(add => {
    const fur = mat('#a0683a', { roughness: 0.9 }), belly = mat('#e8d3b0'), horn = mat('#d8c8a0'), dark = mat('#3a2a1a');
    add(cap(0.3, 0.8), fur, [0, 1.0, 0], [Math.PI / 2, 0, 0]);
    add(sph(0.22), belly, [0, 0.88, 0], [0, 0, 0], [1, 0.8, 2]);
    legs4(add, fur, 0.16, 0.42, -0.42, 0.8, 0.05);
    add(cyl(0.11, 0.15, 0.6), fur, [0, 1.38, 0.5], [0.55, 0, 0]);
    add(sph(0.17), fur, [0, 1.66, 0.68], [0, 0, 0], [0.9, 0.85, 1.35]);
    add(sph(0.06), dark, [0, 1.62, 0.9]);
    for (const s of [-1, 1]) {
      add(new THREE.ConeGeometry(0.06, 0.2, 6), fur, [s * 0.14, 1.8, 0.62], [0, 0, -s * 0.9]);
      add(cyl(0.02, 0.025, 0.45, 5), horn, [s * 0.08, 2.0, 0.6], [0, 0, -s * 0.35]);
      add(cyl(0.015, 0.02, 0.2, 5), horn, [s * 0.2, 2.1, 0.62], [0, 0, -s * 1.1]);
    }
    eyes(add, 0.1, 1.7, 0.8);
    add(sph(0.08), belly, [0, 1.1, -0.72]);
  }),
  kambing: (c = '#f2efe8') => P.makeProp(add => {
    const fur = mat(c, { roughness: 1 }), horn = mat('#8a7a5a'), dark = mat('#3a3a3a');
    add(cap(0.25, 0.5), fur, [0, 0.66, 0], [Math.PI / 2, 0, 0], [1, 1.05, 1]);
    legs4(add, fur, 0.13, 0.28, -0.28, 0.5, 0.045);
    add(cyl(0.09, 0.12, 0.3), fur, [0, 0.9, 0.36], [0.6, 0, 0]);
    add(sph(0.14), fur, [0, 1.04, 0.48], [0, 0, 0], [0.85, 0.9, 1.4]);
    add(sph(0.05), dark, [0, 0.98, 0.66]);
    add(new THREE.ConeGeometry(0.04, 0.16, 5), fur, [0, 0.86, 0.6], [Math.PI, 0, 0]);
    for (const s of [-1, 1]) { add(new THREE.ConeGeometry(0.03, 0.22, 5), horn, [s * 0.06, 1.2, 0.42], [-0.6, 0, s * 0.2]); add(box(0.16, 0.05, 0.08), fur, [s * 0.16, 1.06, 0.44], [0, 0, s * 0.4]); }
    eyes(add, 0.08, 1.08, 0.56, 0.025);
    add(new THREE.ConeGeometry(0.05, 0.14, 5), fur, [0, 0.8, -0.42], [-2.4, 0, 0]);
  }),
  kucing: (c = '#f29a3a') => P.makeProp(add => {
    const fur = mat(c, { roughness: 0.95 }), wht = mat('#ffffff'), pink = mat('#f2a0a8');
    add(cap(0.11, 0.24), fur, [0, 0.2, 0], [Math.PI / 2, 0, 0]);
    legs4(add, fur, 0.06, 0.12, -0.12, 0.13, 0.025);
    add(sph(0.11), fur, [0, 0.32, 0.2]);
    add(sph(0.05), wht, [0, 0.29, 0.29], [0, 0, 0], [1.2, 0.8, 0.8]);
    add(sph(0.015, 5, 4), pink, [0, 0.31, 0.32]);
    for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.035, 0.08, 4), fur, [s * 0.06, 0.43, 0.19]);
    eyes(add, 0.04, 0.34, 0.3, 0.015);
    add(cyl(0.015, 0.02, 0.3, 5), fur, [0, 0.32, -0.22], [-0.5, 0, 0]);
  }),
  gajah: () => P.makeProp(add => {
    const skin = mat('#8d8a88', { roughness: 0.95 }), tusk = mat('#f6f0de', { roughness: 0.4 }), dark = mat('#5d5a58');
    add(sph(1), skin, [0, 2.0, 0], [0, 0, 0], [1.05, 1.0, 1.5]);
    legs4(add, skin, 0.55, 0.75, -0.75, 1.6, 0.3);
    add(sph(0.7), skin, [0, 2.5, 1.4]);
    for (const s of [-1, 1]) {
      const ear = new THREE.CircleGeometry(0.62, 14); add(ear, mat('#857f7c', { side: THREE.DoubleSide }), [s * 0.62, 2.55, 1.15], [0, s * 0.9, 0], [1, 1.2, 1]);
      add(new THREE.ConeGeometry(0.07, 0.6, 7), tusk, [s * 0.28, 2.0, 1.95], [1.9, 0, 0]);
    }
    const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 2.3, 1.95), new THREE.Vector3(0, 1.7, 2.2), new THREE.Vector3(0, 1.0, 2.15), new THREE.Vector3(0, 0.55, 2.3)]);
    add(new THREE.TubeGeometry(curve, 16, 0.16, 8), skin);
    eyes(add, 0.4, 2.65, 1.9, 0.06);
    add(cyl(0.04, 0.04, 0.8, 5), dark, [0, 2.0, -1.5], [-0.4, 0, 0]);
  }),
  jerapah: () => P.makeProp(add => {
    const fur = spotMat('#f2c46a', '#a8642a', 26, [7, 13]), dark = mat('#6b4226'), ossi = mat('#4a3020');
    add(cap(0.42, 1.0), fur, [0, 2.3, 0], [Math.PI / 2, 0, 0], [0.9, 1, 1]);
    legs4(add, fur, 0.24, 0.55, -0.55, 2.0, 0.07);
    add(cyl(0.16, 0.26, 2.2, 10), fur, [0, 3.5, 0.8], [0.45, 0, 0]);
    add(sph(0.26), fur, [0, 4.55, 1.3], [0, 0, 0], [0.85, 0.85, 1.5]);
    for (const s of [-1, 1]) { add(cyl(0.035, 0.035, 0.28, 5), ossi, [s * 0.09, 4.85, 1.18]); add(sph(0.06, 6, 5), ossi, [s * 0.09, 5.0, 1.18]); add(new THREE.ConeGeometry(0.06, 0.18, 5), fur, [s * 0.2, 4.72, 1.12], [0, 0, -s * 1.2]); }
    eyes(add, 0.15, 4.62, 1.5, 0.04);
    add(box(0.06, 1.2, 0.08), dark, [0, 3.6, 0.6], [0.45, 0, 0]);
    add(cyl(0.025, 0.025, 0.8, 5), fur, [0, 2.2, -1.0], [-0.3, 0, 0]);
  }),
  kelinci: (c = '#ffffff') => P.makeProp(add => {
    const fur = mat(c, { roughness: 1 }), pink = mat('#f2a0b8');
    add(sph(0.16), fur, [0, 0.16, 0], [0, 0, 0], [1, 0.9, 1.3]);
    add(sph(0.11), fur, [0, 0.3, 0.17]);
    for (const s of [-1, 1]) { add(cap(0.035, 0.18), fur, [s * 0.05, 0.48, 0.13], [-0.2, 0, s * 0.15]); add(sph(0.05, 6, 5), fur, [s * 0.08, 0.04, 0.15], [0, 0, 0], [1, 0.6, 1.4]); }
    add(sph(0.02, 5, 4), pink, [0, 0.3, 0.28]);
    eyes(add, 0.06, 0.33, 0.25, 0.02);
    add(sph(0.05, 6, 5), fur, [0, 0.16, -0.21]);
  }),
  kuda: (c = '#8a5230') => P.makeProp(add => {
    const fur = mat(c, { roughness: 0.8 }), mane = mat('#2a1a10'), wht = mat('#f2ede2');
    add(cap(0.36, 1.0), fur, [0, 1.3, 0], [Math.PI / 2, 0, 0]);
    legs4(add, fur, 0.2, 0.55, -0.55, 1.15, 0.065);
    add(cyl(0.16, 0.24, 0.8), fur, [0, 1.8, 0.75], [0.6, 0, 0]);
    add(cap(0.13, 0.4), fur, [0, 2.1, 1.05], [1.2, 0, 0]);
    add(box(0.06, 0.7, 0.18), mane, [0, 1.95, 0.6], [0.6, 0, 0]);
    add(box(0.12, 0.08, 0.4), wht, [0, 2.2, 1.2], [1.2, 0, 0]);
    for (const s of [-1, 1]) add(new THREE.ConeGeometry(0.04, 0.14, 5), fur, [s * 0.07, 2.38, 0.95]);
    eyes(add, 0.11, 2.2, 1.12, 0.03);
    add(cyl(0.05, 0.1, 0.9, 6), mane, [0, 1.1, -0.9], [-0.4, 0, 0]);
  }),
  kerbau: () => P.kerbau(),
  harimau: () => P.makeProp(add => {
    const fur = stripeMat('#e8892e', '#1a1a1a'), wht = mat('#f6efe0'), dark = mat('#1a1a1a');
    add(cap(0.3, 0.9), fur, [0, 0.75, 0], [Math.PI / 2, 0, 0]);
    legs4(add, fur, 0.17, 0.45, -0.45, 0.6, 0.07);
    add(sph(0.3), fur, [0, 0.95, 0.72]);
    add(sph(0.14), wht, [0, 0.86, 0.95], [0, 0, 0], [1.2, 0.8, 0.8]);
    add(sph(0.04, 6, 5), dark, [0, 0.92, 1.02]);
    for (const s of [-1, 1]) add(sph(0.08, 8, 6), fur, [s * 0.2, 1.2, 0.68], [0, 0, 0], [1, 1, 0.5]);
    eyes(add, 0.11, 1.02, 0.98, 0.035);
    add(cyl(0.04, 0.05, 0.9, 6), fur, [0, 0.8, -0.85], [-0.9, 0, 0]);
  }),
  flamingo: () => P.makeProp(add => {
    const pink = mat('#f48fb1', { roughness: 0.7 }), leg = mat('#e57399'), beak = mat('#1a1a1a');
    add(sph(0.25), pink, [0, 1.1, 0], [0, 0, 0], [0.8, 0.75, 1.3]);
    add(cyl(0.02, 0.02, 1.0, 5), leg, [0, 0.5, 0]);
    add(cyl(0.02, 0.02, 0.5, 5), leg, [0, 0.75, -0.1], [1.0, 0, 0]);
    const neck = new THREE.CatmullRomCurve3([new THREE.Vector3(0, 1.2, 0.25), new THREE.Vector3(0, 1.55, 0.1), new THREE.Vector3(0, 1.85, 0.25), new THREE.Vector3(0, 1.85, 0.4)]);
    add(new THREE.TubeGeometry(neck, 10, 0.04, 6), pink);
    add(sph(0.07, 8, 6), pink, [0, 1.86, 0.42]);
    add(new THREE.ConeGeometry(0.03, 0.12, 5), beak, [0, 1.8, 0.52], [2.2, 0, 0]);
  }),
  komodo: () => P.makeProp(add => {
    const skin = mat('#6f6a52', { roughness: 1 }), tongue = mat('#f2c14e');
    add(cap(0.22, 1.0), skin, [0, 0.28, 0], [Math.PI / 2, 0, 0], [1.3, 0.8, 1]);
    add(new THREE.ConeGeometry(0.17, 1.3, 8), skin, [0, 0.22, -1.25], [-Math.PI / 2, 0, 0]);
    add(sph(0.16), skin, [0, 0.3, 0.75], [0, 0, 0], [0.9, 0.65, 1.5]);
    for (const [x, z] of [[-0.3, 0.4], [0.3, 0.4], [-0.3, -0.4], [0.3, -0.4]]) add(cyl(0.05, 0.05, 0.3, 5), skin, [x, 0.12, z], [0, 0, x > 0 ? -0.9 : 0.9]);
    add(box(0.02, 0.01, 0.18), tongue, [0, 0.26, 1.02]);
    eyes(add, 0.09, 0.36, 0.86, 0.02);
  }),
  merpati: () => P.makeProp(add => {
    const grey = mat('#8d97a6', { roughness: 0.8 }), dark = mat('#5d6676'), green = mat('#6ab28f', { metalness: 0.3 }), orange = mat('#e0703a');
    for (const [x, z, r] of [[0, 0, 0], [0.5, 0.3, 1.2], [-0.45, 0.35, 2.6], [0.2, -0.5, 4], [-0.35, -0.4, 5.2]]) {
      const c = Math.cos(r), s = Math.sin(r);
      add(sph(0.09, 8, 6), grey, [x, 0.12, z], [0, r, 0], [0.9, 0.8, 1.4]);
      add(sph(0.055, 8, 6), dark, [x + s * 0.11, 0.22, z + c * 0.11]);
      add(sph(0.05, 6, 5), green, [x + s * 0.08, 0.16, z + c * 0.08]);
      add(new THREE.ConeGeometry(0.015, 0.05, 4), orange, [x + s * 0.17, 0.21, z + c * 0.17], [Math.PI / 2, r, 0, 'YXZ']);
    }
  }),
};
export const PET_INFO = {
  kerbau: { name: 'kerbau', food: '🌿', foodName: 'rumput', r: 2.4, h: 1.6 },
  ayam: { name: 'ayam', food: '🌽', foodName: 'jagung', r: 1.6, h: 0.8 },
  rusa: { name: 'rusa', food: '🥕', foodName: 'wortel', r: 2.2, h: 2.1 },
  kambing: { name: 'kambing', food: '🍃', foodName: 'daun', r: 1.8, h: 1.2 },
  kucing: { name: 'kucing', food: '🐟', foodName: 'ikan', r: 1.5, h: 0.6 },
  gajah: { name: 'gajah', food: '🍌', foodName: 'pisang', r: 3.6, h: 3.4 },
  jerapah: { name: 'jerapah', food: '🍃', foodName: 'daun akasia', r: 3.0, h: 5.2 },
  kelinci: { name: 'kelinci', food: '🥕', foodName: 'wortel', r: 1.4, h: 0.6 },
  kuda: { name: 'kuda', food: '🥕', foodName: 'wortel', r: 2.4, h: 2.4 },
  merpati: { name: 'burung merpati', food: '🌾', foodName: 'biji-bijian', r: 1.8, h: 0.5 },
};

// ---------- hati yang melayang saat hewan diberi makan ----------
let heartTex = null;
function heartSprite() {
  if (!heartTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    g.fillStyle = '#ff4f7b'; g.beginPath(); g.moveTo(32, 56); g.bezierCurveTo(4, 36, 4, 10, 20, 10); g.bezierCurveTo(28, 10, 32, 18, 32, 22); g.bezierCurveTo(32, 18, 36, 10, 44, 10); g.bezierCurveTo(60, 10, 60, 36, 32, 56); g.fill();
    heartTex = new THREE.CanvasTexture(c); heartTex.colorSpace = THREE.SRGBColorSpace;
  }
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: heartTex, transparent: true, depthWrite: false })); s.scale.set(0.45, 0.45, 1); return s;
}

/**
 * Buat hewan peliharaan yang bisa diberi makan.
 * wander: radius jalan-jalan kecil di sekitar titik asal (0 = diam).
 */
export function makePet(kind, x, z, ry = 0, { scale = 1, wander = 0, color, id, y = 0 } = {}) {
  const obj = kind === 'ayam' ? makeChickenG() : propGroup(color ? MODELS[kind](color) : MODELS[kind]());
  const body = new THREE.Group(); body.add(obj);
  const root = new THREE.Group(); root.add(body); root.position.set(x, y, z); root.rotation.y = ry; root.scale.setScalar(scale);
  const info = PET_INFO[kind];
  const pet = {
    kind, id, root, info, home: [x, z], eatT: 0, cool: 0, hearts: [], ph: Math.random() * 6,
    get x() { return root.position.x; }, get z() { return root.position.z; },
    feed() { this.eatT = 2.6; this.cool = 3.5; for (let i = 0; i < 5; i++) { const h = heartSprite(); h.position.set((Math.random() - 0.5) * 0.6, info.h / scale + Math.random() * 0.3, (Math.random() - 0.5) * 0.6); h.userData.v = 0.6 + Math.random() * 0.5; h.userData.d = i * 0.25; h.visible = false; root.add(h); this.hearts.push(h); } },
    update(dt, t) {
      this.cool -= dt;
      if (this.eatT > 0) {
        this.eatT -= dt;
        body.rotation.x = Math.max(0, Math.sin(this.eatT * 9)) * 0.14;
      } else {
        body.rotation.x *= 0.9;
        if (wander > 0) {
          const a = t * 0.18 + this.ph, tx = this.home[0] + Math.cos(a) * wander, tz = this.home[1] + Math.sin(a * 1.3) * wander * 0.7;
          const dx = tx - root.position.x, dz = tz - root.position.z, d = Math.hypot(dx, dz);
          if (d > 0.05) { root.position.x += dx * Math.min(1, dt * 0.8); root.position.z += dz * Math.min(1, dt * 0.8); const yaw = Math.atan2(dx, dz); root.rotation.y += Math.atan2(Math.sin(yaw - root.rotation.y), Math.cos(yaw - root.rotation.y)) * Math.min(1, dt * 3); }
          if (kind === 'ayam') obj.children[0].rotation.x = Math.abs(Math.sin(t * 8 + this.ph)) * 0.3;
        } else body.rotation.x = Math.max(0, Math.sin(t * 0.6 + this.ph) - 0.85) * 0.6; // sesekali merumput
      }
      for (let i = this.hearts.length - 1; i >= 0; i--) {
        const h = this.hearts[i]; h.userData.d -= dt; if (h.userData.d > 0) continue;
        h.visible = true; h.position.y += h.userData.v * dt / scale; h.material.opacity = Math.max(0, h.material.opacity - dt * 0.55);
        if (h.material.opacity <= 0) { root.remove(h); h.material.dispose(); this.hearts.splice(i, 1); }
      }
    },
  };
  return pet;
}
function makeChickenG() {
  const g = new THREE.Group(); const body = new THREE.Group(); g.add(body);
  const m = (geo, c, x, y, z) => { const o = new THREE.Mesh(geo, mat(c)); o.position.set(x, y, z); o.castShadow = true; return o; };
  body.add(m(sph(0.25, 10, 8), '#ffffff', 0, 0.35, 0));
  body.add(m(sph(0.14, 10, 8), '#ffffff', 0, 0.58, 0.18));
  const bk = m(new THREE.ConeGeometry(0.05, 0.12, 6), '#f2a33a', 0, 0.57, 0.34); bk.rotation.x = Math.PI / 2; body.add(bk);
  body.add(m(box(0.04, 0.1, 0.14), '#e23a2a', 0, 0.73, 0.18));
  for (const s of [-1, 1]) g.add(m(cyl(0.02, 0.02, 0.2, 4), '#f2a33a', s * 0.08, 0.1, 0));
  return g;
}

// ---------- kendaraan yang bisa dinaiki: sepeda, motor, gerobak dorong ----------
// kind: 'sepeda' (dikayuh, teman dibonceng), 'motor' (dikendarai, teman dibonceng), 'gerobak' (didorong, teman duduk di atasnya)
// x, z = titik tempat pemain berdiri/duduk; yaw = arah hadap kendaraan
const vehCache = new Map();
export const VEHICLE = {
  sepeda: { name: 'sepeda', icon: '🚲', on: 'Naik sepeda', off: 'Turun dari sepeda', speed: 8.5, run: 11, turn: 6, r: 0.55, back: 0.5, scale: 0.82 },
  motor: { name: 'motor', icon: '🛵', on: 'Naik motor', off: 'Turun dari motor', speed: 9.5, run: 12.5, turn: 5, r: 0.6, back: 0.45, scale: 0.9, col: 0.65 },
  gerobak: { name: 'gerobak', icon: '🛒', on: 'Dorong gerobak', off: 'Lepas gerobak', speed: 3.6, run: 5.2, turn: 3.5, r: 0.45, scale: 1, col: 0.95, front: 1.85, hold: 1.85 },
  // becak: pengayuh di sadel belakang (lebih tinggi), teman duduk di kursi penumpang depan
  becak: { name: 'becak', icon: '🛺', on: 'Naik becak', off: 'Turun dari becak', speed: 6, run: 8, turn: 3.8, r: 0.5, scale: 1, col: 0.95, front: 1.3, hold: 0.9, seatY: 0.38, pass: [1.4, 0.45] },
};
export function makeVehicle(kind, x, z, yaw = 0, opt = {}, id) {
  const V = VEHICLE[kind];
  const key = kind + (opt.color || '') + (opt.signText || '');
  if (!vehCache.has(key)) vehCache.set(key, kind === 'becak' ? P.becak() : kind === 'motor' ? P.motor(opt.color || '#c62828') : kind === 'gerobak' ? P.gerobak(opt.signText ? P.signMat(opt.signText, opt.signBg || '#c62828') : null, opt.color || '#2e86c1') : P.bicycle(opt.color || '#e63b2e'));
  const g = propGroup(vehCache.get(key));
  const holder = new THREE.Group(); holder.add(g);
  if (kind === 'sepeda') g.rotation.z = -0.1; // batalkan kemiringan bawaan prop
  else if (kind === 'motor') g.rotation.z = -0.12;
  else if (kind === 'gerobak') { g.rotation.y = Math.PI / 2; g.position.z = V.hold; } // gerobak: pegangan menghadap pemain, badan di depan
  else g.position.z = V.hold; // becak: sadel pengayuh tepat di titik pemain
  const root = new THREE.Group(); root.add(holder); root.scale.setScalar(V.scale);
  const fwd = () => [Math.sin(root.rotation.y), Math.cos(root.rotation.y)];
  const v = {
    id, kind, V, root, holder, riding: false, col: null,
    get x() { return root.position.x; }, get z() { return root.position.z; },
    // titik pusat badan kendaraan (untuk tabrakan)
    center() { const [fx, fz] = fwd(); const f = (V.front || 0) * V.scale; return [root.position.x + fx * f, root.position.z + fz * f]; },
    lay(px, pz, yaw) {
      this.riding = false; root.position.set(px, kind === 'sepeda' ? 0.05 : 0, pz); root.rotation.set(0, yaw, 0);
      if (kind === 'sepeda') { holder.rotation.set(0, 0, 1.38); holder.position.set(0, 0.04, 0); } // sepeda direbahkan
      else holder.rotation.set(0, 0, kind === 'motor' ? 0.1 : 0); // motor berdiri dengan standar samping
      if (this.col) { const [cx, cz] = this.center(); this.col.x = cx; this.col.z = cz; this.col.r = V.col; }
    },
    ride() { this.riding = true; holder.rotation.set(0, 0, 0); holder.position.set(0, 0, 0); if (this.col) this.col.r = 0; },
  };
  v.lay(x, z, yaw);
  return v;
}
export const makeBike = (x, z, ry = 0, color = '#e63b2e', id) => makeVehicle('sepeda', x, z, ry, { color }, id);
