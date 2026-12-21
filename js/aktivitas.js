// Aktivitas bebas di dalam level: main pianika (perkemahan) dan lempar bola basket (kapal pesiar).
// Dipanggil dari main.js dengan api = { THREE, act, player, hero, buddy, cam, camera, diff, sfx, speak, noteOn, confetti, setCine, save, persist }.

const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

// ---------------- PIANIKA ----------------
// tuts putih G3..E5 (13 tuts), angka not: titik bawah = oktaf rendah, titik atas = oktaf tinggi
const WHITE = [
  ['5', -1, 'sol', 196.0], ['6', -1, 'la', 220.0], ['7', -1, 'si', 246.94],
  ['1', 0, 'do', 261.63], ['2', 0, 're', 293.66], ['3', 0, 'mi', 329.63], ['4', 0, 'fa', 349.23], ['5', 0, 'sol', 392.0], ['6', 0, 'la', 440.0], ['7', 0, 'si', 493.88],
  ['1', 1, 'do', 523.25], ['2', 1, 're', 587.33], ['3', 1, 'mi', 659.25],
];
// tuts hitam: [di antara tuts putih i dan i+1, frekuensi]
const BLACK = [[0, 207.65], [1, 233.08], [3, 277.18], [4, 311.13], [6, 369.99], [7, 415.3], [8, 466.16], [10, 554.37], [11, 622.25]];
const angka = i => WHITE[i][0] + (WHITE[i][1] < 0 ? '\u0323' : WHITE[i][1] > 0 ? '\u0307' : '');
// lagu: indeks tuts putih, -1 = jeda baris
const n = s => s.split(' ').map(t => t === '|' ? -1 : ({ '5.': 0, '6.': 1, '7.': 2, '1': 3, '2': 4, '3': 5, '4': 6, '5': 7, '6': 8, '7': 9, "1'": 10, "2'": 11, "3'": 12 })[t]);
const SONGS = [
  { name: 'Tangga Nada', notes: n("1 2 3 4 5 6 7 1' | 1' 7 6 5 4 3 2 1") },
  { name: 'Bintang Kelap-Kelip', notes: n('1 1 5 5 6 6 5 | 4 4 3 3 2 2 1 | 5 5 4 4 3 3 2 | 5 5 4 4 3 3 2 | 1 1 5 5 6 6 5 | 4 4 3 3 2 2 1') },
  { name: 'Lagu Gembira', notes: n('3 3 4 5 5 4 3 2 | 1 1 2 3 3 2 2 | 3 3 4 5 5 4 3 2 | 1 1 2 3 2 1 1') },
  { name: 'Selamat Ulang Tahun', notes: n('5. 5. 6. 5. 1 7. | 5. 5. 6. 5. 2 1 | 5. 5. 5 3 1 7. 6. | 4 4 3 1 2 1') },
];
const KEYMAP = ['KeyQ', 'KeyW', 'KeyE', 'KeyR', 'KeyT', 'KeyY', 'KeyU', 'KeyI', 'KeyO', 'KeyP', 'BracketLeft', 'BracketRight', 'Backslash'];

export function playPianika(api) {
  const { act, player, hero, buddy, cam, sfx, speak, noteOn, confetti } = api;
  player.yaw = act.face; hero.root.rotation.y = act.face; cam.yaw = act.face; cam.pitch = 0.62; cam.dist = 4.6;
  const ov = el('div', 'act-panel pianika');
  ov.innerHTML = `<div class="act-top"><b>🎹 Pianika</b><span class="act-msg">Tekan tuts untuk bermain. Pilih lagu supaya ada petunjuk tuts kuning.</span><button class="btn act-close">Selesai</button></div>
    <div class="pk-songs"><button class="chip on" data-s="-1">Main Bebas</button>${SONGS.map((s, i) => `<button class="chip" data-s="${i}">${s.name}</button>`).join('')}</div>
    <div class="pk-score"></div><div class="pk-keys"></div>`;
  document.body.appendChild(ov); document.body.classList.add('acting');
  const msg = ov.querySelector('.act-msg'), scoreEl = ov.querySelector('.pk-score'), kb = ov.querySelector('.pk-keys');
  const wk = WHITE.map((w, i) => { const k = el('div', 'pk-w', `<b>${angka(i)}</b><small>${w[2]}</small>`); k.dataset.i = i; kb.appendChild(k); return k; });
  BLACK.forEach(([i, f]) => { const k = el('div', 'pk-b'); k.style.left = `calc(8px + (100% - 16px) * ${((i + 1) - 0.3) / WHITE.length})`; k.style.width = `calc((100% - 16px) * ${0.6 / WHITE.length})`; k.dataset.f = f; kb.appendChild(k); });
  let song = -1, pos = 0, done = false;
  const renderScore = () => {
    if (song < 0) { scoreEl.innerHTML = ''; wk.forEach(k => k.classList.remove('next')); return; }
    const S = SONGS[song].notes; let html = '', j = 0;
    S.forEach((x, idx) => { if (x < 0) { html += '<span class="bar">|</span>'; return; } html += `<span class="${idx < pos ? 'ok' : idx === pos ? 'cur' : ''}">${angka(x)}</span>`; j++; });
    scoreEl.innerHTML = html;
    wk.forEach(k => k.classList.toggle('next', +k.dataset.i === S[pos]));
  };
  const skipBars = () => { const S = SONGS[song].notes; while (S[pos] === -1) pos++; };
  ov.querySelectorAll('.chip').forEach(b => b.onclick = () => {
    sfx('click'); ov.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c === b));
    song = +b.dataset.s; pos = 0;
    msg.textContent = song < 0 ? 'Main bebas! Coba buat lagumu sendiri.' : `Lagu "${SONGS[song].name}". Tekan tuts yang berwarna kuning.`;
    renderScore();
  });
  let cheerT = 0;
  const played = i => {
    if (Math.random() < 0.15 && cheerT <= 0) { hero.cheer(0.6); cheerT = 1; }
    if (song < 0) return;
    const S = SONGS[song].notes;
    if (i !== S[pos]) return;
    pos++; skipBars();
    if (pos >= S.length) {
      const nm = SONGS[song].name; song = -1; pos = 0;
      ov.querySelectorAll('.chip').forEach(c => c.classList.toggle('on', c.dataset.s === '-1'));
      msg.textContent = `Hebat! Kamu selesai memainkan "${nm}". Pilih lagu lain atau main bebas.`;
      setTimeout(() => { sfx('star'); hero.cheer(2); buddy.cheer(2); confetti(50); }, 350);
      speak('Hebat! Lagunya merdu sekali!');
    }
    renderScore();
  };
  // tuts: tekan = bunyi, lepas = berhenti (bisa beberapa jari sekaligus)
  const held = new Map();
  const press = (key, f, i, id) => { if (held.has(id)) return; key.classList.add('down'); held.set(id, { key, off: noteOn(f) }); if (i != null) played(i); };
  const release = id => { const h = held.get(id); if (!h) return; h.off(); h.key.classList.remove('down'); held.delete(id); };
  kb.addEventListener('pointerdown', e => {
    const k = e.target.closest('.pk-w,.pk-b'); if (!k) return; e.preventDefault();
    if (k.classList.contains('pk-w')) press(k, WHITE[+k.dataset.i][3], +k.dataset.i, e.pointerId); else press(k, +k.dataset.f, null, e.pointerId);
  });
  const up = e => release(e.pointerId);
  kb.addEventListener('pointerup', up); kb.addEventListener('pointercancel', up); kb.addEventListener('pointerleave', up);
  const kd = e => { const i = KEYMAP.indexOf(e.code); if (i >= 0 && !e.repeat) { e.preventDefault(); press(wk[i], WHITE[i][3], i, e.code); } if (e.code === 'Escape') close(); };
  const ku = e => release(e.code);
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  let close;
  const finished = new Promise(r => { close = () => { if (done) return; done = true; sfx('click'); [...held.keys()].forEach(release); removeEventListener('keydown', kd); removeEventListener('keyup', ku); ov.remove(); document.body.classList.remove('acting'); r(); }; });
  ov.querySelector('.act-close').onclick = close;
  const tick = setInterval(() => { cheerT -= 0.25; }, 250);
  return finished.then(() => clearInterval(tick));
}

// ---------------- BASKET ----------------
const SPOTS = [[0, 5], [-3.2, 4.6], [3.2, 4.6], [0, 6.8], [-4.4, 3], [4.4, 3]]; // posisi lempar relatif terhadap ring (dx, jarak ke depan)
export function playBasket(api) {
  const { THREE, act, player, hero, buddy, sfx, speak, confetti, setCine, diff } = api;
  const { hoop, ball, net, rest } = act;
  const ZONE = { mudah: 0.17, sedang: 0.12, sulit: 0.08 }[diff] || 0.12, SPEED = { mudah: 2.0, sedang: 2.6, sulit: 3.2 }[diff] || 2.6;
  const ov = el('div', 'act-panel basket');
  ov.innerHTML = `<div class="act-top"><b>🏀 Basket</b><span class="act-msg">Tekan Lempar saat jarum ada di hijau!</span><button class="btn act-close">Selesai</button></div>
    <div class="bk-row"><div class="bk-score">Masuk <b class="bk-in">0</b> · Lempar <b class="bk-n">0</b></div>
    <div class="bk-meter"><div class="bk-zone"></div><div class="bk-needle"></div></div>
    <button class="btn big bk-throw">🏀 Lempar!</button></div>`;
  document.body.appendChild(ov); document.body.classList.add('acting');
  const msg = ov.querySelector('.act-msg'), needle = ov.querySelector('.bk-needle'), zone = ov.querySelector('.bk-zone'), btn = ov.querySelector('.bk-throw');
  const IDEAL = 0.62;
  zone.style.left = (IDEAL - ZONE) * 100 + '%'; zone.style.width = ZONE * 200 + '%';
  let spot = 0, made = 0, tries = 0, streak = 0, state = 'aim', t = 0, power = 0, fly = null, done = false, netT = 0;
  const hand = new THREE.Vector3(), tmp = new THREE.Vector3(), camPos = new THREE.Vector3(), camLook = new THREE.Vector3();
  const sc = hero.root.scale.x;
  // pemain pindah ke titik lempar, menghadap ring
  const goSpot = () => {
    const [dx, dz] = SPOTS[spot % SPOTS.length];
    player.pos.set(hoop.x + dx, player.pos.y, hoop.z + dz); player.yaw = Math.atan2(hoop.x - player.pos.x, hoop.z - player.pos.z);
    hero.root.position.copy(player.pos); hero.root.rotation.y = player.yaw;
    buddy.root.position.set(player.pos.x + Math.cos(player.yaw) * 1.6 + Math.sin(player.yaw) * -0.8, player.pos.y, player.pos.z - Math.sin(player.yaw) * 1.6 + Math.cos(player.yaw) * -0.8);
    buddy.root.rotation.y = player.yaw;
  };
  const handPos = () => hand.set(player.pos.x + Math.sin(player.yaw) * 0.42, player.pos.y + 1.15 * sc, player.pos.z + Math.cos(player.yaw) * 0.42);
  goSpot(); handPos(); ball.position.copy(hand);
  camPos.set(player.pos.x - Math.sin(player.yaw) * 4.2, player.pos.y + 2.6, player.pos.z - Math.cos(player.yaw) * 4.2);
  setCine(dt => {
    t += dt;
    const want = tmp.set(player.pos.x - Math.sin(player.yaw) * 4.2 + Math.cos(player.yaw) * 1.2, player.pos.y + 2.6, player.pos.z - Math.cos(player.yaw) * 4.2 - Math.sin(player.yaw) * 1.2);
    camPos.lerp(want, Math.min(1, dt * 3)); api.camera.position.copy(camPos);
    camLook.set((player.pos.x + hoop.x) / 2, 2.2, (player.pos.z + hoop.z) / 2); api.camera.lookAt(camLook);
    if (state === 'aim') {
      power = (1 - Math.cos(t * SPEED)) / 2; needle.style.left = power * 100 + '%';
      handPos(); ball.position.lerp(hand, Math.min(1, dt * 10)); ball.position.y += Math.sin(t * 9) * 0.004;
    } else if (state === 'fly') {
      fly.k += dt / fly.T; const k = Math.min(1, fly.k);
      ball.position.lerpVectors(fly.a, fly.b, k); ball.position.y += fly.h * 4 * k * (1 - k);
      ball.rotation.x -= dt * 8;
      if (k >= 1) {
        state = 'fall';
        if (fly.ok) { fly.v = new THREE.Vector3(0, -2.5, 0); netT = 0.5; scored(); }
        else { // memantul dari ring / papan
          const u = tmp.set(fly.b.x - fly.a.x, 0, fly.b.z - fly.a.z).normalize();
          fly.v = new THREE.Vector3(-u.x * 2.2 + (Math.random() - 0.5) * 2.5, 1.8, -u.z * 2.2 + (Math.random() - 0.5) * 1.5); sfx('click'); missed(fly.err);
        }
        fly.t = 0;
      }
    } else if (state === 'fall') {
      fly.t += dt; fly.v.y -= 9.8 * dt; ball.position.addScaledVector(fly.v, dt); ball.rotation.x -= dt * 5;
      if (ball.position.y < 0.24) { ball.position.y = 0.24; fly.v.y = Math.abs(fly.v.y) * 0.55; fly.v.x *= 0.8; fly.v.z *= 0.8; if (fly.v.y > 1) sfx('step'); }
      if (fly.t > 1.5) { state = 'back'; fly.t = 0; }
    } else if (state === 'back') {
      handPos(); ball.position.lerp(hand, Math.min(1, dt * 4)); fly.t += dt;
      if (fly.t > 0.7) { state = 'aim'; t = Math.random() * 3; btn.disabled = false; }
    }
    if (netT > 0) { netT -= dt; net.scale.set(1, 1 + Math.sin(netT * 30) * 0.25 * netT * 2, 1); } else net.scale.set(1, 1, 1);
  });
  const upd = () => { ov.querySelector('.bk-in').textContent = made; ov.querySelector('.bk-n').textContent = tries; };
  const scored = () => {
    made++; streak++; upd(); sfx('coin'); hero.cheer(1.5); buddy.cheer(1.5);
    msg.textContent = streak >= 3 ? `Masuk ${streak} kali berturut-turut! Hebat!` : 'Masuk! 🏀 Pindah ke tempat lain, ya.';
    if (streak === 3 || made === 10) { confetti(50); sfx('win'); }
    if (made === 5) speak('Hebat! Kamu jago main basket!');
    spot++; setTimeout(() => { if (!done && state !== 'fly') goSpot(); }, 1500);
  };
  const missed = err => { streak = 0; msg.textContent = err < 0 ? 'Kurang kuat! Tunggu jarum sampai ke hijau.' : 'Terlalu kuat! Lempar sedikit lebih cepat.'; };
  const throwBall = () => {
    if (state !== 'aim' || done) return;
    state = 'fly'; btn.disabled = true; tries++; upd(); sfx('jump'); hero.cheer(0.5);
    const err = power - IDEAL, ok = Math.abs(err) <= ZONE;
    const a = ball.position.clone(), b = hoop.clone(); b.y += 0.05;
    if (!ok) { const u = tmp.set(hoop.x - a.x, 0, hoop.z - a.z).normalize(); const off = Math.max(-1.4, Math.min(0.38, err * 2.4)); b.x += u.x * off; b.z += u.z * off; b.y += err > 0 ? 0.35 : -0.05; }
    const d = Math.hypot(b.x - a.x, b.z - a.z);
    fly = { a, b, ok, err, k: 0, T: 0.7 + d * 0.045, h: 1.3 + d * 0.12 };
  };
  btn.onclick = throwBall;
  const kd = e => { if (e.code === 'Space' || e.code === 'KeyE' || e.code === 'Enter') { e.preventDefault(); throwBall(); } if (e.code === 'Escape') close(); };
  addEventListener('keydown', kd);
  let close;
  const finished = new Promise(r => { close = () => { if (done) return; done = true; sfx('click'); removeEventListener('keydown', kd); ov.remove(); document.body.classList.remove('acting'); setCine(null); ball.position.copy(rest); net.scale.set(1, 1, 1); r({ made, tries }); }; });
  ov.querySelector('.act-close').onclick = close;
  return finished;
}

// ---------------- KOPDES (Koperasi Desa): belanja pakai koin ----------------
const BARANG = [
  { id: 'beras', ico: '🍚', name: 'Beras', price: 3, info: 'Beras dimasak menjadi nasi.' },
  { id: 'telur', ico: '🥚', name: 'Telur', price: 2, info: 'Telur membuat badan kuat.' },
  { id: 'minyak', ico: '🛢️', name: 'Minyak Goreng', price: 2, info: 'Minyak goreng untuk menggoreng tempe dan tahu.' },
  { id: 'gula', ico: '🍬', name: 'Gula', price: 2, info: 'Gula membuat teh menjadi manis.' },
  { id: 'garam', ico: '🧂', name: 'Garam', price: 1, info: 'Garam membuat masakan terasa asin dan gurih.' },
  { id: 'susu', ico: '🥛', name: 'Susu', price: 2, info: 'Susu baik untuk tulang dan gigi.' },
  { id: 'gas', ico: '🔥', name: 'Tabung Gas', price: 4, info: 'Gas dipakai untuk menyalakan kompor.' },
  { id: 'sabun', ico: '🧼', name: 'Sabun', price: 1, info: 'Cuci tangan pakai sabun supaya bersih.' },
  { id: 'buku', ico: '📒', name: 'Buku Tulis', price: 1, info: 'Buku tulis untuk belajar menulis.' },
  { id: 'pensil', ico: '✏️', name: 'Pensil', price: 1, info: 'Pensil untuk menulis dan menggambar.' },
  { id: 'pupuk', ico: '🌱', name: 'Pupuk', price: 3, info: 'Pupuk membuat padi di sawah tumbuh subur.' },
];
// barang dagangan lapak pasar (per jenis lapak)
const it = (id, ico, name, price, info) => ({ id, ico, name, price, info });
export const DAGANGAN = {
  sayur: [it('sawi', '🥬', 'Sawi', 1, 'Sayur hijau membuat badan sehat.'), it('wortel', '🥕', 'Wortel', 1, 'Wortel baik untuk mata.'), it('tomat', '🍅', 'Tomat', 1, 'Tomat bisa dibuat sambal atau jus.'), it('jagung', '🌽', 'Jagung', 2, 'Jagung enak direbus atau dibakar.'), it('timun', '🥒', 'Timun', 1, 'Timun segar untuk lalapan.'), it('terong', '🍆', 'Terong', 1, 'Terong enak dibuat balado.')],
  buah: [it('pisang', '🍌', 'Pisang', 2, 'Pisang memberi tenaga untuk bermain.'), it('jeruk', '🍊', 'Jeruk', 1, 'Jeruk banyak vitamin C.'), it('mangga', '🥭', 'Mangga', 2, 'Mangga manis dan harum.'), it('semangka', '🍉', 'Semangka', 3, 'Semangka banyak airnya, segar sekali.'), it('nanas', '🍍', 'Nanas', 2, 'Nanas rasanya manis dan asam.'), it('apel', '🍎', 'Apel', 2, 'Apel renyah dan manis.')],
  ikan: [it('kembung', '🐟', 'Ikan Kembung', 3, 'Ikan laut kaya protein.'), it('nila', '🐠', 'Ikan Nila', 3, 'Ikan nila hidup di kolam air tawar.'), it('udang', '🦐', 'Udang', 4, 'Udang berubah merah saat dimasak.'), it('cumi', '🦑', 'Cumi-cumi', 4, 'Cumi-cumi punya banyak tentakel.')],
  daging: [it('ayam', '🍗', 'Daging Ayam', 4, 'Daging ayam enak digoreng atau dibuat sup.'), it('sapi', '🥩', 'Daging Sapi', 4, 'Daging sapi bisa dibuat rendang.')],
  bumbu: [it('bawangputih', '🧄', 'Bawang Putih', 1, 'Bawang putih membuat masakan harum.'), it('bawangmerah', '🧅', 'Bawang Merah', 1, 'Bawang merah dipakai di banyak masakan.'), it('cabai', '🌶️', 'Cabai', 1, 'Cabai rasanya pedas!'), it('jahe', '🫚', 'Jahe', 1, 'Jahe membuat badan terasa hangat.')],
  sembako: [it('beras', '🍚', 'Beras', 3, 'Beras dimasak menjadi nasi.'), it('gula', '🍬', 'Gula', 2, 'Gula membuat teh menjadi manis.'), it('minyak', '🛢️', 'Minyak Goreng', 2, 'Minyak goreng untuk menggoreng tempe dan tahu.'), it('garam', '🧂', 'Garam', 1, 'Garam membuat masakan terasa gurih.')],
  telur: [it('telur', '🥚', 'Telur Ayam', 2, 'Telur membuat badan kuat.'), it('telurbebek', '🪺', 'Telur Bebek', 2, 'Telur bebek bisa dibuat telur asin.')],
  kue: [it('klepon', '🍡', 'Klepon', 1, 'Klepon berisi gula merah yang lumer.'), it('lapis', '🍰', 'Kue Lapis', 1, 'Kue lapis warnanya berlapis-lapis.'), it('puding', '🍮', 'Puding', 1, 'Puding lembut dan manis.'), it('donat', '🍩', 'Donat', 1, 'Donat bentuknya bulat berlubang.')],
  kain: [it('kaos', '👕', 'Kaos', 4, 'Kaos nyaman dipakai bermain.'), it('selendang', '🧣', 'Selendang', 3, 'Selendang dipakai untuk menari.'), it('topi', '🧢', 'Topi', 2, 'Topi melindungi kepala dari panas.')],
  gerabah: [it('kendi', '🏺', 'Kendi', 3, 'Kendi dari tanah liat untuk menyimpan air.'), it('pot', '🪴', 'Pot Bunga', 2, 'Pot untuk menanam bunga.'), it('cobek', '🥣', 'Cobek', 2, 'Cobek untuk mengulek sambal.')],
  bunga: [it('mawar', '🌹', 'Mawar', 1, 'Mawar merah harum sekali.'), it('matahari', '🌻', 'Bunga Matahari', 2, 'Bunga matahari menghadap ke arah matahari.'), it('melati', '🌼', 'Melati', 1, 'Melati adalah bunga nasional Indonesia.')],
  mainan: [it('layangan', '🪁', 'Layang-layang', 2, 'Layang-layang terbang tinggi ditiup angin.'), it('yoyo', '🪀', 'Yoyo', 1, 'Yoyo naik turun di talinya.'), it('bola', '⚽', 'Bola', 3, 'Ayo main bola bersama teman!'), it('balon', '🎈', 'Balon', 1, 'Balon berisi udara.')],
  tempe: [it('tempe', '🟫', 'Tempe', 1, 'Tempe dibuat dari kedelai.'), it('tahu', '⬜', 'Tahu', 1, 'Tahu juga dibuat dari kedelai.')],
};
const ICON = {}; for (const b of [...BARANG, ...Object.values(DAGANGAN).flat()]) ICON[b.id] ||= b.ico;
export function playKopdes(api) {
  return playToko(api, { title: '🛒 Kopdes', greet: 'Selamat datang di Koperasi Desa! Pilih barang, lalu bayar dengan koin.', items: BARANG, thanks: () => api.speak('Terima kasih sudah belanja di Kopdes!') });
}
export function playPasar(api) {
  const { act } = api;
  return playToko(api, { title: '🛍️ ' + act.name, greet: `Selamat datang di lapak ${act.name.toLowerCase()}! Mau beli apa?`, items: DAGANGAN[act.shop] || [], thanks: () => api.speak('Terima kasih, ayo belanja lagi di pasar!') });
}
function playToko(api, shop) {
  const { act, player, hero, buddy, cam, sfx, speak, confetti, save, persist, balance } = api;
  player.yaw = act.face; hero.root.rotation.y = act.face; cam.yaw = act.face; cam.pitch = 0.3; cam.dist = 5.5;
  save.belanja ||= {};
  const ov = el('div', 'act-panel kopdes');
  ov.innerHTML = `<div class="act-top"><b>${shop.title}</b><span class="act-msg">${shop.greet}</span><span class="kd-saldo pill"><span class="ico coin"></span><b></b></span><button class="btn act-close">Selesai</button></div>
    <div class="kd-items">${shop.items.map(b => `<button class="kd-item" data-id="${b.id}"><span class="kd-ico">${b.ico}</span><span class="kd-nm">${b.name}</span><span class="kd-pr"><span class="ico coin"></span>${b.price}</span></button>`).join('')}</div>
    <div class="kd-cart"><div class="kd-list"></div><div class="kd-sum"></div><button class="btn green kd-pay">Bayar</button></div>
    <div class="kd-bag"></div>`;
  document.body.appendChild(ov); document.body.classList.add('acting');
  const msg = ov.querySelector('.act-msg'), list = ov.querySelector('.kd-list'), sum = ov.querySelector('.kd-sum'), pay = ov.querySelector('.kd-pay'), bag = ov.querySelector('.kd-bag'), saldo = ov.querySelector('.kd-saldo b');
  const cart = [];
  const find = id => shop.items.find(b => b.id === id);
  const render = () => {
    const bal = balance(save), tot = cart.reduce((a, b) => a + b.price, 0);
    saldo.textContent = bal;
    list.innerHTML = cart.length ? cart.map((b, i) => `<button class="kd-c" data-i="${i}" title="Keluarkan">${b.ico}<small>${b.price}</small><i>×</i></button>`).join('') : '<span class="kd-empty">Keranjang masih kosong</span>';
    sum.innerHTML = cart.length ? `${cart.map(b => b.price).join(' + ')} = <b>${tot}</b> koin` : '';
    pay.disabled = !cart.length;
    const own = Object.entries(save.belanja).filter(([, n]) => n > 0);
    bag.innerHTML = own.length ? `<b>Tas belanjamu:</b> ${own.map(([id, n]) => `<span>${ICON[id] || ''}×${n}</span>`).join(' ')}` : '';
  };
  ov.querySelectorAll('.kd-item').forEach(btn => btn.onclick = () => {
    const b = find(btn.dataset.id);
    if (cart.length >= 8) { msg.textContent = 'Keranjang sudah penuh. Bayar dulu, ya.'; sfx('bad'); return; }
    cart.push(b); sfx('click'); msg.textContent = `${b.ico} ${b.name}: ${b.info}`; render();
  });
  list.addEventListener('click', e => { const c = e.target.closest('.kd-c'); if (!c) return; cart.splice(+c.dataset.i, 1); sfx('click'); render(); });
  pay.onclick = () => {
    const tot = cart.reduce((a, b) => a + b.price, 0), bal = balance(save);
    if (tot > bal) { sfx('bad'); msg.textContent = `Koinmu ${bal}, belanjaannya ${tot} koin. Koinnya kurang ${tot - bal}. Keluarkan barang atau kumpulkan koin lagi, ya!`; return; }
    save.spent = (save.spent || 0) + tot;
    for (const b of cart) save.belanja[b.id] = (save.belanja[b.id] || 0) + 1;
    persist();
    msg.textContent = `Terima kasih! Kamu membayar ${tot} koin. Sisa koinmu ${bal - tot}.`;
    cart.length = 0; render();
    sfx('coin'); setTimeout(() => sfx('star'), 200); hero.cheer(1.5); buddy.cheer(1.5); confetti(30);
    shop.thanks();
  };
  render();
  let close;
  const kd = e => { if (e.code === 'Escape') close(); };
  addEventListener('keydown', kd);
  const finished = new Promise(r => { close = () => { sfx('click'); removeEventListener('keydown', kd); ov.remove(); document.body.classList.remove('acting'); r(); }; });
  ov.querySelector('.act-close').onclick = close;
  return finished;
}

// ---------------- MASINIS: mengemudikan kereta ke stasiun ----------------
export function playMasinis(api) {
  const { THREE, act, hero, buddy, sfx, speak, noteOn, confetti, setCine, camera, diff, save, persist } = api;
  const train = act.train, Z = train.position.z, Y = train.position.y;
  const VMAX = 15, ACC = 1.7, BRAKE = 4.2, LIMIT = 30 / 3.6;
  const ov = el('div', 'act-panel masinis');
  ov.innerHTML = `<div class="act-top"><b>🚆 Masinis</b><span class="act-msg"></span><button class="btn act-close">Selesai</button></div>
    <div class="ms-row">
      <div class="ms-gauge"><div class="ms-speed"><b>0</b> km/jam</div><div class="ms-bar"><div class="ms-fill"></div><div class="ms-lim" title="Batas 30 km/jam"></div></div><div class="ms-dist"></div></div>
      <div class="ms-sig"><i class="red"></i><i class="green"></i></div>
      <button class="btn ms-horn">📯 Klakson</button>
      <button class="btn green ms-go">⏩ Maju</button>
      <button class="btn red ms-brake">🛑 Rem</button>
      <button class="btn ghost ms-cam" title="Ganti kamera">👁️</button>
    </div>
    <div class="ms-result"></div>`;
  document.body.appendChild(ov); document.body.classList.add('acting');
  const $ = s => ov.querySelector(s);
  const msg = $('.act-msg'), spEl = $('.ms-speed b'), fill = $('.ms-fill'), dist = $('.ms-dist'), sig = $('.ms-sig'), horn = $('.ms-horn'), go = $('.ms-go'), brk = $('.ms-brake'), res = $('.ms-result');
  $('.ms-lim').style.left = (30 / (VMAX * 3.6)) * 100 + '%';
  let x, v, honked, moving, done, over, warnedLimit, warnedNear, phase, view = 0, clack = 0, gas = false, rem = false;
  const say = (t, voice) => { msg.textContent = t; if (voice) speak(voice); };
  const reset = () => {
    x = act.startX; v = 0; honked = false; moving = false; done = false; over = false; warnedLimit = false; warnedNear = false; phase = 'horn';
    train.position.set(x, Y, Z); res.innerHTML = ''; res.classList.remove('show'); sig.classList.remove('go'); horn.classList.add('pulse');
    say('Kamu jadi masinis! Sebelum berangkat, bunyikan klakson dulu: tuut tuut!');
  };
  act.driving = true; hero.root.visible = false; buddy.root.visible = false;
  reset(); speak('Ayo jadi masinis! Bunyikan klakson dulu.');
  const toot = () => {
    if (done) return; sfx('click');
    const a = noteOn(311.1), b = noteOn(370); setTimeout(() => { a(); b(); }, 750);
    horn.classList.remove('pulse');
    if (phase === 'horn') { phase = 'drive'; honked = true; setTimeout(() => { if (phase !== 'drive') return; sig.classList.add('go'); say('Sinyal hijau! Tekan dan tahan tombol Maju untuk menjalankan kereta.'); go.classList.add('pulse'); }, 900); }
  };
  horn.onclick = toot;
  const hold = (btn, set) => {
    btn.addEventListener('pointerdown', e => { e.preventDefault(); set(true); btn.classList.add('down'); });
    for (const ev of ['pointerup', 'pointercancel', 'pointerleave']) btn.addEventListener(ev, () => { set(false); btn.classList.remove('down'); });
  };
  hold(go, b => { gas = b; if (b) go.classList.remove('pulse'); }); hold(brk, b => { rem = b; });
  $('.ms-cam').onclick = () => { view = (view + 1) % 2; sfx('click'); };
  const kd = e => {
    if (['KeyW', 'ArrowUp', 'ArrowRight'].includes(e.code)) { gas = true; e.preventDefault(); }
    else if (['KeyS', 'ArrowDown', 'ArrowLeft'].includes(e.code)) { rem = true; e.preventDefault(); }
    else if ((e.code === 'Space' || e.code === 'KeyH') && !e.repeat) { e.preventDefault(); toot(); }
    else if (e.code === 'KeyC' && !e.repeat) view = (view + 1) % 2;
    else if (e.code === 'Escape') close();
  };
  const ku = e => { if (['KeyW', 'ArrowUp', 'ArrowRight'].includes(e.code)) gas = false; if (['KeyS', 'ArrowDown', 'ArrowLeft'].includes(e.code)) rem = false; };
  addEventListener('keydown', kd); addEventListener('keyup', ku);
  const finish = () => {
    done = true; phase = 'end'; gas = rem = false;
    const err = x - act.stopX, a = Math.abs(err);
    let stars = a < 2 ? 3 : a < 5 ? 2 : 1;
    if (over && diff !== 'mudah') stars = Math.max(1, stars - 1);
    const how = a < 0.5 ? 'pas sekali di tanda STOP' : err < 0 ? `${a.toFixed(1)} meter sebelum tanda STOP` : `${a.toFixed(1)} meter lewat dari tanda STOP`;
    const best = (save.masinis || 0) < stars; if (best) { save.masinis = stars; persist(); }
    res.innerHTML = `<div class="ms-stars">${'⭐'.repeat(stars)}${'<span class="dim">⭐</span>'.repeat(3 - stars)}</div><p>Kereta berhenti ${how}.${over ? ' Tadi kereta terlalu cepat di dekat stasiun.' : ''} Penumpang turun dengan selamat!</p><button class="btn ms-again">Ulangi</button>`;
    res.classList.add('show'); $('.ms-again').onclick = () => { sfx('click'); reset(); };
    say(stars === 3 ? 'Hebat! Kamu masinis yang hebat!' : 'Kereta sudah berhenti. Coba lagi supaya lebih pas!');
    sfx(stars === 3 ? 'win' : 'star'); if (stars === 3) confetti(60);
    if (stars === 3) speak('Hebat! Kereta berhenti tepat di peron.');
  };
  const cp = new THREE.Vector3(), cl = new THREE.Vector3();
  setCine(dt => {
    if (phase === 'drive' && !done) {
      if (gas && honked) v = Math.min(VMAX, v + ACC * dt);
      if (rem) v = Math.max(0, v - BRAKE * dt);
      if (!gas && !rem) v = Math.max(0, v - 0.25 * dt);
      if (x > act.endX) { v = Math.max(0, v - 9 * dt); }
      x += v * dt; if (v > 0.1) moving = true;
      clack += v * dt; if (clack > 6.5) { clack = 0; if (v > 2) sfx('step'); }
      const toStop = act.stopX - x;
      if (x > act.limitX && v > LIMIT + 0.4 && !over) { over = true; say('Terlalu cepat! Di dekat stasiun batasnya 30 km/jam. Rem sedikit, ya.'); sfx('bad'); }
      else if (x > act.limitX - 25 && !warnedLimit && !over) { warnedLimit = true; say('Lihat rambu 30. Dekat stasiun, kereta harus pelan-pelan.'); }
      else if (toStop < 35 && !warnedNear && !over) { warnedNear = true; say('Siap-siap mengerem. Berhenti tepat di tanda STOP merah, ya!'); }
      if (moving && v === 0) {
        if (x > act.stopX - 8) finish();
        else say(`Kereta berhenti, tapi masih ${Math.round(toStop)} meter lagi ke tanda STOP. Maju pelan-pelan.`), moving = false;
      }
      train.position.x = x;
    }
    const kmh = Math.round(v * 3.6);
    spEl.textContent = kmh; fill.style.width = (v / VMAX) * 100 + '%'; fill.classList.toggle('fast', x > act.limitX && v > LIMIT + 0.4);
    const d = act.stopX - x; dist.textContent = d > 0.4 ? `Jarak ke STOP: ${Math.round(d)} m` : d > -0.4 ? 'Tepat di STOP!' : `Lewat ${Math.abs(d).toFixed(1)} m`;
    // kamera: dari kabin masinis, atau dari samping luar
    if (view === 0) { cp.set(x + 3.2, Y + 5.3, Z); cl.set(x + 34, Y + 1.6, Z); camera.position.copy(cp); camera.lookAt(cl); }
    else { cp.set(x - 17, Y + 8.5, Z - 3); cl.set(x + 8, Y + 1.5, Z); camera.position.lerp(cp, Math.min(1, dt * 4)); camera.lookAt(cl); }
  });
  let close;
  const finished = new Promise(r => { close = () => { sfx('click'); removeEventListener('keydown', kd); removeEventListener('keyup', ku); ov.remove(); document.body.classList.remove('acting'); setCine(null);
    hero.root.visible = true; buddy.root.visible = true; act.driving = false; train.position.x = act.stopX; act.release(); r(); }; });
  $('.act-close').onclick = close;
  return finished;
}
