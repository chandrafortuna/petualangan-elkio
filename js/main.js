import * as THREE from 'three';
import { buildCharacter, HEROES } from './character.js?v=202612250436';
import { SLOTS, ITEMS, item, DEFAULT_LOOK, lookOpts, baseSwatch, balance } from './wardrobe.js?v=202612250436';
import { buildWorld } from './world.js?v=202612250436';
import { LEVELS, TAMAN, MUTIARA } from './levels.js?v=202612250436';
const ALL = [...LEVELS, TAMAN, MUTIARA]; // indeks 10 = Taman Huruf (side quest), 11 = Komplek Mutiara Asri (peta jelajah)
import { runMission, Ctx } from './missions.js?v=202612250436';
import { nama } from './huruf.js?v=202612250436';
import { initAudio, playMusic, sfx, speak, stopSpeak, setMusic, isMusic, setVoice, isVoice, noteOn } from './audio.js?v=202612250436';
import { playPianika, playBasket, playKopdes, playPasar, playMasinis } from './aktivitas.js?v=202612250436';

const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
if (isTouch) document.body.classList.add('touch');

// ---------------- simpanan ----------------
const KEY = 'petualangan-elkio-v1';      // pengaturan umum + pemain terakhir
const PKEY = h => KEY + '-' + h;          // simpanan terpisah untuk tiap anak
const fresh = (hero = null) => ({ hero, diff: null, stars: {}, coins: {}, badges: [], spent: 0, owned: [], look: { ...DEFAULT_LOOK } });
const readLS = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
let settings = { music: true, voice: true, last: null };
{
  const old = readLS(KEY);
  if (old) {
    settings = { ...settings, music: old.music ?? true, voice: old.voice ?? true, last: old.last ?? old.hero ?? null };
    // pindahkan simpanan versi lama (satu profil) ke profil anak tersebut
    if (old.stars && old.hero && !readLS(PKEY(old.hero))) try { localStorage.setItem(PKEY(old.hero), JSON.stringify({ ...fresh(old.hero), diff: old.diff, stars: old.stars, coins: old.coins || {}, badges: old.badges || [] })); } catch (e) { }
  }
}
const loadProfile = h => ({ ...fresh(h), ...(readLS(PKEY(h)) || {}), hero: h });
let save = loadProfile(settings.last || 'el');
window.claude?.hot?.snapshot?.(() => ({ last: settings.last }));
function persist() { try { localStorage.setItem(PKEY(save.hero), JSON.stringify(save)); localStorage.setItem(KEY, JSON.stringify(settings)); } catch (e) { } }
setMusic(settings.music); setVoice(settings.voice);
const starsOf = p => Object.values(p.stars || {}).reduce((a, b) => a + b, 0);
const levelStars = id => ALL[id - 1].posts.reduce((a, p) => a + (save.stars[id + '-' + p.n] || 0), 0);
const totalStars = () => LEVELS.reduce((a, l) => a + levelStars(l.id), 0);
const levelDone = id => ALL[id - 1].posts.every(p => save.stars[id + '-' + p.n] > 0);
const postsDone = id => ALL[id - 1].posts.filter(p => save.stars[id + '-' + p.n] > 0).length;
const maxStars = id => ALL[id - 1].posts.length * 3;
const MAX_ALL = LEVELS.reduce((a, l) => a + l.posts.length * 3, 0);
// level terbuka bila level sebelumnya sudah selesai minimal 3 pos (atau level ini sudah pernah dimainkan)
const unlocked = id => id === 1 || id === TAMAN.id || id === MUTIARA.id || postsDone(id - 1) >= 3 || postsDone(id) > 0;

const BADGES = [
  ...LEVELS.map(l => ({ id: 'L' + l.id, name: l.badge.name, desc: `Selesaikan semua pos di ${l.name}`, color: l.badge.color, mark: l.badge.mark })),
  { id: 'koin', name: 'Pemburu Koin', desc: 'Kumpulkan 12 koin di satu level', color: '#e6a400', mark: '¤' },
  { id: 'sempurna', name: 'Bintang Sempurna', desc: 'Dapatkan 15 bintang di satu level', color: '#c77dff', mark: '★' },
  { id: 'hewan', name: 'Sayang Hewan', desc: 'Beri makan 8 hewan berbeda', color: '#e07a5f', mark: '♥' },
  { id: 'sepeda', name: 'Pesepeda Cilik', desc: 'Naik sepeda berkeliling sejauh 200 meter', color: '#2e86c1', mark: '⚲' },
  { id: 'baca', name: 'Pintar Membaca', desc: 'Selesaikan semua pos di Taman Huruf', color: '#ff6f91', mark: 'Aa' },
  { id: 'huruf', name: 'Pemburu Huruf', desc: 'Temukan dan susun balon huruf di 10 level', color: '#3fb0ee', mark: 'Ab' },
  { id: 'juara', name: 'Juara Petualang', desc: 'Tamatkan kesepuluh level', color: '#17324d', mark: '♛' },
];
function award(id) {
  if (save.badges.includes(id)) return null;
  save.badges.push(id); persist(); return BADGES.find(b => b.id === id);
}

// ---------------- renderer ----------------
const canvas = $('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, isTouch ? 1.5 : 2));
renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
const scene = new THREE.Scene();
scene.fog = new THREE.Fog('#cdeeff', 60, 170);
const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 900);
const hemi = new THREE.HemisphereLight('#dff3ff', '#5a7a3a', 1.1); scene.add(hemi);
const sunL = new THREE.DirectionalLight('#fff1d6', 2.4);
sunL.position.set(20, 30, 12); sunL.castShadow = true;
const SM = isTouch ? 1024 : 2048; sunL.shadow.mapSize.set(SM, SM);
Object.assign(sunL.shadow.camera, { left: -28, right: 28, top: 28, bottom: -28, near: 1, far: 90 });
sunL.shadow.bias = -0.0004; sunL.shadow.normalBias = 0.03;
scene.add(sunL); scene.add(sunL.target);
function resize() { const w = innerWidth, h = innerHeight; renderer.setSize(w, h, false); camera.aspect = w / h; camera.fov = w < h ? 68 : 55; camera.updateProjectionMatrix(); }
addEventListener('resize', resize); resize();

// ---------------- keadaan game ----------------
let mode = 'loading'; // title | select | map | play | busy
let world = null, levelIdx = 0;
let hero = null, buddy = null, heroKey = save.hero;
const heroes = {};
const player = { pos: new THREE.Vector3(), vy: 0, ground: true, yaw: 0, speed: 0 };
const bud = { pos: new THREE.Vector3(), yaw: 0, speed: 0 };
const cam = { yaw: 0, pitch: 0.32, dist: 7.5, target: new THREE.Vector3(), pos: new THREE.Vector3() };
const keys = new Set();
const joy = { x: 0, y: 0, active: false };
let nearPost = null, nearAct = null, riding = null, rideDist = 0, arrow = null, clock = new THREE.Timer(), elapsed = 0;

// tampilan tiap anak diambil dari profilnya sendiri (Lemari Gaya)
const profileOf = k => (save.hero === k ? save : loadProfile(k));
const heroOpts = k => lookOpts(HEROES[k], profileOf(k).look);
const builtLook = {};
function makeHeroes() {
  for (const k of ['el', 'kio']) {
    const sig = JSON.stringify(profileOf(k).look || {});
    if (heroes[k] && builtLook[k] === sig) continue;
    const old = heroes[k], parent = old?.root.parent;
    heroes[k] = buildCharacter(heroOpts(k)); builtLook[k] = sig;
    if (old) {
      heroes[k].root.position.copy(old.root.position); heroes[k].root.rotation.copy(old.root.rotation);
      if (parent) { parent.remove(old.root); parent.add(heroes[k].root); }
      old.root.traverse(o => { if (o.isMesh) { o.geometry.dispose(); if (o.material.map) { o.material.map.dispose(); o.material.dispose(); } } });
      if (hero === old) hero = heroes[k]; if (buddy === old) buddy = heroes[k];
    }
  }
}
function loadWorld(i) {
  if (riding) { hero?.root.remove(riding.root); riding = null; } rideDist = 0;
  if (world) { scene.remove(world.root); world.root.traverse(o => { if (o.geometry && !o.isInstancedMesh) o.geometry.dispose(); }); }
  levelIdx = i; const L = ALL[i];
  world = buildWorld(L);
  scene.add(world.root);
  const fogC = { desa: '#cdeeff', mutiara: '#d6efff', hutan: '#d9f2e6', pantai: '#ffeec8', merdeka: '#e8f6ff', kapal: '#dcefff', kota: '#e6eef7', stasiun: '#eaf2fb', pasar: '#fff3dc', zoo: '#e2f3d8', kemah: '#dfeee6', candi: '#f6e2c2', taman: '#fde8f0' }[L.theme];
  scene.fog.color.set(fogC);
  // koin & bintang dari simpanan
  const got = save.coins[L.id] || [];
  world.coins.forEach(c => { if (got.includes(c.id)) { c.taken = true; c.mesh.visible = false; } });
  const hg = (save.hunt || {})[L.id] || [];
  (world.hunt || []).forEach(h => { h.taken = hg.includes(h.i); h.root.visible = huntOn() && !h.taken; });
  world.posts.forEach(p => refreshPost(p));
}
// Berburu Huruf: hanya untuk profil Kio, dan hanya selama kata di level itu belum disusun
const huntOn = () => save.hero === 'kio' && !!ALL[levelIdx].hunt && !(save.huntDone || []).includes(ALL[levelIdx].id);
const huntReady = () => huntOn() && world?.hunt?.length && world.hunt.every(h => h.taken);
function refreshPost(p) {
  const st = save.stars[ALL[levelIdx].id + '-' + p.data.n] || 0;
  p.stars = st;
  p.beacon.visible = st === 0; p.alert.visible = st === 0;
  p.ring.material.color.set(st ? '#3cb44b' : '#ffd23f');
  p.starG.clear();
  for (let i = 0; i < st; i++) {
    const s = new THREE.Mesh(starGeo, starMat); s.position.x = (i - (st - 1) / 2) * 0.45; s.scale.setScalar(0.22); p.starG.add(s);
  }
}
const starGeo = (() => { const sh = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 0.45 : 1; const x = Math.cos(a) * r, y = Math.sin(a) * r; i ? sh.lineTo(x, y) : sh.moveTo(x, y); } return new THREE.ExtrudeGeometry(sh, { depth: 0.3, bevelEnabled: false }); })();
const starMat = new THREE.MeshStandardMaterial({ color: '#ffd23f', emissive: '#b88a00', emissiveIntensity: 0.5, metalness: 0.4, roughness: 0.3 });

function placeHeroes() {
  for (const k in heroes) if (heroes[k].root.parent) heroes[k].root.parent.remove(heroes[k].root);
  hero = heroes[heroKey]; buddy = heroes[heroKey === 'el' ? 'kio' : 'el'];
  scene.add(hero.root); scene.add(buddy.root);
  const L = ALL[levelIdx];
  player.pos.set(...L.spawn); player.vy = 0; player.yaw = Math.PI; player.speed = 0;
  bud.pos.set(L.spawn[0] + 1.4, 0, L.spawn[2] + 1.2); bud.yaw = Math.PI;
  cam.yaw = Math.PI; cam.pitch = 0.32; cam.dist = isTouch ? 8 : 7.5;
  cam.target.copy(player.pos).y += 1.2;
  cam.pos.copy(cam.target).add(new THREE.Vector3(Math.sin(cam.yaw) * -cam.dist, 3, Math.cos(cam.yaw) * -cam.dist));
}

// panah penunjuk arah ke pos berikutnya
const marker = new THREE.Mesh(new THREE.RingGeometry(0.42, 0.58, 32), new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.7, depthWrite: false }));
marker.rotation.x = -Math.PI / 2;
function makeArrow() {
  const g = new THREE.Group(); g.scale.setScalar(1.7);
  const m = new THREE.MeshBasicMaterial({ color: '#ffd23f', transparent: true, opacity: 0.9 });
  const head = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.45, 12), m); head.rotation.x = Math.PI / 2; head.position.z = 0.35; g.add(head);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 0.4), m); g.add(tail);
  return g;
}

// ---------------- input ----------------
addEventListener('keydown', e => {
  if (mode !== 'play') return;
  keys.add(e.code);
  if (e.code === 'KeyE' || e.code === 'Enter') doAction();
  if (e.code === 'Space') e.preventDefault();
});
addEventListener('keyup', e => keys.delete(e.code));
addEventListener('blur', () => keys.clear());
// drag kamera
const drags = new Map();
canvas.addEventListener('pointerdown', e => { drags.set(e.pointerId, { x: e.clientX, y: e.clientY }); canvas.setPointerCapture(e.pointerId); });
canvas.addEventListener('pointermove', e => {
  const d = drags.get(e.pointerId); if (!d) return;
  const dx = e.clientX - d.x, dy = e.clientY - d.y; d.x = e.clientX; d.y = e.clientY;
  if (mode === 'play') { cam.yaw -= dx * 0.006; cam.pitch = Math.max(0.05, Math.min(1.2, cam.pitch + dy * 0.004)); }
});
const endDrag = e => drags.delete(e.pointerId);
canvas.addEventListener('pointerup', endDrag); canvas.addEventListener('pointercancel', endDrag);
canvas.addEventListener('wheel', e => { if (mode === 'play') cam.dist = Math.max(3.5, Math.min(14, cam.dist + e.deltaY * 0.01)); }, { passive: true });
// joystick
const joyEl = $('joy'), knob = $('joy-knob');
let joyId = null;
joyEl.addEventListener('pointerdown', e => { joyId = e.pointerId; joyEl.setPointerCapture(e.pointerId); joy.active = true; moveJoy(e); });
joyEl.addEventListener('pointermove', e => { if (e.pointerId === joyId) moveJoy(e); });
const endJoy = e => { if (e.pointerId !== joyId) return; joyId = null; joy.active = false; joy.x = joy.y = 0; knob.style.transform = ''; };
joyEl.addEventListener('pointerup', endJoy); joyEl.addEventListener('pointercancel', endJoy);
function moveJoy(e) {
  const r = joyEl.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2);
  const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; }
  joy.x = x; joy.y = y; knob.style.transform = `translate(${x * 38}px,${y * 38}px)`;
}
$('btn-jump').addEventListener('pointerdown', () => doJump());
$('btn-talk').addEventListener('click', () => doAction());
// tombol aksi: bicara dengan NPC / beri makan hewan / naik-turun sepeda
function doAction() {
  if (mode !== 'play' || !nearAct) return;
  const a = nearAct;
  if (a.type === 'post') { if (riding) getOff(); startPost(a.post); }
  else if (a.type === 'pet') feedPet(a.pet);
  else if (a.type === 'bike') getOn(a.bike);
  else if (a.type === 'off') getOff();
  else if (a.type === 'hunt') startHunt();
  else if (a.type === 'act') startAct(a.act);
}
// aktivitas bebas: pianika, basket, belanja (pilih yang paling dekat)
function nearestAct() {
  let best = null, bd = 1e9;
  for (const a of world.acts || []) {
    if (a.x0 != null) { if (player.pos.x > a.x0 && player.pos.x < a.x1 && player.pos.z > a.z0 && player.pos.z < a.z1 && 1e8 < bd) { best = a; bd = 1e8; } continue; }
    const d = Math.hypot(a.x - player.pos.x, a.z - player.pos.z); if (d < a.r && d < bd) { best = a; bd = d; }
  }
  return best;
}
async function startAct(act) {
  mode = 'busy'; keys.clear(); player.speed = 0; $('btn-talk').classList.remove('show'); arrow.visible = false;
  clearTimeout(hintTimer); $('hint').classList.remove('show'); stopSpeak();
  const api = { THREE, act, player, hero, buddy, cam, camera, diff: save.diff, sfx, speak, noteOn, confetti, setCine: f => { cine = f; }, save, persist, balance };
  if (act.type === 'pianika') await playPianika(api); else if (act.type === 'basket') await playBasket(api); else if (act.type === 'kopdes') await playKopdes(api); else if (act.type === 'toko') await playPasar(api); else if (act.type === 'masinis') await playMasinis(api);
  cine = null; stopSpeak(); cam.dist = Math.max(cam.dist, 6);
  if (mode === 'busy') mode = 'play';
}
function getOn(b) {
  const yaw0 = b.root.rotation.y, x0 = b.x, z0 = b.z;
  riding = b; b.ride(); sfx('hop'); hero.root.add(b.root); b.root.position.set(0, 0, 0); b.root.rotation.set(0, 0, 0);
  b.root.scale.setScalar(b.V.scale / hero.root.scale.x);
  if (b.V.seatY) b.root.position.y = -b.V.seatY / hero.root.scale.x; // pemain duduk lebih tinggi, kendaraan tetap di tanah
  if (b.kind === 'gerobak' || b.kind === 'becak') { player.pos.set(x0, player.pos.y, z0); player.yaw = yaw0; }
  if (b.kind === 'motor') { hint('Brum brum! Kamu naik motor. Tekan tombol lagi untuk turun.', 3000); speak('Brum brum! Ayo bonceng, kita naik motor!'); }
  else if (b.kind === 'becak') { hint('Ayo naik becak! Kamu mengayuh, temanmu duduk di depan. Tekan tombol lagi untuk turun.', 3500); speak('Ayo naik becak! Aku yang mengayuh.'); }
  else if (b.kind === 'gerobak') { hint('Ayo dorong gerobaknya! Temanmu ikut naik di atas. Tekan tombol lagi untuk melepas.', 3500); speak('Ayo naik, aku dorong gerobaknya!'); }
  else { if (!save.badges.includes('sepeda')) hint('Kring kring! Kamu naik sepeda. Tekan tombol lagi untuk turun.', 4000); else hint('Kring kring!', 1500); speak('Kring kring! Ayo bonceng, kita bersepeda!'); }
}
function getOff() {
  const b = riding; if (!b) return; riding = null;
  hero.root.remove(b.root); world.root.add(b.root); b.root.scale.setScalar(b.V.scale);
  if (b.kind === 'gerobak' || b.kind === 'becak') {
    // gerobak/becak ditinggal di depan pemain, pemain mundur sedikit dari pegangan
    b.lay(player.pos.x, player.pos.z, player.yaw);
    if (b.kind === 'becak') { player.pos.x += Math.cos(player.yaw) * 0.9; player.pos.z -= Math.sin(player.yaw) * 0.9; } // turun ke samping
    else { player.pos.x -= Math.sin(player.yaw) * 0.5; player.pos.z -= Math.cos(player.yaw) * 0.5; }
  } else b.lay(player.pos.x + Math.cos(player.yaw) * 0.9, player.pos.z - Math.sin(player.yaw) * 0.9, player.yaw);
  player.pos.y = world.groundAt ? world.groundAt(player.pos.x, player.pos.z) : 0;
  bud.pos.set(player.pos.x - Math.sin(player.yaw) * 1.1 - Math.cos(player.yaw) * 0.5, player.pos.y, player.pos.z - Math.cos(player.yaw) * 1.1 + Math.sin(player.yaw) * 0.5);
  sfx('click');
}
function feedPet(pet) {
  if (pet.cool > 0) return;
  pet.feed(); sfx('bite'); hero.cheer(1.2);
  const key = ALL[levelIdx].id + '-' + pet.id;
  save.fed ||= [];
  const first = !save.fed.includes(key);
  const nm = pet.info.name;
  if (first) { save.fed.push(key); persist(); updateHUD(); }
  hint(`Kamu memberi ${pet.info.food} ${pet.info.foodName} kepada ${nm}. Nyam nyam!${first ? '  +1 koin' : ''}`, 3000);
  speak(pick(['Nyam nyam! ', 'Enak sekali! ', 'Terima kasih! ']) + `${nm[0].toUpperCase() + nm.slice(1)} senang makan ${pet.info.foodName}.`);
  if (first) sfx('coin');
  if (save.fed.length >= 8) { const b = award('hewan'); if (b) setTimeout(() => showBadge(b), 900); }
}
const pick = a => a[Math.floor(Math.random() * a.length)];

function doJump() { if (mode === 'play' && player.ground && !riding) { player.vy = 6.2; player.ground = false; sfx('jump'); } }

// ---------------- fisika sederhana ----------------
function collide(p, r) {
  for (const c of world.colliders) {
    if (c.t === 'c') {
      const dx = p.x - c.x, dz = p.z - c.z, d = Math.hypot(dx, dz), m = c.r + r;
      if (d < m && d > 1e-4) { p.x = c.x + dx / d * m; p.z = c.z + dz / d * m; }
    } else if (c.t === 's') {
      // segmen garis (pagar): dorong keluar tegak lurus dari garis
      const ex = c.x1 - c.x0, ez = c.z1 - c.z0, L2 = ex * ex + ez * ez || 1;
      const t = Math.max(0, Math.min(1, ((p.x - c.x0) * ex + (p.z - c.z0) * ez) / L2));
      const qx = c.x0 + ex * t, qz = c.z0 + ez * t, dx = p.x - qx, dz = p.z - qz, d = Math.hypot(dx, dz), m = c.r + r;
      if (d < m) { if (d > 1e-4) { p.x = qx + dx / d * m; p.z = qz + dz / d * m; } else { const l = Math.sqrt(L2); p.x = qx - ez / l * m; p.z = qz + ex / l * m; } }
    } else if (p.x > c.x0 - r && p.x < c.x1 + r && p.z > c.z0 - r && p.z < c.z1 + r) {
      const push = [[p.x - (c.x0 - r), 'x', c.x0 - r], [(c.x1 + r) - p.x, 'x', c.x1 + r], [p.z - (c.z0 - r), 'z', c.z0 - r], [(c.z1 + r) - p.z, 'z', c.z1 + r]].sort((a, b) => a[0] - b[0])[0];
      p[push[1]] = push[2];
    }
  }
  const R = world.R || 54, d = Math.hypot(p.x, p.z); if (d > R) { p.x *= R / d; p.z *= R / d; }
}

const tmpV = new THREE.Vector3();
function updatePlay(dt) {
  // input arah
  let ix = 0, iz = 0;
  if (keys.has('KeyW') || keys.has('ArrowUp')) iz += 1;
  if (keys.has('KeyS') || keys.has('ArrowDown')) iz -= 1;
  if (keys.has('KeyA') || keys.has('ArrowLeft')) ix -= 1;
  if (keys.has('KeyD') || keys.has('ArrowRight')) ix += 1;
  if (keys.has('Space')) doJump();
  let mag = Math.min(1, Math.hypot(ix, iz));
  if (joy.active) { ix = joy.x; iz = -joy.y; mag = Math.hypot(ix, iz); }
  const run = keys.has('ShiftLeft') || keys.has('ShiftRight') || (joy.active && mag > 0.92);
  let targetSpeed = 0;
  if (mag > 0.08) {
    const ang = Math.atan2(-ix, iz); // relatif kamera (kanan layar = -ix pada yaw)
    const worldYaw = cam.yaw + ang;
    const dx = Math.sin(worldYaw), dz = Math.cos(worldYaw);
    targetSpeed = (riding ? (run ? riding.V.run : riding.V.speed) : (run ? 7.2 : 4.3)) * Math.min(1, mag * 1.2);
    let diff = Math.atan2(dx, dz) - player.yaw; diff = Math.atan2(Math.sin(diff), Math.cos(diff));
    const turn = diff * Math.min(1, dt * (riding ? riding.V.turn : 12)); player.yaw += turn; if (riding && (riding.kind === 'sepeda' || riding.kind === 'motor')) riding.lean = (riding.lean || 0) * 0.85 + Math.max(-0.35, Math.min(0.35, -turn / Math.max(dt, 1e-3) * 0.05)) * 0.15;
  }
  player.speed += (targetSpeed - player.speed) * Math.min(1, dt * 10);
  player.pos.x += Math.sin(player.yaw) * player.speed * dt;
  player.pos.z += Math.cos(player.yaw) * player.speed * dt;
  player.vy -= 18 * dt; player.pos.y += player.vy * dt;
  const gy = world.groundAt ? world.groundAt(player.pos.x, player.pos.z) : 0;
  if (player.pos.y <= gy + 0.001 || (player.ground && player.pos.y - gy < 0.25)) { player.pos.y = gy; player.vy = Math.max(0, player.vy); player.ground = player.vy === 0; }
  else player.ground = false;
  collide(player.pos, riding ? riding.V.r : 0.4);
  if (riding?.V.front) {
    // badan gerobak/becak di depan pemain juga tidak boleh menembus benda
    const f = riding.V.front * riding.V.scale, fx = Math.sin(player.yaw) * f, fz = Math.cos(player.yaw) * f;
    tmpV.set(player.pos.x + fx, 0, player.pos.z + fz); const bx = tmpV.x, bz = tmpV.z;
    collide(tmpV, riding.V.col); player.pos.x += tmpV.x - bx; player.pos.z += tmpV.z - bz;
    collide(player.pos, riding.V.r);
  }
  hero.root.position.copy(player.pos); hero.root.rotation.y = player.yaw;
  if (riding?.V.seatY) hero.root.position.y += riding.V.seatY;
  if (riding?.kind === 'gerobak') {
    hero.update(dt, player.speed, false, 'push'); hero.root.rotation.z = 0;
  } else if (riding) {
    hero.update(dt, player.speed, false, true);
    riding.holder.rotation.z = riding.lean || 0;
    hero.root.rotation.z = (riding.lean || 0) * 0.8;
    rideDist += player.speed * dt;
    if (rideDist > 200) { const b = award('sepeda'); if (b) showBadge(b); }
  } else { hero.root.rotation.z = 0; hero.update(dt, player.speed, !player.ground); }
  // langkah
  if (!riding && player.ground && player.speed > 1) { stepAcc += dt * player.speed; if (stepAcc > 1.6) { stepAcc = 0; sfx('step'); } }

  // teman dibonceng saat pemain naik sepeda
  if (riding?.V.pass) {
    // teman duduk di kursi penumpang becak
    const yaw = player.yaw, [f, h] = riding.V.pass;
    bud.pos.set(player.pos.x + Math.sin(yaw) * f, player.pos.y + h, player.pos.z + Math.cos(yaw) * f); bud.yaw = yaw; bud.speed = 0;
    buddy.root.position.copy(bud.pos); buddy.root.rotation.set(0, yaw, 0);
    buddy.update(dt, player.speed, false, 'back');
  } else if (riding?.kind === 'gerobak') {
    // teman duduk di atas atap gerobak, menghadap ke depan
    const yaw = player.yaw, f = (riding.V.front + 0.2) * riding.V.scale;
    bud.pos.set(player.pos.x + Math.sin(yaw) * f, player.pos.y + 1.2, player.pos.z + Math.cos(yaw) * f); bud.yaw = yaw; bud.speed = 0;
    buddy.root.position.copy(bud.pos); buddy.root.rotation.set(0, yaw, 0);
    buddy.update(dt, player.speed, false, 'back');
  } else if (riding) {
    const yaw = player.yaw, back = riding.V.back;
    bud.pos.set(player.pos.x - Math.sin(yaw) * back, player.pos.y, player.pos.z - Math.cos(yaw) * back); bud.yaw = yaw; bud.speed = 0;
    buddy.root.position.copy(bud.pos); buddy.root.rotation.set(0, yaw, hero.root.rotation.z);
    buddy.update(dt, player.speed, false, 'back');
  } else {
  // teman mengikuti
  const behind = tmpV.set(player.pos.x - Math.sin(player.yaw) * 0.3 - Math.cos(player.yaw) * 1.3, 0, player.pos.z - Math.cos(player.yaw) * 0.3 + Math.sin(player.yaw) * 1.3);
  const bx = behind.x - bud.pos.x, bz = behind.z - bud.pos.z, bd = Math.hypot(bx, bz);
  let bs = 0;
  if (bd > 14) { bud.pos.copy(behind); }
  else if (bd > 0.6) { bs = Math.min(bd * 2.4, 7.5); bud.yaw += Math.atan2(Math.sin(Math.atan2(bx, bz) - bud.yaw), Math.cos(Math.atan2(bx, bz) - bud.yaw)) * Math.min(1, dt * 8); }
  else { const fx = player.pos.x - bud.pos.x, fz = player.pos.z - bud.pos.z; bud.yaw += Math.atan2(Math.sin(Math.atan2(fx, fz) - bud.yaw), Math.cos(Math.atan2(fx, fz) - bud.yaw)) * Math.min(1, dt * 3); }
  bud.speed += (bs - bud.speed) * Math.min(1, dt * 8);
  bud.pos.x += Math.sin(bud.yaw) * bud.speed * dt; bud.pos.z += Math.cos(bud.yaw) * bud.speed * dt;
  collide(bud.pos, 0.35);
  // hindari tumpang tindih dengan pemain
  const ox = bud.pos.x - player.pos.x, oz = bud.pos.z - player.pos.z, od = Math.hypot(ox, oz); if (od < 0.8 && od > 0) { bud.pos.x = player.pos.x + ox / od * 0.8; bud.pos.z = player.pos.z + oz / od * 0.8; }
  bud.pos.y = world.groundAt ? world.groundAt(bud.pos.x, bud.pos.z) : 0;
  buddy.root.position.copy(bud.pos); buddy.root.rotation.set(0, bud.yaw, 0); buddy.update(dt, bud.speed);
  }

  // koin
  const L = ALL[levelIdx];
  for (const c of world.coins) {
    if (c.taken) continue;
    if (Math.hypot(c.x - player.pos.x, c.z - player.pos.z) < 1.1 && player.pos.y < 1.6) {
      c.taken = true; c.mesh.visible = false; sfx('coin');
      (save.coins[L.id] ||= []).push(c.id); persist(); updateHUD();
      if (save.coins[L.id].length >= world.coins.length) { const b = award('koin'); if (b) setTimeout(() => showBadge(b), 400); }
    }
  }
  // balon huruf
  for (const h of world.hunt || []) {
    if (h.taken || !h.root.visible) continue;
    if (Math.hypot(h.x - player.pos.x, h.z - player.pos.z) < 1.4 && player.pos.y < 2) {
      h.taken = true; h.root.visible = false; sfx('star');
      const got = ((save.hunt ||= {})[L.id] ||= []); if (!got.includes(h.i)) got.push(h.i); persist();
      const n = world.hunt.filter(x => x.taken).length, tot = world.hunt.length;
      hint(`🎈 Balon huruf ${h.ch} ${h.ch.toLowerCase()} (${n}/${tot})${n < tot ? '. Cari balon huruf lainnya!' : '. Semua terkumpul!'}`, 3500);
      speak(`Huruf ${nama(h.ch)}!` + (n < tot ? ` Masih ada ${tot - n} balon lagi.` : ''));
      if (n >= tot) setTimeout(() => startHunt(), 1600);
    }
  }
  // pos terdekat
  const prevPost = nearPost; nearPost = null; nearAct = null; let best = 3.4;
  for (const p of world.posts) {
    const d = Math.hypot(p.x - player.pos.x, p.z - player.pos.z);
    const npc = p.npc; // NPC menoleh ke pemain jika dekat
    if (d < 8) { const a = Math.atan2(player.pos.x - p.x, player.pos.z - p.z); npc.root.rotation.y += Math.atan2(Math.sin(a - npc.root.rotation.y), Math.cos(a - npc.root.rotation.y)) * Math.min(1, dt * 4); }
    npc.update(dt, 0);
    if (d < (p === prevPost ? 3.9 : best)) { best = Math.min(best, d); nearPost = p; } // sedikit lebih longgar supaya tombol tidak berkedip di tepi
  }
  for (const p of world.posts) p.near = p === nearPost;
  const tb = $('btn-talk');
  const E = isTouch ? '' : ' (E)';
  if (nearPost) { nearAct = { type: 'post', post: nearPost }; tb.textContent = `Bicara dengan ${nearPost.npc.opts.name}${E}`; }
  else {
    let bp = null, bd = 1e9, ac = null;
    for (const p of world.pets || []) { const d = Math.hypot(p.x - player.pos.x, p.z - player.pos.z); if (d < p.info.r * p.root.scale.x + 0.6 && d < bd) { bd = d; bp = p; } }
    if (bp) { nearAct = { type: 'pet', pet: bp }; tb.textContent = `${bp.info.food} Beri makan ${bp.info.name}${E}`; }
    else if (!riding && (ac = nearestAct())) { nearAct = { type: 'act', act: ac }; tb.textContent = `${ac.label}${E}`; }
    else if (riding) { nearAct = { type: 'off' }; tb.textContent = `${riding.V.off}${E}`; }
    else if (huntReady()) { nearAct = { type: 'hunt' }; tb.textContent = `🎈 Susun huruf${E}`; }
    else {
      for (const b of world.bikes || []) { if (b.riding) continue; const d = Math.hypot(b.x - player.pos.x, b.z - player.pos.z); if (d < 2 && d < bd) { bd = d; nearAct = { type: 'bike', bike: b }; } }
      if (nearAct) tb.textContent = `${nearAct.bike.V.icon} ${nearAct.bike.V.on}${E}`;
    }
  }
  tb.classList.toggle('show', !!nearAct);
  // panah penunjuk
  const next = world.posts.filter(p => !p.stars).sort((a, b) => Math.hypot(a.x - player.pos.x, a.z - player.pos.z) - Math.hypot(b.x - player.pos.x, b.z - player.pos.z))[0];
  if (next && !nearPost) {
    arrow.visible = true;
    const a = Math.atan2(next.x - player.pos.x, next.z - player.pos.z);
    arrow.position.set(player.pos.x + Math.sin(a) * 0.5, player.pos.y + hero.height + 0.55 + Math.sin(elapsed * 4) * 0.08, player.pos.z + Math.cos(a) * 0.5);
    arrow.rotation.y = a;
  } else arrow.visible = false;
  marker.position.set(player.pos.x, (world.groundAt ? world.groundAt(player.pos.x, player.pos.z) : 0) + 0.035, player.pos.z); marker.material.opacity = 0.55 + Math.sin(elapsed * 4) * 0.2;
}
let stepAcc = 0;

// rumah yang berada di antara kamera dan pemain dibuat tembus pandang (dipakai di peta komplek yang padat)
const fadeMats = new Map();
const fadedMat = m => { if (Array.isArray(m)) return m.map(fadedMat); let f = fadeMats.get(m); if (!f) { f = m.clone(); f.transparent = true; f.opacity = 0.22; f.depthWrite = false; fadeMats.set(m, f); } return f; };
function setFaded(fd, on) {
  if (!!fd.faded === on) return; fd.faded = on;
  fd.g.traverse(o => { if (!o.isMesh) return; if (on) { o.userData.mat0 = o.material; o.material = fadedMat(o.material); o.castShadow = false; } else if (o.userData.mat0) { o.material = o.userData.mat0; o.castShadow = true; } });
}
function fadeOccluders() {
  const th = world.fadeAngle || 0, c = Math.cos(th), s = Math.sin(th);
  const loc = (x, z) => [x * c + z * s, -x * s + z * c];
  const [cu, cv] = loc(camera.position.x, camera.position.z), [pu, pv] = loc(player.pos.x, player.pos.z);
  for (const fd of world.fadeables) {
    // uji ruas kamera→pemain terhadap kotak tapak rumah (sejajar sumbu lokal), metode slab
    let t0 = 0, t1 = 1, hit = true;
    for (const [a, d, lo, hi] of [[cu, pu - cu, fd.u - fd.hw, fd.u + fd.hw], [cv, pv - cv, fd.v - fd.hd, fd.v + fd.hd]]) {
      if (Math.abs(d) < 1e-6) { if (a < lo || a > hi) { hit = false; break; } continue; }
      let ta = (lo - a) / d, tb = (hi - a) / d; if (ta > tb) [ta, tb] = [tb, ta];
      t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t0 > t1) { hit = false; break; }
    }
    setFaded(fd, hit && t0 < 0.97);
  }
}
function updateCamera(dt) {
  cam.target.lerp(tmpV.set(player.pos.x, player.pos.y * 0.5 + 1.25, player.pos.z), Math.min(1, dt * 8));
  const h = Math.cos(cam.pitch) * cam.dist;
  const want = new THREE.Vector3(cam.target.x - Math.sin(cam.yaw) * h, cam.target.y + Math.sin(cam.pitch) * cam.dist, cam.target.z - Math.cos(cam.yaw) * h);
  want.y = Math.max(0.6, want.y);
  cam.pos.lerp(want, Math.min(1, dt * 6));
  camera.position.copy(cam.pos); camera.lookAt(cam.target);
  if (world.fadeables && world.fadeables.length) fadeOccluders();
  // bayangan mengikuti pemain
  sunL.position.set(player.pos.x + 20, 30, player.pos.z + 12); sunL.target.position.copy(player.pos);
}

// ---------------- loop ----------------
let showcaseT = 0;
function frame() {
  requestAnimationFrame(frame);
  clock.update(); const dt = Math.min(0.05, clock.getDelta()); elapsed += dt;
  if (mode === 'map' || mode === 'loading') return;
  if (world) world.update(dt, elapsed, mode === 'play' ? player.pos : null);
  if (mode === 'play') { updatePlay(dt); updateCamera(dt); }
  else if (mode === 'busy') { hero.update(dt, 0); buddy.update(dt, 0); world.posts.forEach(p => p.npc.update(dt, 0)); if (cine) cine(dt); else updateCamera(dt); }
  else if (mode === 'title' || mode === 'select') updateShowcase(dt);
  else if (mode === 'lemari') updateLemari(dt);
  renderer.render(scene, camera);
}

function updateShowcase(dt) {
  showcaseT += dt;
  const el = heroes.el, kio = heroes.kio;
  const base = new THREE.Vector3(0, 0, 19);
  el.root.position.set(base.x - 0.75, 0, base.z); kio.root.position.set(base.x + 0.75, 0, base.z);
  if (mode === 'title') {
    el.root.rotation.y = kio.root.rotation.y = 0.0;
    const a = showcaseT * 0.12;
    camera.position.set(base.x + Math.sin(a) * 5, 2.0, base.z + Math.cos(a) * 5);
    camera.lookAt(base.x, 0.2, base.z);
  } else {
    const sel = $('select').dataset.sel;
    el.root.rotation.y = sel === 'el' ? Math.sin(showcaseT) * 0.3 : 0.25; kio.root.rotation.y = sel === 'kio' ? Math.sin(showcaseT) * 0.3 : -0.25;
    const tz = innerWidth < innerHeight ? 5.6 : 3.9;
    camera.position.set(base.x, 1.2, base.z + tz); camera.lookAt(base.x, 0.15, base.z);
  }
  el.update(dt, 0); kio.update(dt, 0);
  sunL.position.set(20, 30, 24); sunL.target.position.copy(base);
}

// ---------------- UI ----------------
function show(id) { for (const s of ['title', 'select', 'map', 'loading', 'lemari']) $(s).classList.toggle('show', s === id); }
function updateHUD() {
  const L = ALL[levelIdx];
  $('hud-level').textContent = L.side ? L.name : `Level ${L.id}: ${L.short}`;
  $('hud-stars').textContent = totalStars();
  $('hud-coins').textContent = `${(save.coins[L.id] || []).length}/${world ? world.coins.length : 12}`;
  $('btn-sound').classList.toggle('off', !isMusic()); $('btn-voice').classList.toggle('off', !isVoice());
}
let hintTimer = 0;
function hint(text, ms = 5000) { if (mode !== 'play') return; const h = $('hint'); h.textContent = text; h.classList.add('show'); clearTimeout(hintTimer); hintTimer = setTimeout(() => h.classList.remove('show'), ms); }
function toast(text) { const t = $('toast'); t.textContent = text; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), 1600); }
function confetti(n = 80) {
  const box = $('confetti'); const cols = ['#e63b2e', '#ffffff', '#ffd23f', '#3fb0ee', '#3cb44b'];
  for (let i = 0; i < n; i++) { const c = document.createElement('i'); c.style.left = Math.random() * 100 + 'vw'; c.style.background = cols[i % cols.length]; c.style.animationDuration = 1.8 + Math.random() * 1.8 + 's'; c.style.animationDelay = Math.random() * 0.6 + 's'; box.append(c); setTimeout(() => c.remove(), 4500); }
}
function modal(html) {
  return new Promise(res => {
    $('modal-box').innerHTML = html; $('modal').classList.add('show');
    $('modal-box').querySelectorAll('[data-v]').forEach(b => b.onclick = () => { sfx('click'); $('modal').classList.remove('show'); res(b.dataset.v); });
  });
}
const starRow = (n, max = 3, cls = 'bigstars') => `<div class="${cls}">${Array.from({ length: max }, (_, i) => `<span class="ico star ${i < n ? '' : 'dim'}"></span>`).join('')}</div>`;
const medal = b => `<div class="medal" style="background:${b.color}">${esc(b.mark)}</div>`;
async function showBadge(b) {
  if (!b) return; sfx('star'); confetti(60); speak('Kamu mendapat lencana ' + b.name);
  await modal(`<h2>Lencana baru!</h2><div class="badge">${medal(b)}<b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div><button class="btn big" data-v="ok">Asyik!</button>`);
}
function badgesHTML() {
  return `<h2>Koleksi Lencana</h2><p>${save.badges.length} dari ${BADGES.length} lencana terkumpul</p>
    <div class="badges">${BADGES.map(b => `<div class="badge ${save.badges.includes(b.id) ? '' : 'lock'}">${medal(b)}<b>${esc(b.name)}</b><small>${esc(b.desc)}</small></div>`).join('')}</div>
    <button class="btn" data-v="ok">Tutup</button>`;
}

// layar peta
const LOCK = '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M7 10V7a5 5 0 0 1 10 0v3h1a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1zm2 0h6V7a3 3 0 0 0-6 0z"/></svg>';
function renderMap() {
  const pts = [[13, 88], [37, 82], [63, 88], [87, 80], [80, 57], [50, 61], [20, 55], [18, 27], [48, 31], [80, 22]];
  const board = $('map-board');
  const svg = `<svg class="bg" viewBox="0 0 100 100" preserveAspectRatio="none">
    <rect width="100" height="100" fill="#2f95e8"/>
    <path d="M6 60 Q2 30 20 18 Q40 4 62 12 Q90 6 96 30 Q100 60 90 82 Q70 98 40 94 Q10 92 6 60Z" fill="#ecd49a"/>
    <path d="M10 60 Q8 34 24 22 Q42 10 62 16 Q86 12 92 32 Q95 58 86 78 Q68 92 42 89 Q14 88 10 60Z" fill="#6dbb4c"/>
    <path d="M8 8 q3 -2 6 0 M80 92 q3 -2 6 0 M70 6 q3 -2 6 0 M2 88 q3 -2 6 0" stroke="#fff" stroke-opacity=".6" stroke-width=".6" fill="none"/>
    <path d="M30 34 l6 -14 l6 14Z M38 36 l7 -16 l7 16Z" fill="#3f8a3a"/><path d="M42.5 24 l2.5 -4 l2.5 4Z" fill="#fff"/>
    ${[[14,52],[26,30],[30,80],[52,22],[56,50],[50,80],[74,48],[78,80],[70,24],[90,50]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.4" fill="#2e7d4f"/><rect x="${x-.4}" y="${y+1.8}" width=".8" height="2" fill="#7a5232"/>`).join('')}
    <path d="M60 60 q4 6 10 8" stroke="#3fa7d6" stroke-width="1.6" fill="none"/>
    <ellipse cx="10" cy="11" rx="8" ry="7" fill="#ecd49a"/><ellipse cx="10" cy="11" rx="6.6" ry="5.6" fill="#8fd16a"/>
    ${[[5.5,8,'#ff6f91'],[14.5,8.5,'#ffd23f'],[6,14.5,'#3fb0ee'],[14,14.5,'#c77dff']].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="1.1" fill="${c}"/>`).join('')}
    <path d="M17 15 Q22 19 24 22" stroke="#c9a46a" stroke-width="1" stroke-dasharray="1 1" fill="none"/>
    <rect x="86" y="60" width="2.2" height="9" fill="#fff"/><rect x="86" y="60" width="2.2" height="2.5" fill="#d63a2f"/><rect x="86" y="65" width="2.2" height="2.5" fill="#d63a2f"/>
    <path d="M${pts.map(p => p.join(' ')).join(' L')}" fill="none" stroke="#fff" stroke-width="1.2" stroke-dasharray="2 2"/>
  </svg>`;
  board.innerHTML = svg + LEVELS.map((L, i) => {
    const st = levelStars(L.id), lock = !unlocked(L.id), done = levelDone(L.id), next = !lock && !done;
    return `<button class="node ${lock ? 'locked' : ''} ${done ? 'done' : ''} ${next ? 'next' : ''}" data-l="${i}" style="left:${pts[i][0]}%;top:${pts[i][1]}%">
      <span class="disc" style="background:${lock ? '' : '#fff'}">${lock ? LOCK : L.id}</span>
      <span class="lbl">${esc(L.short)}</span><span class="chip"><span class="ico star"></span>${st}/${maxStars(L.id)}</span></button>`;
  }).join('') + (() => {
    const T = TAMAN, st = levelStars(T.id), done = levelDone(T.id), hot = save.hero === 'kio' && !done;
    return `<button class="node side ${done ? 'done' : ''} ${hot ? 'next' : ''}" data-l="${LEVELS.length}" style="left:10%;top:11%">
      <span class="disc">Aa</span><span class="lbl">${esc(T.short)}</span><span class="chip"><span class="ico star"></span>${st}/${maxStars(T.id)}</span></button>`;
  })() + (() => {
    const M = MUTIARA, st = levelStars(M.id), done = levelDone(M.id);
    return `<button class="node side ${done ? 'done' : ''}" data-l="${LEVELS.length + 1}" style="left:90%;top:11%">
      <span class="disc">🏠</span><span class="lbl">${esc(M.short)}</span><span class="chip"><span class="ico star"></span>${st}/${maxStars(M.id)}</span></button>`;
  })();
  board.querySelectorAll('.node').forEach(n => n.onclick = () => {
    const i = +n.dataset.l; sfx('click');
    if (!unlocked(ALL[i].id)) { speak('Selesaikan minimal tiga pos di level sebelumnya dulu, ya!'); n.animate([{ transform: 'translate(-50%,-50%) translateX(-6px)' }, { transform: 'translate(-50%,-50%) translateX(6px)' }, { transform: 'translate(-50%,-50%)' }], { duration: 300 }); return; }
    startLevel(i);
  });
  const diffName = { mudah: 'Mudah (kelas 1–2)', sedang: 'Sedang (kelas 3–4)', sulit: 'Sulit (kelas 5–6)' }[save.diff];
  $('map-coins').textContent = balance(save);
  $('map-foot').textContent = `Pemain: ${HEROES[save.hero].name} · Tingkat: ${diffName} · Total bintang: ${totalStars()} dari ${MAX_ALL}`;
}
function openMap() {
  mode = 'map'; stopSpeak(); $('hud').classList.remove('show'); $('btn-talk').classList.remove('show');
  renderMap(); show('map'); playMusic('menu');
}

async function startLevel(i) {
  show('loading'); $('load-msg').textContent = 'Memuat ' + ALL[i].name + '…'; mode = 'loading';
  await new Promise(r => setTimeout(r, 30));
  loadWorld(i); placeHeroes();
  if (!arrow) arrow = makeArrow(); scene.add(arrow); scene.add(marker);
  show(null); $('hud').classList.add('show'); mode = 'play'; updateHUD();
  playMusic(ALL[i].music);
  const L = ALL[i];
  hint(L.intro, 7000); speak(L.intro);
  if (huntOn()) setTimeout(() => { if (mode === 'play' && ALL[levelIdx] === L) { const s = 'Ada balon huruf tersembunyi di sini! Kumpulkan semuanya, lalu susun menjadi kata.'; hint('🎈 ' + s, 6000); speak(s); } }, 13500);
  if (isTouch) setTimeout(() => hint('Geser lingkaran kiri untuk berjalan. Usap layar untuk memutar kamera.', 5000), 7200);
  else setTimeout(() => hint('Jalan: W A S D / panah · Lari: Shift · Lompat: Spasi · Putar kamera: seret mouse', 6000), 7200);
}

// ---------------- dialog & misi ----------------
function dialog(name, lines) {
  return new Promise(res => {
    let i = 0; $('dialog').classList.add('show'); $('dlg-name').textContent = name;
    const showLine = () => { $('dlg-text').textContent = lines[i]; speak(lines[i]); sfx('talk'); $('dlg-next').textContent = i === lines.length - 1 ? 'Mulai misi!' : 'Lanjut'; };
    $('dlg-say').onclick = () => speak(lines[i]);
    $('dlg-next').onclick = () => { sfx('click'); i++; if (i >= lines.length) { $('dialog').classList.remove('show'); res(); } else showLine(); };
    showLine();
  });
}
let cine = null;
async function startPost(post) {
  if (mode !== 'play') return;
  mode = 'busy'; keys.clear(); player.speed = 0; $('btn-talk').classList.remove('show'); arrow.visible = false;
  clearTimeout(hintTimer); $('hint').classList.remove('show'); stopSpeak();
  hero.update(0, 0);
  // hadapkan pemain & NPC
  const a = Math.atan2(post.x - player.pos.x, post.z - player.pos.z); player.yaw = a; hero.root.rotation.y = a;
  post.npc.root.rotation.y = a + Math.PI;
  const d = post.data;
  await dialog(post.npc.opts.name, d.say);
  // misi
  $('m-title').textContent = d.title; $('m-sub').textContent = `Pos ${d.n} · ${d.subject}`;
  $('mission').classList.add('show');
  const ctx = new Ctx($('m-body'), save.diff, heroOpts(heroKey)); ctx.post = d;
  const closed = new Promise(r => { $('m-close').onclick = () => { sfx('click'); r(null); }; });
  const stars = await Promise.race([runMission(d.mission, ctx), closed]);
  ctx.dispose(); stopSpeak();
  $('mission').classList.remove('show'); $('m-body').innerHTML = '';
  if (stars) await finishPost(post, stars);
  if (mode === 'busy') mode = 'play';
  if (!stars) hint('Tidak apa-apa. Kamu bisa mencoba lagi kapan saja!', 3500);
}
async function startHunt() {
  const L = ALL[levelIdx]; if (!huntReady()) return;
  if (mode !== 'play') { setTimeout(startHunt, 1500); return; }
  mode = 'busy'; keys.clear(); player.speed = 0; $('btn-talk').classList.remove('show'); arrow.visible = false;
  clearTimeout(hintTimer); $('hint').classList.remove('show'); stopSpeak();
  if (riding) getOff();
  $('m-title').textContent = 'Berburu Huruf'; $('m-sub').textContent = 'Susun huruf yang kamu temukan';
  $('mission').classList.add('show');
  const ctx = new Ctx($('m-body'), save.diff, heroOpts(heroKey)); ctx.post = L.hunt;
  const closed = new Promise(r => { $('m-close').onclick = () => { sfx('click'); r(null); }; });
  const stars = await Promise.race([runMission('hburu', ctx), closed]);
  ctx.dispose(); stopSpeak();
  $('mission').classList.remove('show'); $('m-body').innerHTML = '';
  if (stars) {
    (save.huntDone ||= []).push(L.id); persist(); updateHUD();
    hero.cheer(2.5); buddy.cheer(2.5); sfx('win'); confetti(70);
    const w = L.hunt.word;
    await modal(`<h2>Kata ditemukan!</h2><div class="hpic">${L.hunt.pic}</div><p class="hword">${esc(w)} · ${esc(w.toLowerCase())}</p><p>+3 koin untuk Lemari Gaya</p><button class="btn big" data-v="ok">Asyik!</button>`);
    if (LEVELS.every(l => save.huntDone.includes(l.id))) { const b = award('huruf'); if (b) await showBadge(b); }
  }
  if (mode === 'busy') mode = 'play';
  if (!stars) hint('Balon hurufnya sudah terkumpul. Tekan tombol "Susun huruf" kalau mau mencoba lagi.', 4500);
}
async function finishPost(post, stars) {
  const L = ALL[levelIdx], key = L.id + '-' + post.data.n;
  const was = save.stars[key] || 0, wasDone = levelDone(L.id), nextL = LEVELS[levelIdx + 1], wasOpen = nextL && unlocked(nextL.id);
  save.stars[key] = Math.max(was, stars); persist(); refreshPost(post); updateHUD();
  hero.cheer(2.5); buddy.cheer(2.5); sfx('star'); confetti(70);
  speak(post.data.win);
  const msg = stars === 3 ? 'Sempurna!' : stars === 2 ? 'Bagus sekali!' : 'Berhasil!';
  await modal(`<h2>${msg}</h2>${starRow(stars)}<p><b>${esc(post.npc.opts.name)}:</b> “${esc(post.data.win)}”</p>
    ${stars < 3 ? '<p style="font-size:15px">Main lagi di pos ini kapan saja untuk mengejar 3 bintang.</p>' : ''}<button class="btn big" data-v="ok">Lanjut petualangan</button>`);
  if (levelStars(L.id) === maxStars(L.id)) { const b = award('sempurna'); if (b) await showBadge(b); }
  if (!wasDone && levelDone(L.id)) await finishLevel();
  else if (nextL && !wasOpen && unlocked(nextL.id)) {
    sfx('win'); speak(`Hore! Level ${nextL.name} sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.`);
    await modal(`<h2>Level baru terbuka!</h2><p><b>${esc(nextL.name)}</b> sudah bisa dimainkan.<br>Kamu boleh lanjut ke sana, atau selesaikan dulu ${L.posts.length - postsDone(L.id)} pos lagi di sini.</p>
      <div class="ctrls"><button class="btn big" data-v="stay">Lanjut di sini</button><button class="btn ghost" data-v="go">Ke ${esc(nextL.short)}</button></div>`).then(v => { if (v === 'go') startLevel(levelIdx + 1); });
  }
}
async function finishLevel() {
  const L = ALL[levelIdx];
  if (L.id === MUTIARA.id) {
    speak('Hebat! Kamu sudah menyelesaikan semua pos di Komplek Mutiara Asri.');
    const v = await modal(`<h2>Mutiara Asri selesai!</h2>${starRow(levelStars(L.id), maxStars(L.id), 'bigstars small9')}
      <p>Semua teman di komplek sudah kamu bantu. Main lagi kapan saja untuk jalan-jalan keliling komplek!</p>
      <div class="ctrls"><button class="btn ghost" data-v="stay">Jalan-jalan lagi</button><button class="btn big" data-v="map">Ke peta</button></div>`);
    if (v === 'map') openMap(); return;
  }
  if (L.side) {
    const b = award('baca'); if (b) await showBadge(b);
    speak('Hebat! Kamu sudah menyelesaikan semua pos di Taman Huruf. Kamu pintar membaca!');
    const v = await modal(`<h2>Taman Huruf selesai!</h2>${starRow(levelStars(L.id), maxStars(L.id), 'bigstars small9')}
      <p>Kamu pintar membaca! Main lagi kapan saja untuk mengejar semua bintang.</p>
      <div class="ctrls"><button class="btn ghost" data-v="stay">Main di taman</button><button class="btn big" data-v="map">Ke peta</button></div>`);
    if (v === 'map') openMap(); return;
  }
  const b = award('L' + L.id);
  if (L.id === 4) { await ceremony(); }
  if (b) await showBadge(b);
  if (LEVELS.every(l => levelDone(l.id))) { const j = award('juara'); if (j) { await showBadge(j); await certificate(); } }
  const next = LEVELS[levelIdx + 1];
  const v = await modal(`<h2>${esc(L.name)} selesai!</h2>${starRow(levelStars(L.id), maxStars(L.id), 'bigstars small9')}
    <p>${next ? `Level berikutnya terbuka: <b>${esc(next.name)}</b>` : 'Kamu sudah menamatkan semua level. Hebat!'}</p>
    <div class="ctrls">${next ? '<button class="btn big" data-v="next">Lanjut ke level berikutnya</button>' : ''}<button class="btn ghost" data-v="stay">Jelajahi dulu</button><button class="btn ghost" data-v="map">Ke peta</button></div>`);
  if (v === 'next') startLevel(levelIdx + 1); else if (v === 'map') openMap();
}
// upacara penaikan bendera di level 4
async function ceremony() {
  const flag = world.bigFlag; if (!flag) return;
  mode = 'busy'; $('hud').classList.remove('show');
  const top = flag.position.y, bottom = 1.4;
  flag.position.y = bottom;
  player.pos.set(-1.2, 0, 6); bud.pos.set(1.2, 0, 6);
  hero.root.position.copy(player.pos); buddy.root.position.copy(bud.pos);
  hero.root.rotation.y = buddy.root.rotation.y = Math.PI;
  hint('Upacara penaikan bendera Merah Putih. Hormat, grak!', 8000); speak('Upacara penaikan bendera Merah Putih. Hormat, grak!');
  playMusic('merdeka');
  let t = 0;
  await new Promise(res => {
    cine = (dt) => {
      t += dt; const k = Math.min(1, t / 9);
      flag.position.y = bottom + (top - bottom) * k;
      // hormat: lengan kanan ke dahi
      for (const c of [hero, buddy]) { const arm = c.arms[0]; arm.rotation.set(-0.3, 0, -2.1); c.elbows[0].rotation.x = -1.9; }
      camera.position.set(Math.sin(t * 0.15) * 2.5, 1.6 + k * 1.2, 13.5); camera.lookAt(0, 2.2 + k * 3.6, -2);
      if (k >= 1 && t > 10) { cine = null; res(); }
    };
  });
  hero.cheer(3); buddy.cheer(3); confetti(140); sfx('win');
  $('hud').classList.add('show');
}
async function certificate() {
  const now = new Date(); const tgl = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const diffName = { mudah: 'Mudah', sedang: 'Sedang', sulit: 'Sulit' }[save.diff];
  speak('Selamat! Kamu resmi menjadi Petualang Cilik Indonesia!');
  await modal(`<div class="cert"><h3>Sertifikat Petualang Cilik</h3><p>Diberikan kepada</p><div class="nm">${esc(HEROES[save.hero].name)}</div>
    <p>yang telah menamatkan Petualangan Kaka El &amp; Kio<br>tingkat <b>${diffName}</b> dengan <b>${totalStars()}</b> bintang.</p>${starRow(3)}<p style="font-size:15px">${esc(tgl)}</p></div>
    <button class="btn big" data-v="ok">Merdeka!</button>`);
}

// ---------------- tombol layar ----------------
$('btn-start').onclick = () => { initAudio(); sfx('click'); playMusic('menu'); openSelect(); };
$('btn-badges-title').onclick = () => { initAudio(); sfx('click'); modal(badgesHTML()); };
$('btn-badges').onclick = () => { sfx('click'); modal(badgesHTML()); };
$('btn-change').onclick = () => { sfx('click'); openSelect(); };
function openSelect() {
  mode = 'select'; if (world?.root && levelIdx !== 0) { loadWorld(0); }
  for (const k in heroes) scene.add(heroes[k].root);
  show('select');
  const sel = $('select'); sel.dataset.sel = settings.last || '';
  sel.querySelectorAll('.sel-card').forEach(c => { const p = loadProfile(c.dataset.char); c.querySelector('.pst').textContent = starsOf(p) ? `★ ${starsOf(p)} bintang` : 'Belum mulai'; });
  const sync = () => {
    sel.querySelectorAll('.sel-card').forEach(c => c.classList.toggle('on', c.dataset.char === sel.dataset.sel));
    sel.querySelectorAll('.diff').forEach(c => c.classList.toggle('on', c.dataset.diff === sel.dataset.diff));
    $('btn-go').disabled = !(sel.dataset.sel && sel.dataset.diff);
  };
  sel.dataset.diff = settings.last ? (loadProfile(settings.last).diff || '') : '';
  sel.querySelectorAll('.sel-card').forEach(c => c.onclick = () => { sel.dataset.sel = c.dataset.char; sel.dataset.diff = loadProfile(c.dataset.char).diff || ''; heroes[c.dataset.char].cheer(1.6); sfx('click'); speak(c.dataset.char === 'el' ? 'Aku Kaka El! Ayo bertualang!' : 'Aku Kio! Ayo kita pergi!'); sync(); });
  sel.querySelectorAll('.diff').forEach(c => c.onclick = () => { sel.dataset.diff = c.dataset.diff; sfx('click'); sync(); });
  sync();
}
$('btn-go').onclick = () => {
  const sel = $('select'); save = loadProfile(sel.dataset.sel); save.diff = sel.dataset.diff; settings.last = save.hero; heroKey = save.hero; persist(); makeHeroes(); sfx('ok'); openMap();
};

// ---------------- Lemari Gaya ----------------
let lmTab = 'shirt', lmT = 0;
function openLemari() {
  mode = 'lemari'; lmT = 0; stopSpeak();
  if (world?.root && levelIdx !== 0) loadWorld(0);
  for (const k in heroes) if (heroes[k].root.parent) heroes[k].root.parent.remove(heroes[k].root);
  scene.add(heroes[save.hero].root);
  show('lemari'); renderLemari();
  speak('Selamat datang di Lemari Gaya! Pilih baju, topi, atau tas yang kamu suka.');
}
function renderLemari() {
  save.look = { ...DEFAULT_LOOK, ...(save.look || {}) }; save.owned ||= [];
  const bal = balance(save); $('lm-coins').textContent = bal;
  $('lm-tabs').innerHTML = SLOTS.map(t => `<button data-t="${t.id}" class="${t.id === lmTab ? 'on' : ''}">${t.name}</button>`).join('');
  $('lm-tabs').querySelectorAll('button').forEach(b => b.onclick = () => { sfx('click'); lmTab = b.dataset.t; renderLemari(); });
  const base = HEROES[save.hero];
  $('lm-grid').innerHTML = ITEMS.filter(i => i.slot === lmTab).map(i => {
    const on = save.look[i.slot] === i.id, own = !i.price || save.owned.includes(i.id);
    const sw = (i.sw || baseSwatch(base, i.slot)).map(c => `<i style="background:${c}"></i>`).join('');
    const tag = on ? 'Dipakai' : own ? 'Pakai' : `<span class="ico coin"></span>${i.price}`;
    return `<button class="lm-item ${on ? 'on' : ''} ${own ? 'own' : ''} ${!own && bal < i.price ? 'poor' : ''}" data-id="${i.id}"><span class="sw">${sw}</span><b>${esc(i.name)}</b><span class="tag">${tag}</span></button>`;
  }).join('');
  $('lm-grid').querySelectorAll('.lm-item').forEach(b => b.onclick = () => lemariPick(item(b.dataset.id)));
}
function lemariPick(it) {
  const own = !it.price || save.owned.includes(it.id);
  if (save.look[it.slot] === it.id) { sfx('click'); return; }
  if (!own) {
    const bal = balance(save);
    if (bal < it.price) { sfx('bad'); const need = it.price - bal; speak(`Koinmu kurang ${need}. Kumpulkan koin dan bintang lagi, ya!`); toast(`Koin kurang ${need} lagi`); return; }
    save.spent = (save.spent || 0) + it.price; save.owned.push(it.id); sfx('star'); confetti(40);
    speak(`Hore! ${it.name} sudah jadi milikmu.`);
  } else { sfx('ok'); }
  save.look[it.slot] = it.id; persist();
  makeHeroes(); heroes[save.hero].cheer(1.6); renderLemari();
}
function updateLemari(dt) {
  lmT += dt;
  const h = heroes[save.hero], base = new THREE.Vector3(0, 0, 19);
  h.root.position.copy(base); h.root.rotation.y = Math.sin(lmT * 0.6) * 0.55;
  const portrait = innerWidth < innerHeight;
  if (portrait) { camera.position.set(base.x, 1.05, base.z + 3.9); camera.lookAt(base.x, -0.2, base.z); }
  else { camera.position.set(base.x + 0.85, 0.95, base.z + 2.9); camera.lookAt(base.x + 0.85, 0.66, base.z); }
  h.update(dt, 0);
  sunL.position.set(20, 30, 24); sunL.target.position.copy(base);
}
$('btn-lemari').onclick = () => { sfx('click'); openLemari(); };
$('lm-close').onclick = () => { sfx('click'); openMap(); };
$('btn-map').onclick = () => { sfx('click'); openMap(); };
$('btn-sound').onclick = () => { initAudio(); setMusic(!isMusic()); settings.music = isMusic(); persist(); updateHUD(); };
$('btn-voice').onclick = () => { setVoice(!isVoice()); settings.voice = isVoice(); persist(); updateHUD(); if (isVoice()) speak('Narasi menyala'); };

if (/debug/.test(location.search)) window.__g = { get world() { return world; }, player, camera, cam, startPost, startLevel, get save() { return save; }, finishLevel, finishPost, get mode() { return mode; }, openLemari, persist };
// ---------------- mulai ----------------
function boot() {
  makeHeroes();
  loadWorld(0);
  for (const k in heroes) scene.add(heroes[k].root);
  mode = 'title'; show('title');
  frame();
}
document.fonts?.ready?.then(boot) ?? boot();
