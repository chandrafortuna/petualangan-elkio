// Karakter prosedural bergaya kartun semi-realistis: anak-anak (Kaka El, Kio) dan NPC dewasa.
import * as THREE from 'three';

const matCache = new Map();
export function mat(color, opts = {}) {
  const key = color + JSON.stringify(opts);
  if (!matCache.has(key)) matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.75, metalness: 0, ...opts }));
  return matCache.get(key);
}

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  return t;
}

// Pola kain baju
function shirtTexture(base, pattern, accent) {
  return canvasTex(256, 128, (g, w, h) => {
    g.fillStyle = base; g.fillRect(0, 0, w, h);
    if (pattern === 'stripe') {
      g.fillStyle = accent; for (let y = 6; y < h; y += 22) g.fillRect(0, y, w, 9);
    } else if (pattern === 'band') {
      g.fillStyle = accent; g.fillRect(0, h * 0.42, w, h * 0.16);
      g.fillStyle = '#fff'; g.fillRect(0, h * 0.40, w, 3); g.fillRect(0, h * 0.58, w, 3);
    } else if (pattern === 'batik') {
      g.strokeStyle = accent; g.lineWidth = 3;
      for (let y = 0; y < h + 20; y += 26) for (let x = 0; x < w + 20; x += 26) {
        g.beginPath(); g.ellipse(x, y, 9, 5, Math.PI / 4, 0, Math.PI * 2); g.stroke();
        g.beginPath(); g.arc(x + 13, y + 13, 3, 0, Math.PI * 2); g.fillStyle = accent; g.fill();
      }
    } else if (pattern === 'star') {
      g.fillStyle = accent;
      // bintang besar di dada (bagian depan ada di tengah tekstur)
      for (const cx of [w * 0.25, w * 0.75]) { const cy = h * 0.42, R = 18, r = 8;
      g.beginPath();
      for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r : R; g.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); }
      g.closePath(); g.fill(); }
      g.fillRect(0, 2, w, 5);
    } else if (pattern === 'mp') { // merah di atas, putih di bawah
      g.fillStyle = accent; g.fillRect(0, 0, w, h * 0.5);
    } else if (pattern === 'pramuka') {
      g.fillStyle = 'rgba(0,0,0,.18)';
      for (const dx of [-26, 26]) { g.fillRect(w * 0.25 + dx - 13, h * 0.3, 26, 22); g.fillRect(w * 0.25 + dx - 14, h * 0.3, 28, 6); }
      g.fillStyle = accent; g.beginPath(); g.moveTo(w * 0.25 - 34, 0); g.lineTo(w * 0.25 + 34, 0); g.lineTo(w * 0.25, h * 0.36); g.closePath(); g.fill();
      g.fillStyle = '#fff'; g.beginPath(); g.moveTo(w * 0.25 - 34, 0); g.lineTo(w * 0.25 + 34, 0); g.lineTo(w * 0.25, h * 0.12); g.closePath(); g.fill();
      g.fillStyle = '#5a4a2a'; g.fillRect(w * 0.25 - 1.5, h * 0.36, 3, h * 0.64);
    } else if (pattern === 'merah') {
      g.fillStyle = '#fff'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center'; g.fillText('PANITIA', w * 0.75, h * 0.5);
    }
  });
}

const strawTex = () => canvasTex(256, 64, (g, w, h) => {
  g.fillStyle = '#d9b46a'; g.fillRect(0, 0, w, h);
  for (let x = 0; x < w; x += 8) { g.fillStyle = (x / 8) % 2 ? '#c59a4e' : '#e6c784'; g.fillRect(x, 0, 4, h); }
  for (let y = 0; y < h; y += 8) { g.fillStyle = 'rgba(120,80,30,.25)'; g.fillRect(0, y, w, 2); }
});

function capsule(r, len, material, seg = 12) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, Math.max(0.001, len), 6, seg), material);
  m.castShadow = true; return m;
}
function sphere(r, material, ws = 18, hs = 14) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, ws, hs), material); m.castShadow = true; return m;
}
// anggota badan meruncing: tabung + tutup bola berjari-jari sama di kedua ujung → sambungan mulus tanpa "bola sendi"
function limb(rTop, rBot, len, material, capTop = true) {
  const g = new THREE.Group();
  const c = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, len, 16, 1, true), material);
  c.position.y = -len / 2; c.castShadow = true; g.add(c);
  if (capTop) g.add(sphere(rTop, material, 16, 10));
  const b = sphere(rBot, material, 16, 10); b.position.y = -len; g.add(b);
  return g;
}
function tube(points, r, material) {
  const curve = new THREE.CatmullRomCurve3(points.map(p => new THREE.Vector3(...p)));
  const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, r, 6, false), material); m.castShadow = true; return m;
}

/**
 * opts: {kid, height, skin, shirt, shirtPattern, shirtAccent, pants, longPants, skirt,
 *        hair, hairColor, hat, hatColor, bag, bagColor, mustache, glasses, shoes, sleeve, persona}
 */
export function buildCharacter(o) {
  const kid = o.kid !== false;
  const skin = mat(o.skin || '#c08458', { roughness: 0.6 });
  const shirtTex = shirtTexture(o.shirt || '#2f7dd1', o.shirtPattern || 'plain', o.shirtAccent || '#fff');
  const shirtMat = new THREE.MeshStandardMaterial({ map: shirtTex, roughness: 0.85 });
  const shirtSolid = mat(o.shirt || '#2f7dd1', { roughness: 0.85 });
  const pants = mat(o.pants || '#c2a46f', { roughness: 0.9 });
  const shoe = mat(o.shoes || '#3a2c24', { roughness: 0.6 });
  const sole = mat('#f4f1ea', { roughness: 0.8 });
  const sock = mat('#f7f7f2', { roughness: 0.9 });
  const hairMat = mat(o.hairColor || '#1a120d', { roughness: 0.9 });

  // proporsi (anak: kepala lebih besar, kaki lebih pendek)
  const thighL = kid ? 0.2 : 0.3, shinL = kid ? 0.19 : 0.3;
  const hipY = thighL + shinL + 0.09;
  const torsoL = kid ? 0.33 : 0.5;
  const headR = kid ? 0.19 : 0.135;
  const shoulderY = hipY + torsoL;
  const torsoR = kid ? 0.135 : 0.155;
  const flat = 0.74; // badan sedikit pipih depan-belakang

  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);
  const parts = { root, body, legs: [], knees: [], arms: [], elbows: [], hipY };

  // pinggul / celana
  const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(torsoR * 0.94, torsoR * 0.92, 0.12, 20), o.skirt ? mat(o.pants) : pants);
  pelvis.position.y = hipY; pelvis.scale.z = flat; pelvis.castShadow = true; body.add(pelvis);

  if (o.skirt) { // sarung / rok panjang
    const sk = new THREE.Mesh(new THREE.CylinderGeometry(torsoR * 0.95, torsoR * 1.25, hipY - 0.06, 18), mat(o.pants));
    sk.position.y = (hipY + 0.06) / 2 + 0.03; sk.scale.z = 0.85; sk.castShadow = true; body.add(sk);
  }

  const legR = kid ? 0.05 : 0.058, ankleR = kid ? 0.036 : 0.042;
  for (const s of [-1, 1]) {
    const hip = new THREE.Group(); hip.position.set(s * torsoR * 0.5, hipY, 0); body.add(hip);
    const lp = o.longPants && !o.skirt;
    const thigh = limb(legR, legR * 0.86, thighL, lp ? pants : skin); hip.add(thigh);
    if (!o.skirt && !lp) {
      const shortLen = thighL * 0.62;
      const sh = new THREE.Mesh(new THREE.CylinderGeometry(legR * 1.45, legR * 1.38, shortLen, 16), pants);
      sh.position.y = -shortLen / 2 + 0.02; sh.castShadow = true; hip.add(sh);
    }
    const knee = new THREE.Group(); knee.position.y = -thighL; hip.add(knee);
    const shin = limb(legR * 0.86, ankleR, shinL, lp ? pants : skin, false); knee.add(shin);
    // kaus kaki + sepatu kets
    if (!lp && !o.skirt) { const so = new THREE.Mesh(new THREE.CylinderGeometry(ankleR * 1.12, ankleR * 1.15, 0.05, 12), sock); so.position.y = -shinL + 0.01; knee.add(so); }
    const fw = kid ? 0.062 : 0.066, fl = kid ? 0.17 : 0.2;
    const foot = new THREE.Group(); foot.position.set(0, -shinL - 0.03, 0); knee.add(foot);
    const up = new THREE.Mesh(new THREE.CapsuleGeometry(fw * 0.82, fl - fw, 4, 12), shoe);
    up.rotation.x = Math.PI / 2; up.scale.set(1, 1, 0.72); up.position.set(0, 0.006, fl * 0.2); up.castShadow = true; foot.add(up);
    const so2 = new THREE.Mesh(new THREE.CapsuleGeometry(fw * 0.86, fl - fw, 4, 12), sole);
    so2.rotation.x = Math.PI / 2; so2.scale.set(1.04, 1.02, 0.3); so2.position.set(0, -0.026, fl * 0.2); foot.add(so2);
    parts.legs.push(hip); parts.knees.push(knee);
  }

  // badan: profil bubut (perut, dada, bahu) dengan ujung baju menutupi celana
  const L = torsoL + 0.06, R = torsoR;
  const prof = [[0.001, 0], [R * 1.07, 0], [R * 1.07, 0.035], [R * 1.02, 0.07], [R * 1.0, L * 0.38], [R * 1.0, L * 0.66], [R * 0.95, L * 0.84],
    [R * 0.78, L * 0.95], [R * 0.45, L * 1.01], [0.001, L * 1.02]].map(([x, y]) => new THREE.Vector2(x, y));
  const tg = new THREE.LatheGeometry(prof, 28); tg.rotateY(-Math.PI / 2); // u=0.25 (pola dada) menghadap depan
  const torso = new THREE.Mesh(tg, shirtMat); torso.castShadow = true;
  torso.scale.z = flat; torso.position.y = hipY - 0.04; body.add(torso);

  // lengan
  const armL = kid ? 0.17 : 0.25, foreL = kid ? 0.15 : 0.22;
  const armR = kid ? 0.038 : 0.044;
  for (const s of [-1, 1]) {
    const sh = new THREE.Group(); sh.position.set(s * (torsoR * 0.92 + armR * 0.6), shoulderY - 0.045, 0); body.add(sh);
    const long = o.sleeve === 'long';
    const upper = limb(armR, armR * 0.9, armL, long ? shirtSolid : skin); sh.add(upper);
    if (!long) { // lengan baju pendek, sedikit mengembang
      const sl = armL * 0.55;
      const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(armR * 1.45, armR * 1.6, sl, 16), shirtSolid);
      sleeve.position.y = -sl / 2 + 0.01; sleeve.castShadow = true; sh.add(sleeve);
      const cap = sphere(armR * 1.45, shirtSolid, 16, 10); cap.scale.y = 0.8; sh.add(cap);
    }
    const el = new THREE.Group(); el.position.y = -armL; sh.add(el);
    const fore = limb(armR * 0.9, armR * 0.78, foreL, long ? shirtSolid : skin, false); el.add(fore);
    // tangan: telapak + ibu jari
    const hand = new THREE.Group(); hand.position.y = -foreL - 0.035; el.add(hand);
    const palm = sphere(kid ? 0.04 : 0.046, skin, 14, 10); palm.scale.set(0.82, 1.15, 0.62); hand.add(palm);
    const th = sphere(kid ? 0.016 : 0.019, skin, 8, 6); th.position.set(-s * 0.026, 0.01, 0.018); th.scale.y = 1.5; hand.add(th);
    sh.rotation.z = s * 0.08;
    parts.arms.push(sh); parts.elbows.push(el);
  }

  // leher & kepala
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.048, 0.08, 12), skin); neck.position.y = shoulderY + 0.02; body.add(neck);
  const head = new THREE.Group(); head.position.y = shoulderY + 0.03 + headR * 0.9; body.add(head); parts.head = head;
  const skull = sphere(headR, skin, 32, 24); skull.scale.set(0.95, 1, 0.97); head.add(skull);
  // pipi tembam & dagu
  const jaw = sphere(headR * 0.8, skin, 22, 16); jaw.position.set(0, -headR * 0.3, headR * 0.12); jaw.scale.set(1.02, 0.8, 0.95); head.add(jaw);
  for (const s of [-1, 1]) {
    const ear = sphere(headR * 0.21, skin, 12, 10); ear.position.set(s * headR * 0.92, -headR * 0.06, -headR * 0.04); ear.scale.set(0.45, 1, 0.75); head.add(ear);
    const inner = sphere(headR * 0.11, mat('#9a5a3a', { roughness: 0.7 }), 8, 6); inner.position.set(s * headR * 0.99, -headR * 0.06, -headR * 0.02); inner.scale.set(0.3, 1, 0.7); head.add(inner);
  }
  // rambut: tempurung + bagian belakang + jambul/poni yang tetap terlihat di bawah topi
  if (o.hair !== 'none' && o.hat !== 'hijab') {
    const cap = new THREE.Mesh(new THREE.SphereGeometry(headR * 1.045, 28, 16, 0, Math.PI * 2, 0, Math.PI * 0.5), hairMat);
    cap.rotation.x = -0.32; cap.position.set(0, headR * 0.03, -headR * 0.04); cap.castShadow = true; head.add(cap);
    const back = new THREE.Mesh(new THREE.SphereGeometry(headR * 1.04, 28, 12, Math.PI * 0.92, Math.PI * 1.16, Math.PI * 0.3, Math.PI * 0.32), hairMat);
    back.position.z = -headR * 0.02; head.add(back);
    for (const s of [-1, 1]) { // cambang
      const sb = sphere(headR * 0.16, hairMat, 10, 8); sb.position.set(s * headR * 0.86, headR * 0.12, headR * 0.12); sb.scale.set(0.45, 1.3, 0.8); head.add(sb);
    }
    const n = kid ? 7 : 5;
    for (let i = 0; i < n; i++) { // poni berjumbai
      const a = (i / (n - 1) - 0.5) * 1.5, rr = headR * 0.93;
      const t = sphere(headR * (0.17 + (i % 2) * 0.03), hairMat, 10, 8);
      t.position.set(Math.sin(a) * rr, headR * (0.42 - (i % 2) * 0.04), Math.cos(a) * rr);
      t.rotation.set(0.5, a, (i - n / 2) * 0.12); t.scale.set(1.1, 0.62, 0.5); head.add(t);
    }
    if (o.hair === 'bun') { const b = sphere(headR * 0.38, hairMat); b.position.set(0, headR * 0.35, -headR * 0.95); head.add(b); }
    if (o.hair === 'long') { const l = capsule(headR * 0.75, headR * 0.6, hairMat); l.position.set(0, -headR * 0.5, -headR * 0.55); l.scale.z = 0.6; head.add(l); }
  }
  // wajah
  const white = mat('#ffffff', { roughness: 0.3 });
  const iris = mat('#2a1a10', { roughness: 0.2 });
  const shine = mat('#ffffff', { emissive: '#ffffff', emissiveIntensity: 1 });
  const eyeR = headR * (kid ? 0.2 : 0.15), eyeY = headR * 0.02;
  for (const s of [-1, 1]) {
    const e = sphere(eyeR, white, 16, 12); e.position.set(s * headR * 0.34, eyeY, headR * 0.84); e.scale.set(0.85, 1, 0.5); head.add(e);
    const ir = sphere(eyeR * 0.64, iris, 14, 10); ir.position.set(s * headR * 0.34, eyeY - eyeR * 0.04, headR * 0.84 + eyeR * 0.36); ir.scale.z = 0.5; head.add(ir);
    const hl = sphere(eyeR * 0.2, shine, 6, 6); hl.position.set(s * headR * 0.34 + eyeR * 0.2, eyeY + eyeR * 0.22, headR * 0.84 + eyeR * 0.58); head.add(hl);
    const brow = new THREE.Mesh(new THREE.CapsuleGeometry(eyeR * 0.13, eyeR * 1.2, 3, 6), hairMat);
    brow.rotation.z = Math.PI / 2 - s * 0.14; brow.position.set(s * headR * 0.35, eyeY + eyeR * 1.35, headR * 0.88); head.add(brow);
    parts['eye' + s] = [e, ir, hl];
    const cheek = sphere(headR * 0.14, mat('#e88a7a', { transparent: true, opacity: 0.35 }), 8, 6);
    cheek.position.set(s * headR * 0.5, -headR * 0.22, headR * 0.74); cheek.scale.z = 0.4; head.add(cheek);
    if (o.glasses) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(eyeR * 1.25, eyeR * 0.15, 6, 16), mat('#222'));
      ring.position.set(s * headR * 0.35, eyeY, headR * 0.99); head.add(ring);
    }
  }
  const nose = sphere(headR * 0.1, skin, 10, 8); nose.position.set(0, -headR * 0.12, headR * 0.98); nose.scale.set(1.2, 0.85, 0.9); head.add(nose);
  // mulut: senyum, terbuka, nyengir
  const mouthC = mat('#6e2a22'), lip = headR * 0.03;
  const mz = headR * 0.87, my = -headR * 0.34;
  const smile = new THREE.Mesh(new THREE.TorusGeometry(headR * 0.16, lip, 6, 16, Math.PI), mouthC);
  smile.rotation.z = Math.PI; smile.position.set(0, my + headR * 0.04, mz); head.add(smile);
  const open = new THREE.Group(); open.position.set(0, my, mz - headR * 0.02); head.add(open);
  const o1 = sphere(headR * 0.13, mouthC, 14, 10); o1.scale.set(1, 0.9, 0.35); open.add(o1);
  const tongue = sphere(headR * 0.08, mat('#e0706a'), 10, 8); tongue.position.set(0, -headR * 0.05, headR * 0.02); tongue.scale.set(1, 0.6, 0.4); open.add(tongue);
  const grin = new THREE.Group(); grin.position.set(0, my + headR * 0.02, mz - headR * 0.03); head.add(grin);
  const gm = new THREE.Mesh(new THREE.CircleGeometry(headR * 0.19, 18, Math.PI, Math.PI), mouthC); gm.position.z = headR * 0.045; grin.add(gm);
  const teeth = new THREE.Mesh(new THREE.PlaneGeometry(headR * 0.3, headR * 0.06), white); teeth.position.set(0, -headR * 0.03, headR * 0.05); grin.add(teeth);
  parts.mouths = { smile, open, grin }; parts.mouth = smile;
  if (o.mustache) {
    const mu = new THREE.Mesh(new THREE.CapsuleGeometry(headR * 0.06, headR * 0.3, 3, 6), mat(o.mustache));
    mu.rotation.z = Math.PI / 2; mu.position.set(0, -headR * 0.24, headR * 0.94); head.add(mu);
  }

  // topi (dinaikkan sedikit agar poni terlihat)
  const hatC = o.hatColor, hy = kid ? headR * 0.14 : headR * 0.04;
  if (o.hat === 'rimba') {
    const hm = mat(hatC || '#9c8a5a', { roughness: 0.95 });
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(headR * 0.86, headR * 1.03, headR * 0.6, 24), hm);
    crown.position.y = headR * 0.62 + hy; crown.castShadow = true; head.add(crown);
    const top = new THREE.Mesh(new THREE.SphereGeometry(headR * 0.86, 24, 8, 0, Math.PI * 2, 0, Math.PI / 2), hm);
    top.scale.y = 0.3; top.position.y = headR * 0.92 + hy; head.add(top);
    const dent = new THREE.Mesh(new THREE.CapsuleGeometry(headR * 0.07, headR * 0.9, 3, 8), mat('#6e6440'));
    dent.rotation.x = Math.PI / 2; dent.position.y = headR * 1.0 + hy; head.add(dent);
    // pinggiran topi sedikit melengkung
    const bg = new THREE.CylinderGeometry(headR * 1.72, headR * 1.78, headR * 0.06, 32, 1); const pos = bg.attributes.position;
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), z = pos.getZ(i), d = Math.hypot(x, z) / headR; if (d > 1.2) pos.setY(i, pos.getY(i) - Math.abs(x) / headR * headR * 0.08 * (d - 1.2)); }
    bg.computeVertexNormals();
    const brim = new THREE.Mesh(bg, hm); brim.position.y = headR * 0.34 + hy; brim.castShadow = true; head.add(brim);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(headR * 1.0, headR * 1.03, headR * 0.16, 24), mat('#4a3a22'));
    band.position.y = headR * 0.44 + hy; head.add(band);
    const strap = tube([[-headR * 0.95, headR * 0.34 + hy, 0], [-headR * 0.85, -headR * 0.5, headR * 0.2], [0, -headR * 0.95, headR * 0.45], [headR * 0.85, -headR * 0.5, headR * 0.2], [headR * 0.95, headR * 0.34 + hy, 0]], 0.0045, mat('#4a3a22'));
    head.add(strap);
    parts.hat = [crown, top, brim, band];
  } else if (o.hat === 'caping') {
    const cm = new THREE.MeshStandardMaterial({ map: strawTex(), roughness: 0.95, color: hatC || '#ffffff' });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(headR * 2.3, headR * 0.95, 36, 1), cm);
    cone.position.y = headR * 0.82 + hy; cone.castShadow = true; head.add(cone);
    const under = new THREE.Mesh(new THREE.CylinderGeometry(headR * 0.93, headR * 0.98, headR * 0.28, 18), cm);
    under.position.y = headR * 0.42 + hy; head.add(under);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(headR * 2.28, headR * 0.035, 6, 36), mat('#8a6a30')); rim.rotation.x = Math.PI / 2; rim.position.y = headR * 0.35 + hy; head.add(rim);
    const tip = sphere(headR * 0.1, mat('#8a6a30'), 8, 6); tip.position.y = headR * 1.3 + hy; head.add(tip);
  } else if (o.hat === 'peci') {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(headR * 0.98, headR * 1.0, headR * 0.5, 24), mat('#1b1b1f', { roughness: 0.6 }));
    p.scale.z = 0.9; p.position.y = headR * 0.62 + hy; p.castShadow = true; head.add(p);
  } else if (o.hat === 'cap') {
    const cm2 = mat(hatC || '#e63b2e');
    const d = new THREE.Mesh(new THREE.SphereGeometry(headR * 1.06, 24, 10, 0, Math.PI * 2, 0, Math.PI / 2), cm2);
    d.position.y = headR * 0.2 + hy; head.add(d);
    const v = new THREE.Mesh(new THREE.CylinderGeometry(headR * 0.75, headR * 0.75, 0.012, 20, 1, false, -Math.PI / 2, Math.PI), cm2);
    v.position.set(0, headR * 0.28 + hy, headR * 0.82); v.scale.z = 1.2; head.add(v);
  } else if (o.hat === 'hijab') {
    const hm = mat(hatC || '#2fa39a');
    // kerudung dengan bukaan wajah
    const side = new THREE.MeshStandardMaterial({ color: hm.color, roughness: 0.75, side: THREE.DoubleSide });
    const top = new THREE.Mesh(new THREE.SphereGeometry(headR * 1.1, 28, 10, 0, Math.PI * 2, 0, Math.PI * 0.3), side); top.position.z = -headR * 0.04; head.add(top);
    const wrap = new THREE.Mesh(new THREE.SphereGeometry(headR * 1.1, 28, 16, Math.PI * 0.5 + 0.95, Math.PI * 2 - 1.9, Math.PI * 0.28, Math.PI * 0.6), side); wrap.position.z = -headR * 0.04; head.add(wrap);
    const chin = new THREE.Mesh(new THREE.TorusGeometry(headR * 0.78, headR * 0.16, 8, 24, Math.PI), side); chin.rotation.z = Math.PI; chin.position.set(0, -headR * 0.15, headR * 0.35); chin.rotation.x = -0.5; head.add(chin);
    const drape = new THREE.Mesh(new THREE.CylinderGeometry(headR * 0.9, headR * 1.7, headR * 1.3, 24, 1, true), side);
    drape.position.y = -headR * 1.05; drape.scale.z = 0.85; head.add(drape);
  }

  // tas (tali berupa tabung yang mengikuti badan)
  const fz = torsoR * flat; // permukaan depan badan
  if (o.bag === 'sling') {
    const bm = mat(o.bagColor || '#7a4a26', { roughness: 0.8 });
    const bx = -torsoR - 0.03, by = hipY + 0.04;
    const bag = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.13, 0.06), bm);
    bag.position.set(bx, by, 0.05); bag.rotation.y = -0.5; bag.castShadow = true; body.add(bag);
    const flap = new THREE.Mesh(new THREE.BoxGeometry(0.156, 0.065, 0.066), mat('#5c3519')); flap.position.set(bx, by + 0.035, 0.052); flap.rotation.y = -0.5; body.add(flap);
    const st = tube([[bx + 0.02, by + 0.06, 0.07], [-torsoR * 0.4, hipY + torsoL * 0.45, fz + 0.012], [torsoR * 0.35, shoulderY - 0.06, fz * 0.9 + 0.01], [torsoR * 0.62, shoulderY + 0.035, 0],
      [torsoR * 0.35, shoulderY - 0.06, -fz * 0.9 - 0.01], [-torsoR * 0.4, hipY + torsoL * 0.45, -fz - 0.012], [bx + 0.01, by + 0.06, 0.01]], 0.011, mat('#5c3519'));
    body.add(st);
  } else if (o.bag === 'backpack') {
    const bm = mat(o.bagColor || '#d23b3b', { roughness: 0.8 });
    const dark = mat(new THREE.Color(o.bagColor || '#d23b3b').multiplyScalar(0.65).getStyle(), { roughness: 0.8 });
    const bz = -fz - 0.055;
    const bp = new THREE.Mesh(new THREE.CapsuleGeometry(0.1, 0.11, 6, 14), bm);
    bp.scale.set(1.1, 1, 0.55); bp.position.set(0, hipY + torsoL * 0.55, bz); bp.castShadow = true; body.add(bp);
    const pocket = new THREE.Mesh(new THREE.CapsuleGeometry(0.06, 0.05, 4, 10), dark); pocket.scale.set(1.2, 0.8, 0.45); pocket.position.set(0, hipY + torsoL * 0.36, bz - 0.045); body.add(pocket);
    for (const s of [-1, 1]) {
      const x = s * torsoR * 0.5;
      body.add(tube([[x, shoulderY - 0.03, bz + 0.03], [x, shoulderY + 0.025, -fz * 0.3], [x, shoulderY + 0.02, fz * 0.4], [x * 1.05, shoulderY - 0.07, fz + 0.01],
        [x * 1.25, hipY + torsoL * 0.35, fz * 0.95 + 0.01], [s * (torsoR + 0.005), hipY + torsoL * 0.25, 0], [x * 1.2, hipY + torsoL * 0.3, bz + 0.03]], 0.012, dark));
    }
  }

  // skala tinggi
  const naturalH = head.position.y + headR + hy;
  const sc = (o.height || naturalH) / naturalH;
  root.scale.setScalar(sc);
  parts.height = naturalH * sc;

  return new Character(parts, o);
}

export class Character {
  constructor(p, o) {
    Object.assign(this, p); this.opts = o; this.persona = o.persona || null;
    this.phase = 0; this.state = 'idle'; this.t = Math.random() * 10; this.cheerT = 0; this.blinkT = 2 + Math.random() * 3;
    this.idleT = 0; this.waveT = 0;
  }
  cheer(sec = 1.8) { this.cheerT = sec; }
  face(name) { for (const k in this.mouths) this.mouths[k].visible = k === name; }
  update(dt, speed, airborne = false, ride = false) {
    this.t += dt;
    const k = Math.min(speed / 4.5, 1.6);
    const L = this.legs, K = this.knees, A = this.arms, E = this.elbows;
    E[0].rotation.z = E[1].rotation.z = 0; L[0].rotation.z = L[1].rotation.z = 0; this.body.rotation.z = 0;
    if (ride === 'back') {
      // dibonceng: duduk di boncengan, kaki menggantung, tangan memegang pinggang pengemudi
      this.idleT = 0; this.cheerT = 0; this.phase += dt * 2;
      const sw = Math.sin(this.phase) * Math.min(speed, 6) * 0.02;
      L[0].rotation.x = -1.05 + sw; L[1].rotation.x = -1.05 - sw;
      K[0].rotation.x = 1.0 - sw; K[1].rotation.x = 1.0 + sw;
      L[0].rotation.z = 0.12; L[1].rotation.z = -0.12;
      A[0].rotation.set(-1.15, 0, -0.32); A[1].rotation.set(-1.15, 0, 0.32);
      E[0].rotation.x = E[1].rotation.x = -0.55;
      this.body.position.y = 0.6 / (this.root.scale.y || 1) - this.hipY;
      this.body.rotation.x = 0.1;
      this.head.rotation.set(-0.1, Math.sin(this.t * 0.7) * 0.35, 0);
      this.face(speed > 6 ? 'open' : 'grin');
    } else if (ride && ride !== 'push') {
      // duduk di sadel & mengayuh
      this.idleT = 0; this.cheerT = 0;
      this.phase += dt * (1.5 + speed * 1.1);
      const s = Math.sin(this.phase);
      L[0].rotation.x = -1.2 + s * 0.38; L[1].rotation.x = -1.2 - s * 0.38;
      K[0].rotation.x = 1.25 - s * 0.4; K[1].rotation.x = 1.25 + s * 0.4;
      A[0].rotation.set(-0.95, 0, -0.18); A[1].rotation.set(-0.95, 0, 0.18);
      E[0].rotation.x = E[1].rotation.x = -0.35;
      this.body.position.y = 0.7 / (this.root.scale.y || 1) - this.hipY;
      this.body.rotation.x = 0.18 + Math.min(speed, 10) * 0.012;
      this.head.rotation.set(-0.2, 0, 0);
      this.face(speed > 6 ? 'open' : 'grin');
    } else if (this.cheerT > 0) {
      this.cheerT -= dt; this.idleT = 0;
      const w = Math.sin(this.t * 14);
      A[0].rotation.set(0, 0, -2.6 + w * 0.25); A[1].rotation.set(0, 0, 2.6 - w * 0.25);
      E[0].rotation.x = -0.3; E[1].rotation.x = -0.3;
      L[0].rotation.x = L[1].rotation.x = 0; K[0].rotation.x = K[1].rotation.x = 0;
      this.body.position.y = Math.abs(Math.sin(this.t * 7)) * 0.12; this.body.rotation.x = 0;
      this.head.rotation.set(-0.15, 0, 0);
      this.face('grin');
    } else if (airborne) {
      this.idleT = 0;
      L[0].rotation.x = -0.7; L[1].rotation.x = 0.3; K[0].rotation.x = 1.1; K[1].rotation.x = 0.5;
      A[0].rotation.set(-0.4, 0, -0.9); A[1].rotation.set(0.6, 0, 0.9);
      E[0].rotation.x = E[1].rotation.x = -0.5;
      this.body.position.y = 0;
      this.face('open');
    } else if (speed > 0.15) {
      this.idleT = 0;
      this.phase += dt * (6 + speed * 1.7);
      const s = Math.sin(this.phase), c = Math.cos(this.phase);
      const amp = 0.45 + k * 0.35;
      L[0].rotation.x = s * amp; L[1].rotation.x = -s * amp;
      K[0].rotation.x = Math.max(0, -c) * amp * 1.4 + 0.05; K[1].rotation.x = Math.max(0, c) * amp * 1.4 + 0.05;
      A[0].rotation.set(-s * amp * 0.9, 0, -0.1); A[1].rotation.set(s * amp * 0.9, 0, 0.1);
      E[0].rotation.x = -0.35 - k * 0.5; E[1].rotation.x = -0.35 - k * 0.5;
      this.body.position.y = Math.abs(s) * 0.04 * (0.5 + k);
      this.body.rotation.x = 0.04 + k * 0.08;
      this.head.rotation.set(-0.04, 0, s * 0.04);
      this.face(k > 1 ? 'open' : 'smile');
    } else {
      this.idleT += dt;
      const b = Math.sin(this.t * 2);
      L[0].rotation.x = L[1].rotation.x = 0; K[0].rotation.x = K[1].rotation.x = 0.02;
      A[0].rotation.set(0.04 * b, 0, -0.1 - 0.02 * b); A[1].rotation.set(-0.04 * b, 0, 0.1 + 0.02 * b);
      E[0].rotation.x = E[1].rotation.x = -0.12;
      this.body.position.y = b * 0.006; this.body.rotation.x = 0;
      this.head.rotation.y = Math.sin(this.t * 0.5) * 0.25; this.head.rotation.x = 0;
      this.face('smile');
      const pose = Math.min(1, Math.max(0, (this.idleT - 0.6) * 2.5)); // berpindah halus ke pose khas
      if (this.persona === 'el' && pose > 0) {
        // Kaka El: tangan di pinggang, gaya kakak yang percaya diri
        for (const [i, s] of [[0, -1], [1, 1]]) {
          A[i].rotation.set(0.15 * pose, 0, s * (0.1 + 0.62 * pose));
          E[i].rotation.set(-0.35 * pose, 0, -s * 1.75 * pose);
        }
        this.head.rotation.x = -0.06 * pose;
      } else if (this.persona === 'kio' && pose > 0) {
        // Kio: memantul riang dan sesekali melambai
        this.body.position.y = Math.abs(Math.sin(this.t * 4.2)) * 0.035 * pose;
        this.body.rotation.z = Math.sin(this.t * 2.1) * 0.04 * pose;
        this.waveT -= dt;
        if (this.waveT < -4) this.waveT = 1.6;
        if (this.waveT > 0) {
          const w = Math.sin(this.t * 12);
          A[1].rotation.set(0, 0, 2.5 + w * 0.1); E[1].rotation.set(0, 0, 0.35 + w * 0.45);
          this.face('grin');
        }
      }
    }
    if (ride === 'push') {
      // mendorong gerobak: kaki berjalan biasa, kedua tangan lurus ke depan memegang pegangan
      this.idleT = 0; this.cheerT = 0;
      A[0].rotation.set(-1.35, 0, -0.12); A[1].rotation.set(-1.35, 0, 0.12);
      E[0].rotation.set(-0.15, 0, 0); E[1].rotation.set(-0.15, 0, 0);
      this.body.rotation.x = 0.16; this.body.rotation.z = 0;
    }
    // kedip
    this.blinkT -= dt;
    const closed = this.blinkT < 0.12 && this.blinkT > 0;
    for (const s of [-1, 1]) for (const m of this['eye' + s]) m.scale.y = closed ? 0.1 : 1;
    if (this.blinkT < 0) this.blinkT = 2 + Math.random() * 4;
  }
}

// Data karakter utama & NPC
export const HEROES = {
  el: { name: 'Kaka El', persona: 'el', kid: true, height: 1.38, skin: '#b87a4e', shirt: '#1f78c8', shirtPattern: 'band', shirtAccent: '#e63b2e', pants: '#b49a66', hat: 'rimba', hatColor: '#8f8456', bag: 'sling', hairColor: '#17100b', shoes: '#2d3a48' },
  kio: { name: 'Kio', persona: 'kio', kid: true, height: 1.16, skin: '#c38a5c', shirt: '#f59a1b', shirtPattern: 'star', shirtAccent: '#ffffff', pants: '#3a5a8c', hat: 'caping', bag: 'backpack', bagColor: '#d23b3b', hairColor: '#1a120d', shoes: '#e9e9e9' },
};

export const NPCS = {
  tani: { name: 'Pak Tani', kid: false, height: 1.72, skin: '#a86c40', shirt: '#3f7d3a', sleeve: 'long', pants: '#2b2b2b', longPants: true, hat: 'caping', mustache: '#1a1a1a' },
  guru: { name: 'Bu Guru Sari', kid: false, height: 1.62, skin: '#c99068', shirt: '#7b3fa0', shirtPattern: 'batik', shirtAccent: '#f3c34f', sleeve: 'long', pants: '#3a2f55', skirt: true, hat: 'hijab', hatColor: '#2fa39a', glasses: true },
  kakek: { name: 'Kakek Darmo', kid: false, height: 1.64, skin: '#9e6a44', shirt: '#f2efe6', sleeve: 'long', pants: '#5b4a8a', skirt: true, hat: 'peci', mustache: '#e6e6e6', hairColor: '#d8d8d8' },
  ranger: { name: 'Kak Ranger Bayu', kid: false, height: 1.75, skin: '#b07650', shirt: '#55703a', sleeve: 'short', pants: '#6b5a3a', longPants: true, hat: 'rimba', hatColor: '#6d6a3a' },
  sungai: { name: 'Pak Ujang', kid: false, height: 1.7, skin: '#a8703f', shirt: '#2f6f9e', shirtPattern: 'stripe', shirtAccent: '#ffffff', pants: '#3d3d3d', longPants: true, hat: 'cap', hatColor: '#f2b632', mustache: '#1a1a1a' },
  relawan: { name: 'Kak Rina', kid: false, height: 1.6, skin: '#c68e66', shirt: '#2aa66a', pants: '#2b3d5c', longPants: true, hair: 'long', hat: 'none' },
  nelayan: { name: 'Pak Nelayan Salim', kid: false, height: 1.74, skin: '#93602f', shirt: '#e8e2d0', shirtPattern: 'stripe', shirtAccent: '#2e5fa3', pants: '#2b2b2b', hat: 'caping', mustache: '#1a1a1a' },
  pemandu: { name: 'Bu Pemandu Ani', kid: false, height: 1.62, skin: '#c99068', shirt: '#c23a3a', shirtPattern: 'batik', shirtAccent: '#f7d26a', sleeve: 'long', pants: '#30304a', skirt: true, hat: 'hijab', hatColor: '#f2f2f2' },
  pramuka: { name: 'Kak Pramuka Dimas', kid: false, height: 1.7, skin: '#b07650', shirt: '#8a7a4a', sleeve: 'short', pants: '#4a3e2a', longPants: true, hat: 'peci', hairColor: '#1a1a1a' },
  rt: { name: 'Pak RT Hasan', kid: false, height: 1.7, skin: '#a8703f', shirt: '#8a3a1f', shirtPattern: 'batik', shirtAccent: '#f2c46a', sleeve: 'long', pants: '#2b2b2b', longPants: true, hat: 'peci', mustache: '#1a1a1a', glasses: true },
  burt: { name: 'Bu RT Wati', kid: false, height: 1.6, skin: '#c99068', shirt: '#e63b2e', sleeve: 'long', pants: '#f3f3f3', skirt: true, hat: 'hijab', hatColor: '#ffffff' },
  panitia: { name: 'Kak Panitia Yoga', kid: false, height: 1.72, skin: '#b07650', shirt: '#d92b2b', shirtPattern: 'merah', pants: '#f3f3f3', longPants: true, hat: 'cap', hatColor: '#ffffff' },
  warga1: { kid: true, height: 1.25, skin: '#b67a4c', shirt: '#ffffff', pants: '#c62828', hat: 'none' },
  warga2: { kid: true, height: 1.2, skin: '#c99068', shirt: '#c62828', pants: '#ffffff', skirt: true, hair: 'long', hat: 'none' },
  warga3: { kid: false, height: 1.66, skin: '#a8703f', shirt: '#2f6f9e', pants: '#2b2b2b', longPants: true, hat: 'peci' },
  // pedagang pasar (tanpa nama, hanya latar)
  pedagang1: { kid: false, height: 1.6, skin: '#c99068', shirt: '#2fa36a', shirtPattern: 'batik', shirtAccent: '#f2d27a', sleeve: 'long', pants: '#4a3a2a', skirt: true, hat: 'hijab', hatColor: '#f2b632' },
  pedagang2: { kid: false, height: 1.7, skin: '#a8703f', shirt: '#e8e2d0', shirtPattern: 'stripe', shirtAccent: '#c62828', sleeve: 'short', pants: '#2b2b2b', longPants: true, hat: 'peci', mustache: '#1a1a1a' },
  pedagang3: { kid: false, height: 1.58, skin: '#b07650', shirt: '#e63b2e', sleeve: 'long', pants: '#30304a', skirt: true, hair: 'bun', hat: 'none' },
  pedagang4: { kid: false, height: 1.72, skin: '#93602f', shirt: '#f2b632', sleeve: 'short', pants: '#3d4a5c', longPants: true, hat: 'caping' },
  pedagang5: { kid: false, height: 1.6, skin: '#c68e66', shirt: '#7b3fa0', shirtPattern: 'batik', shirtAccent: '#ffffff', sleeve: 'long', pants: '#2b3d5c', skirt: true, hat: 'hijab', hatColor: '#ffffff' },
  pedagang6: { kid: false, height: 1.68, skin: '#b67a4c', shirt: '#2e86c1', sleeve: 'short', pants: '#5a4a32', longPants: true, hat: 'cap', hatColor: '#e63b2e' },
  // ---- pos 4–5 & level 5–10 ----
  peternak: { name: 'Pak Peternak Joko', kid: false, height: 1.7, skin: '#a8703f', shirt: '#b5652f', shirtPattern: 'stripe', shirtAccent: '#f2d8a0', sleeve: 'short', pants: '#3d4a5c', longPants: true, hat: 'cap', hatColor: '#3f7d3a', mustache: '#1a1a1a' },
  butani: { name: 'Bu Tani Minah', kid: false, height: 1.58, skin: '#a86c40', shirt: '#c0504d', shirtPattern: 'batik', shirtAccent: '#f2d27a', sleeve: 'long', pants: '#4a3a2a', skirt: true, hat: 'caping' },
  peneliti: { name: 'Kak Peneliti Laras', kid: false, height: 1.62, skin: '#c68e66', shirt: '#e9e4d2', sleeve: 'long', pants: '#556b2f', longPants: true, hair: 'bun', hat: 'rimba', hatColor: '#c9b98a', glasses: true },
  penyuluh: { name: 'Pak Penyuluh Ardi', kid: false, height: 1.72, skin: '#b07650', shirt: '#3a7d44', sleeve: 'short', pants: '#4a3e2a', longPants: true, hat: 'cap', hatColor: '#2e6b2a' },
  penyelam: { name: 'Kak Penyelam Bima', kid: false, height: 1.74, skin: '#93602f', shirt: '#1f3b5c', shirtPattern: 'stripe', shirtAccent: '#3fb0ee', sleeve: 'short', pants: '#1f3b5c', hat: 'none', glasses: true },
  buikan: { name: 'Bu Ijah Penjual Ikan', kid: false, height: 1.58, skin: '#a8703f', shirt: '#2fa39a', shirtPattern: 'batik', shirtAccent: '#ffffff', sleeve: 'long', pants: '#30304a', skirt: true, hat: 'hijab', hatColor: '#f2b632' },
  paduan: { name: 'Kak Mira Paduan Suara', kid: false, height: 1.6, skin: '#c99068', shirt: '#ffffff', sleeve: 'long', pants: '#c62828', skirt: true, hair: 'long', hat: 'none' },
  karang: { name: 'Kak Edo Karang Taruna', kid: false, height: 1.74, skin: '#b07650', shirt: '#ffffff', shirtPattern: 'merah', pants: '#c62828', longPants: true, hat: 'none', hairColor: '#1a1a1a' },
  polisi: { name: 'Pak Polisi Budi', kid: false, height: 1.76, skin: '#a8703f', shirt: '#7a6a4a', sleeve: 'short', pants: '#4a3e2a', longPants: true, hat: 'cap', hatColor: '#3a3226', mustache: '#1a1a1a' },
  pakpos: { name: 'Pak Pos Anton', kid: false, height: 1.7, skin: '#b07650', shirt: '#f08a24', sleeve: 'short', pants: '#2b3d5c', longPants: true, hat: 'cap', hatColor: '#f08a24', bag: 'sling', bagColor: '#8a5a32' },
  sinta: { name: 'Kak Sinta Relawan Jalan', kid: false, height: 1.6, skin: '#c68e66', shirt: '#ffd23f', sleeve: 'short', pants: '#2b3d5c', longPants: true, hair: 'long', hat: 'cap', hatColor: '#ffffff' },
  pustakawan: { name: 'Bu Pustakawan Dewi', kid: false, height: 1.6, skin: '#c99068', shirt: '#7b3fa0', sleeve: 'long', pants: '#30304a', skirt: true, hat: 'hijab', hatColor: '#c77dff', glasses: true },
  // Taman Huruf
  butk: { name: 'Bu Guru Tina', kid: false, height: 1.6, skin: '#c99068', shirt: '#ff8fab', sleeve: 'long', pants: '#3a2f55', skirt: true, hat: 'hijab', hatColor: '#ffd23f' },
  kakrani: { name: 'Kak Rani Pendongeng', kid: false, height: 1.6, skin: '#c68e66', shirt: '#3fb0ee', sleeve: 'short', pants: '#2b3d5c', skirt: true, hair: 'long' },
  pakudin: { name: 'Pak Udin Penjaga Taman', kid: false, height: 1.72, skin: '#a8703f', shirt: '#3cb44b', sleeve: 'short', pants: '#5a4a32', longPants: true, hat: 'cap', hatColor: '#e63b2e', mustache: '#1a1a1a' },
  kakbima: { name: 'Kak Bima Pesulap Kata', kid: false, height: 1.7, skin: '#b67a4c', shirt: '#7b3fa0', shirtPattern: 'batik', shirtAccent: '#ffd23f', sleeve: 'long', pants: '#1f2a44', longPants: true, hat: 'peci' },
  nenekani: { name: 'Nenek Ani', kid: false, height: 1.56, skin: '#9e6a44', shirt: '#f2c14e', shirtPattern: 'batik', shirtAccent: '#8a4b2a', sleeve: 'long', pants: '#6b3e26', skirt: true, hat: 'hijab', hatColor: '#ffffff', glasses: true },
  satpam: { name: 'Pak Satpam Rudi', kid: false, height: 1.74, skin: '#a8703f', shirt: '#ffffff', sleeve: 'short', pants: '#1f2a44', longPants: true, hat: 'cap', hatColor: '#1f2a44' },
  masinis: { name: 'Pak Masinis Hendra', kid: false, height: 1.74, skin: '#b07650', shirt: '#2a4f8a', sleeve: 'long', pants: '#1f2a44', longPants: true, hat: 'cap', hatColor: '#1f2a44', mustache: '#1a1a1a' },
  loket: { name: 'Kak Nia Petugas Loket', kid: false, height: 1.6, skin: '#c68e66', shirt: '#f08a24', sleeve: 'long', pants: '#1f2a44', skirt: true, hat: 'hijab', hatColor: '#1f2a44' },
  porter: { name: 'Pak Porter Slamet', kid: false, height: 1.7, skin: '#93602f', shirt: '#e8732c', sleeve: 'short', pants: '#2b2b2b', longPants: true, hat: 'peci' },
  kondektur: { name: 'Pak Kondektur Agus', kid: false, height: 1.72, skin: '#a8703f', shirt: '#ffffff', sleeve: 'long', pants: '#2a4f8a', longPants: true, hat: 'cap', hatColor: '#2a4f8a', glasses: true },
  penumpang: { name: 'Bu Ratna', kid: false, height: 1.6, skin: '#c99068', shirt: '#2fa36a', shirtPattern: 'batik', shirtAccent: '#f7d26a', sleeve: 'long', pants: '#3a2f55', skirt: true, hat: 'hijab', hatColor: '#ffe0e6', bag: 'sling', bagColor: '#c62828' },
  busayur: { name: 'Bu Inah Penjual Sayur', kid: false, height: 1.56, skin: '#a8703f', shirt: '#3cb44b', shirtPattern: 'batik', shirtAccent: '#ffffff', sleeve: 'long', pants: '#5b4a8a', skirt: true, hat: 'hijab', hatColor: '#ff9f1c' },
  pakbuah: { name: 'Pak Darto Penjual Buah', kid: false, height: 1.7, skin: '#a8703f', shirt: '#ff8a3d', sleeve: 'short', pants: '#2b2b2b', longPants: true, hat: 'peci', mustache: '#1a1a1a' },
  butimbang: { name: 'Bu Sri Penimbang', kid: false, height: 1.58, skin: '#c99068', shirt: '#c23a3a', shirtPattern: 'stripe', shirtAccent: '#ffffff', sleeve: 'long', pants: '#30304a', skirt: true, hat: 'none', hair: 'bun' },
  uda: { name: 'Uda Rahmat', kid: false, height: 1.72, skin: '#b07650', shirt: '#ffffff', sleeve: 'short', pants: '#2b2b2b', longPants: true, hat: 'peci', mustache: '#1a1a1a' },
  parkir: { name: 'Pak Jono Juru Parkir', kid: false, height: 1.7, skin: '#93602f', shirt: '#ff7a1a', shirtPattern: 'stripe', shirtAccent: '#fff35c', sleeve: 'long', pants: '#2b3d5c', longPants: true, hat: 'cap', hatColor: '#ff7a1a' },
  pawang: { name: 'Kak Tono Pawang Gajah', kid: false, height: 1.74, skin: '#93602f', shirt: '#6d7a3a', sleeve: 'short', pants: '#4a3e2a', longPants: true, hat: 'rimba', hatColor: '#6d6a3a' },
  dokterhewan: { name: 'Dokter Hewan Maya', kid: false, height: 1.62, skin: '#c68e66', shirt: '#ffffff', sleeve: 'long', pants: '#2fa39a', longPants: true, hair: 'bun', hat: 'none', glasses: true },
  pemanduzoo: { name: 'Kak Fajar Pemandu', kid: false, height: 1.72, skin: '#b07650', shirt: '#7a9a2e', sleeve: 'short', pants: '#6b5a3a', longPants: true, hat: 'cap', hatColor: '#7a9a2e' },
  konservasi: { name: 'Bu Lina Peneliti Satwa', kid: false, height: 1.6, skin: '#c99068', shirt: '#c9b98a', sleeve: 'long', pants: '#556b2f', longPants: true, hat: 'hijab', hatColor: '#556b2f' },
  penjagazoo: { name: 'Pak Udin Penjaga', kid: false, height: 1.7, skin: '#a8703f', shirt: '#2f6f9e', sleeve: 'short', pants: '#3d3d3d', longPants: true, hat: 'rimba', hatColor: '#8f8456', mustache: '#1a1a1a' },
  pembina: { name: 'Kak Pembina Tika', kid: false, height: 1.62, skin: '#c68e66', shirt: '#b8a77a', sleeve: 'long', pants: '#5a4a32', skirt: true, hat: 'hijab', hatColor: '#3a2f22' },
  pemetik: { name: 'Bu Asih Pemetik Teh', kid: false, height: 1.56, skin: '#a86c40', shirt: '#d64b8a', shirtPattern: 'batik', shirtAccent: '#ffe0a0', sleeve: 'long', pants: '#3d3d3d', skirt: true, hat: 'caping', bag: 'backpack', bagColor: '#a0703f' },
  pratama: { name: 'Kak Yudi Pratama', kid: false, height: 1.7, skin: '#b07650', shirt: '#8a7a4a', sleeve: 'short', pants: '#4a3e2a', longPants: true, hat: 'rimba', hatColor: '#6b5a3a' },
  pendaki: { name: 'Kak Raka Pendaki', kid: false, height: 1.74, skin: '#b07650', shirt: '#d63a2f', sleeve: 'long', pants: '#3d4a5c', longPants: true, hat: 'cap', hatColor: '#2b2b2b', bag: 'backpack', bagColor: '#2e86c1' },
  penjelajah: { name: 'Kak Sari Penjelajah', kid: false, height: 1.6, skin: '#c99068', shirt: '#8a7a4a', sleeve: 'short', pants: '#4a3e2a', longPants: true, hair: 'long', hat: 'rimba', hatColor: '#8a7a4a' },
  jurukunci: { name: 'Mbah Juru Kunci', kid: false, height: 1.6, skin: '#9e6a44', shirt: '#3a3a3a', sleeve: 'long', pants: '#6b4a2a', shirtPattern: 'batik', shirtAccent: '#c9a46a', skirt: true, hat: 'peci', mustache: '#e6e6e6', hairColor: '#d8d8d8' },
  pemanducandi: { name: 'Bu Ayu Pemandu', kid: false, height: 1.6, skin: '#c99068', shirt: '#8a5a3c', shirtPattern: 'batik', shirtAccent: '#f2d27a', sleeve: 'long', pants: '#30304a', skirt: true, hat: 'hijab', hatColor: '#e8d3a8' },
  penari: { name: 'Kak Wulan Penari', kid: false, height: 1.58, skin: '#c68e66', shirt: '#c62828', shirtPattern: 'batik', shirtAccent: '#f2c14e', pants: '#f2c14e', skirt: true, hair: 'bun', hat: 'none' },
  pembatik: { name: 'Bu Sekar Pembatik', kid: false, height: 1.58, skin: '#a8703f', shirt: '#6b4226', shirtPattern: 'batik', shirtAccent: '#f2d27a', sleeve: 'long', pants: '#3a2f22', skirt: true, hat: 'none', hair: 'bun' },
  sejarawan: { name: 'Pak Bagus Sejarawan', kid: false, height: 1.72, skin: '#a8703f', shirt: '#f2efe6', sleeve: 'long', pants: '#3a3a3a', longPants: true, hat: 'peci', glasses: true, mustache: '#5a5a5a' },
  warga4: { kid: false, height: 1.6, skin: '#c99068', shirt: '#e8732c', pants: '#30304a', skirt: true, hat: 'hijab', hatColor: '#2fa39a' },
  warga5: { kid: true, height: 1.18, skin: '#b67a4c', shirt: '#3cb44b', pants: '#2b3d5c', hat: 'cap', hatColor: '#e63b2e' },
  warga6: { kid: false, height: 1.7, skin: '#93602f', shirt: '#2e86c1', shirtPattern: 'stripe', shirtAccent: '#ffffff', pants: '#3d3d3d', longPants: true, hat: 'none' },
};
