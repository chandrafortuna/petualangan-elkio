// Tema level 5–10: kota, stasiun, pasar, kebun binatang, perkemahan gunung, candi.
// Dipanggil dari buildWorld dengan "kit" berisi helper bersama (put, rect, circle, isFree, dll).
import * as THREE from 'three';
import * as P from './props.js?v=202612250436';
import { MA } from './mutiara-data.js?v=202612250436';

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, s = 10) => new THREE.CylinderGeometry(rt, rb, h, s);
const sph = (r, ws = 12, hs = 9) => new THREE.SphereGeometry(r, ws, hs);

// ---------- tekstur ----------
const texCache = new Map();
function tex(key, w, h, draw, rep) {
  const k = key + rep;
  if (!texCache.has(k)) {
    const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.wrapS = t.wrapT = THREE.RepeatWrapping;
    texCache.set(k, t);
  }
  return texCache.get(k);
}
const tiles = (base, line, n = 4) => (g, w, h) => {
  g.fillStyle = base; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 260; i++) { const v = Math.random() * 30 - 15; g.fillStyle = `rgba(${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${v > 0 ? 255 : 0},${Math.abs(v) / 300})`; g.fillRect(Math.random() * w, Math.random() * h, 6, 6); }
  g.strokeStyle = line; g.lineWidth = 2; for (let i = 0; i <= n; i++) { g.beginPath(); g.moveTo(i * w / n, 0); g.lineTo(i * w / n, h); g.stroke(); g.beginPath(); g.moveTo(0, i * h / n); g.lineTo(w, i * h / n); g.stroke(); }
};
const windowsTex = (wall, glass, cols = 4, rows = 4, shop) => (g, w, h) => {
  g.fillStyle = wall; g.fillRect(0, 0, w, h);
  const cw = w / cols, rh = h / rows;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    if (shop && r === rows - 1) continue;
    g.fillStyle = 'rgba(0,0,0,.18)'; g.fillRect(c * cw + cw * 0.15, r * rh + rh * 0.18, cw * 0.7, rh * 0.62);
    g.fillStyle = glass; g.fillRect(c * cw + cw * 0.18, r * rh + rh * 0.2, cw * 0.64, rh * 0.56);
    g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(c * cw + cw * 0.2, r * rh + rh * 0.22, cw * 0.15, rh * 0.5);
  }
  if (shop) { g.fillStyle = '#3a3a3a'; g.fillRect(0, h - rh, w, rh); for (let c = 0; c < cols; c++) { g.fillStyle = '#9fd3f0'; g.fillRect(c * cw + 6, h - rh + 10, cw - 12, rh - 14); } }
};

export function buildTheme(theme, K) {
  const B = BUILD[theme]; if (B) B(K);
}

// ---------- helper bersama ----------
function helpers(K) {
  const { root, mesh, mat, rect, circle } = K;
  const pave = (x0, x1, z0, z1, key, draw, tileSize = 4, y = 0.012) => {
    const t = tex(key, 256, 256, draw, ''), t2 = t.clone(); t2.needsUpdate = true; t2.repeat.set((x1 - x0) / tileSize, (z1 - z0) / tileSize);
    const m = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), new THREE.MeshStandardMaterial({ map: t2, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -1 }));
    m.rotation.x = -Math.PI / 2; m.position.set((x0 + x1) / 2, y, (z0 + z1) / 2); m.receiveShadow = true; root.add(m); return m;
  };
  // gedung kotak dengan jendela; face = arah depan (0:+z, 1:+x, 2:-z, 3:-x)
  const building = (x, z, w, d, h, wall, { glass = '#8ec9ee', roof = '#6b6f75', sign, signBg = '#1f5fa8', face = 0, shop = false, col = true } = {}) => {
    const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = face * Math.PI / 2; root.add(g);
    const floors = Math.max(1, Math.round(h / 3));
    const mk = (cols) => { const t = tex(`win${wall}${glass}${cols}${floors}${shop}`, 256, 256, windowsTex(wall, glass, cols, floors, shop), ''); return new THREE.MeshStandardMaterial({ map: t, roughness: 0.85 }); };
    const mF = mk(Math.max(2, Math.round(w / 2.5))), mS = mk(Math.max(2, Math.round(d / 2.5)));
    g.add(mesh(box(w, h, d), [mS, mS, mat(roof), mat(roof), mF, mF], 0, h / 2, 0));
    g.add(mesh(box(w + 0.3, 0.35, d + 0.3), mat(roof), 0, h + 0.17, 0));
    if (sign) { const s = K.textPlane(sign, { w: Math.min(w * 0.85, 9), h: 1.1, bg: signBg, border: '#ffffff', font: 'bold 50px "Baloo 2", sans-serif' }); s.position.set(0, Math.min(h - 0.8, 4.2), d / 2 + 0.06); g.add(s); }
    if (col) { const hw = face % 2 ? d / 2 : w / 2, hd = face % 2 ? w / 2 : d / 2; rect(x - hw, x + hw, z - hd, z + hd); }
    return g;
  };
  const lamp = (x, z, h = 4.6) => {
    root.add(mesh(cyl(0.07, 0.1, h, 6), mat('#4a5058', { metalness: 0.5, roughness: 0.4 }), x, h / 2, z));
    root.add(mesh(box(0.9, 0.08, 0.12), mat('#4a5058'), x + 0.4, h, z));
    root.add(mesh(box(0.5, 0.14, 0.28), mat('#fff6c8', { emissive: '#ffe9a0', emissiveIntensity: 0.6 }), x + 0.8, h - 0.08, z));
    circle(x, z, 0.25);
  };
  const bench = (x, z, ry = 0, c = '#a0703f') => K.put(benchProp(c), x, z, ry, 1, 0.7);
  const sign = (x, z, text, ry = 0, bg = '#2e6b2a', w = 2.6, h = 1) => { const s = K.textPlane(text, { w, h, bg, border: '#f2c14e', font: 'bold 46px "Baloo 2", sans-serif' }); s.position.set(x, 1.7, z); s.rotation.y = ry; root.add(s); root.add(mesh(box(0.12, 1.7, 0.12), mat('#6b4226'), x, 0.85, z)); circle(x, z, 0.3); };
  return { pave, building, lamp, bench, sign };
}
const propCache = new Map();
const cached = (key, fn) => { if (!propCache.has(key)) propCache.set(key, fn()); return propCache.get(key); };
const benchProp = c => cached('bench' + c, () => P.makeProp(add => {
  const w = new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }), iron = new THREE.MeshStandardMaterial({ color: '#33363b', roughness: 0.5, metalness: 0.4 });
  for (const z of [-0.15, 0, 0.15]) add(box(1.8, 0.05, 0.12), w, [0, 0.45, z]);
  for (const y of [0.65, 0.8]) add(box(1.8, 0.1, 0.04), w, [0, y, -0.25]);
  for (const x of [-0.8, 0.8]) { add(box(0.06, 0.45, 0.4), iron, [x, 0.22, 0]); add(box(0.06, 0.5, 0.05), iron, [x, 0.65, -0.24]); }
}));
const carProp = c => cached('car' + c, () => P.makeProp(add => {
  const body = new THREE.MeshStandardMaterial({ color: c, roughness: 0.35, metalness: 0.4 }), glass = new THREE.MeshStandardMaterial({ color: '#2a3d52', roughness: 0.1, metalness: 0.6 }), tire = new THREE.MeshStandardMaterial({ color: '#1d1d1f' }), light = new THREE.MeshStandardMaterial({ color: '#fff6c8', emissive: '#fff0a0', emissiveIntensity: 0.5 }), rear = new THREE.MeshStandardMaterial({ color: '#d63a2f', emissive: '#a01010', emissiveIntensity: 0.4 });
  add(box(1.7, 0.6, 3.8), body, [0, 0.6, 0]);
  add(box(1.5, 0.55, 2.0), glass, [0, 1.15, -0.2]);
  add(box(1.52, 0.08, 2.0), body, [0, 1.45, -0.2]);
  for (const [x, z] of [[-0.8, 1.2], [0.8, 1.2], [-0.8, -1.2], [0.8, -1.2]]) add(new THREE.CylinderGeometry(0.34, 0.34, 0.25, 14), tire, [x, 0.34, z], [0, 0, Math.PI / 2]);
  for (const x of [-0.55, 0.55]) { add(box(0.35, 0.18, 0.05), light, [x, 0.7, 1.91]); add(box(0.35, 0.15, 0.05), rear, [x, 0.7, -1.91]); }
}));
const busProp = () => cached('bus', () => P.makeProp(add => {
  const body = new THREE.MeshStandardMaterial({ color: '#2e86c1', roughness: 0.4, metalness: 0.3 }), stripe = new THREE.MeshStandardMaterial({ color: '#ffffff' }), glass = new THREE.MeshStandardMaterial({ color: '#2a3d52', roughness: 0.1, metalness: 0.6 }), tire = new THREE.MeshStandardMaterial({ color: '#1d1d1f' });
  add(box(2.4, 2.6, 9), body, [0, 1.6, 0]);
  add(box(2.42, 0.9, 8.2), glass, [0, 2.1, -0.2]);
  add(box(2.42, 0.25, 9.02), stripe, [0, 1.2, 0]);
  add(box(2.2, 1.0, 0.05), glass, [0, 2.0, 4.51]);
  for (const [x, z] of [[-1.1, 3], [1.1, 3], [-1.1, -3], [1.1, -3]]) add(new THREE.CylinderGeometry(0.5, 0.5, 0.3, 14), tire, [x, 0.5, z], [0, 0, Math.PI / 2]);
}));
const treePot = () => cached('treepot', () => P.makeProp(add => {
  const pot = new THREE.MeshStandardMaterial({ color: '#b9b2a6', roughness: 0.9 }), trunk = new THREE.MeshStandardMaterial({ color: '#7a5232' }), leaf = new THREE.MeshStandardMaterial({ color: '#3f9a35', roughness: 0.85 });
  add(cyl(0.7, 0.6, 0.6), pot, [0, 0.3, 0]);
  add(cyl(0.1, 0.14, 2.2, 6), trunk, [0, 1.6, 0]);
  add(new THREE.IcosahedronGeometry(1.1, 1), leaf, [0, 3.1, 0], [0, 0, 0], [1, 0.9, 1]);
}));
const trafficLight = () => cached('tl', () => P.makeProp(add => {
  const pole = new THREE.MeshStandardMaterial({ color: '#3a3f45', metalness: 0.4, roughness: 0.4 }), boxM = new THREE.MeshStandardMaterial({ color: '#1f1f22' });
  add(cyl(0.08, 0.1, 4.2, 8), pole, [0, 2.1, 0]);
  add(box(0.45, 1.3, 0.35), boxM, [0, 3.9, 0.15]);
  add(cyl(0.12, 0.12, 0.05, 10), new THREE.MeshStandardMaterial({ color: '#ff3b30', emissive: '#ff2a1a', emissiveIntensity: 0.9 }), [0, 4.3, 0.34], [Math.PI / 2, 0, 0]);
  add(cyl(0.12, 0.12, 0.05, 10), new THREE.MeshStandardMaterial({ color: '#6b5a1a' }), [0, 3.9, 0.34], [Math.PI / 2, 0, 0]);
  add(cyl(0.12, 0.12, 0.05, 10), new THREE.MeshStandardMaterial({ color: '#1a5a2a' }), [0, 3.5, 0.34], [Math.PI / 2, 0, 0]);
}));
const roadSign = (key, draw) => cached('rs' + key, () => {
  const t = tex('rsign' + key, 128, 128, draw, '');
  const face = new THREE.MeshStandardMaterial({ map: t, roughness: 0.6, transparent: true, alphaTest: 0.5, side: THREE.DoubleSide });
  return P.makeProp(add => { add(cyl(0.05, 0.05, 2.6, 6), new THREE.MeshStandardMaterial({ color: '#9aa1a8', metalness: 0.5 }), [0, 1.3, 0]); add(new THREE.PlaneGeometry(0.8, 0.8), face, [0, 2.5, 0.06]); });
});
const SIGNS = {
  stop: (g) => { g.fillStyle = '#d32f2f'; g.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; g.lineTo(64 + Math.cos(a) * 60, 64 + Math.sin(a) * 60); } g.fill(); g.fillStyle = '#fff'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('STOP', 64, 66); },
  noP: (g) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#d32f2f'; g.lineWidth = 12; g.beginPath(); g.arc(64, 64, 52, 0, 7); g.stroke(); g.fillStyle = '#1f4fa0'; g.font = 'bold 64px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 64, 68); g.beginPath(); g.moveTo(28, 28); g.lineTo(100, 100); g.stroke(); },
  school: (g) => { g.fillStyle = '#f2c14e'; g.beginPath(); g.moveTo(64, 6); g.lineTo(122, 64); g.lineTo(64, 122); g.lineTo(6, 64); g.closePath(); g.fill(); g.strokeStyle = '#1a1a1a'; g.lineWidth = 5; g.stroke(); g.fillStyle = '#1a1a1a'; for (const x of [50, 78]) { g.beginPath(); g.arc(x, 44, 8, 0, 7); g.fill(); g.fillRect(x - 6, 54, 12, 28); g.fillRect(x - 6, 82, 4, 16); g.fillRect(x + 2, 82, 4, 16); } },
  parkir: (g) => { g.fillStyle = '#1f4fa0'; g.fillRect(8, 8, 112, 112); g.fillStyle = '#fff'; g.font = 'bold 84px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('P', 64, 70); },
  busstop: (g) => { g.fillStyle = '#1f4fa0'; g.fillRect(8, 8, 112, 112); g.fillStyle = '#fff'; g.fillRect(28, 34, 72, 44); g.fillStyle = '#1f4fa0'; g.fillRect(34, 40, 60, 18); g.fillStyle = '#fff'; g.beginPath(); g.arc(42, 84, 8, 0, 7); g.arc(86, 84, 8, 0, 7); g.fill(); },
};

// ======================================================================
const BUILD = {
  // ---------------- LEVEL 5: KOTA ----------------
  kota(K) {
    const { root, mesh, mat, rect, circle, put, rand, isFree, updaters, scatter } = K;
    const H = helpers(K);
    // alun-alun berpaving
    H.pave(-40, 40, -52, 11, 'paveKota', tiles('#cfc9bd', '#b5ae9f'), 3);
    H.pave(-40, 40, 20, 44, 'paveKota', tiles('#cfc9bd', '#b5ae9f'), 3);
    // jalan raya utama (z 11..20) & jalan samping (x ±36)
    const roadT = tex('road', 256, 256, (g, w, h) => { g.fillStyle = '#4a4d52'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = 60 + Math.random() * 40; g.fillStyle = `rgb(${v},${v},${v + 4})`; g.fillRect(Math.random() * w, Math.random() * h, 2, 2); } g.fillStyle = '#f2f2f2'; g.fillRect(0, h / 2 - 3, w * 0.55, 6); }, '');
    const road = (cx, cz, L, W, ry) => { const t = roadT.clone(); t.needsUpdate = true; t.repeat.set(L / 8, 1); const m = new THREE.Mesh(new THREE.PlaneGeometry(L, W), new THREE.MeshStandardMaterial({ map: t, roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -2 })); m.rotation.set(-Math.PI / 2, 0, ry); m.position.set(cx, 0.02, cz); m.receiveShadow = true; root.add(m); };
    road(0, 15.5, 240, 8, 0); road(-36, -16, 70, 7, Math.PI / 2); road(36, -16, 70, 7, Math.PI / 2);
    // trotoar
    for (const z of [10.9, 20.1]) { const c = mesh(box(240, 0.16, 0.5), mat('#d9d4c8'), 0, 0.08, z, false); root.add(c); }
    // zebra cross
    { const zm = new THREE.MeshStandardMaterial({ color: '#f5f5f5', roughness: 0.7, polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6 });
      for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 0.5), zm); s.rotation.x = -Math.PI / 2; s.position.set(0, 0.05, 12.2 + i * 0.95); s.receiveShadow = true; root.add(s); } }
    // lampu lalu lintas (berganti warna)
    put(trafficLight(), -3.4, 10.4, 0, 1, 0.25); put(trafficLight(), 3.4, 20.6, Math.PI, 1, 0.25);
    put(roadSign('stop', SIGNS.stop), -5.2, 10.5, 0, 1, 0.2); put(roadSign('school', SIGNS.school), 22, 10.4, 0, 1, 0.2);
    put(roadSign('noP', SIGNS.noP), -24, 20.6, Math.PI, 1, 0.2); put(roadSign('parkir', SIGNS.parkir), 30, 20.6, Math.PI, 1, 0.2);
    // mobil & bus yang berjalan (berhenti bila ada anak di depan / di zebra cross)
    const cars = [];
    const lanes = [{ z: 13.5, dir: 1 }, { z: 17.5, dir: -1 }];
    const kinds = [[carProp('#e63b2e'), 2.2], [carProp('#f2f2f2'), 2.2], [busProp(), 5], [carProp('#2e86c1'), 2.2], [carProp('#f2c14e'), 2.2], [carProp('#3a3a3a'), 2.2]];
    kinds.forEach(([pr, len], i) => {
      const lane = lanes[i % 2]; const g = P_group(pr); g.position.set(-100 + i * 36, 0, lane.z); g.rotation.y = lane.dir > 0 ? Math.PI / 2 : -Math.PI / 2; root.add(g);
      cars.push({ g, lane, len, v: 8, x: -100 + i * 36 });
    });
    updaters.push((dt, t, pp) => {
      for (const c of cars) {
        let target = 8.5;
        const ahead = (c.lane.dir > 0 ? 1 : -1);
        // pejalan di depan mobil
        if (pp && Math.abs(pp.z - c.lane.z) < 2.6) { const dx = (pp.x - c.x) * ahead; if (dx > 0 && dx < c.len + 7) target = 0; }
        // anak sedang di zebra cross
        if (pp && Math.abs(pp.x) < 3 && pp.z > 10.5 && pp.z < 20.5) { const dz = (0 - c.x) * ahead; if (dz > c.len && dz < c.len + 10) target = 0; }
        // jaga jarak dengan mobil di depan
        for (const o of cars) if (o !== c && o.lane === c.lane) { const d = (o.x - c.x) * ahead; if (d > 0 && d < o.len + c.len + 3) target = 0; }
        c.v += (target - c.v) * Math.min(1, dt * (target ? 1.2 : 4));
        c.x += c.v * ahead * dt; if (c.x > 120) c.x = -120; if (c.x < -120) c.x = 120;
        c.g.position.x = c.x;
      }
    });
    // gedung
    const cols = ['#f2e6d0', '#e8d9c4', '#d9e4ec', '#f6e2d6', '#e6efe0', '#efe0f0'];
    H.building(-24, 32, 9, 8, 7, cols[0], { sign: 'TOKO BUKU', signBg: '#c62828', face: 2, shop: true });
    H.building(-13, 33, 8, 8, 9, cols[2], { sign: 'APOTEK', signBg: '#2fa36a', face: 2, shop: true });
    H.building(13, 33, 8, 8, 9, cols[3], { sign: 'ROTI ENAK', signBg: '#e6a400', face: 2, shop: true });
    H.building(24, 32, 9, 8, 7, cols[4], { sign: 'RUMAH MAKAN', signBg: '#8e3b2f', face: 2, shop: true });
    H.building(28, -2, 8, 8, 6, '#f6e7c8', { sign: 'KANTOR POS', signBg: '#f08a24', face: 3, glass: '#bfe3f6' });
    H.building(25, -27, 11, 9, 8, '#e9eef5', { sign: 'PERPUSTAKAAN', signBg: '#5b3fa0', face: 3 });
    H.building(0, -43, 22, 10, 14, '#dfe8ef', { sign: 'BANK KOTA KEMBANG', signBg: '#1f5fa8', glass: '#7fbfe6' });
    H.building(-28, 1, 6, 5, 4, '#ffffff', { sign: 'POS POLISI', signBg: '#3a3226', face: 1 });
    // gedung tinggi di pinggir kota
    for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) {
      const h = 10 + rand() * 16, z = -44 + i * 15; H.building(sx * (47 + rand() * 4), z, 8 + rand() * 3, 9, h, cols[i % cols.length], { face: sx > 0 ? 3 : 1, glass: i % 2 ? '#8ec9ee' : '#a6d8f0' });
    }
    // gedung latar (siluet kota)
    for (let i = 0; i < 26; i++) { const a = i / 26 * Math.PI * 2, d = 72 + rand() * 14, h = 14 + rand() * 30; const b = H.building(Math.cos(a) * d, Math.sin(a) * d, 10, 10, h, cols[i % cols.length], { col: false }); b.rotation.y = -a + Math.PI / 2; }
    // halte bus
    { const g = new THREE.Group(); g.position.set(-12, 0, 22.2); root.add(g);
      for (const x of [-2, 2]) g.add(mesh(cyl(0.06, 0.06, 2.6, 6), mat('#4a5058'), x, 1.3, 0.6));
      g.add(mesh(box(4.6, 0.12, 1.8), mat('#2e86c1'), 0, 2.65, 0.2));
      g.add(mesh(box(4.4, 1.6, 0.06), mat('#bfe3f6', { transparent: true, opacity: 0.5 }), 0, 1.6, -0.5));
      put(benchProp('#2e86c1'), -12, 22, 0, 1, 0); rect(-14.4, -9.6, 21.6, 22.9);
      put(roadSign('bus', SIGNS.busstop), -15, 21.4, 0, 1, 0.2); }
    // taman kota dengan air mancur
    { const fx = -24, fz = -28;
      root.add(mesh(cyl(3.6, 3.8, 0.6, 28), mat('#b9b2a6'), fx, 0.3, fz));
      const water = mesh(cyl(3.3, 3.3, 0.1, 28), new THREE.MeshStandardMaterial({ color: '#4fb3e6', roughness: 0.1, transparent: true, opacity: 0.85 }), fx, 0.58, fz, false); root.add(water);
      root.add(mesh(cyl(0.4, 0.6, 1.6, 12), mat('#d9d4c8'), fx, 0.9, fz));
      const jet = mesh(new THREE.ConeGeometry(0.5, 1.8, 12, 1, true), new THREE.MeshStandardMaterial({ color: '#bfe8ff', transparent: true, opacity: 0.55, side: THREE.DoubleSide }), fx, 2.5, fz, false); root.add(jet);
      updaters.push((dt, t) => { jet.scale.y = 1 + Math.sin(t * 4) * 0.12; jet.rotation.y += dt * 2; });
      circle(fx, fz, 3.9);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; H.bench(fx + Math.cos(a) * 6.2, fz + Math.sin(a) * 6.2, -a - Math.PI / 2); }
      K.addFlowers(fx, fz, 8, 50);
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.5, x = fx + Math.cos(a) * 9.5, z = fz + Math.sin(a) * 9.5; if (x > -29.5) K.addRoundTree(x, z, 1); } // jangan ke jalan samping (x -39.5..-32.5)
      K.addPet('merpati', fx + 5, fz + 3, 0.4, { wander: 1.2 });
    }
    // lampu jalan & pohon di pot sepanjang trotoar
    for (let x = -34; x <= 34; x += 11) { if (Math.abs(x) > 3) { H.lamp(x, 10.2); H.lamp(x + 5, 20.8); } }
    for (let x = -30; x <= 30; x += 11) if (Math.abs(x) > 6) put(treePot(), x, 8.6, 0, 1, 0.75);
    // tempat sampah, bangku, hidran
    const bin = cached('bin', () => P.makeProp(add => { add(cyl(0.3, 0.26, 0.8, 10), new THREE.MeshStandardMaterial({ color: '#2fa36a' }), [-0.35, 0.4, 0]); add(cyl(0.3, 0.26, 0.8, 10), new THREE.MeshStandardMaterial({ color: '#f2b632' }), [0.35, 0.4, 0]); }));
    for (const [x, z] of [[-8, 9], [9, 9], [-20, -10], [20, -14], [8, -32]]) put(bin, x, z, 0, 1, 0.6);
    for (const [x, z, r] of [[-30, -8, 1.5], [10, -20, 0], [-8, -20, 0], [30, 14.5, 0]]) if (isFree(x, z, 1)) H.bench(x, z, r);
    // motor parkir di depan ruko
    for (let i = 0; i < 5; i++) K.addVehicle('motor', -28 + i * 1.3, 24.5, Math.PI, { color: i % 2 ? '#c62828' : '#1f4e8c' });
    scatter(treePot(), 6, 20, 40, 0.8, 0.9, 1.1);
    for (let i = 0; i < 40; i++) { const a = rand() * 6.28, d = 44 + rand() * 14, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 2)) K.addRoundTree(x, z, 1 + rand() * 0.4); }
    K.addPet('kucing', -26, 4.5, 2.4, { color: '#f29a3a' }); K.addPet('kucing', 18, 24, 0.5, { color: '#3a3a3a' });
    K.addBike(5, 23.5, 0.3, '#e63b2e'); K.addBike(-6, -8, 2, '#2fa36a');
    // warga kota berjalan
    K.walkers([['warga4', -30, 21.5, 30, 21.5], ['warga6', 30, 9.6, -30, 9.6], ['warga5', -10, -36, 10, -36], ['warga1', -34, -2, -34, -30]]);
  },

  // ---------------- LEVEL 6: STASIUN ----------------
  stasiun(K) {
    const { root, mesh, mat, rect, circle, put, rand, isFree, updaters, groundFns } = K;
    const H = helpers(K);
    H.pave(-46, 46, -6, 34, 'paveSt', tiles('#d6d0c4', '#bdb5a5'), 2.5);
    // peron (bisa dinaiki, tinggi 0.4)
    const PX = 44, PZ0 = -11.6, PZ1 = -5.6, PH = 0.4;
    root.add(mesh(box(PX * 2, PH, PZ1 - PZ0), mat('#c9c2b4'), 0, PH / 2, (PZ0 + PZ1) / 2));
    { const t = tex('peron', 256, 256, tiles('#e4ded2', '#cbc3b3', 4), ''); const tt = t.clone(); tt.needsUpdate = true; tt.repeat.set(PX * 2 / 2, 3); const top = new THREE.Mesh(new THREE.PlaneGeometry(PX * 2, PZ1 - PZ0), new THREE.MeshStandardMaterial({ map: tt, roughness: 0.9 })); top.rotation.x = -Math.PI / 2; top.position.set(0, PH + 0.005, (PZ0 + PZ1) / 2); top.receiveShadow = true; root.add(top); }
    root.add(mesh(box(PX * 2, 0.02, 0.35), mat('#ffd23f'), 0, PH + 0.012, PZ0 + 0.5, false)); // garis kuning
    groundFns.push((x, z) => (Math.abs(x) < PX && z > PZ0 && z < PZ1) ? PH : 0);
    // pemain tidak boleh turun ke rel
    rect(-200, 200, -70, PZ0 + 0.1);
    // rel kereta
    const railProp = P.makeProp(add => {
      const steel = new THREE.MeshStandardMaterial({ color: '#8d9094', metalness: 0.7, roughness: 0.35 }), wood = new THREE.MeshStandardMaterial({ color: '#5a4030', roughness: 1 }), ballast = new THREE.MeshStandardMaterial({ color: '#8a857c', roughness: 1, flatShading: true });
      add(box(240, 0.25, 3.4), ballast, [0, 0.12, 0]);
      for (let x = -120; x <= 120; x += 0.9) add(box(0.25, 0.12, 2.6), wood, [x, 0.3, 0]);
      for (const z of [-0.72, 0.72]) add(box(240, 0.14, 0.1), steel, [0, 0.42, z]);
    });
    put(railProp, 0, -14.5); put(railProp, 0, -20);
    // atap peron & tiang
    for (const x of [-36, -26, -4, 4, 26, 36]) { root.add(mesh(cyl(0.16, 0.16, 4.4, 8), mat('#5b6470', { metalness: 0.4 }), x, PH + 2.2, -6.6)); circle(x, -6.6, 0.3); }
    { const roof = mesh(box(PX * 2, 0.2, 7.5), mat('#c64a2f', { roughness: 0.6 }), 0, 4.9, -8.8); roof.rotation.x = 0.06; root.add(roof); root.add(mesh(box(PX * 2, 0.4, 0.3), mat('#5b6470'), 0, 4.65, -6.6)); }
    // papan nama & jadwal
    { const s = K.textPlane('STASIUN KOTA BARU', { w: 8, h: 1.2, bg: '#1f3b8a', border: '#ffffff', font: 'bold 56px "Baloo 2", sans-serif' }); s.position.set(0, 4.0, -6.4); root.add(s); }
    { const t = tex('jadwal', 512, 256, (g, w, h) => { g.fillStyle = '#10161f'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffd23f'; g.font = 'bold 34px monospace'; g.fillText('JADWAL KEBERANGKATAN', 20, 44); g.fillStyle = '#7fe0a0'; g.font = 'bold 28px monospace'; [['07.15', 'ARGO PARAHYANGAN', '1'], ['08.30', 'KRL BOGOR', '2'], ['09.45', 'MATARMAJA', '1'], ['11.00', 'SANCAKA', '2']].forEach((r, i) => g.fillText(`${r[0]}  ${r[1].padEnd(17)} JLR ${r[2]}`, 20, 96 + i * 40)); }, '');
      const b = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.3), new THREE.MeshStandardMaterial({ map: t, emissive: '#ffffff', emissiveMap: t, emissiveIntensity: 0.4 })); b.position.set(-9, 2.8, -6.1); root.add(b); root.add(mesh(box(0.12, 2.6, 0.12), mat('#3a3f45'), -9, 1.3 + PH, -6.2)); circle(-9, -6.2, 0.25); }
    // jam besar
    { const t = tex('jamSt', 256, 256, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#17324d'; g.lineWidth = 12; g.stroke(); g.fillStyle = '#17324d'; g.font = 'bold 34px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; for (let k = 1; k <= 12; k++) { const a = k / 12 * Math.PI * 2; g.fillText(k, 128 + Math.sin(a) * 92, 128 - Math.cos(a) * 92); } }, '');
      const face = new THREE.Mesh(new THREE.CircleGeometry(0.7, 28), new THREE.MeshStandardMaterial({ map: t })); face.position.set(9, 3.4, -6.3); root.add(face);
      const hm = mat('#17324d'); const hh = mesh(box(0.06, 0.38, 0.02), hm, 0, 0.16, 0.02, false), mh = mesh(box(0.04, 0.58, 0.02), hm, 0, 0.25, 0.03, false);
      const hp = new THREE.Group(), mp = new THREE.Group(); hp.add(hh); mp.add(mh); hp.position.copy(face.position); mp.position.copy(face.position); root.add(hp, mp);
      updaters.push((dt, t) => { mp.rotation.z = -t * 0.5; hp.rotation.z = -t * 0.5 / 12 - 1; });
      root.add(mesh(box(0.12, 3, 0.12), mat('#3a3f45'), 9, 1.5 + PH, -6.4)); circle(9, -6.4, 0.25); }
    // bangku peron
    for (const x of [-31, -20, 20, 31]) H.bench(x, -7.4, Math.PI, '#2e6fc4');
    // gedung stasiun
    H.building(-36, 8, 12, 14, 7, '#f6efe0', { sign: 'STASIUN', signBg: '#1f3b8a', face: 1, roof: '#c64a2f', glass: '#9fd3f0' });
    { const tw = mesh(box(3, 4, 3), mat('#f6efe0'), -36, 9, 8); root.add(tw); { const _o = mesh(new THREE.ConeGeometry(2.5, 2.2, 4), mat('#c64a2f', { flatShading: true }), -36, 12.1, 8); _o.rotation.y = Math.PI / 4; root.add(_o); } }
    // loket tiket
    { const g = new THREE.Group(); g.position.set(-24.5, 0, 8); root.add(g);
      g.add(mesh(box(3, 2.6, 3.6), mat('#ffffff'), 0, 1.3, 0)); g.add(mesh(box(3.4, 0.2, 4), mat('#f08a24'), 0, 2.7, 0));
      g.add(mesh(box(0.06, 0.8, 1.6), mat('#9fd3f0', { transparent: true, opacity: 0.6 }), 1.52, 1.5, 0));
      const s = K.textPlane('LOKET TIKET', { w: 2.6, h: 0.6, bg: '#f08a24', border: '#ffffff', font: 'bold 50px "Baloo 2", sans-serif' }); s.position.set(1.55, 2.3, 0); s.rotation.y = Math.PI / 2; g.add(s);
      rect(-26, -23, 6.2, 9.8); }
    // gerbang tiket
    for (const x of [-6, -3, 3, 6]) { root.add(mesh(box(0.4, 1.0, 1.2), mat('#9aa1a8', { metalness: 0.5 }), x, 0.5, -4.4)); circle(x, -4.4, 0.45); }
    // parkir kendaraan
    for (let i = 0; i < 4; i++) { const g = P_group(carProp(['#e63b2e', '#f2f2f2', '#2e86c1', '#3a3a3a'][i])); g.position.set(30, 0, 14 + i * 4.2); g.rotation.y = -Math.PI / 2; root.add(g); rect(28, 32, 12.2 + i * 4.2, 15.8 + i * 4.2); }
    K.addVehicle('motor', 25, 26, 0.2, { color: '#1f4e8c' }); K.addVehicle('motor', 26.5, 26, 0.2, { color: '#2fa36a' });
    put(roadSign('parkir', SIGNS.parkir), 26, 11, -Math.PI / 2, 1, 0.2);
    put(P.warung(P.signMat('KOPI & ROTI', '#6b4226')), 36, 1, -Math.PI / 2, 1, 2);
    for (const [x, z] of [[-12, 4], [12, 4], [-30, 22], [30, 30]]) put(treePot(), x, z, 0, 1, 0.75);
    for (let x = -40; x <= 40; x += 13) H.lamp(x, 30);
    // kereta penumpang yang datang & pergi
    const trainCols = ['#f2f2f2', '#f2f2f2', '#f2f2f2', '#f2f2f2'];
    const train = new THREE.Group(); root.add(train);
    const loco = makeCar(true), coaches = trainCols.map(() => makeCar(false));
    [loco, ...coaches].forEach((c, i) => { c.position.x = -i * 13.4; train.add(c); });
    train.position.set(-180, 0.42, -14.5);
    let st = 0, stT = 0, v = 0;
    // simulasi masinis: pemain mengemudikan kereta ini dari luar kota sampai berhenti di peron
    const masinis = K.addAct({ type: 'masinis', x: 26, z: -9.6, r: 2.2, label: '🚆 Jadi Masinis', face: -Math.PI / 2, train, stopX: 18, startX: -105, limitX: -30, endX: 36, driving: false, release: () => { st = 1; stT = 0; } });
    { const bd = K.textPlane('AYO JADI\nMASINIS!', { w: 1.6, h: 1.1, bg: '#1f3b8a', border: '#ffd23f', font: 'bold 46px "Baloo 2", sans-serif' }); bd.position.set(28.2, PH + 1.7, -9.6); bd.rotation.y = -Math.PI / 2; root.add(bd); root.add(mesh(cyl(0.06, 0.06, 1.9, 6), mat('#3a3f45'), 28.25, PH + 0.95, -9.6)); circle(28.25, -9.6, 0.25); }
    // papan STOP (tempat kepala kereta berhenti) dan rambu batas kecepatan, menghadap kereta yang datang
    { const sp = K.textPlane('STOP', { w: 1.1, h: 0.8, bg: '#e63b2e', border: '#ffffff', font: 'bold 90px "Baloo 2", sans-serif' }); sp.position.set(24.4, 2.6, -12.4); sp.rotation.y = -Math.PI / 2; root.add(sp); root.add(mesh(cyl(0.05, 0.05, 2.3, 6), mat('#9aa1a8'), 24.45, 1.15, -12.4)); }
    { const lt = tex('batas30', 128, 128, (g, w, h) => { g.fillStyle = '#fff'; g.beginPath(); g.arc(64, 64, 60, 0, 7); g.fill(); g.strokeStyle = '#e63b2e'; g.lineWidth = 14; g.stroke(); g.fillStyle = '#17324d'; g.font = 'bold 56px sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('30', 64, 68); });
      const ls = new THREE.Mesh(new THREE.CircleGeometry(0.55, 24), new THREE.MeshStandardMaterial({ map: lt, side: THREE.DoubleSide })); ls.position.set(-30 + 6.4, 2.7, -12.5); ls.rotation.y = -Math.PI / 2; root.add(ls); root.add(mesh(cyl(0.05, 0.05, 2.3, 6), mat('#9aa1a8'), -30 + 6.45, 1.15, -12.5)); }
    updaters.push((dt) => {
      if (masinis.driving) return;
      stT += dt;
      if (st === 0) { v = 14; train.position.x += v * dt; const left = 18 - train.position.x; if (left < 40) { v = Math.max(1.2, left * 0.35); } if (train.position.x >= 18) { train.position.x = 18; st = 1; stT = 0; } }
      else if (st === 1) { if (stT > 9) { st = 2; stT = 0; v = 0; } }
      else if (st === 2) { v = Math.min(16, v + dt * 3); train.position.x += v * dt; if (train.position.x > 200) { st = 3; stT = 0; } }
      else if (st === 3 && stT > 5) { train.position.x = -180; st = 0; }
      if (st !== 0) train.position.x = train.position.x; // diam
      if (st === 0 && train.position.x < 18) train.position.x += 0;
    });
    // kereta barang di jalur 2
    const freight = new THREE.Group(); root.add(freight);
    const fl = makeCar(true, '#1f3b8a'); freight.add(fl);
    for (let i = 1; i <= 6; i++) { const w = makeWagon(['#8a5a32', '#5d6b7a', '#2fa36a'][i % 3]); w.position.x = -i * 13; freight.add(w); }
    freight.position.set(220, 0.42, -20); freight.rotation.y = Math.PI;
    updaters.push((dt) => { freight.position.x -= dt * 11; if (freight.position.x < -320) freight.position.x = 320; });
    // sinyal
    for (const x of [-42, 42]) { root.add(mesh(cyl(0.08, 0.08, 4, 6), mat('#3a3f45'), x, 2, -17.2)); root.add(mesh(box(0.5, 1, 0.3), mat('#1f1f22'), x, 4, -17.2)); root.add(mesh(sph(0.13, 8, 6), mat('#3cb44b', { emissive: '#2fd04a', emissiveIntensity: 1 }), x, 4.2, -17.03)); }
    // pagar & rumah di seberang rel
    for (let x = -60; x <= 60; x += 2.5) root.add(mesh(box(0.1, 1.4, 0.1), mat('#6b6f75'), x, 0.7, -23.5));
    root.add(mesh(box(120, 0.08, 0.08), mat('#6b6f75'), 0, 1.3, -23.5));
    K.wall(-60, -23.5, 60, -23.5);
    for (let i = 0; i < 10; i++) K.addHouse(-50 + i * 11 + rand() * 2, -32 - rand() * 6, Math.PI, ['#f3e3c3', '#e9f1d8', '#f8dcc8', '#e6e1f3'][i % 4], ['#b5452f', '#2f6f9e', '#8e3b2f'][i % 3]);
    for (let i = 0; i < 40; i++) { const a = rand() * 6.28, d = 36 + rand() * 20, x = Math.cos(a) * d, z = Math.sin(a) * d; if (z > -24 && isFree(x, z, 2)) K.addRoundTree(x, z, 1 + rand() * 0.5); }
    K.addGrass(200, 40, 56);
    // penumpang menunggu
    const waiting = [['warga4', -24, -9.6, 0], ['warga6', -2, -9.8, 0.3], ['warga5', 24, -9.5, -0.2], ['warga3', 33, -9.6, 0]];
    waiting.forEach(([k, x, z, r]) => K.addPerson(k, x, z, r, PH));
    K.addPet('kucing', -14, 3, 1.4, { color: '#dcdcdc' }); K.addPet('merpati', 12, 16, 0, { wander: 1.2 });
    K.addBike(6, 22, 1.2, '#f08a24'); K.addBike(-16, 22, -0.8, '#2e86c1');
    K.walkers([['warga1', -30, 18, 20, 18], ['warga2', 20, 2, -20, 2]]);
    // ---------- kereta yang lebih realistis ----------
    function bogie(g, x, axles) {
      const fr = mat('#2b2e33', { metalness: 0.5, roughness: 0.5 }), wh = mat('#3a3d42', { metalness: 0.7, roughness: 0.35 });
      const span = axles === 3 ? 1.25 : 1.1;
      g.add(mesh(box(axles === 3 ? 3.4 : 2.6, 0.35, 2.3), fr, x, 0.62, 0));
      for (const z of [-1.18, 1.18]) g.add(mesh(box(axles === 3 ? 3.5 : 2.7, 0.22, 0.12), fr, x, 0.5, z));
      for (let k = 0; k < axles; k++) { const ax = x + (k - (axles - 1) / 2) * span; for (const z of [-0.72, 0.72]) { const w = mesh(cyl(0.42, 0.42, 0.14, 18), wh, ax, 0.42, z); w.rotation.x = Math.PI / 2; g.add(w); } const a2 = mesh(cyl(0.07, 0.07, 1.6, 6), fr, ax, 0.42, 0); a2.rotation.x = Math.PI / 2; g.add(a2); }
      for (const z of [-1.25, 1.25]) g.add(mesh(cyl(0.14, 0.14, 0.4, 8), mat('#d6a21f'), x, 0.72, z)); // pegas kuning
    }
    function coachMats() { if (coachMats.c) return coachMats.c; const coachSide = tex('sisiKereta', 1024, 256, (g, w, h) => {
      g.fillStyle = '#f5f6f7'; g.fillRect(0, 0, w, h);
      g.fillStyle = '#1f3b8a'; g.fillRect(0, h * 0.72, w, h * 0.09); g.fillStyle = '#f08a24'; g.fillRect(0, h * 0.82, w, h * 0.05);
      g.fillStyle = '#d9dcdf'; g.fillRect(0, h * 0.93, w, h * 0.07);
      // pintu di kedua ujung
      for (const x of [22, w - 86]) { g.fillStyle = '#c9cdd2'; g.fillRect(x, 30, 64, h - 50); g.fillStyle = '#2a3d52'; g.fillRect(x + 12, 46, 40, 70); g.fillStyle = '#ffd23f'; g.fillRect(x + 52, 130, 5, 50); }
      // jendela berjajar
      for (let i = 0; i < 9; i++) { const x = 120 + i * 88; g.fillStyle = '#1b2430'; g.beginPath(); g.roundRect(x, 46, 70, 82, 10); g.fill(); g.fillStyle = 'rgba(160,210,240,.55)'; g.beginPath(); g.roundRect(x + 5, 51, 60, 72, 8); g.fill(); g.fillStyle = 'rgba(255,255,255,.4)'; g.fillRect(x + 10, 56, 10, 60); }
      g.fillStyle = '#1f3b8a'; g.font = 'bold 26px sans-serif'; g.fillText('EKSEKUTIF', 450, 165);
    }, '');
    return (coachMats.c = { coachMat: new THREE.MeshStandardMaterial({ map: coachSide, roughness: 0.45, metalness: 0.15 }), shell: mat('#f5f6f7', { roughness: 0.45, metalness: 0.15 }) }); }
    function makeCar(isLoco, col = '#f08a24') {
      const g = new THREE.Group();
      const dark = mat('#2b2e33', { metalness: 0.4, roughness: 0.6 });
      g.add(mesh(box(12.4, 0.35, 2.7), dark, 0, 1.05, 0)); // rangka bawah
      if (!isLoco) {
        // badan gerbong (sisi bertekstur), atap melengkung, sambungan antar gerbong
        const { coachMat, shell } = coachMats();
        g.add(mesh(box(12.6, 2.5, 2.9), [shell, shell, shell, shell, coachMat, coachMat], 0, 2.45, 0));
        const roof = mesh(new THREE.CylinderGeometry(1.45, 1.45, 12.6, 24), mat('#cfd3d8', { roughness: 0.5, metalness: 0.3 }), 0, 3.7, 0);
        roof.rotation.z = Math.PI / 2; roof.scale.set(0.32, 1, 1); g.add(roof);
        for (const x of [-2.5, 2.5]) g.add(mesh(box(1.4, 0.25, 0.9), mat('#9aa1a8', { metalness: 0.5 }), x, 4.12, 0)); // unit AC
        for (const x of [-6.45, 6.45]) g.add(mesh(box(0.35, 2.3, 1.6), mat('#1d1f22'), x, 2.35, 0)); // bordes
        bogie(g, -4.5, 2); bogie(g, 4.5, 2);
        return g;
      }
      // ---- lokomotif: kabin di depan (+x), kap mesin panjang di belakang ----
      const body = mat('#f5f6f7', { roughness: 0.4, metalness: 0.2 }), blue = mat('#1f3b8a'), orange = mat(col);
      g.add(mesh(box(12.6, 0.12, 2.9), mat('#3a3d42'), 0, 1.28, 0)); // lantai jalan (walkway)
      // kap mesin
      g.add(mesh(box(8.6, 2.2, 2.1), body, -1.8, 2.4, 0));
      for (const z of [-1.06, 1.06]) { g.add(mesh(box(8.6, 0.35, 0.02), blue, -1.8, 1.75, z)); g.add(mesh(box(8.6, 0.16, 0.02), orange, -1.8, 2.05, z)); for (let i = 0; i < 7; i++) g.add(mesh(box(0.7, 0.9, 0.03), mat('#c2c7cc', { metalness: 0.4 }), -5.4 + i * 1.15, 2.85, z)); } // garis & kisi-kisi
      for (const x of [-5, -3.2, -1.4]) { g.add(mesh(cyl(0.55, 0.55, 0.12, 18), mat('#3a3d42'), x, 3.55, 0)); g.add(mesh(cyl(0.45, 0.45, 0.13, 6), mat('#1d1f22'), x, 3.56, 0)); } // kipas radiator
      // pegangan tangan di sepanjang walkway
      for (const z of [-1.4, 1.4]) { g.add(mesh(box(8.8, 0.05, 0.05), mat('#ffd23f'), -1.8, 2.25, z)); for (let i = 0; i <= 6; i++) g.add(mesh(box(0.05, 0.95, 0.05), mat('#ffd23f'), -6 + i * 1.45, 1.8, z)); }
      // kabin masinis
      g.add(mesh(box(3.2, 2.7, 2.9), body, 4.4, 2.7, 0));
      g.add(mesh(box(3.22, 0.45, 2.92), blue, 4.4, 1.6, 0)); g.add(mesh(box(3.22, 0.2, 2.92), orange, 4.4, 1.92, 0));
      g.add(mesh(box(3.3, 0.18, 3.0), mat('#cfd3d8'), 4.4, 4.12, 0)); // atap kabin
      for (const z of [-1.46, 1.46]) g.add(mesh(box(1.4, 0.8, 0.03), mat('#2a3d52', { roughness: 0.1, metalness: 0.5 }), 4.3, 3.2, z)); // jendela samping
      const ws = mesh(box(0.08, 0.95, 2.5), mat('#2a3d52', { roughness: 0.05, metalness: 0.6 }), 6.05, 3.35, 0); ws.rotation.z = -0.2; g.add(ws); // kaca depan miring
      g.add(mesh(box(0.25, 1.1, 2.9), body, 6.1, 2.15, 0)); // hidung depan
      g.add(mesh(box(0.27, 0.35, 2.9), orange, 6.12, 1.75, 0));
      for (const z of [-0.95, 0.95]) { const l = mesh(cyl(0.15, 0.15, 0.1, 12), mat('#fff6c8', { emissive: '#ffe9a0', emissiveIntensity: 1 }), 6.26, 2.45, z); l.rotation.z = Math.PI / 2; g.add(l); }
      { const l = mesh(cyl(0.18, 0.18, 0.1, 12), mat('#fff6c8', { emissive: '#ffe9a0', emissiveIntensity: 1.2 }), 6.02, 4.0, 0); l.rotation.z = Math.PI / 2; g.add(l); }
      g.add(mesh(box(0.3, 0.25, 0.5), mat('#3a3d42'), 6.35, 1.0, 0)); // kopel
      g.add(mesh(box(0.5, 0.3, 2.6), mat('#ffd23f'), 6.4, 0.85, 0)); // bemper (cowcatcher)
      g.add(mesh(cyl(0.06, 0.06, 0.5, 6), mat('#9aa1a8'), 5.2, 4.45, 0.6)); // klakson
      bogie(g, -3.8, 3); bogie(g, 3.6, 3);
      return g;
    }
    function makeWagon(color) {
      const g = new THREE.Group();
      const side = tex('gerbongBarang' + color, 512, 128, (c, w, h) => { c.fillStyle = color; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.18)'; for (let x = 8; x < w; x += 32) c.fillRect(x, 0, 5, h); c.fillStyle = 'rgba(255,255,255,.75)'; c.font = 'bold 22px sans-serif'; c.fillText('GB 30 21', 20, 28); c.fillStyle = 'rgba(0,0,0,.35)'; c.fillRect(w / 2 - 50, 14, 100, h - 20); }, '');
      const sm = new THREE.MeshStandardMaterial({ map: side, roughness: 0.8 }), plain = mat(color, { roughness: 0.8 });
      g.add(mesh(box(12, 0.35, 2.6), mat('#2b2e33'), 0, 1.05, 0));
      g.add(mesh(box(11.6, 2.4, 2.8), [plain, plain, mat('#7a7f86'), plain, sm, sm], 0, 2.45, 0));
      bogie(g, -4, 2); bogie(g, 4, 2);
      return g;
    }
  },

  // ---------------- LEVEL 7: PASAR ----------------
  pasar(K) {
    const { root, mesh, mat, rect, circle, put, rand, isFree } = K;
    const H = helpers(K);
    H.pave(-48, 48, -50, 34, 'pavePs', tiles('#c9bfae', '#ada08a', 4), 3);
    // gedung pasar
    { const g = new THREE.Group(); g.position.set(0, 0, -42); root.add(g);
      for (let x = -20; x <= 20; x += 5) for (const z of [-4.5, 4.5]) g.add(mesh(cyl(0.25, 0.25, 6, 8), mat('#e9e2d2'), x, 3, z));
      const rf = mesh(new THREE.CylinderGeometry(6.4, 6.4, 44, 3, 1), mat('#c0623a', { flatShading: true }), 0, 7.3, 0); rf.rotation.z = Math.PI / 2; rf.scale.set(1, 1, 0.9); g.add(rf);
      g.add(mesh(box(43, 3.4, 0.4), mat('#f6efe0'), 0, 1.7, -4.6));
      const s = K.textPlane('PASAR RAKYAT', { w: 10, h: 1.6, bg: '#2fa36a', border: '#ffffff', font: 'bold 64px "Baloo 2", sans-serif' }); s.position.set(0, 6.4, 4.75); g.add(s);
      rect(-22, 22, -47, -37); }
    // lapak berderet menyambung per los seperti pasar sungguhan, dipisah lorong:
    // los basah (ikan, daging) dekat gedung pasar, bumbu & sembako, sayur & buah di tengah, kue, lalu kain, gerabah, bunga, mainan di depan
    const ROWS = [
      [-32, ['ikan', 'ikan', 'ikan', 'daging', 'daging', 'tempe', 'tempe'], ['daging', 'daging', 'ikan', 'ikan', 'ikan', 'telur', 'telur']],
      [-21, ['bumbu', 'bumbu', 'sembako', 'sembako', 'telur', 'bumbu'], ['sembako', 'sembako', 'bumbu', 'bumbu', 'tempe', 'sembako']],
      [-7, ['sayur', 'sayur', 'sayur', 'buah', 'buah', 'sayur'], ['buah', 'buah', 'buah', 'sayur', 'sayur', 'buah']],
      [1, ['buah', 'buah', 'sayur', 'kue', 'kue', 'telur'], ['sayur', 'sayur', 'buah', 'kue', 'kue', 'tempe']],
      [13, ['kue', 'kue', 'sembako', 'kain', 'kain', 'kain'], ['gerabah', 'gerabah', 'gerabah', 'kain', 'kain', 'bunga']],
      [20, ['bunga', 'bunga', 'mainan', 'mainan', 'gerabah'], ['mainan', 'mainan', 'bunga', 'bunga', 'kain']],
    ];
    const SELLERS = ['pedagang1', 'pedagang2', 'pedagang3', 'pedagang4', 'pedagang5', 'pedagang6'];
    const stallCache = {}; let sn = 0;
    ROWS.forEach(([z, left, right], ri) => {
      const ry = ri % 2 ? Math.PI : 0; // baris berselang menghadap lorong yang sama
      for (const [side, list] of [[-1, left], [1, right]]) {
        let x = side * 6.4, k = 0;
        while (k < list.length && Math.abs(x) < 43) {
          if (isFree(x, z, 1.9)) {
            const type = list[k++];
            put(stallCache[type] ||= stallProp(type), x, z, ry, 1, 0); rect(x - 1.65, x + 1.65, z - 1.25, z + 1.25);
            { const nm = LAPAK[type].label.toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()); K.addAct({ type: 'toko', shop: type, name: nm, x, z: z + 2.05 * Math.cos(ry), r: 1.45, label: `🛍️ Beli ${nm}`, face: ry + Math.PI }); }
            if (sn++ % 3 === 0) { const c = Math.cos(ry); K.addPerson(SELLERS[(sn / 3 | 0) % SELLERS.length], x + ((sn / 3 | 0) % 2 ? 0.6 : -0.6), z - 0.65 * c, ry); }
          }
          x += side * 3.35;
        }
      }
    });
    // timbangan, karung, keranjang
    put(timbanganProp(), -12.5, -15.5, 0.3, 1, 0.5);
    const karung = cached('karung', () => P.makeProp(add => { const m = new THREE.MeshStandardMaterial({ color: '#e8dcc0', roughness: 1 }); add(cyl(0.35, 0.42, 0.8, 10), m, [0, 0.4, 0]); add(sph(0.36, 10, 6), m, [0, 0.8, 0], [0, 0, 0], [1, 0.4, 1]); }));
    for (const [x, z] of [[-21, -12], [-21.8, -12.9], [-21.2, -13.8], [21, 10], [21.8, 10.8]]) put(karung, x, z, rand() * 3, 1, 0.45);
    const keranjang = cached('keranjang', () => P.makeProp(add => { const m = new THREE.MeshStandardMaterial({ color: '#b8864a', roughness: 1 }); add(cyl(0.45, 0.32, 0.45, 12, 1, true), m, [0, 0.22, 0]); add(cyl(0.4, 0.4, 0.05, 12), new THREE.MeshStandardMaterial({ color: '#ff8a3d' }), [0, 0.38, 0]); }));
    for (let i = 0; i < 10; i++) { const x = -40 + rand() * 80, z = -32 + rand() * 60; if (isFree(x, z, 0.8)) put(keranjang, x, z, 0, 0.9 + rand() * 0.3, 0.5); }
    // becak & gerobak
    for (const [x, z, r] of [[8, 26, -0.6], [-9, 26.5, 0.5], [31, 24, -1.2]]) K.addVehicle('becak', x - Math.sin(r) * 0.9, z - Math.cos(r) * 0.9, r);
    K.addGerobak(-26, 25, 0.2, { signText: 'ES DAWET', signBg: '#2fa36a', color: '#f2b632' });
    put(P.gerobak(P.signMat('JERUK MANIS', '#ff8a3d'), '#e63b2e'), 6, -24, 0.4, 1, 1);
    K.addGerobak(26, 24.5, -0.2, { signText: 'BAKSO', signBg: '#c62828', color: '#2e86c1' });
    // motor parkir
    for (let i = 0; i < 6; i++) K.addVehicle('motor', -40 + i * 1.3, 28, Math.PI, { color: i % 2 ? '#c62828' : '#1f4e8c' });
    put(roadSign('parkir', SIGNS.parkir), -30, 30, Math.PI, 1, 0.2);
    // kandang ayam
    { const g = new THREE.Group(); g.position.set(30, 0, -20); root.add(g); g.add(mesh(box(2.4, 1.2, 1.4), mat('#c9a46a', { wireframe: false, transparent: true, opacity: 0.35 }), 0, 0.8, 0)); g.add(mesh(box(2.5, 0.1, 1.5), mat('#8a5a32'), 0, 1.45, 0)); g.add(mesh(box(2.5, 0.2, 1.5), mat('#8a5a32'), 0, 0.2, 0)); circle(30, -20, 1.4);
      for (let i = 0; i < 3; i++) { const c = K.chicken(); c.position.set(-0.7 + i * 0.7, 0.3, 0); c.scale.setScalar(0.8); g.add(c); } }
    // payung pedagang kaki lima
    for (const [x, z, c] of [[-34, 22, '#e63b2e'], [36, 14, '#2e86c1'], [-6, -34, '#f2b632']]) { if (!isFree(x, z, 1.5)) continue; root.add(mesh(cyl(0.05, 0.05, 2.6, 6), mat('#eeeeee'), x, 1.3, z)); root.add(mesh(new THREE.ConeGeometry(1.8, 0.6, 8), mat(c, { flatShading: true }), x, 2.6, z)); circle(x, z, 0.5); }
    for (let i = 0; i < 30; i++) { const a = rand() * 6.28, d = 50 + rand() * 10, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 2)) (rand() < 0.3 ? K.addPalm(x, z) : K.addRoundTree(x, z, 1 + rand() * 0.5)); }
    for (let i = 0; i < 6; i++) K.addHouse(-45 + i * 18, 40 + rand() * 4, Math.PI, ['#f3e3c3', '#e9f1d8', '#f8dcc8'][i % 3], ['#b5452f', '#2f6f9e', '#8e3b2f'][i % 3]);
    // pembeli
    K.walkers([['warga4', -30, 3, 30, 3], ['warga6', 30, -4, -30, -4], ['warga2', -4, 20, -4, -20], ['warga3', 4, -20, 4, 20], ['warga5', -36, -10, 36, -10], ['warga1', 36, 12, -36, 12]]);
    K.addPet('kucing', -6, 14, 1, { color: '#f29a3a' }); K.addPet('kucing', 22, -6, -1, { color: '#ffffff' });
    K.addPet('ayam', 26, -14, 0, { wander: 1.5 });
    K.addBike(-14, 22, 0.4, '#2fa36a'); K.addBike(12, 22.5, 2.6, '#c77dff');
  },

  // ---------------- LEVEL 8: KEBUN BINATANG ----------------
  zoo(K) {
    const { root, mesh, mat, rect, circle, put, rand, isFree, updaters } = K;
    const H = helpers(K);
    K.addGapura(0, 32, 'KEBUN BINATANG', '#7a9a2e', '#f2c14e');
    const enclosure = (x0, x1, z0, z1, ground, gap) => {
      const pl = mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat(ground, { polygonOffset: true, polygonOffsetFactor: -1 }), (x0 + x1) / 2, 0.015, (z0 + z1) / 2, false); pl.rotation.x = -Math.PI / 2; pl.receiveShadow = true; root.add(pl);
      const sides = [[x0, z0, x1, z0], [x1, z0, x1, z1], [x1, z1, x0, z1], [x0, z1, x0, z0]];
      sides.forEach(([a, b, c, d], i) => { if (gap === i) { const mx = (a + c) / 2, mz = (b + d) / 2; K.addFence(a, b, a + (mx - a) * 0.8, b + (mz - b) * 0.8); K.addFence(c + (mx - c) * 0.8, d + (mz - d) * 0.8, c, d); } else K.addFence(a, b, c, d); });
    };
    // gajah
    enclosure(-46, -26, -4, 14, '#b59a6a');
    K.addPet('gajah', -27.8, 5, Math.PI / 2, { scale: 0.85 }); K.addPet('gajah', -40, 8, 1, { scale: 1, wander: 2.5 });
    root.add(mesh(cyl(2.4, 2.6, 0.3, 20), mat('#4fa3d6', { roughness: 0.1 }), -40, 0.15, -0.5)); circle(-40, -0.5, 2.6);
    H.sign(-24.6, 0, 'GAJAH SUMATRA', Math.PI / 2, '#7a9a2e');
    // jerapah
    enclosure(26, 46, -4, 14, '#c9b27a');
    K.addPet('jerapah', 27.8, 5, -Math.PI / 2, { scale: 0.9 }); K.addPet('jerapah', 40, 9, 0, { scale: 1, wander: 2.5 });
    K.addRoundTree(38, -1, 1.5, '#4f8f2a');
    H.sign(24.6, 0, 'JERAPAH', -Math.PI / 2, '#7a9a2e');
    // harimau (kandang jeruji, tidak boleh diberi makan)
    { const x0 = -44, x1 = -26, z0 = -36, z1 = -20;
      const pl = mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), mat('#7a8a4a'), (x0 + x1) / 2, 0.015, (z0 + z1) / 2, false); pl.rotation.x = -Math.PI / 2; root.add(pl);
      const bars = P.makeProp(add => { const m = new THREE.MeshStandardMaterial({ color: '#4a4f55', metalness: 0.6, roughness: 0.4 }); for (let i = 0; i <= 36; i++) add(cyl(0.04, 0.04, 3, 5), m, [x0 + i * 0.5, 1.5, z1]); for (let i = 0; i <= 32; i++) add(cyl(0.04, 0.04, 3, 5), m, [x1, 1.5, z0 + i * 0.5]); for (const y of [0.2, 2.9]) { add(box(x1 - x0, 0.1, 0.1), m, [(x0 + x1) / 2, y, z1]); add(box(0.1, 0.1, z1 - z0), m, [x1, y, (z0 + z1) / 2]); } });
      put(bars, 0, 0); rect(x0 - 2, x1 + 0.2, z0 - 2, z1 + 0.2);
      for (const [x, z, s] of [[-40, -30, 1.6], [-34, -33, 1.2]]) K.addRock(x, z, s, '#8a857c');
      const tg = K.animal('harimau'); tg.position.set(-35, 0, -25); root.add(tg);
      updaters.push((dt, t) => { const a = Math.sin(t * 0.3) * 6; tg.position.x = -35 + a; tg.rotation.y = Math.cos(t * 0.3) > 0 ? Math.PI / 2 : -Math.PI / 2; });
      H.sign(-24, -18.5, 'HARIMAU SUMATRA\nJangan diberi makan!', 0, '#c0392b', 3, 1.2); }
    // kolam flamingo
    { const pond = mesh(cyl(7, 7, 0.1, 32), mat('#4fb3e6', { roughness: 0.1, transparent: true, opacity: 0.9 }), 36, 0.06, -28, false); pond.scale.z = 0.7; root.add(pond); rect(29.5, 42.5, -32.6, -23.4);
      for (let i = 0; i < 6; i++) { const f = K.animal('flamingo'); f.position.set(31 + rand() * 9, 0, -31 + rand() * 6); f.rotation.y = rand() * 6; root.add(f); }
      H.sign(28, -20.5, 'FLAMINGO', 0, '#d6608a'); }
    // komodo
    { enclosure(10, 24, -46, -36, '#c2a676');
      const k = K.animal('komodo'); k.position.set(17, 0, -41); k.rotation.y = 0.6; root.add(k); rect(10, 24, -46, -36);
      H.sign(17, -34.6, 'KOMODO', 0, '#7a6a3a'); }
    // kebun binatang mini: kambing & kelinci (boleh dimasuki)
    { enclosure(-24, -10, 16, 27, '#86c95a', 1);
      K.addPet('kambing', -19, 19, 0.5, { wander: 1.5 }); K.addPet('kambing', -14, 24, 2, { wander: 1.2, color: '#8a5a32' });
      K.addPet('kelinci', -21, 24, 1, { wander: 0.8 }); K.addPet('kelinci', -17, 22.5, 2, { wander: 0.8, color: '#e8d3b0' }); K.addPet('kelinci', -13, 18, 0, { wander: 0.8, color: '#9a8a7a' });
      H.sign(-8.8, 28, 'KEBUN MINI\nBoleh beri makan', 0, '#2fa36a', 2.8, 1.2); }
    // kios & fasilitas
    put(P.kelapaStand(P.signMat('ES KRIM', '#e6608a')), 12, 20, -0.3, 1, 1.6);
    put(P.warung(P.signMat('SUVENIR', '#7a9a2e')), 30, 24, -Math.PI / 2, 1, 2);
    for (const [x, z, r] of [[-6, 14, 1.57], [8, -8, 0], [-8, -8, 0], [6, -36, 0]]) if (isFree(x, z, 1)) H.bench(x, z, r, '#6b8f2e');
    for (let i = 0; i < 70; i++) { const a = rand() * 6.28, d = 10 + rand() * 46, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 2.2)) (rand() < 0.4 ? K.addPalm(x, z) : K.addRoundTree(x, z, 1 + rand() * 0.6)); }
    for (let i = 0; i < 30; i++) { const a = rand() * 6.28, d = 8 + rand() * 40, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 1)) K.addBush(x, z, 0.5 + rand() * 0.5); }
    K.addFlowers(6, 12, 3, 30); K.addGrass(400);
    K.walkers([['warga1', -8, 30, -8, -6], ['warga4', 8, -6, 8, 30], ['warga2', -22, -12, 22, -12]]);
    K.addBike(4, 24, 0.5, '#7a9a2e'); K.addBike(-4, -14, 2.2, '#e63b2e');
  },

  // ---------------- LEVEL 9: PERKEMAHAN GUNUNG ----------------
  kemah(K) {
    const { root, mesh, mat, rect, circle, put, rand, isFree, updaters, batch, G, leafMat, tm } = K;
    const H = helpers(K);
    K.addGapura(0, 32, 'BUMI PERKEMAHAN', '#6b4226', '#f2c14e');
    // kebun teh berbaris (timur & barat)
    const tea = (x0, x1, z0, z1) => { for (let z = z0; z <= z1; z += 1.7) for (let x = x0; x <= x1; x += 1.1) { if (!isFree(x, z, 0.5)) continue; batch.add('bush', G.bush, leafMat, tm(x, 0.45, z, 0.75, 0.6, 0.7, rand() * 3), new THREE.Color('#3f8f3a').offsetHSL(0, 0, (rand() - 0.5) * 0.08)); } };
    tea(26, 52, -46, 22); tea(-52, -30, -48, -22);
    rect(26, 52.6, -46.4, 22.4); rect(-52.6, -30, -48.4, -21.6);
    // tenda-tenda
    const tents = ['#e63b2e', '#2e86c1', '#f2b632', '#2fa36a', '#ff8a3d', '#7b3fa0'].map(c => tentProp(c));
    let k = 0;
    for (const [x, z, r] of [[-34, -8, 0.4], [-38, 0, 0.8], [-34, 8, 1.2], [-40, 14, 1.5], [-28, 18, 2.4], [-44, -14, 0.1], [10, 18, 2.8], [16, 20, 3.2], [-12, 18, -2.6]]) { if (!isFree(x, z, 1.8)) continue; put(tents[k++ % tents.length], x, z, r, 1, 1.6); }
    // api unggun
    { const cx = -24, cz = -6;
      root.add(mesh(cyl(1.2, 1.3, 0.2, 14), mat('#6f6a5e'), cx, 0.1, cz));
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const lg = mesh(cyl(0.12, 0.14, 1.4, 6), mat('#6b4a2a'), cx + Math.cos(a) * 0.3, 0.45, cz + Math.sin(a) * 0.3); lg.rotation.set(Math.sin(a) * 0.7, 0, -Math.cos(a) * 0.7); root.add(lg); }
      const flames = [];
      for (let i = 0; i < 3; i++) { const f = mesh(new THREE.ConeGeometry(0.45 - i * 0.1, 1.4 - i * 0.2, 8), new THREE.MeshStandardMaterial({ color: ['#ff6a00', '#ffb000', '#fff2a0'][i], emissive: ['#ff4400', '#ff9900', '#ffee88'][i], emissiveIntensity: 1.2, transparent: true, opacity: 0.85 }), cx, 0.8, cz, false); root.add(f); flames.push(f); }
      const glow = new THREE.PointLight('#ff9a3a', 3, 9, 1.5); glow.position.set(cx, 1.4, cz); root.add(glow);
      updaters.push((dt, t) => flames.forEach((f, i) => { f.scale.y = 1 + Math.sin(t * 9 + i * 2) * 0.18; f.scale.x = f.scale.z = 1 + Math.sin(t * 7 + i) * 0.1; f.rotation.y = t * (i + 1); }));
      circle(cx, cz, 1.4);
      for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2 + 0.3; const lg = mesh(cyl(0.3, 0.3, 1.8, 10), mat('#7a5232'), cx + Math.cos(a) * 3.4, 0.3, cz + Math.sin(a) * 3.4); lg.rotation.set(0, -a, Math.PI / 2); root.add(lg); circle(cx + Math.cos(a) * 3.4, cz + Math.sin(a) * 3.4, 0.7); }
    }
    // sanggar musik: pianika yang bisa dimainkan pemain
    for (const [cx, cz, ry] of [[6, 4, Math.PI], [-6, 2, Math.PI], [26, 26, Math.PI], [-26, 22, Math.PI]]) {
      if (!isFree(cx, cz, 3.4)) continue;
      const g = new THREE.Group(); g.position.set(cx, 0, cz); g.rotation.y = ry; root.add(g);
      const tk = tex('tikar', 128, 128, (c, w, h) => { c.fillStyle = '#d9b46a'; c.fillRect(0, 0, w, h); c.strokeStyle = '#a77a3a'; c.lineWidth = 3; for (let i = 0; i < w; i += 8) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); } c.strokeStyle = '#c0392b'; c.lineWidth = 8; c.strokeRect(6, 6, w - 12, h - 12); });
      const tikar = mesh(new THREE.PlaneGeometry(6, 4.4), new THREE.MeshStandardMaterial({ map: tk, roughness: 1, polygonOffset: true, polygonOffsetFactor: -4 }), 0, 0.03, 0, false); tikar.rotation.x = -Math.PI / 2; tikar.receiveShadow = true; g.add(tikar);
      // papan latar
      g.add(mesh(box(5.4, 2.2, 0.15), mat('#8a5a32'), 0, 1.6, -2.4)); for (const x of [-2.6, 2.6]) g.add(mesh(cyl(0.09, 0.1, 2.7, 6), mat('#6b4226'), x, 1.35, -2.4));
      const bs = K.textPlane('SANGGAR MUSIK', { w: 4.2, h: 0.8, bg: '#6b4226', border: '#f2c14e', font: 'bold 54px "Baloo 2", sans-serif' }); bs.position.set(0, 2.25, -2.3); g.add(bs);
      const nt = K.textPlane('♪ Ayo main pianika! ♫', { w: 3.6, h: 0.55, bg: '#fff6dd', fg: '#6b4226', border: '#f2c14e', font: 'bold 44px "Baloo 2", sans-serif' }); nt.position.set(0, 1.4, -2.3); g.add(nt);
      // meja kecil + pianika
      g.add(mesh(box(1.5, 0.08, 0.7), mat('#a0703f'), 0, 0.8, -0.6)); for (const [a, b] of [[-0.65, -0.9], [0.65, -0.9], [-0.65, -0.3], [0.65, -0.3]]) g.add(mesh(cyl(0.04, 0.04, 0.8, 5), mat('#6b4226'), a, 0.4, b));
      const keysTex = tex('pianikaKeys', 256, 32, (c, w, h) => { c.fillStyle = '#ffffff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#555'; c.lineWidth = 1.5; for (let i = 0; i <= 17; i++) { const x = i * w / 17; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, h); c.stroke(); } c.fillStyle = '#111'; for (let i = 0; i < 17; i++) if ([0, 1, 3, 4, 5].includes(i % 7)) c.fillRect((i + 0.65) * w / 17, 0, w / 17 * 0.7, h * 0.6); });
      const body = mesh(box(1.2, 0.1, 0.32), [mat('#e63b2e'), mat('#e63b2e'), new THREE.MeshStandardMaterial({ map: keysTex, roughness: 0.5 }), mat('#e63b2e'), mat('#e63b2e'), mat('#e63b2e')], 0, 0.9, -0.55); g.add(body);
      const tube = mesh(new THREE.TorusGeometry(0.22, 0.02, 6, 16, Math.PI), mat('#f5f5f5'), -0.72, 0.98, -0.55); tube.rotation.set(0, Math.PI / 2, Math.PI / 2); g.add(tube);
      // tiang partitur
      g.add(mesh(cyl(0.025, 0.03, 1.2, 5), mat('#333333'), 1.3, 0.6, -0.9)); const sh = mesh(box(0.6, 0.45, 0.03), mat('#fffbe6'), 1.3, 1.25, -0.88); sh.rotation.x = -0.35; g.add(sh);
      // kayu duduk penonton
      for (const x of [-2, 2]) { const lg = mesh(cyl(0.25, 0.25, 1.2, 8), mat('#7a5232'), x, 0.25, 1.6); lg.rotation.z = Math.PI / 2; g.add(lg); }
      const toW = (lx, lz) => [cx + lx * Math.cos(ry) + lz * Math.sin(ry), cz - lx * Math.sin(ry) + lz * Math.cos(ry)];
      const [mx, mz] = toW(0, -0.6); circle(mx, mz, 0.9); const [px, pz] = toW(1.3, -0.9); circle(px, pz, 0.25);
      for (const x of [-2, 2]) { const [lx, lz] = toW(x, 1.6); circle(lx, lz, 0.6); }
      const [sx0, sz0] = toW(0, -2.4); circle(sx0, sz0, 0.4); const [a1, b1] = toW(-2.6, -2.4), [a2, b2] = toW(2.6, -2.4); K.wall ? K.wall(a1, b1, a2, b2) : (circle(a1, b1, 0.3), circle(a2, b2, 0.3));
      const [ax, az] = toW(0, 0.6);
      K.addAct({ type: 'pianika', x: ax, z: az, r: 2, label: '🎹 Main pianika', face: Math.atan2(mx - ax, mz - az) });
      break;
    }
    // tiang bendera merah putih & bendera pramuka
    K.addFlagPole(7, -11, 7);
    { const t = tex('tunas', 128, 86, (g, w, h) => { g.fillStyle = '#8a7a4a'; g.fillRect(0, 0, w, h); g.fillStyle = '#f2d27a'; g.beginPath(); g.ellipse(64, 46, 16, 22, 0, 0, 7); g.fill(); g.fillStyle = '#3f7d3a'; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(64 + s * 10, 22, 6, 16, s * 0.6, 0, 7); g.fill(); } }, '');
      root.add(mesh(cyl(0.05, 0.06, 5, 6), mat('#d9d9d9'), 10, 2.5, -11)); const f = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.8), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide })); f.position.set(10.6, 4.5, -11); root.add(f); circle(10, -11, 0.4); }
    // papan penunjuk arah
    H.sign(-6, 12, 'PUNCAK 3 KM ▲\nKEBUN TEH ▶', 0, '#6b4226', 2.8, 1.2);
    // menara pandang kayu
    { const g = new THREE.Group(); g.position.set(-40, 0, -34); root.add(g);
      for (const [a, b] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) g.add(mesh(cyl(0.12, 0.14, 7, 6), mat('#7a5232'), a, 3.5, b));
      g.add(mesh(box(3.6, 0.2, 3.6), mat('#a0703f'), 0, 6, 0)); const r = mesh(new THREE.ConeGeometry(3, 1.6, 4), mat('#6b4226', { flatShading: true }), 0, 7.6, 0); r.rotation.y = Math.PI / 4; g.add(r); circle(-40, -34, 2.4); }
    // gentong air & tali jemuran pramuka
    put(P.gentong(), -30, 10, 0, 1, 0.7); put(P.jemuran(), -44, 6, 0.8, 1, 0.3); put(P.kayuBakar(), -20, -12, 0.5, 1, 0.8);
    // hutan pinus
    for (let i = 0; i < 130; i++) { const a = rand() * 6.28, d = 16 + rand() * 42, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 2)) K.addPine(x, z, 1.1 + rand() * 0.8); }
    for (let i = 0; i < 25; i++) { const a = rand() * 6.28, d = 8 + rand() * 40, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 1)) (rand() < 0.6 ? K.addBush(x, z, 0.5 + rand() * 0.5, '#2f7d32') : K.addRock(x, z, 0.4 + rand() * 0.6)); }
    scatter2(K, P.fern(), 40, 6, 50, 0); scatter2(K, P.stump(), 6, 10, 45, 0.6);
    K.addFlowers(-6, 6, 3, 20, ['#ffffff', '#ffd23f', '#c77dff']); K.addGrass(500);
    // kuda & pramuka lain
    K.addPet('kuda', 18, 12, -0.6, { color: '#8a5230' }); K.addPet('kuda', 22, 16, 2.6, { color: '#3a2a20', wander: 1.2 });
    K.addPet('kambing', -16, 24, 1.2, { wander: 1 });
    K.addPerson('pramuka', -26, -3, 2.6); K.addPerson('warga5', -21, -4, -2.2); K.addPerson('warga1', -26, -9.4, 0.6);
    K.addBike(4, 23, 0.4, '#5a8f5a'); K.addBike(-8, -10, 1.4, '#e63b2e');
  },

  // ---------------- KOMPLEK MUTIARA ASRI (digambar dari citra satelit & jalan OpenStreetMap) ----------------
  // Sistem koordinat lokal komplek: u = sepanjang gang (timur-tenggara), v = melintang gang (ke selatan).
  // Komplek berisi 3 blok rumah petak (masing-masing dua baris saling membelakangi) di antara 4 jalan:
  // jalan utara, gang 1, gang 2, jalan selatan; dibatasi jalan kampung di barat & timur, lapangan di utara, sawah di selatan.
  mutiara(K) {
    const { root, mesh, mat, circle, rand, isFree, wall, fadeables } = K;
    const TH = MA.angle, cT = Math.cos(TH), sT = Math.sin(TH);
    const W = (u, v) => [u * cT - v * sT, u * sT + v * cT]; // lokal → dunia
    const ROT = -TH; // rotasi Y benda agar sejajar gang
    const { lanes: LANES, laneW: LW, uEnd: UE, westU: WU, eastU: EU, house: HS } = MA;
    // ---- jalan ----
    const roadMat = new THREE.MeshStandardMaterial({ color: '#a7a59d', roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const kampMat = new THREE.MeshStandardMaterial({ color: '#9b978c', roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    const gutMat = new THREE.MeshStandardMaterial({ color: '#5d6066', roughness: 0.9, polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5 });
    const strip = (u0, v0, u1, v1, w, m, y = 0.03) => {
      const [ax, az] = W(u0, v0), [bx, bz] = W(u1, v1), L = Math.hypot(bx - ax, bz - az);
      const g = new THREE.PlaneGeometry(w, L); g.rotateX(-Math.PI / 2);
      const pl = new THREE.Mesh(g, m); pl.rotation.y = Math.atan2(bx - ax, bz - az); pl.position.set((ax + bx) / 2, y, (az + bz) / 2); pl.receiveShadow = true; root.add(pl); return pl;
    };
    for (const v of LANES) {
      strip(WU, v, EU, v, LW, roadMat);
      for (const s of [-1, 1]) strip(-UE, v + s * (LW / 2 - 0.18), UE, v + s * (LW / 2 - 0.18), 0.36, gutMat, 0.034); // selokan di tepi gang
    }
    strip(WU, -64, WU, 64, 5, kampMat); strip(EU, -64, EU, 50, 5, kampMat);
    strip(EU, LANES[0], 64, LANES[0] - 6, 4.5, kampMat); // jalan ke sawah timur laut
    strip(WU, LANES[1], -64, LANES[1] - 10, 4.5, kampMat); // jalan kampung ke barat dari gerbang
    // ---- bahan rumah ----
    const prism = new THREE.BufferGeometry(); // atap pelana satuan, bubungan sepanjang sumbu z (tegak lurus gang)
    prism.setAttribute('position', new THREE.Float32BufferAttribute([-0.5, 0, -0.5, -0.5, 0, 0.5, 0, 1, 0.5, 0, 1, -0.5, 0.5, 0, -0.5, 0.5, 0, 0.5], 3));
    prism.setIndex([0, 1, 2, 0, 2, 3, 4, 3, 2, 4, 2, 5, 0, 3, 4, 1, 5, 2, 0, 4, 5, 0, 5, 1]); prism.computeVertexNormals();
    const facadeTex = (wallC, doorC) => tex('fasadMA' + wallC + doorC, 256, 160, (g, w, h) => {
      g.fillStyle = wallC; g.fillRect(0, 0, w, h);
      g.fillStyle = doorC; g.fillRect(w * 0.16, h * 0.36, w * 0.2, h * 0.64); g.fillStyle = '#d9b46a'; g.fillRect(w * 0.32, h * 0.66, 5, 9);
      g.fillStyle = '#3b4c5e'; g.fillRect(w * 0.52, h * 0.38, w * 0.32, h * 0.32); g.strokeStyle = '#ffffff'; g.lineWidth = 5; g.strokeRect(w * 0.52, h * 0.38, w * 0.32, h * 0.32);
      g.beginPath(); g.moveTo(w * 0.68, h * 0.38); g.lineTo(w * 0.68, h * 0.7); g.stroke();
      g.fillStyle = 'rgba(255,255,255,.55)'; for (let i = 0; i < 5; i++) g.fillRect(w * 0.18 + i * w * 0.035, h * 0.2, w * 0.02, h * 0.1); // lubang angin
      g.fillStyle = 'rgba(0,0,0,.15)'; g.fillRect(0, h - 10, w, 10);
    });
    const WALLS = ['#f4ecdc', '#f7f3ea', '#efe2c4', '#e5eef2', '#f6e1c8', '#e8f0dc', '#f3e6e6', '#fdf1cf'], DOORS = ['#6b4a2f', '#7a3e1d', '#3f5a6b', '#5b4636'];
    const ROOFG = ['#6c7178', '#777c83', '#62676e', '#80858c', '#6f6a66'], ROOFT = ['#b5532c', '#c0602f', '#a94b2a'];
    const sideCache = new Map(), roofCache = new Map();
    const sideMat = c => sideCache.get(c) || (sideCache.set(c, mat(c, { roughness: 0.9 })), sideCache.get(c));
    const roofMat = c => roofCache.get(c) || (roofCache.set(c, new THREE.MeshStandardMaterial({ color: c, roughness: 0.6, metalness: 0.15, flatShading: true, side: THREE.DoubleSide })), roofCache.get(c));
    const baseMat = mat('#a99a88'), pagarMat = mat('#7b828a', { metalness: 0.4, roughness: 0.5 }), carportMat = new THREE.MeshStandardMaterial({ color: '#f2f2ee', roughness: 0.5, side: THREE.DoubleSide, transparent: true, opacity: 0.92 });
    // rumah: (u, v) titik tengah tapak, lebar sepanjang gang hw, dalam hd, menghadap gang ke arah face (+1 = ke v positif)
    const house = (u, v, w, d, face, o = {}) => {
      const hgt = o.h || 2.7, wallC = o.wall || WALLS[(rand() * WALLS.length) | 0];
      const [x, z] = W(u, v), g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ROT; root.add(g);
      const fm = new THREE.MeshStandardMaterial({ map: facadeTex(wallC, DOORS[(rand() * DOORS.length) | 0]), roughness: 0.9 }), sm = sideMat(wallC);
      const mats = [sm, sm, sm, sm, sm, sm]; mats[face > 0 ? 4 : 5] = fm;
      g.add(mesh(box(w, hgt, d), mats, 0, hgt / 2, 0));
      g.add(mesh(box(w + 0.2, 0.22, d + 0.2), baseMat, 0, 0.11, 0));
      const rf = new THREE.Mesh(prism, roofMat(o.roof || ROOFG[(rand() * ROOFG.length) | 0])); rf.scale.set(w + 0.3, o.rh || 1.15, d + 0.7); rf.position.y = hgt; rf.castShadow = true; g.add(rf);
      if (o.fade !== false) fadeables.push({ g, u, v, hw: w / 2 + 0.2, hd: d / 2 + 0.4 });
      return g;
    };
    // ---- 3 blok rumah petak di antara gang ----
    const nH = Math.round(UE * 2 / HS.w), hw = UE * 2 / nH, yard = HS.yard, motorCols = ['#c62828', '#1f4e8c', '#2fa36a', '#111111', '#e0e0e0'];
    const parkSpots = [];
    for (let b = 0; b < 3; b++) {
      const vTop = LANES[b] + LW / 2, vBot = LANES[b + 1] - LW / 2, depth = (vBot - vTop) / 2 - yard;
      for (const [side, vC, face] of [[0, vTop + yard + depth / 2, -1], [1, vBot - yard - depth / 2, 1]]) {
        for (let i = 0; i < nH; i++) {
          const u = -UE + hw * (i + 0.5), tile = rand() < MA.tileShare, white = !tile && rand() < 0.06;
          house(u, vC, hw - 0.06, depth, face, { roof: tile ? ROOFT[(rand() * 3) | 0] : white ? '#ececec' : undefined });
          // teras depan: pagar besi rendah, kanopi carport, motor
          const vF = face < 0 ? vTop : vBot, vY = face < 0 ? vTop + yard / 2 : vBot - yard / 2;
          const [px, pz] = W(u, vF + (face < 0 ? 0.12 : -0.12));
          const pg = mesh(box(hw - 1.4, 0.55, 0.05), pagarMat, px, 0.28, pz); pg.rotation.y = ROT; pg.translateX(0.55); root.add(pg);
          if (rand() < 0.35) { const [cx, cz] = W(u, vY); const cp = mesh(box(hw - 0.3, 0.05, yard + 0.1), carportMat, cx, 2.25, cz); cp.rotation.y = ROT; root.add(cp); for (const s of [-1, 1]) { const [qx, qz] = W(u + s * (hw / 2 - 0.3), vF + (face < 0 ? 0.25 : -0.25)); root.add(mesh(cyl(0.05, 0.05, 2.25, 6), pagarMat, qx, 1.12, qz)); } }
          if (rand() < 0.16) parkSpots.push([u, face < 0 ? vTop - 1.1 : vBot + 1.1, face]);
          else if (rand() < 0.22) { const [fx, fz] = W(u + hw / 2 - 0.7, vY); K.put(P.gentong(), fx, fz, rand() * 6, 0.6, 0); }
        }
        // satu penghalang per baris rumah (termasuk teras berpagar)
        const r = (depth + yard) / 2 - 0.05;
        const [ax, az] = W(-UE + r, face < 0 ? vTop + r : vBot - r), [bx, bz] = W(UE - r, face < 0 ? vTop + r : vBot - r);
        wall(ax, az, bx, bz, r);
      }
    }
    parkSpots.slice(0, 6).forEach(([u, v, face], i) => { const [x, z] = W(u, v); K.addVehicle('motor', x, z, ROT + Math.PI / 2, { color: motorCols[i % motorCols.length] }); });
    // baris rumah di utara jalan utara (barat) dan di selatan jalan selatan (barat), seperti di citra
    for (const [v0, face, u0, u1] of [[LANES[0] - LW / 2, -1, -UE, -3], [LANES[3] + LW / 2, 1, -UE, 8]]) {
      const depth = 6.2, n = Math.round((u1 - u0) / hw), vC = v0 + face * (yard + depth / 2);
      for (let i = 0; i < n; i++) house(u0 + hw * (i + 0.5), vC, hw - 0.06, depth, -face, { roof: rand() < 0.3 ? ROOFT[(rand() * 3) | 0] : undefined });
      const r = (depth + yard) / 2, vv = v0 + face * r; const [ax, az] = W(u0 + r, vv), [bx, bz] = W(u0 + hw * n - r, vv); wall(ax, az, bx, bz, r);
    }
    // ---- lapangan (dua lapangan biru, utara komplek) ----
    { const { u: cu, v: cv, w: cw, d: cd } = MA.court, [cx, cz] = W(cu, cv);
      const t = tex('lapMA', 512, 300, (g, w, h) => { g.fillStyle = '#a3aaa6'; g.fillRect(0, 0, w, h); [['#3e5fb3', 14], ['#b9a24a', w / 2 + 6]].forEach(([c, x0]) => { g.fillStyle = c; g.fillRect(x0, 18, w / 2 - 20, h - 36); g.strokeStyle = '#ffffff'; g.lineWidth = 4; g.strokeRect(x0 + 10, 28, w / 2 - 40, h - 56); g.beginPath(); g.moveTo(x0 + (w / 2 - 20) / 2, 28); g.lineTo(x0 + (w / 2 - 20) / 2, h - 28); g.stroke(); g.beginPath(); g.arc(x0 + (w / 2 - 20) / 2, h / 2, 20, 0, 7); g.stroke(); }); });
      const pl = new THREE.Mesh(new THREE.PlaneGeometry(cw, cd), new THREE.MeshStandardMaterial({ map: t, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -4, polygonOffsetUnits: -4 })); pl.rotation.set(-Math.PI / 2, 0, ROT); pl.position.set(cx, 0.04, cz); pl.receiveShadow = true; root.add(pl);
      const fm = new THREE.MeshStandardMaterial({ color: '#3a7d44', transparent: true, opacity: 0.3, side: THREE.DoubleSide, depthWrite: false }), pm = mat('#5b6470');
      const C = [[-cw / 2, -cd / 2], [cw / 2, -cd / 2], [cw / 2, cd / 2], [-cw / 2, cd / 2]].map(([a, b]) => W(cu + a, cv + b));
      for (let i = 0; i < 4; i++) { const [ax, az] = C[i], [bx, bz] = C[(i + 1) % 4], L = Math.hypot(bx - ax, bz - az); const f = new THREE.Mesh(new THREE.PlaneGeometry(L, 2), fm); f.position.set((ax + bx) / 2, 1, (az + bz) / 2); f.rotation.y = -Math.atan2(bz - az, bx - ax); root.add(f); root.add(mesh(cyl(0.05, 0.05, 2.1, 6), pm, ax, 1.05, az)); if (i !== 2) wall(ax, az, bx, bz, 0.15); }
      // gawang futsal mini di ujung lapangan
      for (const s of [-1, 1]) { const [gx, gz] = W(cu + s * (cw / 2 - 1), cv); const gg = new THREE.Group(); gg.position.set(gx, 0, gz); gg.rotation.y = ROT; root.add(gg); for (const dz of [-1, 1]) gg.add(mesh(cyl(0.06, 0.06, 1.4, 6), mat('#ffffff'), 0, 0.7, dz)); const bar = mesh(cyl(0.06, 0.06, 2, 6), mat('#ffffff'), 0, 1.4, 0); bar.rotation.x = Math.PI / 2; gg.add(bar); }
      const [sx, sz] = W(cu, cv + cd / 2 + 0.3), sgG = new THREE.Group(); sgG.position.set(sx, 0, sz); sgG.rotation.y = ROT; root.add(sgG);
      const sg = K.textPlane('LAPANGAN\nMUTIARA ASRI', { w: 3, h: 1.2, bg: '#3e5fb3', border: '#ffffff', font: 'bold 44px "Baloo 2", sans-serif' }); sg.position.set(0, 2.4, 0.05); sgG.add(sg);
      const sgb = sg.clone(); sgb.rotation.y = Math.PI; sgb.position.z = -0.05; sgG.add(sgb); }
    // ---- gapura komplek di ujung barat gang 1 (pintu masuk dari jalan kampung) ----
    { const [gx, gz] = W(WU + 3.4, LANES[1]), g = new THREE.Group(); g.position.set(gx, 0, gz); g.rotation.y = ROT + Math.PI / 2; root.add(g);
      for (const s of [-1, 1]) { g.add(mesh(box(0.8, 4.6, 0.8), mat('#1f5fa8'), s * 4, 2.3, 0)); g.add(mesh(box(1, 0.3, 1), mat('#f2c14e'), s * 4, 4.7, 0)); const [px, pz] = W(WU + 3.4, LANES[1] + s * 4); circle(px, pz, 0.6); }
      const s1 = K.textPlane('PERUMAHAN\nMUTIARA ASRI', { w: 7.4, h: 1.6, bg: '#1f5fa8', border: '#f2c14e', font: 'bold 40px "Baloo 2", sans-serif' }); s1.position.set(0, 3.9, 0.12); g.add(s1); const s2 = s1.clone(); s2.rotation.y = Math.PI; s2.position.z = -0.12; g.add(s2);
      const pos = K.textPlane('POS SATPAM', { w: 1.8, h: 0.5, bg: '#ffffff', border: '#1f5fa8', font: 'bold 40px "Baloo 2", sans-serif' }); const [bx, bz] = W(WU + 5.5, LANES[1] - LW / 2 - 1.6);
      const pb = new THREE.Group(); pb.position.set(bx, 0, bz); pb.rotation.y = ROT; root.add(pb); pb.add(mesh(box(2.2, 2.3, 1.8), mat('#f3efe6'), 0, 1.15, 0)); pb.add(mesh(box(2.6, 0.18, 2.2), mat('#1f5fa8'), 0, 2.4, 0)); pos.position.set(0, 1.9, 0.92); pb.add(pos); circle(bx, bz, 1.4); }
    // ---- kampung di luar komplek (atap genteng) ----
    const placed = [];
    const inKomplek = (u, v, m) => u > WU - 2.5 - m && u < EU + 2.5 + m && v > LANES[0] - LW / 2 - 9 - m && v < LANES[3] + LW / 2 + 9 - m;
    const nearCourt = (u, v, m) => Math.abs(u - MA.court.u) < MA.court.w / 2 + 3 + m && Math.abs(v - MA.court.v) < MA.court.d / 2 + 3 + m;
    const onKampRoad = (u, v, m) => Math.abs(u - WU) < 2.5 + m || (Math.abs(u - EU) < 2.5 + m && v < 50);
    for (let i = 0, n = 0; i < 5000 && n < 115; i++) {
      const u = (rand() - 0.5) * 130, v = (rand() - 0.5) * 130, [x, z] = W(u, v), r = Math.hypot(x, z);
      if (r > 64 || r < 20) continue;
      const w = 4 + rand() * 3, d = 4.5 + rand() * 3, m = Math.max(w, d) / 2 + 1.2;
      if (inKomplek(u, v, m) || nearCourt(u, v, m) || onKampRoad(u, v, m) || v > LANES[3] + 14) continue; // selatan komplek = sawah
      if (placed.some(([pu, pv, pm]) => Math.abs(pu - u) < pm + m - 0.6 && Math.abs(pv - v) < pm + m - 0.6)) continue;
      placed.push([u, v, m]); n++;
      const face = rand() < 0.5 ? 1 : -1, g = house(u, v, w, d, face, { roof: ROOFT[(rand() * 3) | 0], h: 2.4 + rand() * 0.4, rh: 1.4, fade: r > 52 ? false : undefined });
      g.rotation.y += (rand() - 0.5) * 0.25;
      if (r < 63) { const [ax, az] = W(u, v - d / 2 + w / 2), [bx, bz] = W(u, v + d / 2 - w / 2); if (d > w) wall(ax, az, bx, bz, w / 2 + 0.1); else circle(x, z, Math.max(w, d) / 2 + 0.1); }
    }
    // ---- sawah di selatan komplek dan timur laut ----
    const sawahTex = tex('sawahMA', 256, 256, (g, w, h) => { g.fillStyle = '#86c64e'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 16) { g.fillStyle = '#62ab3a'; g.fillRect(0, y, w, 7); } g.fillStyle = 'rgba(120,180,220,.3)'; for (let y = 8; y < h; y += 16) g.fillRect(0, y, w, 3); });
    const sawahMat = new THREE.MeshStandardMaterial({ map: sawahTex, roughness: 0.95, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }), galMat = mat('#8a6a3f');
    const petak = (u0, u1, v0, v1) => { for (let u = u0; u < u1; u += 9) for (let v = v0; v < v1; v += 7) { const uc = u + 4.5, vc = v + 3.5, [x, z] = W(uc, vc); if (Math.hypot(x, z) > 63) continue; const p = new THREE.Mesh(new THREE.PlaneGeometry(8.6, 6.6), sawahMat); p.rotation.set(-Math.PI / 2, 0, ROT); p.position.set(x, 0.02, z); p.receiveShadow = true; root.add(p); const e1 = mesh(box(9, 0.2, 0.35), galMat, 0, 0.1, 0, false); const ge = new THREE.Group(); ge.position.set(x, 0, z); ge.rotation.y = ROT; e1.position.z = 3.45; ge.add(e1); const e2 = mesh(box(0.35, 0.2, 7), galMat, 4.45, 0.1, 0, false); ge.add(e2); root.add(ge); } };
    petak(-70, 70, LANES[3] + LW / 2 + 10.5, 80); petak(8, 70, -80, LANES[0] - 6 - (MA.court.d + 4)); petak(EU + 3, 70, LANES[0] - 6, LANES[0] + 2);
    // ---- tiang listrik di sepanjang jalan & gang ----
    for (const v of LANES) K.poleChain([-24, -8, 8, 24].map(u => W(u, v - LW / 2 + 0.25)));
    K.poleChain([-60, -40, -20, 0, 20, 40].map(v => W(WU + 2.8, v)));
    // ---- pohon & tanaman ----
    for (let i = 0, n = 0; i < 600 && n < 40; i++) { const u = (rand() - 0.5) * 130, v = (rand() - 0.5) * 130, [x, z] = W(u, v); if (Math.hypot(x, z) > 60 || inKomplek(u, v, 0) || onKampRoad(u, v, 1) || nearCourt(u, v, 0) || !isFree(x, z, 1.6)) continue; n++; const k = rand(); if (k < 0.35) K.addPalm(x, z, 0.8 + rand() * 0.2); else if (k < 0.8) K.addRoundTree(x, z, 0.75 + rand() * 0.3); else K.put(P.banana(), x, z, rand() * 6, 0.9, 0.4); }
    K.addGrass(260);
    // ---- warga, kendaraan, hewan ----
    const at = (u, v) => W(u, v);
    { const [x, z] = at(6, LANES[3] - 1); K.addGerobak(x, z, ROT + Math.PI / 2, { signText: 'BAKSO', signBg: '#c62828', color: '#f2b632' }); }
    { const [x, z] = at(-14, LANES[2] + 1.6); K.addBike(x, z, ROT + Math.PI / 2, '#e63b2e'); }
    { const [x, z] = at(16, LANES[1] - 1.6); K.addBike(x, z, ROT - Math.PI / 2, '#2e86c1'); }
    { const [x, z] = at(-34, LANES[2]); K.addPet('ayam', x, z, 0, { wander: 2 }); } { const [x, z] = at(-35, LANES[2] + 3); K.addPet('ayam', x, z, 1, { wander: 2 }); }
    { const [x, z] = at(-8, LANES[1] + 1.8); K.addPet('kucing', x, z, 0.5, { wander: 1 }); } { const [x, z] = at(12, LANES[2] - 1.8); K.addPet('kucing', x, z, 2, { wander: 1 }); }
    { const [x, z] = at(-10, LANES[3] + 22); K.addPet('kerbau', x, z, 1.2, { wander: 1 }); }
    { const [x, z] = at(20, LANES[2] + 1.6); K.addPerson('warga2', x, z, ROT); } { const [x, z] = at(-4, LANES[0] - 1.6); K.addPerson('warga4', x, z, ROT + Math.PI); }
    const wk = (u0, v0, u1, v1, k) => { const [a, b] = at(u0, v0), [c, d] = at(u1, v1); return [k, a, b, c, d]; };
    K.walkers([wk(-22, LANES[1] + 1.2, 22, LANES[1] + 1.2, 'warga3'), wk(22, LANES[2] - 1.2, -22, LANES[2] - 1.2, 'warga5'), wk(EU, -30, EU, 30, 'warga1')]);
  },

  // ---------------- TAMAN HURUF (side quest membaca) ----------------
  taman(K) {
    const { root, mesh, mat, circle, rect, put, rand, isFree, updaters } = K;
    const H = helpers(K);
    K.addGapura(0, 33, 'TAMAN HURUF', '#ff6f91', '#ffd23f');
    // kubus huruf A–Z melingkari taman (huruf besar + kecil)
    const CUBE = ['#e63b2e', '#ff9f1c', '#ffd23f', '#3cb44b', '#3fb0ee', '#7b3fa0', '#ff6f91'];
    const letterMat = (ch, c) => new THREE.MeshStandardMaterial({ roughness: 0.6, map: tex('cube' + ch, 128, 128, (g, w, h) => {
      g.fillStyle = c; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.7)'; g.lineWidth = 8; g.strokeRect(6, 6, w - 12, h - 12);
      g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 64px "Baloo 2", sans-serif'; g.fillText(ch + ch.toLowerCase(), w / 2, h / 2 + 4);
    }, '') });
    const cubeGeo = box(1.5, 1.5, 1.5), cubes = [];
    'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((ch, i) => {
      const a = 0.42 + i / 25 * (Math.PI * 2 - 0.84), R = 37, x = Math.sin(a) * R, z = Math.cos(a) * R;
      const m = mesh(cubeGeo, letterMat(ch, CUBE[i % CUBE.length]), x, 0.75, z); m.rotation.y = a + Math.PI; root.add(m); circle(x, z, 1.1); cubes.push(m);
    });
    updaters.push((dt, t) => cubes.forEach((m, i) => { m.position.y = 0.75 + Math.max(0, Math.sin(t * 2 - i * 0.5)) * 0.25; }));
    // tumpukan balok "ABC" di dekat pintu masuk
    [['A', -6, 22, 0], ['B', -4.4, 22, 0], ['C', -5.2, 22, 1.5], ['K', 5.2, 22, 0], ['I', 6.8, 22, 0], ['O', 6, 22, 1.5]].forEach(([ch, x, z, y], i) => {
      const m = mesh(cubeGeo, letterMat(ch, CUBE[(i * 3) % CUBE.length]), x, 0.75 + y, z); m.rotation.y = (rand() - 0.5) * 0.3; root.add(m);
    });
    circle(-5.2, 22, 1.8); circle(6, 22, 1.8);
    // pelangi di belakang
    ['#e63b2e', '#ff9f1c', '#ffd23f', '#3cb44b', '#3fb0ee', '#7b3fa0'].forEach((c, i) => {
      root.add(mesh(new THREE.TorusGeometry(13 - i * 0.7, 0.36, 8, 40, Math.PI), mat(c, { emissive: c, emissiveIntensity: 0.25 }), 0, 0, -44, false));
    });
    for (const x of [-13.5, 13.5]) { for (let k = 0; k < 4; k++) K.addBush(x + (rand() - 0.5) * 3, -44 + (rand() - 0.5) * 2, 1.2, '#ffffff'); }
    // perosotan
    { const g = new THREE.Group(); g.position.set(-32, 0, 2); g.rotation.y = 0.6; root.add(g);
      for (const [x, z] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) g.add(mesh(cyl(0.08, 0.08, 2.4, 6), mat('#3fb0ee'), x, 1.2, z));
      g.add(mesh(box(1.7, 0.15, 1.7), mat('#ffd23f'), 0, 2.4, 0));
      { const _o = mesh(new THREE.ConeGeometry(1.4, 1.2, 4), mat('#e63b2e', { flatShading: true }), 0, 3.6, 0); _o.rotation.y = Math.PI / 4; g.add(_o); }
      for (let k = 0; k < 6; k++) g.add(mesh(box(1.0, 0.06, 0.12), mat('#ffffff'), 0, 0.35 + k * 0.36, -1.15));
      for (const x of [-0.5, 0.5]) g.add(mesh(box(0.08, 2.5, 0.08), mat('#ffffff'), x, 1.25, -1.15));
      const s = mesh(box(1.0, 0.1, 3.6), mat('#ff6f91'), 0, 1.3, 2.4); s.rotation.x = 0.62; g.add(s);
      for (const x of [-0.52, 0.52]) { const r = mesh(box(0.08, 0.3, 3.6), mat('#ff6f91'), x, 1.42, 2.4); r.rotation.x = 0.62; g.add(r); }
      circle(-32, 2, 1.4); circle(-32 + Math.sin(0.6) * 2.6, 2 + Math.cos(0.6) * 2.6, 1); }
    // ayunan
    { const g = new THREE.Group(); g.position.set(32, 0, 2); g.rotation.y = -0.4; root.add(g);
      for (const x of [-2.2, 2.2]) for (const z of [-0.8, 0.8]) { const l = mesh(cyl(0.08, 0.08, 3.2, 6), mat('#e63b2e'), x, 1.5, z * 0.55); l.rotation.x = z > 0 ? 0.28 : -0.28; g.add(l); }
      const top = mesh(cyl(0.09, 0.09, 4.6, 8), mat('#e63b2e'), 0, 3.05, 0); top.rotation.z = Math.PI / 2; g.add(top);
      const seats = [-1, 1].map((x, i) => { const p = new THREE.Group(); p.position.set(x, 3.0, 0); g.add(p);
        for (const s of [-0.28, 0.28]) p.add(mesh(cyl(0.02, 0.02, 2.4, 4), mat('#9aa1a8'), s, -1.2, 0));
        p.add(mesh(box(0.7, 0.08, 0.4), mat(['#ffd23f', '#3fb0ee'][i]), 0, -2.4, 0)); return p; });
      const kid = K.addPerson('warga2', 32, 2, 0); root.remove(kid.root); seats[0].add(kid.root); kid.root.position.set(0, -2.36, 0); kid.root.rotation.y = 0; kid.root.scale.setScalar(0.95);
      updaters.push((dt, t) => { seats[0].rotation.x = Math.sin(t * 1.9) * 0.55; seats[1].rotation.x = Math.sin(t * 1.9 + 2) * 0.35; });
      rect(29.4, 34.6, 0.6, 3.4); }
    // jungkat-jungkit
    { const g = new THREE.Group(); g.position.set(-30, 0, -22); root.add(g);
      g.add(mesh(new THREE.ConeGeometry(0.45, 0.7, 4), mat('#7b3fa0'), 0, 0.35, 0));
      const bar = new THREE.Group(); bar.position.y = 0.7; g.add(bar);
      bar.add(mesh(box(4.4, 0.14, 0.4), mat('#ff9f1c'), 0, 0, 0));
      for (const x of [-1.9, 1.9]) bar.add(mesh(cyl(0.05, 0.05, 0.5, 6), mat('#3a3a3a'), x, 0.3, 0));
      updaters.push((dt, t) => { bar.rotation.z = Math.sin(t * 1.4) * 0.28; });
      rect(-32.3, -27.7, -22.5, -21.5); }
    // bak pasir dengan ember
    { root.add(mesh(box(5, 0.3, 4), mat('#c9a46a'), 30, 0.15, -22)); root.add(mesh(box(4.4, 0.32, 3.4), mat('#f1dba0', { roughness: 1 }), 30, 0.17, -22));
      root.add(mesh(cyl(0.3, 0.22, 0.4, 10), mat('#e63b2e'), 29, 0.5, -22.6)); root.add(mesh(sph(0.5), mat('#3fb0ee'), 31.2, 0.7, -21.4)); rect(27.5, 32.5, -24, -20);
      K.addPerson('warga1', 28.6, -19.6, 2.6); }
    // balon warna-warni di pintu masuk
    for (const [bx, bz] of [[-4.2, 30.5], [4.2, 30.5]]) { const g = new THREE.Group(); g.position.set(bx, 0, bz); root.add(g);
      ['#e63b2e', '#ffd23f', '#3fb0ee', '#ff6f91', '#3cb44b'].forEach((c, i) => { const a = i / 5 * 6.28; const bl = mesh(sph(0.42, 12, 10), mat(c, { roughness: 0.3 }), Math.cos(a) * 0.5, 3.4 + (i % 2) * 0.5, Math.sin(a) * 0.5); bl.scale.y = 1.2; g.add(bl); });
      g.add(mesh(cyl(0.015, 0.015, 3.2, 4), mat('#ffffff'), 0, 1.6, 0)); circle(bx, bz, 0.3);
      updaters.push((dt, t) => { g.rotation.z = Math.sin(t * 1.3 + bx) * 0.05; }); }
    K.addBunting([-26, 18], [-26, -14], 3.4); K.addBunting([26, 18], [26, -14], 3.4); K.addBunting([-11, -36], [11, -36], 3.4);
    // papan alfabet & bangku
    H.sign(-8, 14, 'A B C D E\na b c d e', 0.3, '#ff6f91', 2.8, 1.3); H.sign(8, 14, 'BA BI BU BE BO\nba bi bu be bo', -0.3, '#3fb0ee', 3.2, 1.3);
    for (const [x, z, r] of [[-22, 14, 0.6], [22, 14, -0.6], [-22, -4, 1.4], [22, -4, -1.4], [-8, -34, 0], [8, -34, 0]]) if (isFree(x, z, 1)) H.bench(x, z, r, ['#e63b2e', '#3fb0ee', '#ffd23f'][Math.floor(rand() * 3)]);
    // pohon, semak berbunga, bunga
    for (let i = 0; i < 46; i++) { const a = rand() * 6.28, d = 20 + rand() * 30, x = Math.cos(a) * d, z = Math.sin(a) * d; if (Math.hypot(x, z) > 33 && Math.hypot(x, z) < 41) continue; if (isFree(x, z, 2)) K.addRoundTree(x, z, 0.9 + rand() * 0.6); }
    for (let i = 0; i < 40; i++) { const a = rand() * 6.28, d = 10 + rand() * 40, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 1)) K.addBush(x, z, 0.6 + rand() * 0.5, ['#3b8f35', '#ff8fab', '#5aa845'][Math.floor(rand() * 3)]); }
    for (const [x, z] of [[-24, 22], [24, 22], [-10, -18], [10, -18], [-26, -34], [26, -34]]) K.addFlowers(x, z, 3, 26, ['#ff5a5f', '#ffd23f', '#ffffff', '#c77dff', '#ff8fab']);
    K.addGrass(420, 6, 56);
    // teman bermain & hewan
    K.walkers([['warga5', -12, 18, -12, -2], ['warga4', 12, -2, 12, 18]]);
    K.addPet('kelinci', -24, 8, 0.5, { wander: 1 }); K.addPet('kelinci', -22, 11, 2, { wander: 1, color: '#d9b48a' }); K.addPet('kucing', 24, 10, -1, { color: '#f29a3a' });
    K.addBike(-3, 26, 0.4, '#ff6f91'); K.addBike(20, -30, 1.4, '#3fb0ee');
  },

  // ---------------- LEVEL 10: CANDI ----------------
  // ---------------- LEVEL 4: KAPAL PESIAR 17-AN ----------------
  kapal(K) {
    const { root, mesh, mat, rect, circle, wall, put, rand, isFree, updaters } = K;
    const D = K.deck;
    // laut lepas
    const seaGeo = new THREE.PlaneGeometry(900, 900, 70, 70); seaGeo.rotateX(-Math.PI / 2);
    const sea = new THREE.Mesh(seaGeo, new THREE.MeshStandardMaterial({ color: '#1677bd', roughness: 0.25, metalness: 0.1, flatShading: true }));
    sea.position.y = -6; root.add(sea);
    const sp = seaGeo.attributes.position;
    updaters.push((dt, t) => { for (let i = 0; i < sp.count; i++) { const x = sp.getX(i), z = sp.getZ(i); sp.setY(i, Math.sin(x * 0.05 + t * 0.9) * 0.45 + Math.cos(z * 0.06 + t * 0.7) * 0.45); } sp.needsUpdate = true; seaGeo.computeVertexNormals(); });
    // buih di sisi & belakang kapal
    const foamM = new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.55, depthWrite: false });
    const wake = new THREE.Mesh(new THREE.PlaneGeometry(40, 160), foamM); wake.rotation.x = -Math.PI / 2; wake.position.set(0, -5.4, 128); root.add(wake);
    updaters.push((dt, t) => { foamM.opacity = 0.42 + Math.sin(t * 1.3) * 0.12; });
    // pulau di kejauhan
    for (const [x, z, s] of [[-230, -260, 1], [260, -120, 0.7], [-300, 140, 0.8]]) {
      const isl = mesh(new THREE.SphereGeometry(40 * s, 16, 10), mat('#3f8a3a', { flatShading: true }), x, -14 * s, z, false); isl.scale.set(1.6, 0.6, 1); root.add(isl);
      root.add(mesh(new THREE.CylinderGeometry(64 * s, 70 * s, 2, 18), mat('#e8d39a'), x, -5.6, z, false));
    }
    // lambung kapal + dek kayu
    const shape = new THREE.Shape(); D.forEach(([x, z], i) => i ? shape.lineTo(x, z) : shape.moveTo(x, z));
    const deckTex = tex('dek', 256, 256, (g, w, h) => {
      g.fillStyle = '#b98a56'; g.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 16) { g.fillStyle = `rgb(${170 + Math.random() * 30},${125 + Math.random() * 20},${75 + Math.random() * 15})`; g.fillRect(0, y + 1, w, 14); g.fillStyle = '#6b4a2a'; g.fillRect(0, y, w, 1.5); for (let x = (y * 7) % 96; x < w; x += 96) g.fillRect(x, y, 1.5, 16); }
    }, 'd');
    deckTex.repeat.set(0.3, 0.3);
    const hullGeo = new THREE.ExtrudeGeometry(shape, { depth: 10, bevelEnabled: false }); hullGeo.rotateX(Math.PI / 2);
    const hull = new THREE.Mesh(hullGeo, [new THREE.MeshStandardMaterial({ map: deckTex, roughness: 0.75 }), mat('#f7f7f4')]); hull.receiveShadow = true; root.add(hull);
    const band = new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 1.1, bevelEnabled: false }), mat('#17324d')); band.geometry.rotateX(Math.PI / 2); band.scale.set(1.006, 1, 1.006); band.position.y = -2.4; root.add(band);
    const band2 = new THREE.Mesh(band.geometry, mat('#e63b2e')); band2.scale.set(1.006, 0.35, 1.006); band2.position.y = -1.6; root.add(band2);
    // pagar kaca keliling dek (padat: tidak bisa ditembus)
    const glass = new THREE.MeshStandardMaterial({ color: '#bfe6ff', transparent: true, opacity: 0.28, roughness: 0.1, metalness: 0.2, side: THREE.DoubleSide, depthWrite: false });
    const steel = mat('#e9edf0', { metalness: 0.6, roughness: 0.3 }), wood = mat('#7a4a2a', { roughness: 0.5 });
    D.forEach((a, i) => {
      const b = D[(i + 1) % D.length], dx = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(dx, dz), ry = Math.atan2(dx, dz);
      const mx = (a[0] + b[0]) / 2, mz = (a[1] + b[1]) / 2;
      const gp = mesh(new THREE.PlaneGeometry(L, 1), glass, mx, 0.55, mz, false); gp.rotation.y = ry + Math.PI / 2; root.add(gp);
      const top = mesh(new THREE.BoxGeometry(0.14, 0.1, L), wood, mx, 1.1, mz); top.rotation.y = ry; root.add(top);
      const n = Math.max(1, Math.round(L / 2.5)); for (let k = 0; k <= n; k++) root.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 6), steel, a[0] + dx * k / n, 0.55, a[1] + dz * k / n));
      wall(a[0], a[1], b[0], b[1], 0.35);
      // pelampung oranye
      if (L > 12) { const lb = mesh(new THREE.TorusGeometry(0.38, 0.1, 8, 18), mat('#ff7a1a'), mx, 0.75, mz); lb.rotation.y = ry + Math.PI / 2; root.add(lb); }
    });
    // sekoci tergantung di luar pagar
    for (const s of [-1, 1]) for (const z of [24, 6, -12]) {
      const bx = s * 34.2;
      const boat = mesh(new THREE.CapsuleGeometry(1.1, 5, 6, 12), mat('#ff7a1a'), bx, 1.6, z); boat.rotation.x = Math.PI / 2; boat.scale.set(1, 1, 0.75); root.add(boat);
      root.add(mesh(new THREE.BoxGeometry(2, 0.25, 6), mat('#ffffff'), bx, 2.3, z));
      for (const dz of [-2.4, 2.4]) { const dv = mesh(new THREE.BoxGeometry(2.6, 0.18, 0.18), steel, s * 33.2, 3.1, z + dz); root.add(dv); root.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 3.2, 6), steel, s * 32.2, 1.6, z + dz)); }
    }
    // ---------- anjungan bertingkat di buritan ----------
    const winT = tex('kabin', 512, 256, (g, w, h) => {
      g.fillStyle = '#fbfbf8'; g.fillRect(0, 0, w, h);
      for (let r = 0; r < 3; r++) { g.fillStyle = '#c99a5a'; g.fillRect(0, r * 85 + 70, w, 6); for (let c = 0; c < 12; c++) { g.fillStyle = '#1f4f78'; g.fillRect(c * 42 + 6, r * 85 + 14, 32, 46); g.fillStyle = 'rgba(255,255,255,.35)'; g.fillRect(c * 42 + 9, r * 85 + 17, 8, 40); } }
    }, '');
    const tier = (y, w, d, h, z) => { root.add(mesh(new THREE.BoxGeometry(w, h, d), [mat('#fbfbf8'), mat('#fbfbf8'), mat('#e9edf0'), mat('#e9edf0'), new THREE.MeshStandardMaterial({ map: winT }), new THREE.MeshStandardMaterial({ map: winT })], 0, y + h / 2, z)); root.add(mesh(new THREE.BoxGeometry(w + 0.6, 0.2, d + 1.6), mat('#17324d'), 0, y + h, z - 0.2)); };
    tier(0, 44, 12, 4.2, 40.5); tier(4.2, 36, 9, 3.4, 41.5); tier(7.6, 24, 7, 3.2, 42.2);
    rect(-22.2, 22.2, 34.3, 46.8);
    // anjungan nakhoda + kaca depan
    root.add(mesh(new THREE.BoxGeometry(14, 2.4, 4.5), mat('#fbfbf8'), 0, 12, 41.5)); root.add(mesh(new THREE.BoxGeometry(13.6, 1, 0.1), mat('#1f4f78', { metalness: 0.4, roughness: 0.2 }), 0, 12.3, 39.2));
    const nm = K.textPlane('KM NUSANTARA JAYA', { w: 16, h: 1.8, bg: '#17324d', fg: '#ffffff', border: '#f2c14e', font: 'bold 64px "Baloo 2", sans-serif' }); nm.position.set(0, 9.6, 38.4); nm.rotation.y = Math.PI; root.add(nm);
    // cerobong merah putih
    const fun = new THREE.Group(); fun.position.set(0, 13.2, 43); root.add(fun);
    const fc = mesh(new THREE.CylinderGeometry(2.4, 2.8, 5, 20), mat('#e63b2e'), 0, 2.5, 0); fc.scale.z = 1.4; fun.add(fc);
    const fw = mesh(new THREE.CylinderGeometry(2.45, 2.55, 1.3, 20), mat('#ffffff'), 0, 3.4, 0); fw.scale.z = 1.4; fun.add(fw);
    const ft = mesh(new THREE.CylinderGeometry(2.3, 2.4, 0.6, 20), mat('#222222'), 0, 5.2, 0); ft.scale.z = 1.4; fun.add(ft);
    const smoke = []; for (let i = 0; i < 6; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 10, 8), new THREE.MeshStandardMaterial({ color: '#e8eef2', transparent: true, opacity: 0.5, depthWrite: false })); fun.add(m); smoke.push(m); }
    updaters.push((dt, t) => smoke.forEach((m, i) => { const k = (t * 0.25 + i / 6) % 1; m.position.set(0, 6 + k * 9, k * 7); m.scale.setScalar(0.8 + k * 2.4); m.material.opacity = 0.5 * (1 - k); }));
    // tiang radar & bendera di atas anjungan
    root.add(mesh(new THREE.CylinderGeometry(0.1, 0.12, 6, 8), steel, 0, 16, 39.8));
    const radar = mesh(new THREE.BoxGeometry(2.4, 0.15, 0.3), mat('#fbfbf8'), 0, 18.7, 39.8); root.add(radar); updaters.push((dt) => { radar.rotation.y += dt * 1.5; });
    // ---------- kolam renang + seluncuran spiral (kiri buritan) ----------
    const PX0 = -29, PX1 = -15, PZ0 = 13.5, PZ1 = 27;
    root.add(mesh(new THREE.BoxGeometry(PX1 - PX0 + 1, 0.35, PZ1 - PZ0 + 1), mat('#f4f7fb'), (PX0 + PX1) / 2, 0.17, (PZ0 + PZ1) / 2));
    const waterT = tex('air', 256, 256, (g, w, h) => { g.fillStyle = '#35b6e8'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.35)'; g.lineWidth = 3; for (let i = 0; i < 30; i++) { g.beginPath(); const x = Math.random() * w, y = Math.random() * h; g.moveTo(x, y); g.quadraticCurveTo(x + 15, y - 8, x + 30, y); g.stroke(); } }, 'p');
    waterT.repeat.set(3, 3);
    const water = mesh(new THREE.PlaneGeometry(PX1 - PX0 - 0.6, PZ1 - PZ0 - 0.6), new THREE.MeshStandardMaterial({ map: waterT, roughness: 0.1, transparent: true, opacity: 0.92 }), (PX0 + PX1) / 2, 0.37, (PZ0 + PZ1) / 2, false); water.rotation.x = -Math.PI / 2; root.add(water);
    updaters.push((dt) => { waterT.offset.x += dt * 0.03; waterT.offset.y += dt * 0.02; });
    rect(PX0 - 0.5, PX1 + 0.5, PZ0 - 0.5, PZ1 + 0.5);
    for (const z of [PZ0 + 2, PZ1 - 2]) { const lad = mesh(new THREE.TorusGeometry(0.3, 0.04, 6, 12, Math.PI), steel, PX1 + 0.2, 0.65, z); lad.rotation.y = Math.PI / 2; root.add(lad); }
    // ban pelampung warna-warni mengapung
    const floats = []; ['#ff6f91', '#ffd23f', '#3cb44b'].forEach((c, i) => { const f = mesh(new THREE.TorusGeometry(0.55, 0.2, 8, 16), mat(c), -25 + i * 4, 0.42, 17 + i * 3); f.rotation.x = Math.PI / 2; root.add(f); floats.push(f); });
    updaters.push((dt, t) => floats.forEach((f, i) => { f.position.y = 0.42 + Math.sin(t * 1.5 + i) * 0.05; f.rotation.z = t * 0.2 + i; }));
    // menara seluncuran spiral
    const TX = -27, TZ = 31;
    root.add(mesh(new THREE.CylinderGeometry(0.5, 0.6, 7.2, 12), mat('#ffd23f'), TX, 3.6, TZ));
    root.add(mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.3, 16), mat('#3fb0ee'), TX, 7.2, TZ));
    const pts = []; for (let i = 0; i <= 60; i++) { const k = i / 60, a = k * Math.PI * 3.2; pts.push(new THREE.Vector3(TX + Math.cos(a) * 2.2 * (1 - k * 0.1), 7 - k * 6.2, TZ + Math.sin(a) * 2.2 - k * 1.5)); }
    pts.push(new THREE.Vector3(-24, 0.6, 24)); pts.push(new THREE.Vector3(-23.5, 0.45, 22));
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 140, 0.55, 10, false), new THREE.MeshStandardMaterial({ color: '#3fb0ee', side: THREE.DoubleSide, roughness: 0.35 })); tube.castShadow = true; root.add(tube);
    const tube2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 140, 0.6, 10, false), new THREE.MeshStandardMaterial({ color: '#ffd23f', transparent: true, opacity: 0.35, side: THREE.BackSide })); root.add(tube2);
    circle(TX, TZ, 3);
    // kursi berjemur & payung di tepi kolam
    const sunbed = P.makeProp(add => { add(box(0.8, 0.12, 2), mat('#ffffff'), [0, 0.35, 0]); add(box(0.8, 0.1, 0.8), mat('#ffffff'), [0, 0.6, -0.9], [-0.6, 0, 0]); add(box(0.7, 0.04, 1.9), mat('#3fb0ee'), [0, 0.43, 0]); for (const [x, z] of [[-0.35, -0.8], [0.35, -0.8], [-0.35, 0.8], [0.35, 0.8]]) add(cyl(0.03, 0.03, 0.35, 5), mat('#cccccc'), [x, 0.17, z]); });
    for (let i = 0; i < 4; i++) put(sunbed, -13, 15.5 + i * 2.6, -Math.PI / 2, 1, 0);
    rect(-14, -12, 14.5, 25.6);
    // ---------- taman bermain anak (kanan buritan) ----------
    const H = helpers(K);
    H.pave(15, 29, 13.5, 27, 'karetwarna', (g, w, h) => { const c = ['#ff6f91', '#ffd23f', '#3cb44b', '#3fb0ee']; for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { g.fillStyle = c[(i + j) % 4]; g.fillRect(i * 64, j * 64, 64, 64); } }, 3.5, 0.02);
    // trampolin
    const tramps = [];
    for (const [x, z] of [[19, 17.5], [25, 17.5]]) {
      root.add(mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.18, 24), mat('#3fb0ee'), x, 0.6, z));
      const pad = mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.05, 24), mat('#222222'), x, 0.68, z); root.add(pad); tramps.push(pad);
      for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28; root.add(mesh(cyl(0.05, 0.05, 0.6, 5), steel, x + Math.cos(a) * 1.5, 0.3, z + Math.sin(a) * 1.5)); }
      circle(x, z, 1.7);
    }
    // anak-anak lompat di trampolin
    [['warga3', 19, 17.5], ['warga1', 25, 17.5]].forEach(([key, x, z], i) => { const c = K.addPerson(key, x, z, 0, 0.7); c.root.scale.multiplyScalar(0.75); updaters.push((dt, t) => { const y = Math.abs(Math.sin(t * 3 + i * 1.5)); c.root.position.y = 0.7 + y * 1.1; tramps[i].scale.y = 1; tramps[i].position.y = 0.68 - (y < 0.15 ? 0.08 : 0); }); });
    // kolam bola
    root.add(mesh(new THREE.BoxGeometry(5, 0.7, 4), mat('#ffffff', { transparent: true, opacity: 0.5 }), 22, 0.35, 24.3));
    { const g = new THREE.SphereGeometry(0.16, 8, 6), cols = ['#e63b2e', '#ffd23f', '#3cb44b', '#3fb0ee', '#ff6f91']; const ms = cols.map(c => mat(c)); for (let i = 0; i < 160; i++) { const b = new THREE.Mesh(g, ms[i % 5]); b.position.set(22 + (rand() - 0.5) * 4.6, 0.2 + rand() * 0.45, 24.3 + (rand() - 0.5) * 3.6); root.add(b); } }
    rect(19.4, 24.6, 22.2, 26.4);
    // perosotan kecil
    const sl = P.makeProp(add => { add(box(1, 0.1, 3.6), mat('#ff6f91'), [0, 1.1, 0.6], [0.6, 0, 0]); add(box(1.2, 0.12, 1.2), mat('#ffd23f'), [0, 2.1, -1.6]); for (const x of [-0.5, 0.5]) for (const z of [-2.1, -1.1]) add(cyl(0.05, 0.05, 2.1, 5), mat('#3fb0ee'), [x, 1.05, z]); for (let i = 0; i < 5; i++) add(box(1, 0.06, 0.08), mat('#3fb0ee'), [0, 0.4 + i * 0.38, -2.15]); });
    put(sl, 27, 22.5, Math.PI / 2, 1, 0); rect(24.8, 29, 21.4, 23.6);
    K.textPlane && (() => { const s = K.textPlane('TAMAN BERMAIN', { w: 4, h: 0.9, bg: '#ff6f91', border: '#ffffff', font: 'bold 46px "Baloo 2", sans-serif' }); s.position.set(22, 2.6, 13.3); s.rotation.y = Math.PI; root.add(s); root.add(mesh(cyl(0.06, 0.06, 2.6, 6), steel, 20.2, 1.3, 13.3)); root.add(mesh(cyl(0.06, 0.06, 2.6, 6), steel, 23.8, 1.3, 13.3)); circle(20.2, 13.3, 0.2); circle(23.8, 13.3, 0.2); })();
    // ---------- lapangan basket mini (kiri haluan) ----------
    H.pave(-26, -14, -33, -22, 'basket', (g, w, h) => { g.fillStyle = '#e8743b'; g.fillRect(0, 0, w, h); g.strokeStyle = '#ffffff'; g.lineWidth = 6; g.strokeRect(6, 6, w - 12, h - 12); g.beginPath(); g.arc(w / 2, h - 6, 70, Math.PI, 0); g.stroke(); }, 12, 0.02);
    const hoop = P.makeProp(add => { add(cyl(0.1, 0.12, 3.2, 8), mat('#3a3f45'), [0, 1.6, 0]); add(box(1.6, 1.1, 0.08), mat('#ffffff'), [0, 3.3, 0.25]); add(new THREE.TorusGeometry(0.28, 0.03, 6, 16), mat('#e63b2e'), [0, 3, 0.6], [Math.PI / 2, 0, 0]); });
    put(hoop, -20, -33.4, 0, 1, 0.3);
    const ballTex = tex('bola', 128, 64, (g, w, h) => { g.fillStyle = '#e0712f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#2a1a10'; g.lineWidth = 3; g.beginPath(); g.moveTo(0, h / 2); g.lineTo(w, h / 2); for (const x of [w / 4, w * 3 / 4]) { g.moveTo(x, 0); g.lineTo(x, h); } g.stroke(); });
    const ball = mesh(new THREE.SphereGeometry(0.24, 16, 12), new THREE.MeshStandardMaterial({ map: ballTex, roughness: 0.7 }), -20, 0.24, -26); root.add(ball);
    // jaring ring (kerucut terbuka) supaya terlihat bola masuk
    const net = mesh(new THREE.CylinderGeometry(0.28, 0.18, 0.45, 12, 1, true), new THREE.MeshStandardMaterial({ color: '#ffffff', wireframe: true }), -20, 2.78, -32.8, false); root.add(net);
    // lapangan basket bisa dimainkan: lempar bola ke ring
    K.addAct({ type: 'basket', x: -20, z: -27, x0: -25.5, x1: -14.5, z0: -31.5, z1: -22.5, label: '🏀 Main basket', hoop: new THREE.Vector3(-20, 3, -32.8), ball, net, rest: new THREE.Vector3(-20, 0.24, -26), board: -33.15 });
    // ---------- pancuran air anak (kanan haluan) ----------
    H.pave(14, 25, -32, -22, 'splash', (g, w, h) => { g.fillStyle = '#8fd8f7'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; for (let i = 0; i < 9; i++) { g.beginPath(); g.arc(30 + (i % 3) * 98, 30 + Math.floor(i / 3) * 98, 14, 0, 6.3); g.fill(); } }, 11, 0.02);
    const jets = [];
    for (let i = 0; i < 9; i++) { const x = 15.5 + (i % 3) * 4, z = -30.5 + Math.floor(i / 3) * 4; const j = mesh(new THREE.CylinderGeometry(0.06, 0.18, 1, 8), new THREE.MeshStandardMaterial({ color: '#bfeaff', transparent: true, opacity: 0.7, emissive: '#6fc9ef', emissiveIntensity: 0.3 }), x, 0.5, z, false); root.add(j); jets.push(j); }
    updaters.push((dt, t) => jets.forEach((j, i) => { const h = 0.4 + Math.max(0, Math.sin(t * 2 + i * 0.9)) * 1.8; j.scale.y = h; j.position.y = h / 2; }));
    const duck = mesh(new THREE.SphereGeometry(0.9, 14, 10), mat('#ffd23f'), 19.5, 0.8, -26.5); root.add(duck); root.add(mesh(new THREE.SphereGeometry(0.55, 12, 9), mat('#ffd23f'), 19.5, 1.9, -25.9)); { const bk = mesh(new THREE.ConeGeometry(0.2, 0.45, 8), mat('#ff7a1a'), 19.5, 1.85, -25.25); bk.rotation.x = Math.PI / 2; root.add(bk); } circle(19.5, -26.5, 1);
    // ---------- burung camar ----------
    const gullM = mat('#ffffff'); const gulls = [];
    for (let i = 0; i < 5; i++) { const g = new THREE.Group(); for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.04, 0.3), gullM); w.position.x = s * 0.45; g.add(w); } g.add(new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), gullM)); root.add(g); gulls.push(g); }
    updaters.push((dt, t) => gulls.forEach((g, i) => { const a = t * 0.25 + i * 1.3, r = 30 + i * 6; g.position.set(Math.cos(a) * r, 16 + i * 2 + Math.sin(t + i) * 0.6, Math.sin(a) * r - 5); g.rotation.y = -a; g.children[0].rotation.z = Math.sin(t * 6 + i) * 0.4; g.children[1].rotation.z = -Math.sin(t * 6 + i) * 0.4; }));
    // penumpang yang berjalan-jalan di dek
    K.walkers([['warga2', -10, 8, -10, -18], ['warga1', 12, -4, 12, -20], ['warga3', -5, 27.5, 5, 27.5]]);
  },
  candi(K) {
    const { root, mesh, mat, rect, circle, put, rand, isFree, updaters } = K;
    const H = helpers(K);
    const stone = mat('#8f8a80', { roughness: 1, flatShading: true }), stoneD = mat('#77726a', { roughness: 1, flatShading: true }), stoneL = mat('#a7a196', { roughness: 1 });
    H.pave(-12, 12, -34, 30, 'paveCandi', tiles('#a7a196', '#8a857c', 3), 2);
    H.pave(-22, 22, -62, -30, 'paveCandi', tiles('#a7a196', '#8a857c', 3), 2);
    // candi utama bertingkat dengan stupa
    { const g = new THREE.Group(); g.position.set(0, 0, -48); root.add(g);
      const lv = [[26, 1.6], [22, 1.4], [18, 1.4], [14, 1.4]]; let y = 0;
      lv.forEach(([s, h], i) => { g.add(mesh(box(s, h, s), i % 2 ? stoneD : stone, 0, y + h / 2, 0)); g.add(mesh(box(s + 0.4, 0.25, s + 0.4), stoneL, 0, y + h, 0)); y += h; });
      for (const [r, n] of [[5.6, 16], [4.0, 12], [2.5, 8]]) { g.add(mesh(cyl(r + 0.8, r + 0.9, 0.7, 24), stone, 0, y + 0.35, 0)); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const sp = stupa(0.55); sp.position.set(Math.cos(a) * r, y + 0.7, Math.sin(a) * r); g.add(sp); } y += 0.7; }
      const big = stupa(1.6); big.position.set(0, y, 0); g.add(big);
      // tangga depan
      for (let i = 0; i < 8; i++) g.add(mesh(box(3, 0.4, 0.6), stoneL, 0, 0.2 + i * 0.4, 13.3 - i * 0.6));
      rect(-13.2, 13.2, -61.2, -34.8);
      // relief di dinding dasar
      const rt = tex('relief', 256, 64, (c, w, h) => { c.fillStyle = '#8f8a80'; c.fillRect(0, 0, w, h); c.strokeStyle = '#6f6a60'; c.lineWidth = 3; for (let x = 10; x < w; x += 42) { c.strokeRect(x, 8, 34, 48); c.beginPath(); c.arc(x + 17, 22, 7, 0, 7); c.moveTo(x + 17, 29); c.lineTo(x + 17, 46); c.moveTo(x + 8, 36); c.lineTo(x + 26, 36); c.stroke(); } }, '');
      const rp = new THREE.Mesh(new THREE.PlaneGeometry(26, 1.4), new THREE.MeshStandardMaterial({ map: rt })); rp.position.set(0, 0.8, 13.02); g.add(rp);
    }
    // candi menjulang ala Prambanan
    for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 34, 0, -26); root.add(g);
      let y = 0; [[9, 1.2], [7, 3.5], [6.2, 0.6], [5.4, 2.2], [4.4, 1.8], [3.4, 1.6], [2.4, 1.4], [1.5, 1.2]].forEach(([s, h], i) => { g.add(mesh(box(s, h, s), i % 2 ? stone : stoneD, 0, y + h / 2, 0)); if (i > 2) for (const [a, b] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const o = stupa(0.22); o.position.set(a * s / 2, y + h, b * s / 2); g.add(o); } y += h; });
      g.add(mesh(new THREE.ConeGeometry(0.5, 1.6, 8), stoneD, 0, y + 0.8, 0));
      g.add(mesh(box(1.6, 2.4, 0.2), mat('#3a3630'), 0, 2.4, 3.52));
      for (let i = 0; i < 5; i++) g.add(mesh(box(2.2, 0.25, 0.5), stoneL, 0, 0.12 + i * 0.25, 5.4 - i * 0.45));
      rect(sx * 34 - 4.8, sx * 34 + 4.8, -30.8, -21.2); }
    // candi bentar (gerbang terbelah)
    for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 3.6, 0, 33); root.add(g);
      let y = 0; [[3, 1.2], [2.6, 2], [2.8, 0.4], [2.2, 1.4], [1.6, 1.2], [1, 1]].forEach(([s, h]) => { g.add(mesh(box(s, h, 2.4), stoneD, sx * (s - 3) / 2 * -0.2, y + h / 2, 0)); y += h; });
      rect(sx * 3.6 - 1.6, sx * 3.6 + 1.6, 31.6, 34.4); }
    // arca penjaga (dwarapala)
    for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 6.5, 0, 28); root.add(g);
      g.add(mesh(box(1.4, 0.8, 1.4), stoneD, 0, 0.4, 0)); g.add(mesh(sph(0.6, 10, 8), stone, 0, 1.35, 0)); g.add(mesh(sph(0.45, 10, 8), stone, 0, 2.15, 0.05));
      for (const s of [-1, 1]) g.add(mesh(sph(0.12, 6, 5), stoneD, s * 0.17, 2.2, 0.42));
      const club = mesh(cyl(0.12, 0.2, 1.4, 6), stoneD, sx * 0.6, 1.4, 0.3); club.rotation.z = sx * 0.3; g.add(club); circle(sx * 6.5, 28, 0.9); }
    // pendopo dengan gamelan
    { const g = new THREE.Group(); g.position.set(-34, 0, 10); root.add(g);
      g.add(mesh(box(10, 0.5, 8), stoneL, 0, 0.25, 0));
      for (const [a, b] of [[-4.4, -3.4], [4.4, -3.4], [-4.4, 3.4], [4.4, 3.4], [-1.5, -1.2], [1.5, -1.2], [-1.5, 1.2], [1.5, 1.2]]) g.add(mesh(cyl(0.18, 0.18, 3.4, 8), mat('#6b4226'), a, 2.2, b));
      const r1 = mesh(new THREE.ConeGeometry(7.4, 1.4, 4, 1, true), mat('#7a3a24', { flatShading: true, side: THREE.DoubleSide }), 0, 4.4, 0); r1.rotation.y = Math.PI / 4; r1.scale.z = 0.8; g.add(r1);
      const r2 = mesh(new THREE.ConeGeometry(3.2, 2.6, 4), mat('#8e432a', { flatShading: true }), 0, 6.1, 0); r2.rotation.y = Math.PI / 4; r2.scale.z = 0.8; g.add(r2);
      // gong & saron
      g.add(mesh(box(0.1, 1.8, 2.2), mat('#6b4226'), -2.6, 1.4, -1.5));
      const gong = mesh(cyl(0.6, 0.6, 0.15, 20), mat('#b8862e', { metalness: 0.7, roughness: 0.3 }), -2.6, 1.4, -1.5); gong.rotation.z = Math.PI / 2; g.add(gong);
      for (let i = 0; i < 3; i++) { g.add(mesh(box(1.4, 0.35, 0.5), mat('#8a3a24'), 0.5 + (i % 2) * 1.8, 0.68, -0.5 + Math.floor(i / 2) * 1.6)); for (let k2 = 0; k2 < 6; k2++) g.add(mesh(box(0.15, 0.04, 0.45), mat('#c9a040', { metalness: 0.6 }), 0.5 + (i % 2) * 1.8 - 0.55 + k2 * 0.22, 0.88, -0.5 + Math.floor(i / 2) * 1.6)); }
      rect(-39.2, -28.8, 5.8, 14.2);
      updaters.push((dt, t) => { gong.rotation.x = Math.sin(t * 2) * 0.05; }); }
    // jemuran kain batik
    { const g = new THREE.Group(); g.position.set(26, 0, -9); root.add(g);
      for (const x of [-3, 3]) g.add(mesh(cyl(0.06, 0.06, 2.2, 6), mat('#6b4226'), x, 1.1, 0));
      { const _o = mesh(cyl(0.02, 0.02, 6, 4), mat('#d9d0b8'), 0, 2.1, 0); _o.rotation.z = Math.PI / 2; g.add(_o); }
      ['#7a3a24', '#1f3b5c', '#6b4226'].forEach((c, i) => { const t = tex('batik' + c, 128, 128, (gg, w, h) => { gg.fillStyle = c; gg.fillRect(0, 0, w, h); gg.strokeStyle = '#f2d27a'; gg.lineWidth = 3; for (let y = 16; y < h; y += 32) for (let x = 16; x < w; x += 32) { gg.beginPath(); gg.arc(x, y, 10, 0, 7); gg.stroke(); gg.beginPath(); gg.moveTo(x - 10, y); gg.lineTo(x + 10, y); gg.moveTo(x, y - 10); gg.lineTo(x, y + 10); gg.stroke(); } }, ''); const cl = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), new THREE.MeshStandardMaterial({ map: t, side: THREE.DoubleSide })); cl.position.set(-1.9 + i * 1.9, 1.3, 0); g.add(cl); });
      rect(22.6, 29.4, -9.4, -8.6); }
    // pohon beringin besar
    { const x = 30, z = 16; root.add(mesh(cyl(0.9, 1.3, 5, 10), mat('#6b4a2a'), x, 2.5, z)); circle(x, z, 1.5);
      for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; root.add(mesh(new THREE.IcosahedronGeometry(2.6, 1), mat('#2f6f2a', { roughness: 0.9 }), x + Math.cos(a) * 3, 6 + rand() * 1.2, z + Math.sin(a) * 3)); }
      root.add(mesh(new THREE.IcosahedronGeometry(3.2, 1), mat('#357a2f'), x, 8, z));
      for (let i = 0; i < 14; i++) { const a = rand() * 6.28, d = 1.5 + rand() * 3.5; root.add(mesh(cyl(0.03, 0.03, 4.5, 4), mat('#5a4030'), x + Math.cos(a) * d, 3.2, z + Math.sin(a) * d)); } }
    // lampion batu & stupa kecil
    const lantern = cached('lentera', () => P.makeProp(add => { const m = new THREE.MeshStandardMaterial({ color: '#8f8a80', roughness: 1, flatShading: true }); add(box(0.7, 0.3, 0.7), m, [0, 0.15, 0]); add(cyl(0.18, 0.22, 0.9, 6), m, [0, 0.75, 0]); add(box(0.6, 0.5, 0.6), m, [0, 1.4, 0]); add(new THREE.ConeGeometry(0.55, 0.45, 4), m, [0, 1.85, 0], [0, Math.PI / 4, 0]); }));
    for (let z = -28; z <= 26; z += 9) for (const sx of [-1, 1]) if (isFree(sx * 13.5, z, 0.6)) put(lantern, sx * 13.5, z, 0, 1, 0.45);
    const miniStupa = cached('ministupa', () => P.makeProp(add => { const m = new THREE.MeshStandardMaterial({ color: '#8f8a80', roughness: 1, flatShading: true }); add(box(1.2, 0.4, 1.2), m, [0, 0.2, 0]); add(new THREE.SphereGeometry(0.55, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), m, [0, 0.4, 0], [0, 0, 0], [1, 1.2, 1]); add(box(0.3, 0.3, 0.3), m, [0, 1.1, 0]); add(new THREE.ConeGeometry(0.15, 0.5, 6), m, [0, 1.5, 0]); }));
    for (let i = 0; i < 14; i++) { const a = rand() * 6.28, d = 18 + rand() * 30, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 1)) put(miniStupa, x, z, rand() * 3, 0.9 + rand() * 0.4, 0.7); }
    // reruntuhan batu
    for (let i = 0; i < 24; i++) { const x = -40 + rand() * 80, z = -40 + rand() * 70; if (!isFree(x, z, 0.8)) continue; { const _o = mesh(box(0.8 + rand() * 0.6, 0.5, 0.6 + rand() * 0.4), rand() < 0.5 ? stone : stoneD, x, 0.25, z); _o.rotation.y = rand() * 3; root.add(_o); } circle(x, z, 0.5); }
    for (let i = 0; i < 60; i++) { const a = rand() * 6.28, d = 22 + rand() * 34, x = Math.cos(a) * d, z = Math.sin(a) * d; if (isFree(x, z, 2)) (rand() < 0.25 ? K.addPalm(x, z) : K.addRoundTree(x, z, 1 + rand() * 0.6)); }
    K.addFlowers(-20, 20, 3, 25, ['#ffffff', '#ffd23f', '#ff9f1c']); K.addFlowers(20, -24, 3, 25); K.addGrass(450, 30, 56);
    // rusa yang merumput
    K.addPet('rusa', -26, -10, 0.4, { wander: 2 }); K.addPet('rusa', -30, -16, 2.2, { wander: 1.5 }); K.addPet('rusa', 22, 2, -1, { wander: 1.5 });
    K.addPerson('warga3', 4, -30, 0); K.addPerson('warga2', -4, -31, 0.2);
    K.walkers([['warga6', -10, 22, -10, -22], ['warga4', 10, -22, 10, 22]]);
    K.addBike(5, 23, 0.3, '#8a5a3c'); K.addBike(-20, -2, 2, '#2e86c1');
    function stupa(r) { const g = new THREE.Group(); g.add(mesh(new THREE.SphereGeometry(r, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), stone, 0, 0, 0)); g.children[0].scale.y = 1.15; g.add(mesh(box(r * 0.5, r * 0.5, r * 0.5), stoneD, 0, r * 1.35, 0)); g.add(mesh(new THREE.ConeGeometry(r * 0.2, r * 0.9, 6), stone, 0, r * 2, 0)); return g; }
  },
};

function P_group(prop) { const g = new THREE.Group(); for (const { material, geo } of prop) { const m = new THREE.Mesh(geo, material); m.castShadow = true; g.add(m); } return g; }
function scatter2(K, prop, n, r0, r1, col) { for (let i = 0, k = 0; i < n && k < n * 8; k++) { const a = K.rand() * 6.28, d = r0 + K.rand() * (r1 - r0), x = Math.cos(a) * d, z = Math.sin(a) * d; if (!K.isFree(x, z, Math.max(col, 0.6))) continue; K.put(prop, x, z, K.rand() * 6.28, 0.9 + K.rand() * 0.3, col); i++; } }
// lapak pasar per jenis dagangan; depan lapak menghadap +z, meja di z 0..0.8, pedagang di belakang (z -0.6)
const LAPAK = {
  sayur: { label: 'SAYUR SEGAR', roof: '#2fa36a', sign: '#2f8f4e' },
  buah: { label: 'BUAH', roof: '#ff8a3d', sign: '#e0662a' },
  ikan: { label: 'IKAN SEGAR', roof: '#2e86c1', sign: '#1f5fa8' },
  daging: { label: 'DAGING & AYAM', roof: '#c62828', sign: '#a52020' },
  bumbu: { label: 'BUMBU DAPUR', roof: '#b5652f', sign: '#8a4b2a' },
  sembako: { label: 'SEMBAKO', roof: '#f2b632', sign: '#c98a12' },
  telur: { label: 'TELUR', roof: '#e9d9a8', sign: '#b8964a' },
  kue: { label: 'KUE BASAH', roof: '#e86aa6', sign: '#c94b88' },
  kain: { label: 'KAIN & BAJU', roof: '#7b3fa0', sign: '#5b2f80' },
  gerabah: { label: 'GERABAH', roof: '#a0522d', sign: '#7a3e22' },
  bunga: { label: 'BUNGA', roof: '#ff6fa8', sign: '#d94c86' },
  mainan: { label: 'MAINAN', roof: '#3fb0ee', sign: '#2b86c4' },
  tempe: { label: 'TAHU TEMPE', roof: '#9acd32', sign: '#6f9e1f' },
};
function stallProp(type) {
  const T = LAPAK[type];
  return P.makeProp(add => {
    const M = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: 0.75, ...o });
    const wood = M('#9a6a3e'), roof = M(T.roof, { side: THREE.DoubleSide }), table = M('#c79a5a');
    for (const [x, z] of [[-1.4, -1], [1.4, -1], [-1.4, 1], [1.4, 1]]) add(cyl(0.05, 0.05, 2.4, 6), wood, [x, 1.2, z]);
    add(box(3.2, 0.06, 2.6), roof, [0, 2.45, 0], [0.15, 0, 0]);
    add(box(3.0, 0.1, 1.2), table, [0, 0.8, 0.45]);
    add(box(2.9, 0.75, 0.05), wood, [0, 0.4, 1.05]);
    const sm = P.signMat(T.label, T.sign); sm.side = THREE.FrontSide; // papan nama di depan & belakang, supaya terbaca dari dua lorong
    add(new THREE.PlaneGeometry(2.4, 0.45), sm, [0, 2.05, 1.16], [0.15, 0, 0]);
    add(new THREE.PlaneGeometry(2.4, 0.45), sm, [0, 2.05, 1.13], [0.15, Math.PI, 0]);
    const Y = 0.85; // permukaan meja
    const g = goods => goods(add, M, Y);
    ({
      sayur: (add, M, Y) => {
        for (let i = 0; i < 4; i++) add(sph(0.2, 8, 6), M('#4caf50'), [-1.1 + i * 0.25, Y + 0.12, 0.3], [0, 0, 0], [1, 0.8, 1]); // kubis/sawi
        const wortel = M('#ff7f1f'); for (let i = 0; i < 6; i++) add(new THREE.ConeGeometry(0.05, 0.32, 6), wortel, [-0.05 + (i % 3) * 0.12, Y + 0.05, 0.25 + Math.floor(i / 3) * 0.12], [Math.PI / 2, 0, 0]);
        const cabai = M('#e02020'); for (let i = 0; i < 10; i++) add(cyl(0.02, 0.012, 0.14, 5), cabai, [0.5 + (i % 5) * 0.07, Y + 0.03, 0.3 + Math.floor(i / 5) * 0.1], [Math.PI / 2, 0, 0.3]);
        const terong = M('#6a2c8c'); for (let i = 0; i < 4; i++) add(sph(0.07, 8, 6), terong, [0.95 + (i % 2) * 0.16, Y + 0.07, 0.3 + Math.floor(i / 2) * 0.18], [0, 0, 0], [1, 1, 2.2]);
        const tomat = M('#d93025'); for (let i = 0; i < 6; i++) add(sph(0.07, 8, 6), tomat, [-0.9 + (i % 3) * 0.15, Y + 0.07, 0.75 + Math.floor(i / 3) * 0.14]);
        const kacang = M('#7cb342'); for (let i = 0; i < 8; i++) add(cyl(0.015, 0.015, 0.4, 4), kacang, [0.1 + i * 0.05, Y + 0.02, 0.75], [Math.PI / 2, 0, 0]);
        add(box(0.5, 0.05, 0.4), M('#b8864a'), [0.9, Y + 0.02, 0.8]); for (let i = 0; i < 3; i++) add(cyl(0.06, 0.06, 0.35, 6), M('#8bc34a'), [0.78 + i * 0.12, Y + 0.08, 0.8], [Math.PI / 2, 0, 0]); // daun bawang
      },
      buah: (add, M, Y) => {
        add(sph(0.26, 12, 8), M('#2e7d32'), [-1.0, Y + 0.2, 0.4], [0, 0.3, 0], [1.25, 0.9, 0.9]); // semangka
        add(sph(0.22, 12, 8), M('#33691e'), [-0.95, Y + 0.17, 0.85], [0, 0.8, 0], [1.25, 0.9, 0.9]);
        const pisang = M('#ffd54f'); for (let k = 0; k < 2; k++) for (let i = 0; i < 5; i++) add(new THREE.TorusGeometry(0.16, 0.035, 5, 10, 1.6), pisang, [-0.45 + i * 0.05, Y + 0.08 + k * 0.05, 0.3 + k * 0.4], [Math.PI / 2, 0, 0.6]);
        const jeruk = M('#ff9800'); for (let i = 0; i < 7; i++) add(sph(0.075, 8, 6), jeruk, [0.15 + (i % 4) * 0.15, Y + 0.07 + (i > 3 ? 0.1 : 0), 0.3 + (i > 3 ? 0.07 : 0)]);
        add(cyl(0.09, 0.1, 0.26, 8), M('#c8922a'), [0.95, Y + 0.13, 0.35]); add(new THREE.ConeGeometry(0.1, 0.22, 6), M('#4caf50'), [0.95, Y + 0.37, 0.35]); // nanas
        add(cyl(0.09, 0.1, 0.26, 8), M('#c8922a'), [1.15, Y + 0.13, 0.5]); add(new THREE.ConeGeometry(0.1, 0.22, 6), M('#4caf50'), [1.15, Y + 0.37, 0.5]);
        const anggur = M('#7b1fa2'); for (let i = 0; i < 9; i++) add(sph(0.04, 6, 5), anggur, [0.3 + (i % 3) * 0.06, Y + 0.05 + Math.floor(i / 3) * 0.05, 0.8 - Math.floor(i / 3) * 0.02]);
        const rambutan = M('#e53935'); for (let i = 0; i < 8; i++) add(new THREE.IcosahedronGeometry(0.05, 0), rambutan, [0.7 + (i % 4) * 0.1, Y + 0.05, 0.85 + Math.floor(i / 4) * 0.1]);
      },
      ikan: (add, M, Y) => {
        add(box(2.6, 0.08, 1.0), M('#8ec9ee', { roughness: 0.2 }), [0, Y + 0.04, 0.45]); // es
        const sisik = [M('#b0bec5', { metalness: 0.4, roughness: 0.35 }), M('#ef9a9a', { metalness: 0.3, roughness: 0.4 }), M('#90a4ae', { metalness: 0.4, roughness: 0.35 })];
        for (let i = 0; i < 9; i++) { const x = -1.05 + (i % 5) * 0.5, z = 0.25 + Math.floor(i / 5) * 0.4, m = sisik[i % 3]; add(sph(0.1, 8, 6), m, [x, Y + 0.12, z], [0, 0.2, 0], [2.4, 0.7, 1]); add(new THREE.ConeGeometry(0.08, 0.14, 4), m, [x - 0.3, Y + 0.12, z], [0, 0, Math.PI / 2]); }
        add(cyl(0.3, 0.25, 0.35, 12), M('#1f5fa8'), [1.85, 0.18, 0.6]); // ember
        for (let i = 0; i < 3; i++) add(sph(0.08, 6, 5), M('#e57373'), [1.8 + (i - 1) * 0.12, 0.33, 0.6], [0, 0, 0], [1, 0.6, 1.6]); // udang
      },
      daging: (add, M, Y) => {
        add(box(2.8, 0.05, 0.06), M('#9e9e9e', { metalness: 0.6 }), [0, 1.95, 0.9]); // gantungan
        const dg = M('#c0504d'); for (let i = 0; i < 4; i++) { add(cyl(0.008, 0.008, 0.25, 4), M('#9e9e9e'), [-1 + i * 0.6, 1.82, 0.9]); add(sph(0.13, 8, 6), dg, [-1 + i * 0.6, 1.58, 0.9], [0, 0, 0], [0.9, 1.6, 0.6]); }
        add(cyl(0.35, 0.35, 0.08, 14), M('#8d6e63'), [-0.8, Y + 0.04, 0.45]); // talenan
        const ayam = M('#f6d7a7'); for (let i = 0; i < 4; i++) add(sph(0.13, 8, 6), ayam, [0.1 + (i % 2) * 0.35, Y + 0.1, 0.3 + Math.floor(i / 2) * 0.35], [0, 0, 0], [1.2, 0.8, 0.9]);
        for (let i = 0; i < 5; i++) add(box(0.18, 0.06, 0.12), dg, [0.95 + (i % 2) * 0.22, Y + 0.04, 0.25 + Math.floor(i / 2) * 0.2]);
      },
      bumbu: (add, M, Y) => {
        const cols = ['#e53935', '#fbc02d', '#795548', '#f5f5f5', '#ff7043', '#6d4c41', '#c0ca33'];
        cols.forEach((c, i) => { const x = -1.1 + (i % 4) * 0.6, z = 0.3 + Math.floor(i / 4) * 0.5; add(cyl(0.2, 0.18, 0.18, 10), M('#e8dcc0'), [x, Y + 0.09, z]); add(new THREE.ConeGeometry(0.19, 0.14, 10), M(c), [x, Y + 0.25, z]); });
        const bawang = M('#c2185b'); for (let i = 0; i < 6; i++) add(sph(0.05, 6, 5), bawang, [0.65 + (i % 3) * 0.1, Y + 0.05, 0.8 + Math.floor(i / 3) * 0.1]);
        for (let i = 0; i < 3; i++) add(cyl(0.05, 0.05, 0.3, 6), M('#a1887f'), [1.1, Y + 0.04 + i * 0.05, 0.8], [0, 0, Math.PI / 2]); // kayu manis/serai
      },
      sembako: (add, M, Y) => {
        const karung = M('#f0e6cc'); for (let i = 0; i < 3; i++) { add(cyl(0.22, 0.25, 0.55, 10), karung, [-1.7 + 0, 0.28, -0.4 + i * 0.5]); add(new THREE.PlaneGeometry(0.3, 0.18), P.signMat('BERAS', '#2e7d32'), [-1.7, 0.35, -0.15 + i * 0.5]); }
        const minyak = M('#fbc02d', { roughness: 0.3, transparent: true, opacity: 0.9 }); for (let i = 0; i < 6; i++) add(cyl(0.06, 0.06, 0.3, 8), minyak, [-1.1 + i * 0.14, Y + 0.15, 0.3]);
        const gula = M('#ffffff'); for (let i = 0; i < 6; i++) add(box(0.2, 0.12, 0.14), gula, [-0.1 + (i % 3) * 0.22, Y + 0.06 + Math.floor(i / 3) * 0.12, 0.3]);
        const mie = [M('#e53935'), M('#fdd835')]; for (let i = 0; i < 8; i++) add(box(0.18, 0.05, 0.14), mie[i % 2], [0.7 + (i % 4) * 0.2, Y + 0.03 + Math.floor(i / 4) * 0.05, 0.75]);
        for (let i = 0; i < 4; i++) add(box(0.14, 0.22, 0.1), M(['#1e88e5', '#43a047', '#fb8c00', '#8e24aa'][i]), [-0.9 + i * 0.2, Y + 0.11, 0.8]);
      },
      telur: (add, M, Y) => {
        const tray = M('#bcaaa4'), egg = [M('#f3e5ab'), M('#d7a86e'), M('#ffffff')];
        for (let t = 0; t < 6; t++) { const x = -1.0 + (t % 3) * 0.75, z = 0.3 + Math.floor(t / 3) * 0.45; add(box(0.55, 0.04, 0.4), tray, [x, Y + 0.02, z]); for (let i = 0; i < 12; i++) add(sph(0.035, 6, 5), egg[t % 3], [x - 0.2 + (i % 4) * 0.13, Y + 0.07, z - 0.12 + Math.floor(i / 4) * 0.12], [0, 0, 0], [1, 1.3, 1]); }
        for (let k = 0; k < 4; k++) add(box(0.55, 0.04, 0.4), tray, [1.85, 0.1 + k * 0.08, 0.4]); // tumpukan rak telur
      },
      kue: (add, M, Y) => {
        const cols = ['#e91e63', '#4caf50', '#ffeb3b', '#8d6e63', '#ffffff', '#ff9800'];
        for (let t = 0; t < 4; t++) { const x = -0.95 + t * 0.62, c1 = M(cols[t]), c2 = M(cols[(t + 2) % 6]); add(cyl(0.26, 0.26, 0.03, 14), M('#cfd8dc', { metalness: 0.4 }), [x, Y + 0.015, 0.4]); for (let i = 0; i < 6; i++) add(i % 2 ? box(0.1, 0.07, 0.1) : cyl(0.05, 0.05, 0.07, 8), i % 3 ? c1 : c2, [x - 0.14 + (i % 3) * 0.14, Y + 0.06, 0.32 + Math.floor(i / 3) * 0.16]); }
        for (let i = 0; i < 3; i++) add(cyl(0.1, 0.1, 0.22, 10), M('#e3f2fd', { transparent: true, opacity: 0.6 }), [-0.7 + i * 0.6, Y + 0.11, 0.85]);
        add(box(0.4, 0.05, 0.3), M('#4caf50'), [1.1, Y + 0.025, 0.85]); // daun pisang
      },
      kain: (add, M, Y) => {
        add(cyl(0.03, 0.03, 2.8, 6), M('#795548'), [0, 1.95, 0.9], [0, 0, Math.PI / 2]);
        const cols = ['#c62828', '#1565c0', '#2e7d32', '#f9a825', '#6a1b9a', '#ef6c00'];
        cols.forEach((c, i) => add(new THREE.PlaneGeometry(0.4, 0.9), M(c, { side: THREE.DoubleSide }), [-1.15 + i * 0.46, 1.48, 0.92]));
        for (let i = 0; i < 6; i++) add(box(0.4, 0.06, 0.3), M(cols[(i + 3) % 6]), [-0.9 + (i % 3) * 0.45, Y + 0.03 + Math.floor(i / 3) * 0.06, 0.4]); // lipatan kain
        for (let i = 0; i < 3; i++) add(box(0.3, 0.05, 0.25), M(cols[i]), [0.75 + i * 0.25, Y + 0.025, 0.75]);
      },
      gerabah: (add, M, Y) => {
        const tanah = M('#b0603a'), tanah2 = M('#8d4a2a');
        for (let i = 0; i < 4; i++) { add(sph(0.18, 10, 8), i % 2 ? tanah : tanah2, [-1.1 + i * 0.4, Y + 0.16, 0.35], [0, 0, 0], [1, 0.85, 1]); add(cyl(0.08, 0.1, 0.1, 8), i % 2 ? tanah : tanah2, [-1.1 + i * 0.4, Y + 0.32, 0.35]); }
        for (let i = 0; i < 3; i++) add(cyl(0.18, 0.12, 0.08, 10), M('#5d4037'), [0.5 + i * 0.35, Y + 0.04, 0.35]); // cobek
        for (let i = 0; i < 3; i++) add(cyl(0.22, 0.16, 0.2, 10, 1, true), M('#c8a165', { side: THREE.DoubleSide }), [-0.6 + i * 0.5, Y + 0.1, 0.85]); // bakul anyaman
        for (const x of [-1.75, 1.75]) add(sph(0.3, 10, 8), tanah2, [x, 0.3, 0.6], [0, 0, 0], [1, 1.1, 1]); // gentong
      },
      bunga: (add, M, Y) => {
        const cols = ['#e91e63', '#ffeb3b', '#ffffff', '#ff5722', '#9c27b0', '#f44336'];
        for (let b = 0; b < 5; b++) { const x = -1.1 + b * 0.55; add(cyl(0.15, 0.12, 0.25, 10), M('#607d8b', { metalness: 0.4 }), [x, Y + 0.12, 0.45]); for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; add(cyl(0.008, 0.008, 0.4, 4), M('#388e3c'), [x + Math.cos(a) * 0.06, Y + 0.4, 0.45 + Math.sin(a) * 0.06]); add(sph(0.06, 6, 5), M(cols[(b + i) % 6]), [x + Math.cos(a) * 0.07, Y + 0.62, 0.45 + Math.sin(a) * 0.07]); } }
        for (let i = 0; i < 4; i++) add(sph(0.09, 6, 5), M('#2e7d32'), [-0.9 + i * 0.6, Y + 0.08, 0.9]); // pot kecil
      },
      mainan: (add, M, Y) => {
        const cols = ['#e53935', '#1e88e5', '#fdd835', '#43a047', '#8e24aa'];
        for (let i = 0; i < 5; i++) add(sph(0.11, 10, 8), M(cols[i]), [-1.1 + i * 0.26, Y + 0.11, 0.35]); // bola
        for (let i = 0; i < 3; i++) { add(box(0.24, 0.1, 0.13), M(cols[i + 1]), [0.3 + i * 0.3, Y + 0.08, 0.35]); for (const dx of [-0.07, 0.07]) add(cyl(0.035, 0.035, 0.15, 8), M('#222'), [0.3 + i * 0.3 + dx, Y + 0.035, 0.35], [Math.PI / 2, 0, 0]); } // mobil-mobilan
        for (let i = 0; i < 4; i++) add(new THREE.PlaneGeometry(0.38, 0.38), M(cols[i], { side: THREE.DoubleSide }), [-1.05 + i * 0.7, 1.65, 0.92], [0, 0, Math.PI / 4]); // layangan
        for (let i = 0; i < 4; i++) add(cyl(0.06, 0.06, 0.18, 10), M(cols[(i + 2) % 5]), [-0.6 + i * 0.35, Y + 0.09, 0.85]); // gasing
      },
      tempe: (add, M, Y) => {
        const tempe = M('#f5e6c8'), daun = M('#558b2f'), tahu = M('#fff8e1'), goreng = M('#d4a04a');
        for (let i = 0; i < 6; i++) { add(box(0.3, 0.06, 0.2), daun, [-1.0 + (i % 3) * 0.36, Y + 0.03 + Math.floor(i / 3) * 0.06, 0.3]); add(box(0.26, 0.05, 0.17), tempe, [-1.0 + (i % 3) * 0.36, Y + 0.07 + Math.floor(i / 3) * 0.06, 0.3]); }
        add(box(0.8, 0.14, 0.45), M('#90caf9', { transparent: true, opacity: 0.6 }), [0.6, Y + 0.07, 0.35]); // bak air tahu
        for (let i = 0; i < 6; i++) add(box(0.14, 0.1, 0.14), tahu, [0.35 + (i % 3) * 0.24, Y + 0.12, 0.28 + Math.floor(i / 3) * 0.16]);
        for (let i = 0; i < 8; i++) add(box(0.12, 0.05, 0.12), goreng, [-0.6 + (i % 4) * 0.14, Y + 0.025, 0.85 + Math.floor(i / 4) * 0.14]);
      },
    })[type](add, M, Y);
  });
}
function timbanganProp() {
  return P.makeProp(add => {
    const m = new THREE.MeshStandardMaterial({ color: '#c0c4c8', metalness: 0.7, roughness: 0.3 }), r = new THREE.MeshStandardMaterial({ color: '#d63a2f' });
    add(box(1.6, 0.8, 0.8), new THREE.MeshStandardMaterial({ color: '#8a5a32' }), [0, 0.4, 0]);
    add(box(0.3, 0.5, 0.3), r, [0, 1.05, 0]);
    add(cyl(0.4, 0.4, 0.04, 16), m, [0, 1.32, 0]);
    add(new THREE.CylinderGeometry(0.15, 0.15, 0.02, 14), new THREE.MeshStandardMaterial({ color: '#ffffff' }), [0, 1.05, 0.16], [Math.PI / 2, 0, 0]);
  });
}
function tentProp(c) {
  return P.makeProp(add => {
    const m = new THREE.MeshStandardMaterial({ color: c, roughness: 0.8, flatShading: true, side: THREE.DoubleSide }), dark = new THREE.MeshStandardMaterial({ color: '#2a2a2a' });
    add(new THREE.CylinderGeometry(1.4, 1.4, 2.6, 3, 1), m, [0, 0.7, 0], [-Math.PI / 2, 0, 0]);
    add(new THREE.PlaneGeometry(0.6, 0.9), dark, [0, 0.45, 1.31]);
  });
}
