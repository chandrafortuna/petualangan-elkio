// Mini game / misi untuk setiap pos. Semua berjalan di panel DOM di atas dunia 3D.
import { mathQ, quickMath, IPA, PKN, SEJARAH, KATA, PAHLAWAN, SANDI, FAKTA_SAMPAH, shuffle, take, pick, rnd } from './questions.js?v=202612210331';
import { sfx, speak } from './audio.js?v=202612210331';
import { BANK, PAIRS, URUT, WORDS, SIGNS, signSvg } from './bank.js?v=202612210331';
import { HURUF_MISSIONS } from './huruf.js?v=202612210331';

const SPK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const noEmo = s => s.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, '').trim();
export const starsFrom = (m) => m === 0 ? 3 : m <= 2 ? 2 : 1;

export class Ctx {
  constructor(body, diff, hero) { this.body = body; this.diff = diff; this.hero = hero; this.offs = []; this.alive = true; this.rafs = new Set(); }
  html(h) { this.body.innerHTML = h; return this.body; }
  $(s) { return this.body.querySelector(s); }
  listen(t, e, f, o) { t.addEventListener(e, f, o); this.offs.push(() => t.removeEventListener(e, f, o)); }
  loop(f) {
    let last = performance.now();
    const tick = (now) => {
      if (!this.alive) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      if (f(dt, now / 1000) !== false) { const id = requestAnimationFrame(tick); this.rafs.add(id); }
    };
    this.rafs.add(requestAnimationFrame(tick));
  }
  wait(ms) { return new Promise(r => setTimeout(() => r(this.alive), ms)); }
  dispose() { this.alive = false; this.offs.forEach(f => f()); this.rafs.forEach(id => cancelAnimationFrame(id)); }
}

function prog(n, cur, res) { return `<div class="prog">${Array.from({ length: n }, (_, i) => `<i class="${res[i] === true ? 'ok' : res[i] === false ? 'bad' : i === cur ? 'cur' : ''}"></i>`).join('')}</div>`; }

// Pertanyaan pilihan ganda. Mengembalikan true (benar pertama kali) / false
function askMC(ctx, host, q, header = '') {
  return new Promise(resolve => {
    const opts = shuffle([q.a, ...q.w.slice(0, 3)]);
    host.innerHTML = `${header}<div class="q">${q.vis ? `<span class="vis">${esc(q.vis)}</span>` : ''}${esc(q.q)}</div>
      <button class="ibtn say" title="Bacakan">${SPK}</button>
      <div class="opts">${opts.map(o => `<button class="opt">${esc(o)}</button>`).join('')}</div>`;
    // baca pertanyaan, jeda, lalu pilihan satu per satu
    const read = () => speak([q.q, 1100, 'Pilihannya:', 350, ...opts.flatMap((o, i) => i ? [450, o] : [o])]);
    host.querySelector('.say').onclick = read; read();
    let done = false, tries = 0;
    const second = ctx.diff === 'mudah'; // tingkat Mudah: boleh mencoba sekali lagi
    host.querySelectorAll('.opt').forEach(b => b.onclick = async () => {
      if (done || b.disabled) return;
      if (b.textContent === q.a) {
        done = true; b.classList.add('ok'); sfx('ok'); speak(tries ? 'Benar! Hebat, kamu tidak menyerah.' : 'Benar!');
        if (tries && q.why) { const f = document.createElement('p'); f.className = 'fact'; f.textContent = q.why; host.append(f); await ctx.wait(2200); }
        else await ctx.wait(900);
        return resolve(tries === 0);
      }
      tries++; b.classList.add('bad'); b.disabled = true; sfx('bad');
      if (second && tries === 1) { speak('Belum tepat. Coba sekali lagi!'); return; }
      done = true;
      host.querySelectorAll('.opt').forEach(x => { if (x.textContent === q.a) x.classList.add('ok'); });
      const box = document.createElement('div'); box.className = 'fact why';
      box.innerHTML = `<b>Jawaban yang benar: ${esc(q.a)}</b>${q.why ? `<span>${esc(q.why)}</span>` : ''}`;
      const nx = document.createElement('button'); nx.className = 'btn green'; nx.textContent = 'Mengerti!';
      host.append(box, nx); nx.focus();
      speak('Jawaban yang benar: ' + q.a + '. ' + (q.why || ''));
      nx.onclick = () => { sfx('click'); resolve(false); };
    });
  });
}

async function quiz(ctx, qs) {
  const res = []; let m = 0;
  for (let i = 0; i < qs.length; i++) {
    if (!ctx.alive) return null;
    const ok = await askMC(ctx, ctx.body, qs[i], prog(qs.length, i, res));
    res.push(ok); if (!ok) m++;
  }
  return starsFrom(m);
}

// ---------- gambar anak 2D (untuk mini game kanvas) ----------
export function drawKid(g, x, y, s, hero, o = {}) {
  g.save(); g.translate(x, y); g.scale(s, s);
  if (o.rot) g.rotate(o.rot);
  const skin = hero.skin, shirt = hero.shirt;
  if (!o.noLegs) { g.fillStyle = hero.pants; g.fillRect(-11, -30, 9, 22); g.fillRect(2, -30, 9, 22); g.fillStyle = skin; g.fillRect(-10, -12, 7, 10); g.fillRect(3, -12, 7, 10); g.fillStyle = '#333'; g.fillRect(-12, -3, 10, 4); g.fillRect(2, -3, 10, 4); }
  if (o.sack) { g.fillStyle = '#c9a46a'; g.beginPath(); g.roundRect(-18, -46, 36, 46, 8); g.fill(); g.strokeStyle = '#8a6a3f'; g.lineWidth = 2; g.stroke(); }
  g.fillStyle = shirt; g.beginPath(); g.roundRect(-14, -62, 28, 34, 8); g.fill();
  g.fillStyle = skin;
  if (o.armsUp) { g.fillRect(-20, -86, 7, 28); g.fillRect(13, -86, 7, 28); }
  else if (!o.noArms) { g.fillRect(-20, -58, 7, 24); g.fillRect(13, -58, 7, 24); }
  g.beginPath(); g.arc(0, -78, 17, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#1a120d'; g.beginPath(); g.arc(0, -82, 17, Math.PI, 0); g.fill();
  g.fillStyle = '#fff'; g.beginPath(); g.arc(-6, -78, 4, 0, 7); g.arc(6, -78, 4, 0, 7); g.fill();
  g.fillStyle = '#2a1a10'; g.beginPath(); g.arc(-6 + (o.look || 0), -78, 2.2, 0, 7); g.arc(6 + (o.look || 0), -78, 2.2, 0, 7); g.fill();
  g.strokeStyle = '#7a2f25'; g.lineWidth = 2; g.beginPath();
  if (o.mouthOpen) { g.fillStyle = '#7a2f25'; g.ellipse(0, -68, 5, 4, 0, 0, 7); g.fill(); } else { g.arc(0, -71, 5, 0.2, Math.PI - 0.2); g.stroke(); }
  if (hero.hat === 'caping') { g.fillStyle = '#d9b46a'; g.beginPath(); g.moveTo(-30, -88); g.lineTo(0, -112); g.lineTo(30, -88); g.closePath(); g.fill(); g.strokeStyle = '#a5803e'; g.stroke(); }
  else { g.fillStyle = hero.hatColor || '#8f8456'; g.beginPath(); g.ellipse(0, -90, 28, 5, 0, 0, 7); g.fill(); g.beginPath(); g.roundRect(-15, -106, 30, 17, 6); g.fill(); g.fillStyle = '#4a3a22'; g.fillRect(-15, -94, 30, 4); }
  g.restore();
}

// ---------- terbilang (untuk dibacakan) ----------
function terbilang(n) {
  const S = ['', 'satu', 'dua', 'tiga', 'empat', 'lima', 'enam', 'tujuh', 'delapan', 'sembilan', 'sepuluh', 'sebelas'];
  if (n < 12) return S[n];
  if (n < 20) return S[n - 10] + ' belas';
  if (n < 100) return S[Math.floor(n / 10)] + ' puluh ' + S[n % 10];
  if (n < 200) return 'seratus ' + terbilang(n - 100);
  if (n < 1000) return S[Math.floor(n / 100)] + ' ratus ' + terbilang(n % 100);
  if (n < 2000) return 'seribu ' + terbilang(n - 1000);
  if (n < 1e6) return terbilang(Math.floor(n / 1000)) + ' ribu ' + terbilang(n % 1000);
  return String(n);
}
const rp = n => 'Rp' + n.toLocaleString('id-ID');
const rpSay = n => terbilang(n).replace(/\s+/g, ' ').trim() + ' rupiah';

// ---------- kuis dari bank soal (pos 4–5 & level baru) ----------
const kuis = ctx => quiz(ctx, take(BANK[ctx.post.bank][ctx.diff], 5));

// ---------- pasang: cocokkan kiri dengan kanan ----------
function pasang(ctx) {
  return new Promise(resolve => {
    const n = { mudah: 4, sedang: 5, sulit: 6 }[ctx.diff];
    const pairs = take(PAIRS[ctx.post.pairs], n);
    const L = shuffle(pairs.map((p, i) => ({ i, t: p[0] }))), R = shuffle(pairs.map((p, i) => ({ i, t: p[1] })));
    const info = ctx.post.info || 'Pilih satu kartu di kiri, lalu pasangannya di kanan.';
    ctx.html(`<p class="info">${esc(info)}</p>
      <div class="pair-wrap"><div class="pair-col">${L.map(c => c.t[0] === '#' ? `<button class="pcard l sign" data-i="${c.i}" data-say="${esc(SIGNS[c.t.slice(1)].say)}">${signSvg(c.t.slice(1))}</button>` : `<button class="pcard l" data-i="${c.i}">${esc(c.t)}</button>`).join('')}</div>
      <div class="pair-col">${R.map(c => `<button class="pcard r" data-i="${c.i}">${esc(c.t)}</button>`).join('')}</div></div>
      <p class="info" id="pi">Pasangan benar: 0 / ${n}</p>`);
    speak(info);
    let sel = null, done = 0, m = 0, lock = false;
    const ls = [...ctx.body.querySelectorAll('.pcard.l')], rs = [...ctx.body.querySelectorAll('.pcard.r')];
    ls.forEach(b => b.onclick = () => { if (lock || b.classList.contains('match')) return; ls.forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; sfx('click'); speak(b.dataset.say || noEmo(b.textContent)); });
    rs.forEach(b => b.onclick = async () => {
      if (lock || b.classList.contains('match')) return;
      if (!sel) { b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); speak('Pilih dulu kartu di sebelah kiri.'); return; }
      if (sel.dataset.i === b.dataset.i) {
        sel.classList.remove('sel'); sel.classList.add('match'); b.classList.add('match'); sfx('ok');
        speak((sel.dataset.say ? 'Artinya' : noEmo(sel.textContent)) + ', ' + b.textContent); sel = null; done++;
        ctx.$('#pi').textContent = `Pasangan benar: ${done} / ${n}`;
        if (done === n) { lock = true; await ctx.wait(1400); resolve(starsFrom(m)); }
      } else {
        m++; sfx('bad'); lock = true; b.classList.add('bad'); sel.classList.add('bad');
        await ctx.wait(600); b.classList.remove('bad'); sel?.classList.remove('bad'); lock = false;
      }
    });
  });
}

// ---------- urut: susun langkah sesuai urutan ----------
async function urut(ctx) {
  const list = URUT[ctx.post.urut];
  const rounds = take(list, ctx.diff === 'sulit' ? Math.min(3, list.length) : 2);
  let m = 0;
  for (let r = 0; r < rounds.length; r++) {
    let steps = rounds[r].s.slice();
    if (ctx.diff === 'mudah' && steps.length > 4) steps = [steps[0], steps[1], steps[steps.length - 2], steps[steps.length - 1]];
    const bank = shuffle(steps.map((t, i) => ({ t, i })));
    m += await new Promise(resolve => {
      let next = 0, mis = 0;
      ctx.html(`${prog(rounds.length, r, Array(r).fill(true))}<div class="q">${esc(rounds[r].t)}</div>
        <p class="info">Ketuk langkah-langkahnya mulai dari yang pertama.</p>
        <ol class="urut-done"></ol><div class="urut-bank">${bank.map(b => `<button class="ucard" data-i="${b.i}">${esc(b.t)}</button>`).join('')}</div>
        <button class="ibtn say">${SPK}</button>`);
      const read = () => speak([rounds[r].t, 700, 'Ketuk langkah pertama.']);
      ctx.$('.say').onclick = read; read();
      const ol = ctx.$('.urut-done');
      ctx.body.querySelectorAll('.ucard').forEach(b => b.onclick = async () => {
        if (+b.dataset.i === next) {
          sfx('ok'); b.remove(); const li = document.createElement('li'); li.textContent = steps[next]; ol.append(li); speak(steps[next]); next++;
          if (next === steps.length) { await ctx.wait(1300); resolve(mis); }
        } else { mis++; sfx('bad'); b.classList.add('shake'); setTimeout(() => b.classList.remove('shake'), 400); speak('Belum. Langkah mana yang lebih dulu?'); }
      });
    });
    if (!ctx.alive) return null;
  }
  return starsFrom(m);
}

// ---------- belanja: bayar dengan uang pas ----------
const GOODS = [['🍅', 'tomat'], ['🥕', 'wortel'], ['🍌', 'pisang'], ['🥚', 'telur'], ['🍎', 'apel'], ['🧅', 'bawang'], ['🌶️', 'cabai'], ['🐟', 'ikan'], ['🍞', 'roti'], ['🥬', 'sayur bayam'], ['🍊', 'jeruk'], ['🥭', 'mangga']];
async function belanja(ctx) {
  const D = ctx.diff, N = 4; let m = 0;
  const money = { mudah: [1000, 2000, 5000], sedang: [500, 1000, 2000, 5000, 10000], sulit: [500, 1000, 2000, 5000, 10000, 20000, 50000] }[D];
  const items = take(GOODS, N * 2);
  for (let r = 0; r < N; r++) {
    let price, label, say;
    if (D === 'mudah') { price = rnd(2, 9) * 1000; label = `${items[r][0]} 1 ${items[r][1]}`; say = `Harga ${items[r][1]} ${rpSay(price)}.`; }
    else if (D === 'sedang') { price = rnd(3, 39) * 500; label = `${items[r][0]} ${items[r][1]}`; say = `Harga ${items[r][1]} ${rpSay(price)}.`; }
    else {
      const a = rnd(3, 40) * 500, b = rnd(2, 30) * 500; price = a + b;
      label = `${items[r][0]} ${items[r][1]} ${rp(a)}<br>${items[r + N][0]} ${items[r + N][1]} ${rp(b)}`;
      say = `${items[r][1]} ${rpSay(a)}, dan ${items[r + N][1]} ${rpSay(b)}. Berapa yang harus dibayar?`;
    }
    m += await new Promise(resolve => {
      const tray = []; let mis = 0;
      ctx.html(`${prog(N, r, Array(r).fill(true))}
        <div class="shop"><div class="shop-item">${label}${D === 'sulit' ? '' : `<div class="price">${rp(price)}</div>`}</div>
        <p class="info">${D === 'sulit' ? 'Jumlahkan harganya, lalu bayar dengan uang pas.' : 'Bayar dengan uang pas. Ketuk uang di bawah.'}</p>
        <div class="tray" id="tray"></div><div class="total">Uangmu: <b id="tot">Rp0</b></div>
        <div class="wallet">${money.map(v => `<button class="money ${v < 1000 || (v === 1000 && D !== 'mudah') ? 'coin' : 'note'} m${v}" data-v="${v}">${v >= 1000 ? v / 1000 + 'rb' : v}</button>`).join('')}</div>
        <div class="ctrls"><button class="btn small ghost" id="clr">Ulangi</button><button class="btn green" id="pay">Bayar</button><button class="ibtn say">${SPK}</button></div></div>`);
      const read = () => speak(say); ctx.$('.say').onclick = read; read();
      const render = () => {
        ctx.$('#tray').innerHTML = tray.map((v, i) => `<button class="money ${v < 1000 || (v === 1000 && D !== 'mudah') ? 'coin' : 'note'} m${v}" data-k="${i}">${v >= 1000 ? v / 1000 + 'rb' : v}</button>`).join('');
        ctx.$('#tot').textContent = rp(tray.reduce((a, b) => a + b, 0));
        ctx.$('#tray').querySelectorAll('.money').forEach(b => b.onclick = () => { tray.splice(+b.dataset.k, 1); sfx('click'); render(); });
      };
      ctx.body.querySelectorAll('.wallet .money').forEach(b => b.onclick = () => { if (tray.length < 14) { tray.push(+b.dataset.v); sfx('coin'); render(); } });
      ctx.$('#clr').onclick = () => { tray.length = 0; sfx('click'); render(); };
      ctx.$('#pay').onclick = async () => {
        const tot = tray.reduce((a, b) => a + b, 0);
        if (tot === price) { sfx('ok'); speak('Uangnya pas. Terima kasih!'); ctx.$('.shop-item').classList.add('paid'); await ctx.wait(1300); resolve(mis); return; }
        mis++; sfx('bad');
        const msg = tot < price ? `Uangnya kurang ${rp(price - tot)}.` : `Uangnya lebih ${rp(tot - price)}. Coba uang pas, ya.`;
        const say2 = tot < price ? `Uangnya kurang ${rpSay(price - tot)}.` : `Uangnya lebih ${rpSay(tot - price)}. Coba uang pas, ya.`;
        let f = ctx.$('.fact'); if (!f) { f = document.createElement('p'); f.className = 'fact'; ctx.$('.shop').append(f); }
        f.textContent = D === 'sulit' && mis >= 2 ? `${msg} Total belanja: ${rp(price)}.` : msg; speak(say2);
      };
    });
    if (!ctx.alive) return null;
  }
  return starsFrom(m);
}

// ---------- jam: membaca jam dinding ----------
function clockImg(h, mi) {
  const c = document.createElement('canvas'); c.width = c.height = 240; const g = c.getContext('2d');
  g.translate(120, 120);
  g.fillStyle = '#fff'; g.strokeStyle = '#17324d'; g.lineWidth = 10; g.beginPath(); g.arc(0, 0, 110, 0, 7); g.fill(); g.stroke();
  g.fillStyle = '#17324d'; g.font = 'bold 26px "Baloo 2", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle';
  for (let k = 1; k <= 12; k++) { const a = k / 12 * Math.PI * 2; g.fillText(k, Math.sin(a) * 84, -Math.cos(a) * 84); }
  for (let k = 0; k < 60; k++) { const a = k / 60 * Math.PI * 2, r0 = k % 5 ? 100 : 96; g.lineWidth = k % 5 ? 2 : 4; g.beginPath(); g.moveTo(Math.sin(a) * r0, -Math.cos(a) * r0); g.lineTo(Math.sin(a) * 104, -Math.cos(a) * 104); g.stroke(); }
  const hand = (a, len, w, col) => { g.strokeStyle = col; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.sin(a) * len, -Math.cos(a) * len); g.stroke(); };
  hand(((h % 12) + mi / 60) / 12 * Math.PI * 2, 52, 9, '#e63b2e');
  hand(mi / 60 * Math.PI * 2, 80, 6, '#2e86c1');
  g.fillStyle = '#17324d'; g.beginPath(); g.arc(0, 0, 8, 0, 7); g.fill();
  return c.toDataURL();
}
const hhmm = (h, mi) => `${String(h).padStart(2, '0')}.${String(mi).padStart(2, '0')}`;
function jamQ(diff) {
  const h = rnd(1, 12);
  const sayH = (hh, mm) => mm === 0 ? `pukul ${hh} tepat` : mm === 30 ? `pukul ${hh} lewat 30 menit, atau setengah ${hh % 12 + 1}` : `pukul ${hh} lewat ${mm} menit`;
  if (diff === 'mudah') {
    const w = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].filter(x => x !== h)).slice(0, 3);
    return { img: clockImg(h, 0), q: 'Kereta berangkat pukul berapa?', a: `Pukul ${h}`, w: w.map(x => `Pukul ${x}`), why: `Jarum pendek (merah) menunjuk angka ${h} dan jarum panjang (biru) di angka 12, jadi ${sayH(h, 0)}.` };
  }
  if (diff === 'sedang') {
    const mi = pick([0, 15, 30, 45]);
    const a = hhmm(h, mi), w = new Set();
    while (w.size < 3) { const hh = pick([h, h % 12 + 1, (h + 10) % 12 + 1]), mm = pick([0, 15, 30, 45]); const s = hhmm(hh, mm); if (s !== a) w.add(s); }
    return { img: clockImg(h, mi), q: 'Jam stasiun menunjukkan pukul berapa?', a, w: [...w], why: `Jarum panjang di angka ${mi === 0 ? 12 : mi / 5} artinya ${mi} menit. Jarum pendek lewat sedikit dari angka ${h}. Jadi ${sayH(h, mi)}.` };
  }
  if (Math.random() < 0.5) {
    const mi = rnd(1, 11) * 5, a = hhmm(h, mi), w = new Set();
    while (w.size < 3) { const s = hhmm(pick([h, h % 12 + 1]), (mi + pick([5, 10, 15, 25, 30, 50])) % 60); if (s !== a) w.add(s); }
    return { img: clockImg(h, mi), q: 'Jam stasiun menunjukkan pukul berapa?', a, w: [...w], why: `Jarum panjang di angka ${mi / 5}, dan ${mi / 5} × 5 = ${mi} menit. Jarum pendek di antara ${h} dan ${h % 12 + 1}, jadi pukul ${a}.` };
  }
  const sh = rnd(6, 14), sm = pick([0, 15, 30, 45]), dh = rnd(1, 3), dm = pick([0, 15, 30, 45]);
  const tot = sh * 60 + sm + dh * 60 + dm, eh = Math.floor(tot / 60), em = tot % 60;
  const a = hhmm(eh, em);
  const w = [hhmm(eh - 1, em), hhmm(eh, (em + 30) % 60), hhmm(eh + 1, em)].filter(x => x !== a);
  return { img: clockImg(sh, sm), q: `Kereta berangkat pukul ${hhmm(sh, sm)} (lihat jam). Perjalanan ${dh} jam${dm ? ` ${dm} menit` : ''}. Kereta tiba pukul…`, a, w, why: `${hhmm(sh, sm)} ditambah ${dh} jam menjadi ${hhmm(sh + dh, sm)}${dm ? `, lalu ditambah ${dm} menit menjadi ${a}` : ''}.` };
}
async function jam(ctx) {
  const res = []; let m = 0;
  for (let i = 0; i < 5; i++) {
    const q = jamQ(ctx.diff);
    const ok = await askMC(ctx, ctx.body, q, prog(5, i, res) + `<img class="clock" src="${q.img}" alt="jam">`);
    if (!ctx.alive) return null;
    res.push(ok); if (!ok) m++;
  }
  return starsFrom(m);
}

// ---------- tangkap: tangkap jawaban yang jatuh ----------
function tangkap(ctx) {
  return new Promise(resolve => {
    const item = ctx.post.item || '🐟', need = 5;
    ctx.html(`<p class="info">${esc(ctx.post.info || 'Geser keranjang untuk menangkap jawaban yang benar!')}</p>
      <div class="q" id="tq"></div><canvas width="360" height="400" class="mg tcv"></canvas>
      <div class="ctrls"><button class="btn small" id="tl">◀</button><span class="info" id="tn">0 / ${need}</span><button class="btn small" id="tr">▶</button></div>`);
    const cv = ctx.$('canvas'), g = cv.getContext('2d');
    let bx = 180, dir = 0, q = null, falls = [], got = 0, m = 0, shake = 0, done = false, flash = 0;
    const newQ = () => {
      q = quickMath(ctx.diff); ctx.$('#tq').textContent = q.q.replace('…', '?');
      speak(q.q.replace('…', 'berapa').replace('×', 'kali').replace('÷', 'dibagi').replace('−', 'kurang'));
      const vals = shuffle([q.a, ...q.w.slice(0, 2)]); const xs = shuffle([60, 180, 300]);
      falls = vals.map((v, k) => ({ v, x: xs[k], y: -30 - k * 55, ok: v === q.a }));
    };
    newQ();
    if (window.__g) window.__tk = { get falls() { return falls; }, set bx(v) { bx = v; } };
    const move = e => { const r = cv.getBoundingClientRect(); bx = Math.max(40, Math.min(320, (e.clientX - r.left) / r.width * 360)); };
    ctx.listen(cv, 'pointerdown', e => { move(e); cv.setPointerCapture(e.pointerId); });
    ctx.listen(cv, 'pointermove', e => { if (e.buttons || e.pointerType === 'mouse') move(e); });
    const hold = (el, d) => { ctx.listen(el, 'pointerdown', () => dir = d); for (const ev of ['pointerup', 'pointerleave', 'pointercancel']) ctx.listen(el, ev, () => { if (dir === d) dir = 0; }); };
    hold(ctx.$('#tl'), -1); hold(ctx.$('#tr'), 1);
    ctx.listen(window, 'keydown', e => { if (e.code === 'ArrowLeft') dir = -1; if (e.code === 'ArrowRight') dir = 1; });
    ctx.listen(window, 'keyup', e => { if (e.code === 'ArrowLeft' || e.code === 'ArrowRight') dir = 0; });
    const speed = { mudah: 78, sedang: 92, sulit: 108 }[ctx.diff];
    ctx.loop((dt, t) => {
      bx = Math.max(40, Math.min(320, bx + dir * 300 * dt));
      const sky = g.createLinearGradient(0, 0, 0, 400); sky.addColorStop(0, ctx.post.sky || '#9fd8ff'); sky.addColorStop(1, ctx.post.sky2 || '#e9f7ff');
      g.fillStyle = sky; g.fillRect(0, 0, 360, 400);
      g.fillStyle = ctx.post.ground || '#86c95a'; g.fillRect(0, 370, 360, 30);
      if (!done) for (const f of falls) {
        f.y += speed * dt;
        if (f.y > 330 && f.y < 370 && Math.abs(f.x - bx) < 46) {
          f.y = 999;
          if (f.ok) { got++; sfx('ok'); flash = 0.4; ctx.$('#tn').textContent = `${got} / ${need}`; if (got >= need) { done = true; sfx('win'); speak('Hebat! Semua tertangkap.'); setTimeout(() => resolve(starsFrom(m)), 1300); } else setTimeout(() => ctx.alive && !done && newQ(), 350); }
          else { m++; sfx('bad'); shake = 0.4; speak('Ups, bukan itu. ' + (q.why || '')); }
        }
      }
      const cf = falls.find(f => f.ok); if (!done && cf && cf.y > 400 && cf.y < 990) falls.forEach((f, k) => f.y = -30 - k * 55);
      g.textAlign = 'center'; g.textBaseline = 'middle';
      for (const f of falls) { if (f.y > 420) continue; g.font = '44px sans-serif'; g.fillText(item, f.x, f.y); g.fillStyle = '#fff'; g.strokeStyle = '#17324d'; g.lineWidth = 3; g.beginPath(); g.roundRect(f.x - 30, f.y + 20, 60, 30, 10); g.fill(); g.stroke(); g.fillStyle = '#17324d'; g.font = 'bold 22px "Baloo 2", sans-serif'; g.fillText(f.v, f.x, f.y + 36); }
      const sx = shake > 0 ? Math.sin(t * 60) * 6 : 0; shake -= dt; flash -= dt;
      g.fillStyle = flash > 0 ? '#3cb44b' : '#a0703f'; g.beginPath(); g.moveTo(bx - 44 + sx, 338); g.lineTo(bx + 44 + sx, 338); g.lineTo(bx + 34 + sx, 372); g.lineTo(bx - 34 + sx, 372); g.closePath(); g.fill();
      g.strokeStyle = '#6b4226'; g.lineWidth = 3; for (let k = -30; k <= 30; k += 12) { g.beginPath(); g.moveTo(bx + k + sx, 340); g.lineTo(bx + k * 0.8 + sx, 370); g.stroke(); }
      drawKid(g, bx + sx, 336, 0.42, ctx.hero, { armsUp: true });
    });
  });
}

// ---------- tarik tambang: jawab cepat untuk menarik tali ----------
function tambang(ctx) {
  return new Promise(async resolve => {
    const WIN = 4; let pos = 0, show = 0, m = 0;
    ctx.html(`<div style="display:flex;gap:14px;flex-wrap:wrap;justify-content:center;width:100%">
      <canvas width="360" height="200" class="mg" style="max-width:100%"></canvas>
      <div id="qh" style="flex:1 1 300px;display:flex;flex-direction:column;align-items:center;gap:10px"></div></div>`);
    const cv = ctx.$('canvas'), g = cv.getContext('2d'), qh = ctx.$('#qh');
    const foe = { skin: '#b67a4c', shirt: '#2e86c1', pants: '#1f3b5c', hat: 'rimba', hatColor: '#2e86c1' };
    ctx.loop((dt, t) => {
      show += (pos - show) * Math.min(1, dt * 4);
      const off = -show * 26;
      g.fillStyle = '#bfe6ff'; g.fillRect(0, 0, 360, 200); g.fillStyle = '#7cc45a'; g.fillRect(0, 150, 360, 50);
      g.fillStyle = '#c9a46a'; g.fillRect(178, 150, 4, 50);
      g.strokeStyle = '#a8814b'; g.lineWidth = 6; g.beginPath(); g.moveTo(20 + off, 142); g.lineTo(340 + off, 142); g.stroke();
      g.fillStyle = '#e63b2e'; g.fillRect(176 + off, 134, 8, 22);
      const lean = Math.sin(t * 8) * 0.05;
      for (let k = 0; k < 2; k++) drawKid(g, 70 - k * 34 + off, 170, 0.55, ctx.hero, { rot: -0.25 + lean, noArms: true });
      for (let k = 0; k < 2; k++) drawKid(g, 290 + k * 34 + off, 170, 0.55, foe, { rot: 0.25 - lean, noArms: true });
      g.fillStyle = '#17324d'; g.font = 'bold 18px "Baloo 2", sans-serif'; g.textAlign = 'center'; g.fillText('Tim Kita', 60, 24); g.fillText('Tim Lawan', 300, 24);
    });
    const res = [];
    while (pos > -WIN) {
      if (!ctx.alive) return;
      const ok = await askMC(ctx, qh, quickMath(ctx.diff), `<p class="info">Jawab benar untuk menarik tali! (${-pos >= 0 ? -pos : 0}/${WIN})</p>`);
      if (ok) { pos--; sfx('hop'); } else { m++; if (ctx.diff !== 'mudah') pos = Math.min(pos + 1, 2); sfx('bad'); }
      res.push(ok); await ctx.wait(300);
    }
    sfx('win'); speak('Tarik! Tim kita menang!');
    qh.innerHTML = '<div class="q">Tim kita menang tarik tambang! 🎉</div>';
    await ctx.wait(1800);
    resolve(starsFrom(m));
  });
}

// =====================================================================
const MISSIONS = {
  panen: ctx => quiz(ctx, Array.from({ length: 5 }, () => mathQ(ctx.diff))),
  ipa: ctx => quiz(ctx, take(IPA[ctx.diff], 5)),
  pkn: ctx => quiz(ctx, take(PKN[ctx.diff], 5)),
  kata, puzzle, sungai, labirin, sandi, memori, karung, kerupuk, pinang,
  kuis, pasang, urut, belanja, jam, tangkap, tambang,
  ...HURUF_MISSIONS,
};
export function runMission(type, ctx) { return MISSIONS[type](ctx); }

// ---------- tebak susunan (dipakai kata & sandi) ----------
function arrange(ctx, { header, pieces, answer, bank, words = false, read }) {
  return new Promise(resolve => {
    let mistakes = 0;
    ctx.html(`${header}<div class="slots">${answer.map(() => '<div class="slot"></div>').join('')}</div>
      <div class="tiles">${bank.map((p, i) => `<button class="tile" data-i="${i}">${esc(p)}</button>`).join('')}</div>
      <div class="ctrls"><button class="btn small ghost" id="clr">Hapus</button>${read ? `<button class="ibtn say">${SPK}</button>` : ''}</div>`);
    const slots = [...ctx.body.querySelectorAll('.slot')], tiles = [...ctx.body.querySelectorAll('.tile')];
    const filled = new Array(answer.length).fill(null);
    if (read) { ctx.$('.say').onclick = read; read(); }
    const render = () => slots.forEach((s, i) => { s.textContent = filled[i] !== null ? bank[filled[i]] : ''; s.classList.toggle('fill', filled[i] !== null); });
    const check = async () => {
      if (filled.some(f => f === null)) return;
      const got = filled.map(i => bank[i]);
      if (got.join('|') === answer.join('|')) { sfx('ok'); slots.forEach(s => s.style.background = '#d9f7dc'); speak('Benar! ' + answer.join(words ? ' ' : '')); await ctx.wait(1300); resolve(mistakes); }
      else { sfx('bad'); mistakes++; ctx.$('.slots').classList.add('shake'); await ctx.wait(500); ctx.$('.slots').classList.remove('shake'); filled.fill(null); tiles.forEach(t => t.classList.remove('used')); render(); }
    };
    tiles.forEach(t => t.onclick = () => { const k = filled.indexOf(null); if (k < 0) return; filled[k] = +t.dataset.i; t.classList.add('used'); sfx('click'); render(); check(); });
    slots.forEach((s, i) => s.onclick = () => { if (filled[i] === null) return; tiles[filled[i]].classList.remove('used'); filled[i] = null; render(); });
    ctx.$('#clr').onclick = () => { filled.fill(null); tiles.forEach(t => t.classList.remove('used')); render(); };
  });
}

async function kata(ctx) {
  let m = 0;
  if (ctx.diff === 'sulit') {
    const list = take(KATA.sulit, 3);
    for (let i = 0; i < list.length; i++) {
      const ans = list[i];
      m += await arrange(ctx, { header: prog(3, i, Array(i).fill(true)) + '<p class="info">Susun kata-kata menjadi kalimat yang benar.</p>', answer: ans, bank: shuffle(ans), words: true, read: () => speak('Susun menjadi kalimat yang benar') });
      if (!ctx.alive) return null;
    }
    return m === 0 ? 3 : m <= 2 ? 2 : 1;
  }
  const list = take(KATA[ctx.diff], 4);
  for (let i = 0; i < list.length; i++) {
    const [w, ic, hint] = list[i];
    const letters = w.split('');
    let bank = shuffle(letters); if (bank.join('') === w) bank = shuffle(letters);
    m += await arrange(ctx, { header: prog(4, i, Array(i).fill(true)) + `<div class="q"><span class="vis">${ic}</span>${esc(hint)}</div>`, answer: letters, bank, read: () => speak(hint) });
    if (!ctx.alive) return null;
  }
  return starsFrom(m);
}

async function sandi(ctx) {
  const words = take((ctx.post?.words ? WORDS[ctx.post.words] : SANDI)[ctx.diff], 3); let m = 0;
  const AB = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
  for (let i = 0; i < 3; i++) {
    const w = words[i];
    let code, legend, info;
    let big = false;
    if (ctx.diff === 'mudah') {
      // sandi gambar: setiap gambar mewakili satu huruf, legenda hanya berisi huruf yang perlu
      const syms = shuffle(ctx.post?.syms || ['🐟', '⚓', '🌴', '🐚', '⭐', '🦀', '⛵', '🐢', '🌊', '🦑']);
      const letters = [...new Set(w.split(''))], decoy = shuffle(AB.filter(c => !w.includes(c))).slice(0, 2);
      const map = {}; [...letters, ...decoy].forEach((c, k) => map[c] = syms[k]);
      code = w.split('').map(c => map[c]).join(' ');
      info = 'Setiap gambar adalah satu huruf. Lihat daftar di bawah, lalu susun hurufnya.';
      legend = shuffle(Object.entries(map)).map(([c, e]) => `<span>${e} = ${c}</span>`).join(''); big = true;
    } else if (ctx.diff === 'sulit') {
      code = w.split('').map(c => AB[(AB.indexOf(c) + 1) % 26]).join(' ');
      info = 'Setiap huruf digeser satu ke depan. Huruf B artinya A, huruf C artinya B, dan seterusnya.';
      legend = AB.map((c, k) => `<span>${AB[(k + 1) % 26]}→${c}</span>`).join('');
    } else {
      code = w.split('').map(c => AB.indexOf(c) + 1).join(' - ');
      info = 'Setiap angka adalah urutan huruf: 1 = A, 2 = B, 3 = C, dan seterusnya.';
      legend = AB.map((c, k) => `<span>${k + 1}=${c}</span>`).join('');
    }
    const extra = shuffle(AB.filter(c => !w.includes(c))).slice(0, ctx.diff === 'mudah' ? 2 : 3);
    m += await arrange(ctx, {
      header: prog(3, i, Array(i).fill(true)) + `<p class="info">${esc(info)}</p><div class="code">${esc(code)}</div><div class="legend${big ? ' big' : ''}">${legend}</div>`,
      answer: w.split(''), bank: shuffle([...w.split(''), ...extra]), read: () => speak(info),
    });
    if (!ctx.alive) return null;
  }
  return starsFrom(m);
}

// ---------- memori (pahlawan; Mudah: lambang Pancasila bergambar) ----------
const LAMBANG = [['⭐', 'Bintang', 'pertama'], ['⛓️', 'Rantai', 'kedua'], ['🌳', 'Pohon beringin', 'ketiga'], ['🐃', 'Kepala banteng', 'keempat'], ['🌾', 'Padi dan kapas', 'kelima']];
function memori(ctx) {
  return new Promise(resolve => {
    const easy = ctx.diff === 'mudah';
    const n = { mudah: 4, sedang: 6, sulit: 8 }[ctx.diff];
    const custom = ctx.post?.pairs ? PAIRS[ctx.post.pairs] : null;
    const pairs = custom ? take(custom, n) : easy ? take(LAMBANG, 4) : n === 8 ? PAHLAWAN.slice() : take(PAHLAWAN, n);
    if (easy && !custom) document.getElementById('m-title').textContent = 'Memori Lambang Pancasila';
    const cards = shuffle(pairs.flatMap((p, i) => [{ id: i, t: p[0], pic: easy && !custom }, { id: i, t: p[1] }]));
    const info = custom ? (ctx.post.info || 'Cocokkan pasangan kartunya. Buka dua kartu sekaligus.') : easy ? 'Cocokkan gambar lambang Pancasila dengan namanya. Buka dua kartu.' : 'Cocokkan nama pahlawan dengan jasanya. Buka dua kartu sekaligus.';
    ctx.html(`<p class="info">${info}</p>
      <div class="mem" style="grid-template-columns:repeat(4,minmax(0,1fr))">${cards.map((c, i) => `<button class="card back" data-i="${i}"></button>`).join('')}</div>
      <p class="info" id="mi">Percobaan: 0</p>`);
    speak(info);
    const els = [...ctx.body.querySelectorAll('.card')];
    let open = [], tries = 0, matched = 0, lock = false;
    els.forEach((el, i) => el.onclick = async () => {
      if (lock || open.includes(i) || el.classList.contains('match')) return;
      const c = cards[i];
      el.classList.remove('back'); el.classList.add('open'); el.classList.toggle('pic', !!c.pic); el.textContent = c.t; sfx('click'); open.push(i);
      if (!c.pic) speak(c.t);
      if (open.length === 2) {
        tries++; ctx.$('#mi').textContent = 'Percobaan: ' + tries;
        const [a, b] = open; lock = true;
        if (cards[a].id === cards[b].id) {
          await ctx.wait(350); els[a].classList.add('match'); els[b].classList.add('match'); sfx('ok');
          const p = pairs[cards[a].id]; speak(easy && !custom ? `${p[1]}, lambang sila ${p[2]}` : (custom ? noEmo(p[0]) : p[0]) + ', ' + p[1]); matched++; open = []; lock = false;
          if (matched === n) { await ctx.wait(1500); resolve(tries <= n + 2 ? 3 : tries <= n * 2 ? 2 : 1); }
        } else {
          await ctx.wait(1100); for (const k of [a, b]) { els[k].classList.remove('open', 'pic'); els[k].classList.add('back'); els[k].textContent = ''; } open = []; lock = false;
        }
      }
    });
  });
}

// ---------- puzzle rumah adat ----------
function scene(g, ground = '#6fbf4a') {
  const sky = g.createLinearGradient(0, 0, 0, 360); sky.addColorStop(0, '#5bbcf2'); sky.addColorStop(1, '#d6f1ff'); g.fillStyle = sky; g.fillRect(0, 0, 360, 360);
  g.fillStyle = '#fff6c8'; g.beginPath(); g.arc(300, 56, 24, 0, 7); g.fill();
  g.fillStyle = 'rgba(255,255,255,.9)'; for (const [x, y] of [[60, 60], [190, 40]]) { g.beginPath(); g.arc(x, y, 14, 0, 7); g.arc(x + 16, y - 6, 17, 0, 7); g.arc(x + 34, y, 13, 0, 7); g.fill(); }
  g.fillStyle = ground; g.beginPath(); g.moveTo(0, 240); g.quadraticCurveTo(100, 210, 200, 240); g.quadraticCurveTo(300, 262, 360, 232); g.lineTo(360, 360); g.lineTo(0, 360); g.fill();
  g.fillStyle = 'rgba(0,0,0,.12)'; g.fillRect(0, 300, 360, 60);
}
const RUMAH = [
  { name: 'Rumah Gadang', prov: 'Sumatera Barat', draw(g) {
    scene(g);
    g.fillStyle = '#5a3a22'; for (let x = 70; x <= 290; x += 44) g.fillRect(x, 250, 10, 50);
    g.fillStyle = '#8a3a1f'; g.fillRect(55, 180, 250, 75);
    g.fillStyle = '#c0392b'; g.fillRect(55, 195, 250, 10); g.fillRect(55, 235, 250, 8);
    g.fillStyle = '#f2c14e'; for (let x = 60; x < 300; x += 18) { g.beginPath(); g.moveTo(x, 210); g.lineTo(x + 9, 220); g.lineTo(x, 230); g.lineTo(x - 9, 220); g.fill(); }
    g.fillStyle = '#3a2412'; for (const x of [90, 160, 230]) g.fillRect(x, 208, 26, 26);
    g.fillStyle = '#6b4226'; g.fillRect(166, 255, 28, 45);
    g.fillStyle = '#2b2b2b'; const P = [[40, 70], [115, 95], [245, 95], [320, 70]];
    g.beginPath(); g.moveTo(45, 185); g.quadraticCurveTo(70, 150, 40, 70); g.quadraticCurveTo(95, 150, 135, 150); g.quadraticCurveTo(120, 125, 115, 95);
    g.quadraticCurveTo(150, 135, 180, 140); g.quadraticCurveTo(210, 135, 245, 95); g.quadraticCurveTo(240, 125, 225, 150); g.quadraticCurveTo(265, 150, 320, 70); g.quadraticCurveTo(290, 150, 315, 185); g.closePath(); g.fill();
    g.strokeStyle = '#f2c14e'; g.lineWidth = 3; for (const [x, y] of P) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 14); g.stroke(); }
  } },
  { name: 'Rumah Joglo', prov: 'Jawa Tengah', draw(g) {
    scene(g);
    g.fillStyle = '#9b9b92'; g.fillRect(40, 250, 280, 22); g.fillStyle = '#86867e'; g.fillRect(30, 268, 300, 12);
    g.fillStyle = '#c9a46a'; g.fillRect(80, 175, 200, 76);
    g.fillStyle = '#6b4226'; for (let x = 60; x <= 300; x += 48) g.fillRect(x - 4, 170, 9, 82);
    g.fillStyle = '#5a3a22'; for (const x of [105, 225]) g.fillRect(x, 195, 30, 34); g.fillStyle = '#7a4a26'; g.fillRect(162, 190, 36, 61);
    g.fillStyle = '#7a3a24'; g.beginPath(); g.moveTo(20, 178); g.lineTo(340, 178); g.lineTo(262, 128); g.lineTo(98, 128); g.closePath(); g.fill();
    g.fillStyle = '#8e432a'; g.beginPath(); g.moveTo(98, 130); g.lineTo(262, 130); g.lineTo(212, 52); g.lineTo(148, 52); g.closePath(); g.fill();
    g.strokeStyle = 'rgba(0,0,0,.25)'; g.lineWidth = 2; for (let y = 140; y < 178; y += 9) { g.beginPath(); g.moveTo(60 - (y - 140) * 0.8, y); g.lineTo(300 + (y - 140) * 0.8, y); g.stroke(); }
    g.fillStyle = '#5a2a18'; g.fillRect(140, 46, 80, 8);
  } },
  { name: 'Honai', prov: 'Papua', draw(g) {
    scene(g, '#5fae48');
    const hut = (cx, by, s) => {
      g.fillStyle = '#7a5232'; g.fillRect(cx - 70 * s, by - 70 * s, 140 * s, 70 * s);
      g.strokeStyle = '#5a3a22'; g.lineWidth = 3 * s; for (let x = -66; x <= 66; x += 12) { g.beginPath(); g.moveTo(cx + x * s, by - 70 * s); g.lineTo(cx + x * s, by); g.stroke(); }
      g.fillStyle = '#2b1a10'; g.fillRect(cx - 14 * s, by - 44 * s, 28 * s, 44 * s);
      g.fillStyle = '#c9a46a'; g.beginPath(); g.moveTo(cx - 88 * s, by - 58 * s); g.quadraticCurveTo(cx - 90 * s, by - 190 * s, cx, by - 196 * s); g.quadraticCurveTo(cx + 90 * s, by - 190 * s, cx + 88 * s, by - 58 * s); g.closePath(); g.fill();
      g.strokeStyle = '#a8803e'; g.lineWidth = 2 * s; for (let k = -80; k <= 80; k += 10) { g.beginPath(); g.moveTo(cx + k * s, by - 60 * s); g.lineTo(cx + k * 0.3 * s, by - 180 * s); g.stroke(); }
    };
    hut(250, 290, 0.65); hut(140, 300, 1);
  } },
  { name: 'Tongkonan', prov: 'Sulawesi Selatan', draw(g) {
    scene(g);
    g.fillStyle = '#4a2f1c'; for (let x = 100; x <= 260; x += 40) g.fillRect(x, 230, 12, 70);
    g.fillStyle = '#7a2a1a'; g.fillRect(90, 165, 180, 70);
    const cols = ['#e63b2e', '#f2c14e', '#ffffff', '#1a1a1a'];
    for (let x = 95, i = 0; x < 265; x += 14, i++) { g.fillStyle = cols[i % 4]; g.beginPath(); g.moveTo(x, 200); g.lineTo(x + 7, 186); g.lineTo(x + 14, 200); g.fill(); g.beginPath(); g.moveTo(x, 214); g.lineTo(x + 7, 228); g.lineTo(x + 14, 214); g.fill(); }
    g.fillStyle = '#2e2a26'; g.beginPath(); g.moveTo(15, 70); g.quadraticCurveTo(110, 140, 180, 140); g.quadraticCurveTo(250, 140, 345, 70);
    g.lineTo(330, 96); g.quadraticCurveTo(250, 172, 180, 170); g.quadraticCurveTo(110, 172, 30, 96); g.closePath(); g.fill();
    g.strokeStyle = '#f4f1e6'; g.lineWidth = 5; for (let k = 0; k < 3; k++) { g.beginPath(); g.arc(180, 252 - k * 14, 20, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
    g.fillStyle = '#4a2f1c'; g.fillRect(174, 230, 12, 70);
  } },
];
const PROVS = ['Sumatera Barat', 'Jawa Tengah', 'Papua', 'Sulawesi Selatan', 'Bali', 'Kalimantan Barat'];
function rumahImg(r, size = 360) { const c = document.createElement('canvas'); c.width = c.height = size; const g = c.getContext('2d'); g.scale(size / 360, size / 360); r.draw(g); return c; }
async function rumahQuestion(ctx, host, r) {
  return askMC(ctx, host, { q: `Gambar ini adalah ${r.name}. Rumah adat ini berasal dari provinsi…`, a: r.prov, w: shuffle(PROVS.filter(p => p !== r.prov)).slice(0, 3), why: `${r.name} adalah rumah adat dari ${r.prov}.` });
}

function puzzle(ctx) { return ctx.diff === 'mudah' ? puzzleDrag(ctx) : puzzleSlide(ctx); }

// Mudah: seret 6 potongan ke bingkai (ada bayangan gambar sebagai bantuan)
function puzzleDrag(ctx) {
  return new Promise(resolve => {
    const r = pick(RUMAH), img = rumahImg(r), C = 3, R = 2, S = 360, W = S / C, H = S / R;
    ctx.html(`<p class="info">Seret potongan gambar ke tempat yang cocok di bingkai!</p>
      <canvas id="fr" width="${S}" height="${S}" style="width:min(300px,70vw,44vh);aspect-ratio:1"></canvas>
      <div class="tiles" id="tray"></div>`);
    speak('Seret potongan gambar ke tempat yang cocok di bingkai!');
    const fr = ctx.$('#fr'), g = fr.getContext('2d'), tray = ctx.$('#tray');
    const placed = new Array(C * R).fill(false); let m = 0, sel = null;
    const draw = () => {
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.globalAlpha = 0.22; g.drawImage(img, 0, 0); g.globalAlpha = 1;
      placed.forEach((p, i) => { if (p) g.drawImage(img, (i % C) * W, Math.floor(i / C) * H, W, H, (i % C) * W, Math.floor(i / C) * H, W, H); });
      g.strokeStyle = '#17324d'; g.lineWidth = 2; for (let i = 0; i < C * R; i++) g.strokeRect((i % C) * W, Math.floor(i / C) * H, W, H);
    };
    const pieces = shuffle(Array.from({ length: C * R }, (_, i) => i)).map(i => {
      const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').drawImage(img, (i % C) * W, Math.floor(i / C) * H, W, H, 0, 0, W, H);
      c.className = 'piece'; c.dataset.i = i; tray.append(c); return c;
    });
    const drop = async (pc, x, y) => {
      const b = fr.getBoundingClientRect();
      if (x < b.left || x > b.right || y < b.top || y > b.bottom) return false;
      const cell = Math.floor((y - b.top) / b.height * R) * C + Math.floor((x - b.left) / b.width * C);
      if (cell === +pc.dataset.i) {
        placed[cell] = true; pc.remove(); sfx('ok'); draw();
        if (placed.every(Boolean)) {
          sfx('win'); await ctx.wait(900); if (!ctx.alive) return true;
          ctx.body.innerHTML = ''; const host = document.createElement('div'); host.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:10px;width:100%';
          fr.style.width = 'min(220px,50vw,30vh)'; ctx.body.append(fr, host);
          const ok = await rumahQuestion(ctx, host, r);
          resolve(Math.max(1, starsFrom(m) - (ok ? 0 : 1)));
        }
      } else { m++; sfx('bad'); speak('Belum cocok, coba tempat lain.'); }
      return true;
    };
    for (const pc of pieces) {
      let sx, sy, moved = false;
      pc.onpointerdown = e => { e.preventDefault(); pc.setPointerCapture(e.pointerId); sx = e.clientX; sy = e.clientY; moved = false; pc.classList.add('drag'); };
      pc.onpointermove = e => { if (!pc.classList.contains('drag')) return; const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.hypot(dx, dy) > 8) moved = true; pc.style.transform = `translate(${dx}px,${dy}px) scale(1.08)`; };
      pc.onpointerup = async e => {
        pc.classList.remove('drag'); pc.style.transform = '';
        if (moved) { await drop(pc, e.clientX, e.clientY); return; }
        pieces.forEach(p => p.classList.remove('sel')); sel = pc; pc.classList.add('sel'); sfx('click');
      };
    }
    // ketuk potongan lalu ketuk bingkai
    ctx.listen(fr, 'pointerdown', e => { if (sel && sel.isConnected) { drop(sel, e.clientX, e.clientY); sel.classList.remove('sel'); sel = null; } });
    draw();
  });
}

function puzzleSlide(ctx) {
  return new Promise(resolve => {
    const r = pick(RUMAH);
    const n = ctx.diff === 'sulit' ? 4 : 3, shuffleMoves = { sedang: 50, sulit: 80 }[ctx.diff];
    const S = 360, T = S / n;
    const img = rumahImg(r, S);
    let board = Array.from({ length: n * n }, (_, i) => i);
    const E = n * n - 1;
    let empty = E, prev = -1;
    const nb = (i) => { const rr = Math.floor(i / n), c = i % n, out = []; if (rr > 0) out.push(i - n); if (rr < n - 1) out.push(i + n); if (c > 0) out.push(i - 1); if (c < n - 1) out.push(i + 1); return out; };
    for (let k = 0; k < shuffleMoves; k++) { const opts = nb(empty).filter(x => x !== prev); const j = pick(opts); board[empty] = board[j]; board[j] = E; prev = empty; empty = j; }
    if (board.every((v, i) => v === i)) { const j = nb(empty)[0]; board[empty] = board[j]; board[j] = E; empty = j; }
    ctx.html(`<p class="info">Ketuk potongan di samping kotak kosong untuk menggesernya. Susun sampai gambar rumah adat lengkap!</p>
      <canvas width="${S}" height="${S}" style="width:min(360px,80vw,52vh);aspect-ratio:1"></canvas>
      <div class="ctrls"><div class="pill">Langkah: <b id="mv">0</b></div><button class="btn small ghost" id="peek">Tahan untuk lihat gambar</button></div>`);
    speak('Ketuk potongan di samping kotak kosong untuk menggesernya.');
    const cv = ctx.$('canvas'), g = cv.getContext('2d');
    let moves = 0, peek = false, solved = false;
    const draw = () => {
      g.fillStyle = '#17324d'; g.fillRect(0, 0, S, S);
      if (peek) { g.drawImage(img, 0, 0); return; }
      board.forEach((v, i) => {
        if (v === E && !solved) return;
        const sx = (v % n) * T, sy = Math.floor(v / n) * T, dx = (i % n) * T, dy = Math.floor(i / n) * T;
        g.drawImage(img, sx, sy, T, T, dx + 1, dy + 1, T - 2, T - 2);
      });
    };
    const move = async (i) => {
      if (solved || !nb(empty).includes(i)) return;
      board[empty] = board[i]; board[i] = E; empty = i; moves++; ctx.$('#mv').textContent = moves; sfx('click'); draw();
      if (board.every((v, k) => v === k)) {
        solved = true; draw(); sfx('win');
        await ctx.wait(1200); if (!ctx.alive) return;
        let st = moves <= shuffleMoves * 1.3 + 6 ? 3 : moves <= shuffleMoves * 3 + 10 ? 2 : 1;
        const host = document.createElement('div'); host.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:10px;width:100%';
        cv.style.width = 'min(220px,50vw,30vh)'; ctx.body.innerHTML = ''; ctx.body.append(cv, host);
        const ok = await rumahQuestion(ctx, host, r);
        if (!ok) st = Math.max(1, st - 1);
        resolve(st);
      }
    };
    ctx.listen(cv, 'pointerdown', e => { const b = cv.getBoundingClientRect(); const x = Math.floor((e.clientX - b.left) / b.width * n), y = Math.floor((e.clientY - b.top) / b.height * n); move(y * n + x); });
    ctx.listen(window, 'keydown', e => { const m = { ArrowUp: n, ArrowDown: -n, ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (m === undefined) return; e.preventDefault(); const t = empty + m; if (t >= 0 && t < n * n && nb(empty).includes(t)) move(t); });
    const pk = ctx.$('#peek'); pk.onpointerdown = () => { peek = true; draw(); }; pk.onpointerup = pk.onpointerleave = pk.onpointercancel = () => { peek = false; draw(); };
    draw();
  });
}

// ---------- batu sungai ----------
function sungai(ctx) {
  return new Promise(async resolve => {
    const N = 5; let at = 0, m = 0;
    ctx.html(`<canvas width="720" height="230" style="width:100%"></canvas><div id="qh" style="display:flex;flex-direction:column;align-items:center;gap:10px;width:100%"></div>`);
    const cv = ctx.$('canvas'), g = cv.getContext('2d'), qh = ctx.$('#qh');
    const stones = Array.from({ length: N + 2 }, (_, i) => [40 + i * 106, 150 + (i % 2 ? -14 : 10)]);
    let kx = stones[0][0], ky = stones[0][1], anim = null, splash = 0;
    ctx.loop((dt, t) => {
      g.fillStyle = '#4c9a39'; g.fillRect(0, 0, 720, 230);
      g.fillStyle = '#3fa7d6'; g.fillRect(0, 40, 720, 170);
      g.strokeStyle = 'rgba(255,255,255,.5)'; g.lineWidth = 2;
      for (let i = 0; i < 14; i++) { const x = (i * 70 + t * 40) % 760 - 20, y = 60 + (i * 37) % 140; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + 12, y - 5, x + 24, y); g.stroke(); }
      stones.forEach(([x, y], i) => { g.fillStyle = i === 0 || i === N + 1 ? '#8a6a3f' : '#8f8f88'; g.beginPath(); g.ellipse(x, y, 36, 14, 0, 0, 7); g.fill(); if (i > 0 && i <= N) { g.fillStyle = i <= at ? '#3cb44b' : '#fff'; g.font = 'bold 16px sans-serif'; g.textAlign = 'center'; g.fillText(i, x, y + 6); } });
      if (anim) { anim.t += dt / 0.45; const k = Math.min(1, anim.t); kx = anim.x0 + (anim.x1 - anim.x0) * k; ky = anim.y0 + (anim.y1 - anim.y0) * k - Math.sin(k * Math.PI) * 60; if (k >= 1) anim = null; }
      if (splash > 0) { splash -= dt; g.fillStyle = 'rgba(255,255,255,.8)'; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; g.beginPath(); g.arc(kx + Math.cos(a) * (1 - splash) * 40, ky - 10 - Math.abs(Math.sin(a)) * (1 - splash) * 30, 5, 0, 7); g.fill(); } }
      drawKid(g, kx, ky - 4, 0.75, ctx.hero, { armsUp: !!anim, look: 2 });
    });
    const hop = (i) => new Promise(r => { anim = { t: 0, x0: kx, y0: ky, x1: stones[i][0], y1: stones[i][1] }; sfx('hop'); setTimeout(r, 480); });
    const res = [];
    while (at < N) {
      if (!ctx.alive) return;
      const ok = await askMC(ctx, qh, quickMath(ctx.diff), prog(N, at, res));
      if (ok) { res.push(true); at++; await hop(at); }
      else { m++; splash = 1; sfx('splash'); await ctx.wait(700); }
    }
    await hop(N + 1); sfx('win'); await ctx.wait(800);
    resolve(starsFrom(m));
  });
}

// ---------- labirin hutan ----------
function labirin(ctx) {
  return new Promise(resolve => {
    const n = { mudah: 7, sedang: 9, sulit: 11 }[ctx.diff], trashN = { mudah: 3, sedang: 4, sulit: 5 }[ctx.diff];
    // dinding: walls[r][c] = {n,e,s,w}
    const W = Array.from({ length: n }, () => Array.from({ length: n }, () => ({ n: 1, e: 1, s: 1, w: 1 })));
    const seen = new Set(['0,0']), stack = [[0, 0]];
    while (stack.length) {
      const [r, c] = stack[stack.length - 1];
      const nb = [[r - 1, c, 'n', 's'], [r + 1, c, 's', 'n'], [r, c - 1, 'w', 'e'], [r, c + 1, 'e', 'w']].filter(([a, b]) => a >= 0 && b >= 0 && a < n && b < n && !seen.has(a + ',' + b));
      if (!nb.length) { stack.pop(); continue; }
      const [a, b, d, o] = pick(nb); W[r][c][d] = 0; W[a][b][o] = 0; seen.add(a + ',' + b); stack.push([a, b]);
    }
    // sampah di sel-sel acak (jauh dari awal)
    const cells = shuffle(Array.from({ length: n * n }, (_, i) => [Math.floor(i / n), i % n]).filter(([r, c]) => r + c > 2 && !(r === n - 1 && c === n - 1)));
    const facts = take(FAKTA_SAMPAH, trashN);
    const trash = cells.slice(0, trashN).map(([r, c], i) => ({ r, c, f: facts[i], got: false }));
    const S = 440, T = S / n;
    ctx.html(`<p class="info" id="li">Pungut ${trashN} sampah, lalu keluar lewat gerbang di pojok kanan bawah.</p>
      <canvas width="${S}" height="${S}" style="width:min(440px,86vw,50vh);aspect-ratio:1"></canvas>
      <div class="fact" id="fc">Gunakan tombol panah atau geser layar.</div>
      <div class="dpad"><span></span><button data-d="n">▲</button><span></span><button data-d="w">◀</button><button data-d="s">▼</button><button data-d="e">▶</button></div>`);
    speak(`Pungut ${trashN} sampah, lalu keluar lewat gerbang di pojok kanan bawah.`);
    const cv = ctx.$('canvas'), g = cv.getContext('2d');
    let pr = 0, pc = 0, t0 = performance.now(), done = false, got = 0;
    const draw = () => {
      g.fillStyle = '#d9c38f'; g.fillRect(0, 0, S, S);
      g.fillStyle = '#2e6b2a';
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) {
        const x = c * T, y = r * T, w = W[r][c], th = 5;
        if (w.n) g.fillRect(x - th / 2, y - th / 2, T + th, th); if (w.w) g.fillRect(x - th / 2, y - th / 2, th, T + th);
        if (r === n - 1 && w.s) g.fillRect(x - th / 2, y + T - th / 2, T + th, th); if (c === n - 1 && w.e) g.fillRect(x + T - th / 2, y - th / 2, th, T + th);
      }
      g.fillStyle = got === trashN ? '#3cb44b' : '#e63b2e'; g.fillRect((n - 1) * T + 6, (n - 1) * T + 6, T - 12, T - 12);
      g.fillStyle = '#fff'; g.font = `bold ${T * 0.2}px sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('KELUAR', (n - 0.5) * T, (n - 0.5) * T);
      g.font = `${T * 0.6}px sans-serif`;
      trash.forEach(tr => { if (!tr.got) g.fillText('🗑️', (tr.c + 0.5) * T, (tr.r + 0.5) * T + 2); });
      drawKid(g, (pc + 0.5) * T, (pr + 0.92) * T, T / 130, ctx.hero);
    };
    const go = (d) => {
      if (done) return;
      if (W[pr][pc][d]) { sfx('bad'); return; }
      pr += { n: -1, s: 1, e: 0, w: 0 }[d]; pc += { n: 0, s: 0, e: 1, w: -1 }[d]; sfx('step');
      const tr = trash.find(x => !x.got && x.r === pr && x.c === pc);
      if (tr) { tr.got = true; got++; sfx('coin'); ctx.$('#fc').textContent = tr.f[0] + ': ' + tr.f[1]; speak(tr.f[1]); ctx.$('#li').textContent = `Sampah terkumpul: ${got} dari ${trashN}`; }
      if (pr === n - 1 && pc === n - 1) {
        if (got < trashN) { ctx.$('#fc').textContent = 'Gerbang masih terkunci. Pungut semua sampah dulu!'; }
        else { done = true; sfx('win'); const sec = (performance.now() - t0) / 1000, t3 = n * n * 1.4; setTimeout(() => resolve(sec < t3 ? 3 : sec < t3 * 2 ? 2 : 1), 900); }
      }
      draw();
    };
    ctx.body.querySelectorAll('.dpad button').forEach(b => b.onclick = () => go(b.dataset.d));
    ctx.listen(window, 'keydown', e => { const d = { ArrowUp: 'n', KeyW: 'n', ArrowDown: 's', KeyS: 's', ArrowLeft: 'w', KeyA: 'w', ArrowRight: 'e', KeyD: 'e' }[e.code]; if (d) { e.preventDefault(); go(d); } });
    let sx = 0, sy = 0;
    ctx.listen(cv, 'pointerdown', e => { sx = e.clientX; sy = e.clientY; });
    ctx.listen(cv, 'pointerup', e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; go(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'e' : 'w') : (dy > 0 ? 's' : 'n')); });
    draw();
  });
}

// ---------- balap karung ----------
function karung(ctx) {
  return new Promise(resolve => {
    const zone = { mudah: 0.34, sedang: 0.24, sulit: 0.16 }[ctx.diff], spd = { mudah: 1.1, sedang: 1.5, sulit: 1.9 }[ctx.diff];
    const ai = { mudah: [40, 46], sedang: [52, 58], sulit: [62, 68] }[ctx.diff];
    const FIN = 640;
    ctx.html(`<p class="info">Tekan LOMPAT (atau spasi) saat penanda ada di warna hijau!</p>
      <canvas width="720" height="300" style="width:100%"></canvas>
      <button class="btn big red" id="jp">LOMPAT!</button>`);
    speak('Tekan lompat saat penanda ada di warna hijau!');
    const cv = ctx.$('canvas'), g = cv.getContext('2d');
    const racers = [{ x: 40, hero: ctx.hero, me: true }, { x: 40, hero: { skin: '#b67a4c', shirt: '#ffffff', pants: '#c62828', hat: 'rimba', hatColor: '#c62828' }, v: ai[0] }, { x: 40, hero: { skin: '#c99068', shirt: '#2e86c1', pants: '#333', hat: 'caping' }, v: ai[1] }];
    let cur = 0, hopT = 0, hopFrom = 0, hopTo = 0, stun = 0, place = 0, finished = [], countdown = 3, msg = '';
    const me = racers[0];
    const press = () => {
      if (countdown > 0 || hopT > 0 || stun > 0 || me.done) return;
      const d = Math.abs(cur - 0.5);
      if (d < zone / 2) { hopFrom = me.x; hopTo = me.x + 50; hopT = 0.001; sfx('hop'); msg = 'Hebat!'; }
      else if (d < zone / 2 + 0.14) { hopFrom = me.x; hopTo = me.x + 26; hopT = 0.001; sfx('hop'); msg = 'Lumayan'; }
      else { stun = 0.6; sfx('bad'); msg = 'Ups, tersandung!'; }
    };
    ctx.$('#jp').onpointerdown = press;
    ctx.listen(window, 'keydown', e => { if (e.code === 'Space' || e.code === 'Enter') { e.preventDefault(); press(); } });
    let ph = 0;
    ctx.loop((dt, t) => {
      if (countdown > 0) { countdown -= dt; if (Math.ceil(countdown) !== Math.ceil(countdown + dt)) sfx('click'); }
      else {
        ph += dt * spd; cur = (Math.sin(ph * Math.PI) + 1) / 2;
        if (hopT > 0) { hopT += dt / 0.38; if (hopT >= 1) { me.x = hopTo; hopT = 0; } else me.x = hopFrom + (hopTo - hopFrom) * hopT; }
        if (stun > 0) stun -= dt;
        racers.slice(1).forEach(r => { if (!r.done) r.x += r.v * dt * (0.8 + Math.abs(Math.sin(t * 3 + r.v)) * 0.4); });
        racers.forEach(r => { if (!r.done && r.x >= FIN) { r.done = true; finished.push(r); if (r.me) place = finished.length; } });
      }
      // gambar
      g.fillStyle = '#86c95a'; g.fillRect(0, 0, 720, 300);
      g.fillStyle = '#5fb247'; for (let i = 0; i < 3; i++) g.fillRect(0, 70 + i * 62, 720, 4);
      g.fillStyle = '#fff'; g.fillRect(FIN + 10, 40, 8, 200);
      for (let y = 40; y < 240; y += 16) { g.fillStyle = (y / 16) % 2 ? '#222' : '#fff'; g.fillRect(FIN + 18, y, 8, 8); g.fillRect(FIN + 26, y + 8, 8, 8); }
      racers.forEach((r, i) => {
        const y = 125 + i * 62, isMe = r.me;
        const jump = isMe ? (hopT > 0 ? Math.sin(hopT * Math.PI) * 30 : 0) : Math.abs(Math.sin(t * 8 + i)) * 18;
        drawKid(g, r.x, y - jump, 0.6, r.hero, { sack: true, noLegs: true, armsUp: isMe && stun > 0, rot: isMe && stun > 0 ? 0.3 : 0 });
        if (isMe) { g.fillStyle = '#e63b2e'; g.font = 'bold 14px sans-serif'; g.textAlign = 'center'; g.fillText('KAMU', r.x, y - 92 - jump); }
      });
      // meter
      const mx = 160, mw = 400, my = 262;
      g.fillStyle = '#e63b2e'; g.fillRect(mx, my, mw, 22);
      g.fillStyle = '#f2c14e'; g.fillRect(mx + mw * (0.5 - zone / 2 - 0.14), my, mw * (zone + 0.28), 22);
      g.fillStyle = '#3cb44b'; g.fillRect(mx + mw * (0.5 - zone / 2), my, mw * zone, 22);
      g.fillStyle = '#17324d'; g.fillRect(mx + mw * cur - 3, my - 6, 6, 34);
      g.fillStyle = '#17324d'; g.font = 'bold 22px sans-serif'; g.textAlign = 'center';
      if (countdown > 0) { g.font = 'bold 64px sans-serif'; g.fillText(Math.ceil(countdown), 360, 60); }
      else if (msg) g.fillText(msg, 360, 34);
      if (me.done) {
        g.fillStyle = 'rgba(255,255,255,.8)'; g.fillRect(200, 90, 320, 80); g.fillStyle = '#17324d'; g.font = 'bold 34px sans-serif'; g.fillText(`Juara ${place}!`, 360, 142);
        if (!me.ended) { me.ended = true; sfx(place === 1 ? 'win' : 'ok'); speak(`Kamu juara ${place}!`); setTimeout(() => resolve(4 - place), 1600); }
      }
    });
  });
}

// ---------- kerupuk & kelereng ----------
function kerupuk(ctx) {
  return new Promise(resolve => {
    const need = ctx.diff === 'mudah' ? 4 : 5, time = { mudah: 35, sedang: 28, sulit: 22 }[ctx.diff], tol = { mudah: 34, sedang: 24, sulit: 16 }[ctx.diff];
    const swing = { mudah: 1.4, sedang: 1.9, sulit: 2.5 }[ctx.diff];
    ctx.html(`<p class="info" id="ki">Lomba 1: Tekan GIGIT saat kerupuk tepat di depan mulut!</p>
      <canvas width="720" height="320" style="width:100%"></canvas>
      <div class="ctrls" id="kc"><button class="btn big red" id="bite">GIGIT!</button></div>`);
    speak('Lomba satu: tekan gigit saat kerupuk tepat di depan mulut!');
    const cv = ctx.$('canvas'), g = cv.getContext('2d');
    let phase = 1, bites = 0, left = time, missFlash = 0, biteFlash = 0, kx = 360, falls = 0, lostStar = false;
    // fase 2
    let prog2 = 0, tilt = 0, drift = 0, holdL = false, holdR = false, dropT = 0;
    const doBite = () => {
      if (phase !== 1) return;
      if (Math.abs(kx - 360) < tol) { bites++; biteFlash = 0.3; sfx('bite'); if (bites >= need) toPhase2(); }
      else { missFlash = 0.3; sfx('click'); }
    };
    const toPhase2 = async () => {
      phase = 0; sfx('ok');
      const msg = (bites >= need ? 'Kerupuknya habis! ' : 'Waktu habis! ') + 'Sekarang lomba bawa kelereng. Kelereng ada di sendok. Kalau sendok miring ke kanan, tekan tombol kiri. Kalau miring ke kiri, tekan tombol kanan.';
      speak(msg);
      ctx.$('#ki').textContent = 'Lomba 2: Bawa Kelereng';
      ctx.$('#kc').innerHTML = `<div class="fact why"><b>Cara bermain</b><span>Sendok miring ke kanan ➜ tekan ◀ Kiri. Sendok miring ke kiri ➜ tekan Kanan ▶. Jaga garis di atas tetap hijau sampai finis!</span></div><button class="btn big green" id="go2">Mulai Lomba 2</button>`;
      cv.style.display = 'none';
      await new Promise(r => ctx.$('#go2').onclick = r); if (!ctx.alive) return;
      cv.style.display = '';
      phase = 2;
      ctx.$('#ki').textContent = 'Lomba 2: Jaga sendok tetap seimbang dengan tombol ◀ ▶ (atau panah kiri/kanan).';
      ctx.$('#kc').innerHTML = '<button class="btn big" id="bl">◀ Kiri</button><button class="btn big" id="br">Kanan ▶</button>';
      const bl = ctx.$('#bl'), brr = ctx.$('#br');
      bl.onpointerdown = () => holdL = true; brr.onpointerdown = () => holdR = true;
      for (const b of [bl, brr]) { b.onpointerup = b.onpointerleave = b.onpointercancel = () => { holdL = holdR = false; }; }
    };
    ctx.$('#bite').onpointerdown = doBite;
    ctx.listen(window, 'keydown', e => { if (e.code === 'Space') { e.preventDefault(); doBite(); } if (e.code === 'ArrowLeft') holdL = true; if (e.code === 'ArrowRight') holdR = true; });
    ctx.listen(window, 'keyup', e => { if (e.code === 'ArrowLeft') holdL = false; if (e.code === 'ArrowRight') holdR = false; });
    let tt = 0;
    ctx.loop((dt) => {
      tt += dt;
      g.fillStyle = '#bfe6ff'; g.fillRect(0, 0, 720, 320); g.fillStyle = '#86c95a'; g.fillRect(0, 250, 720, 70);
      if (phase === 1 || phase === 0) {
        if (phase === 1) { left -= dt; if (left <= 0) { lostStar = true; toPhase2(); } }
        kx = 360 + Math.sin(tt * swing) * 150;
        g.strokeStyle = '#8a5a32'; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 30); g.lineTo(720, 30); g.stroke();
        g.strokeStyle = '#fff'; g.lineWidth = 2; g.beginPath(); g.moveTo(360, 30); g.lineTo(kx, 120); g.stroke();
        // kerupuk
        const r = 44 * Math.max(0.2, 1 - bites / need * 0.85);
        g.fillStyle = '#f4e6b8'; g.beginPath(); g.arc(kx, 150, r, 0, 7); g.fill(); g.strokeStyle = '#d9c28a'; g.lineWidth = 3; for (let k = 0; k < 6; k++) { g.beginPath(); g.arc(kx, 150, r * k / 6, 0, 7); g.stroke(); }
        g.fillStyle = 'rgba(60,180,75,.25)'; g.fillRect(360 - tol, 100, tol * 2, 100);
        drawKid(g, 360, 330, 1.5, ctx.hero, { mouthOpen: biteFlash > 0, noArms: true });
        biteFlash -= dt; missFlash -= dt;
        g.fillStyle = '#17324d'; g.font = 'bold 24px sans-serif'; g.textAlign = 'left';
        g.fillText(`Gigitan: ${bites}/${need}`, 16, 70); g.textAlign = 'right'; g.fillText(`Waktu: ${Math.max(0, Math.ceil(left))}`, 704, 70);
        if (missFlash > 0) { g.textAlign = 'center'; g.fillStyle = '#e63b2e'; g.fillText('Meleset!', 360, 240); }
      } else if (phase === 2) {
        const base = { mudah: 0.5, sedang: 0.8, sulit: 1.1 }[ctx.diff];
        drift += (Math.random() - 0.5) * dt * 6 * base; drift = Math.max(-base, Math.min(base, drift));
        tilt += (drift + (holdR ? 1.6 : 0) - (holdL ? 1.6 : 0)) * dt;
        if (dropT > 0) { dropT -= dt; if (dropT <= 0) { tilt = 0; drift = 0; } }
        else {
          prog2 += dt * 62;
          if (Math.abs(tilt) > 1) { falls++; dropT = 1; prog2 = Math.max(0, prog2 - 160); sfx('bad'); }
        }
        const x = 60 + prog2;
        g.fillStyle = '#fff'; g.fillRect(660, 120, 8, 130); g.fillStyle = '#e63b2e'; g.fillRect(668, 120, 40, 26);
        drawKid(g, x, 260, 1.1, ctx.hero, { noArms: false });
        // sendok
        g.save(); g.translate(x + 4, 178); g.rotate(tilt * 0.6);
        g.fillStyle = '#c0c0c0'; g.fillRect(0, -2, 46, 4); g.beginPath(); g.ellipse(52, 0, 12, 6, 0, 0, 7); g.fill();
        if (dropT <= 0) { g.fillStyle = '#2e86c1'; g.beginPath(); g.arc(52 + tilt * 10, -9, 7, 0, 7); g.fill(); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(50 + tilt * 10, -11, 2.5, 0, 7); g.fill(); }
        g.restore();
        if (dropT > 0) { g.fillStyle = '#2e86c1'; g.beginPath(); g.arc(x + 56, 250 - dropT * 40, 7, 0, 7); g.fill(); g.fillStyle = '#e63b2e'; g.font = 'bold 26px sans-serif'; g.textAlign = 'center'; g.fillText('Kelereng jatuh! Mundur sedikit.', 360, 60); }
        // indikator keseimbangan
        g.fillStyle = '#fff'; g.fillRect(260, 20, 200, 16); g.fillStyle = Math.abs(tilt) > 0.7 ? '#e63b2e' : '#3cb44b'; g.fillRect(358 + tilt * 98, 16, 6, 24);
        g.fillStyle = '#17324d'; g.font = 'bold 18px sans-serif'; g.textAlign = 'left'; g.fillText('Jatuh: ' + falls, 16, 34);
        if (x >= 650) {
          phase = 3; sfx('win');
          let st = falls === 0 ? 3 : falls <= 2 ? 2 : 1; if (lostStar) st = Math.max(1, st - 1);
          setTimeout(() => resolve(st), 900);
        }
      } else {
        g.fillStyle = '#17324d'; g.font = 'bold 40px sans-serif'; g.textAlign = 'center'; g.fillText('Sampai di garis finis!', 360, 160);
      }
    });
  });
}

// ---------- panjat pinang ----------
function pinang(ctx) {
  return new Promise(async resolve => {
    const N = 5; let lvl = 0, m = 0;
    ctx.html(`<div style="display:flex;gap:12px;width:100%;flex-wrap:wrap;justify-content:center;align-items:flex-start">
      <canvas width="220" height="420" style="width:min(200px,38vw);background:#bfe6ff"></canvas>
      <div id="qh" style="flex:1 1 300px;display:flex;flex-direction:column;align-items:center;gap:10px"></div></div>`);
    const cv = ctx.$('canvas'), g = cv.getContext('2d'), qh = ctx.$('#qh');
    let ky = 0, target = 0, slip = 0;
    ctx.loop((dt, t) => {
      ky += (target - ky) * Math.min(1, dt * 5);
      g.fillStyle = '#bfe6ff'; g.fillRect(0, 0, 220, 420); g.fillStyle = '#86c95a'; g.fillRect(0, 395, 220, 25);
      g.fillStyle = '#5a3d22'; g.fillRect(100, 40, 20, 360);
      g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(104, 40, 4, 360);
      g.strokeStyle = '#8a5a32'; g.lineWidth = 5; g.beginPath(); g.ellipse(110, 40, 70, 12, 0, 0, 7); g.stroke();
      ['#e63b2e', '#2e86c1', '#f2c14e', '#2fa36a', '#c77dff'].forEach((c, i) => { const x = 50 + i * 30, y = 58 + Math.sin(t * 2 + i) * 4; g.strokeStyle = '#555'; g.lineWidth = 1; g.beginPath(); g.moveTo(x, 44); g.lineTo(x, y - 10); g.stroke(); g.fillStyle = c; g.fillRect(x - 10, y - 10, 20, 20); });
      for (let i = 1; i <= N; i++) { const y = 395 - i * 66; g.fillStyle = i <= lvl ? '#3cb44b' : '#fff'; g.fillRect(124, y - 2, 18, 4); }
      const y = 395 - ky * 66 + (slip > 0 ? Math.sin(t * 40) * 3 : 0); slip -= dt;
      drawKid(g, 110, y, 0.62, ctx.hero, { armsUp: true });
    });
    const res = [];
    let pool = shuffle(SEJARAH[ctx.diff]);
    while (lvl < N) {
      if (!ctx.alive) return;
      if (!pool.length) pool = shuffle(SEJARAH[ctx.diff]);
      const ok = await askMC(ctx, qh, pool.pop(), prog(N, lvl, res));
      if (ok) { res.push(true); lvl++; target = lvl; sfx('hop'); }
      else { m++; slip = 0.8; sfx('bad'); }
      await ctx.wait(500);
    }
    sfx('win'); speak('Kamu sampai di puncak! Merdeka!');
    qh.innerHTML = '<div class="q">Kamu sampai di puncak dan mendapat hadiah!</div>';
    await ctx.wait(1800);
    resolve(starsFrom(m));
  });
}
