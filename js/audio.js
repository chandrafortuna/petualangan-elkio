// Musik latar & efek suara sintetis (Web Audio) + narasi suara (file suara bila ada, selain itu speechSynthesis)
import { VO } from './vo.js?v=202612210433';
let ctx = null, master = null, musicGain = null, sfxGain = null;
let musicOn = true, voiceOn = true;
let seqTimer = null, song = null, step = 0, nextTime = 0;

// iPhone: tanpa ini, tombol senyap (silent) ikut mematikan suara Web Audio
let unlockEl = null, voEl = null;
const voKey = s => String(s).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const noEmo = s => String(s).replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\uFE0F\u200D]/gu, ' ');
const voFile = s => VO[voKey(noEmo(s))];
function silentWav() {
  const n = 2205, b = new ArrayBuffer(44 + n * 2), v = new DataView(b);
  const w = (o, s) => [...s].forEach((c, i) => v.setUint8(o + i, c.charCodeAt(0)));
  w(0, 'RIFF'); v.setUint32(4, 36 + n * 2, true); w(8, 'WAVE'); w(12, 'fmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
  v.setUint32(24, 22050, true); v.setUint32(28, 44100, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); w(36, 'data'); v.setUint32(40, n * 2, true);
  return URL.createObjectURL(new Blob([b], { type: 'audio/wav' }));
}
function unlockMedia() {
  try { if (navigator.audioSession) navigator.audioSession.type = 'playback'; } catch (e) { }
  try {
    if (!unlockEl) { unlockEl = new Audio(silentWav()); unlockEl.loop = true; unlockEl.setAttribute('playsinline', ''); unlockEl.volume = 0.01; }
    if (unlockEl.paused) unlockEl.play().catch(() => { });
    // pemutar file suara: dibuka sekali lewat sentuhan supaya HP mengizinkan memutar otomatis sesudahnya
    if (!voEl) { voEl = new Audio(); voEl.setAttribute('playsinline', ''); voEl.preload = 'auto'; voEl.src = silentWav(); voEl.play().then(() => voEl.pause()).catch(() => { }); }
  } catch (e) { }
}
// hidupkan lagi suara setelah pindah aplikasi / layar terkunci
function wake() { if (!ctx) return; unlockMedia(); if (ctx.state !== 'running') ctx.resume().catch(() => { }); }
addEventListener('pointerdown', wake, true);
addEventListener('keydown', wake, true);
document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });

const MUSIC_VOL = 0.42;
export function initAudio() {
  unlockMedia();
  if (ctx) { if (ctx.state !== 'running') ctx.resume().catch(() => { }); return; }
  try {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.8; master.connect(ctx.destination);
    musicGain = ctx.createGain(); musicGain.gain.value = musicOn ? MUSIC_VOL : 0; musicGain.connect(master);
    sfxGain = ctx.createGain(); sfxGain.gain.value = 0.5; sfxGain.connect(master);
  } catch (e) { ctx = null; }
}

function tone(freq, t, dur, type = 'triangle', vol = 0.3, dest = sfxGain, slide = 0) {
  if (!ctx) return;
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g); g.connect(dest); o.start(t); o.stop(t + dur + 0.02);
}
// nada pianika (alat musik tiup berlidah): ditahan selama tuts ditekan, kembalikan fungsi untuk melepas
export function noteOn(freq) {
  initAudio(); if (!ctx) return () => { };
  const t = ctx.currentTime, g = ctx.createGain(), f = ctx.createBiquadFilter();
  f.type = 'lowpass'; f.frequency.value = Math.min(5200, freq * 6); f.Q.value = 0.7;
  const o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), lfo = ctx.createOscillator(), lg = ctx.createGain();
  o1.type = 'square'; o2.type = 'sawtooth'; o1.frequency.value = freq; o2.frequency.value = freq * 1.003;
  lfo.frequency.value = 5.2; lg.gain.value = freq * 0.004; lfo.connect(lg); lg.connect(o1.frequency); lg.connect(o2.frequency);
  const m2 = ctx.createGain(); m2.gain.value = 0.5; o2.connect(m2); m2.connect(f); o1.connect(f); f.connect(g); g.connect(sfxGain);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.22, t + 0.04); g.gain.exponentialRampToValueAtTime(0.16, t + 0.25);
  [o1, o2, lfo].forEach(o => o.start(t));
  let off = false;
  return () => { if (off) return; off = true; const e = ctx.currentTime; g.gain.cancelScheduledValues(e); g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), e); g.gain.exponentialRampToValueAtTime(0.0001, e + 0.12); [o1, o2, lfo].forEach(o => o.stop(e + 0.15)); };
}
function noise(t, dur, vol = 0.2, dest = sfxGain, hp = 4000) {
  if (!ctx) return;
  const len = Math.floor(ctx.sampleRate * dur), b = ctx.createBuffer(1, len, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const s = ctx.createBufferSource(); s.buffer = b;
  const f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
  const g = ctx.createGain(); g.gain.value = vol;
  s.connect(f); f.connect(g); g.connect(dest); s.start(t);
}

export function sfx(name) {
  if (!ctx) return;
  const t = ctx.currentTime;
  switch (name) {
    case 'jump': tone(300, t, 0.18, 'square', 0.12, sfxGain, 400); break;
    case 'coin': tone(988, t, 0.08, 'square', 0.12); tone(1319, t + 0.07, 0.22, 'square', 0.12); break;
    case 'ok': tone(523, t, 0.12, 'triangle', 0.3); tone(659, t + 0.1, 0.12, 'triangle', 0.3); tone(784, t + 0.2, 0.25, 'triangle', 0.3); break;
    case 'bad': tone(220, t, 0.18, 'sawtooth', 0.15); tone(185, t + 0.16, 0.3, 'sawtooth', 0.15); break;
    case 'click': tone(660, t, 0.05, 'triangle', 0.2); break;
    case 'star': [784, 988, 1175, 1568].forEach((f, i) => tone(f, t + i * 0.09, 0.25, 'triangle', 0.25)); break;
    case 'win': [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, t + i * 0.12, i === 5 ? 0.6 : 0.15, 'square', 0.12)); break;
    case 'step': noise(t, 0.05, 0.05, sfxGain, 1500); break;
    case 'splash': noise(t, 0.4, 0.25, sfxGain, 800); break;
    case 'bite': noise(t, 0.08, 0.35, sfxGain, 2500); tone(180, t, 0.08, 'square', 0.1); break;
    case 'hop': tone(200, t, 0.15, 'sine', 0.3, sfxGain, 300); break;
    case 'talk': tone(520 + Math.random() * 120, t, 0.06, 'sine', 0.12); break;
  }
}

// --- musik ---
const N = n => 440 * Math.pow(2, (n - 69) / 12);
const SONGS = {
  menu: { bpm: 112, mel: [72, 74, 76, 79, 76, 74, 72, -1, 74, 76, 79, 81, 79, 76, 74, -1, 72, 74, 76, 79, 81, 79, 76, 74, 72, 76, 74, 72, 67, -1, 72, -1], bass: [48, 48, 55, 55, 53, 53, 55, 55], wave: 'triangle' },
  desa: { bpm: 104, mel: [67, 69, 72, 74, 72, 69, 67, -1, 64, 67, 69, 72, 69, 67, 64, -1, 67, 69, 72, 76, 74, 72, 69, 72, 74, 72, 69, 67, 64, 67, 67, -1], bass: [48, 52, 55, 52, 45, 48, 52, 48], wave: 'triangle' },
  hutan: { bpm: 92, mel: [69, -1, 72, 74, 76, -1, 74, 72, 69, -1, 67, 69, 72, -1, -1, -1, 76, -1, 79, 76, 74, -1, 72, 74, 69, -1, 72, 69, 67, -1, 69, -1], bass: [45, 45, 52, 52, 43, 43, 50, 50], wave: 'sine' },
  pantai: { bpm: 120, mel: [76, 74, 72, 74, 76, 76, 76, -1, 74, 74, 74, -1, 76, 79, 79, -1, 76, 74, 72, 74, 76, 76, 76, 76, 74, 74, 76, 74, 72, -1, -1, -1], bass: [48, 55, 48, 55, 43, 50, 48, 55], wave: 'square' },
  kota: { bpm: 116, mel: [72, -1, 76, 79, 77, 76, 74, -1, 72, 74, 76, 72, 69, -1, 67, -1, 72, -1, 76, 79, 81, 79, 77, 76, 74, 76, 77, 74, 72, -1, -1, -1], bass: [48, 48, 45, 45, 41, 41, 43, 43], wave: 'triangle' },
  stasiun: { bpm: 132, mel: [67, 67, 72, 72, 76, 76, 72, -1, 74, 74, 77, 77, 76, 74, 72, -1, 67, 67, 72, 72, 76, 79, 81, 79, 77, 76, 74, 71, 72, -1, 72, -1], bass: [48, 55, 48, 55, 43, 50, 48, 55], wave: 'square' },
  pasar: { bpm: 108, mel: [69, 72, 74, 72, 69, -1, 67, 69, 72, -1, 69, 67, 64, -1, -1, -1, 69, 72, 76, 74, 72, 74, 72, 69, 67, 69, 72, 69, 69, -1, -1, -1], bass: [45, 45, 52, 45, 41, 41, 43, 45], wave: 'triangle' },
  zoo: { bpm: 118, mel: [72, 72, 79, 79, 81, 81, 79, -1, 77, 77, 76, 76, 74, 74, 72, -1, 79, 79, 77, 77, 76, 76, 74, -1, 79, 79, 77, 77, 76, 76, 74, -1], bass: [48, 53, 48, 55, 48, 53, 55, 48], wave: 'triangle' },
  kemah: { bpm: 96, mel: [67, -1, 72, -1, 72, 74, 76, -1, 76, -1, 74, 72, 74, -1, -1, -1, 72, -1, 76, -1, 79, 76, 74, -1, 72, -1, 69, 71, 72, -1, -1, -1], bass: [48, 48, 53, 53, 43, 43, 48, 48], wave: 'sine' },
  taman: { bpm: 118, mel: [72, 76, 79, 76, 77, 74, 72, -1, 71, 74, 77, 74, 76, 72, 67, -1, 72, 76, 79, 84, 81, 79, 77, 76, 74, 77, 76, 74, 72, -1, 72, -1], bass: [48, 55, 53, 55, 48, 55, 43, 48], wave: 'triangle' },
  candi: { bpm: 84, mel: [72, 74, 76, 79, 81, -1, 79, 76, 74, -1, 72, -1, 69, 72, 74, -1, 76, 79, 76, 74, 72, -1, 69, 67, 69, -1, 72, -1, -1, -1, -1, -1], bass: [45, 45, 52, 52, 48, 48, 52, 52], wave: 'sine' },
  merdeka: { bpm: 126, mel: [67, 72, 72, 74, 76, 76, 74, 72, 74, 76, 77, 79, 79, -1, 76, -1, 77, 76, 74, 72, 74, 72, 71, 67, 69, 71, 72, 74, 72, -1, 72, -1], bass: [48, 48, 43, 43, 41, 43, 48, 48], wave: 'square' },
};

export function playMusic(name) {
  initAudio(); if (!ctx) return;
  if (song === SONGS[name]) return;
  song = SONGS[name]; step = 0; nextTime = ctx.currentTime + 0.1;
  if (!seqTimer) seqTimer = setInterval(schedule, 50);
}
function schedule() {
  if (!ctx || !song) return;
  const sp = 60 / song.bpm / 2;
  while (nextTime < ctx.currentTime + 0.2) {
    const m = song.mel[step % song.mel.length];
    if (m > 0) tone(N(m), nextTime, sp * 1.6, song.wave, song.wave === 'square' ? 0.12 : 0.28, musicGain);
    if (step % 4 === 0) { const b = song.bass[(step / 4) % song.bass.length]; tone(N(b), nextTime, sp * 3.5, 'triangle', 0.32, musicGain); tone(N(b + 12), nextTime, sp * 2.5, 'sine', 0.14, musicGain); }
    if (step % 2 === 0) noise(nextTime, 0.04, step % 8 === 4 ? 0.12 : 0.05, musicGain, step % 8 === 4 ? 1800 : 7000);
    if (step % 8 === 0) tone(90, nextTime, 0.18, 'sine', 0.6, musicGain, -40);
    nextTime += sp; step++;
  }
}
export function setMusic(on) { musicOn = on; if (musicGain) musicGain.gain.value = on ? MUSIC_VOL : 0; }
export function isMusic() { return musicOn; }

// --- narasi ---
// Pilih suara bahasa Indonesia yang paling alami di perangkat ini (suara "Google", "Natural", "Enhanced/Premium" biasanya jauh lebih halus).
let idVoice = null;
function voiceScore(v) {
  let s = 0; const n = v.name.toLowerCase();
  if (/^id|^in[-_]/i.test(v.lang)) s += 100; else return -1;
  if (/natural|neural|online/.test(n)) s += 40;
  if (/premium|enhanced|siri/.test(n)) s += 35;
  if (/google/.test(n)) s += 30;
  if (/damayanti|gadis|ardi|wanita|female/.test(n)) s += 10;
  if (!v.localService) s += 5;
  return s;
}
function pickVoice() {
  try { const vs = speechSynthesis.getVoices().filter(v => voiceScore(v) > 0).sort((a, b) => voiceScore(b) - voiceScore(a)); idVoice = vs[0] || null; } catch (e) { }
}
try { pickVoice(); speechSynthesis.onvoiceschanged = pickVoice; } catch (e) { }
export const voiceName = () => idVoice ? idVoice.name : 'bawaan';

function clean(text) {
  return String(text)
    .replace(/m²/g, ' meter persegi').replace(/(\d+)\s*m\b/g, '$1 meter')
    .replace(/(\d+)\/(\d+)/g, '$1 per $2')
    .replace(/=\s*…/g, ' sama dengan berapa').replace(/=/g, ' sama dengan ')
    .replace(/\+/g, ' tambah ').replace(/×/g, ' kali ').replace(/÷/g, ' dibagi ').replace(/−/g, ' kurang ')
    .replace(/…/g, ' ').replace(/[_]+/g, ' ').replace(/\s+/g, ' ').trim();
}
// pecah jadi kalimat agar ada jeda alami di antaranya
function sentences(t) { return t.match(/[^.!?]+[.!?]*/g)?.map(x => x.trim()).filter(Boolean) || [t]; }

let speakId = 0;
/**
 * speak("teks") atau speak(["pertanyaan", 900, "pilihan 1", 450, "pilihan 2"]):
 * angka di dalam array = jeda (milidetik) sebelum bagian berikutnya.
 */
export function speak(parts, rate = 1) {
  if (!voiceOn) return;
  try {
    speechSynthesis.cancel();
    const id = ++speakId;
    const queue = [];
    for (const p of Array.isArray(parts) ? parts : [parts]) {
      if (typeof p === 'number') { queue.push(p); continue; }
      // utuh punya file suara? putar itu. Kalau tidak, cek per kalimat; sisanya dibacakan suara HP.
      const f = voFile(p); if (f) { queue.push({ f, t: clean(p) }); continue; }
      const ss = sentences(noEmo(p)); ss.forEach((x, i) => { if (i) queue.push(260); const g = voFile(x); queue.push(g ? { f: g, t: clean(x) } : clean(x)); });
    }
    const next = () => {
      if (id !== speakId || !queue.length) return;
      const item = queue.shift();
      if (typeof item === 'number') { setTimeout(next, item); return; }
      if (typeof item === 'object') {
        let done = false; const go = () => { if (done) return; done = true; clearTimeout(guard); next(); };
        const fallback = () => { if (done) return; done = true; clearTimeout(guard); queue.unshift(item.t); next(); };
        const guard = setTimeout(go, 20000);
        if (!voEl) { voEl = new Audio(); voEl.setAttribute('playsinline', ''); }
        voEl.onended = go; voEl.onerror = fallback;
        voEl.src = 'audio/vo/' + item.f + '.mp3'; voEl.currentTime = 0;
        voEl.play().catch(fallback);
        return;
      }
      if (!item) { next(); return; }
      const u = new SpeechSynthesisUtterance(item);
      u.lang = idVoice ? idVoice.lang : 'id-ID'; if (idVoice) u.voice = idVoice;
      u.rate = rate; u.pitch = 1; u.volume = 1;
      let done = false; const go = () => { if (done) return; done = true; next(); };
      u.onend = go; u.onerror = go;
      setTimeout(go, 1500 + item.length * 110); // pengaman bila onend tidak terpanggil (sebagian HP)
      speechSynthesis.speak(u);
    };
    next();
  } catch (e) { }
}
export function stopSpeak() { speakId++; try { speechSynthesis.cancel(); } catch (e) { } try { if (voEl && !voEl.paused) voEl.pause(); } catch (e) { } }
export function setVoice(on) { voiceOn = on; if (!on) stopSpeak(); }
export function isVoice() { return voiceOn; }
