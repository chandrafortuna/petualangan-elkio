// Taman Huruf: mini game belajar membaca untuk anak TK (huruf, suku kata, kata, kalimat).
// Semua petunjuk dibacakan, tombol besar, tanpa batas waktu, dan salah tidak dihukum (cukup "coba lagi").
import { sfx, speak } from './audio.js?v=202612201612';
import { shuffle, take, pick } from './questions.js?v=202612201612';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const SPK = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const starsOf = m => m === 0 ? 3 : m <= 3 ? 2 : 1;
const dots = (n, cur) => `<div class="prog">${Array.from({ length: n }, (_, i) => `<i class="${i < cur ? 'ok' : i === cur ? 'cur' : ''}"></i>`).join('')}</div>`;

// ---------- data ----------
// A: suku kata terbuka, B: ada suku kata tertutup, C: tiga suku kata
export const KATA_TK = {
  A: [['BO-LA', '⚽'], ['BU-KU', '📖'], ['SA-PI', '🐄'], ['RO-TI', '🍞'], ['TO-PI', '🧢'], ['KU-DA', '🐴'], ['SU-SU', '🥛'], ['GI-GI', '🦷'], ['RU-SA', '🦌'], ['KO-PI', '☕'], ['SA-PU', '🧹'], ['BA-JU', '👕'], ['DA-DU', '🎲'], ['KE-JU', '🧀']],
  B: [['I-KAN', '🐟'], ['BU-LAN', '🌙'], ['KA-PAL', '🚢'], ['MO-BIL', '🚗'], ['A-PEL', '🍎'], ['JE-RUK', '🍊'], ['TE-LUR', '🥚'], ['GA-JAH', '🐘'], ['HU-JAN', '🌧️'], ['TO-MAT', '🍅'], ['NA-NAS', '🍍'], ['SE-MUT', '🐜'], ['KO-TAK', '📦']],
  C: [['SE-PA-TU', '👟'], ['KE-LIN-CI', '🐇'], ['SE-PE-DA', '🚲'], ['KE-RE-TA', '🚆'], ['KE-LA-PA', '🥥'], ['PE-SA-WAT', '✈️'], ['BO-NE-KA', '🧸']],
};
const word = w => ({ syl: w[0].split('-'), text: w[0].replace(/-/g, ''), pic: w[1] });
const KALIMAT = [
  ['INI BOLA', '⚽'], ['AKU MINUM SUSU', '🥛'], ['KIO MAIN BOLA', '🧒⚽'], ['PAPAP BACA BUKU', '👨📖'], ['KAKA EL NAIK SEPEDA', '🧒🚲'],
];
// nama huruf untuk dibacakan
const NAMA = { a: 'a', b: 'be', c: 'ce', d: 'de', e: 'e', f: 'ef', g: 'ge', h: 'ha', i: 'i', j: 'je', k: 'ka', l: 'el', m: 'em', n: 'en', o: 'o', p: 'pe', q: 'ki', r: 'er', s: 'es', t: 'te', u: 'u', v: 've', w: 'we', x: 'eks', y: 'ye', z: 'zet' };
export const nama = ch => NAMA[ch.toLowerCase()] || ch;
const CONF = [['b', 'd', 'p'], ['m', 'n', 'u'], ['a', 'o', 'e'], ['v', 'w', 'y'], ['s', 'z', 'c'], ['h', 'k', 'r']];

// ---------- huruf besar / kecil ----------
const CKEY = 'petualangan-elkio-huruf';
const getCase = () => { try { return JSON.parse(localStorage.getItem(CKEY))?.case || 'mix'; } catch (e) { return 'mix'; } };
const setCase = c => { try { localStorage.setItem(CKEY, JSON.stringify({ case: c })); } catch (e) { } };
const CASES = { mix: ['Aa', 'Huruf besar dan kecil'], up: ['AA', 'Huruf besar saja'], low: ['aa', 'Huruf kecil saja'] };
// mix: bergantian tiap ronde
const fmt = (s, r) => { const c = getCase(); return c === 'up' || (c === 'mix' && r % 2 === 0) ? s.toUpperCase() : s.toLowerCase(); };

// kerangka panel: tombol bacakan + tombol Aa, isi diganti tiap ronde
function frame(ctx, onSay, onCase) {
  ctx.html(`<div class="hbar"><button class="ibtn hsay" title="Bacakan lagi">${SPK}</button>
    <button class="hcase" title="${CASES[getCase()][1]}">${CASES[getCase()][0]}</button></div><div class="hbody"></div>`);
  ctx.$('.hsay').onclick = () => { sfx('click'); onSay(); };
  const cb = ctx.$('.hcase');
  if (!onCase) cb.style.visibility = 'hidden';
  cb.onclick = () => {
    const order = ['mix', 'up', 'low'], c = order[(order.indexOf(getCase()) + 1) % 3]; setCase(c);
    cb.textContent = CASES[c][0]; cb.title = CASES[c][1]; sfx('click'); speak(CASES[c][1]); onCase?.();
  };
  return ctx.$('.hbody');
}
function wrong(el) { sfx('bad'); el.classList.remove('hwrong'); void el.offsetWidth; el.classList.add('hwrong'); speak(pick(['Coba lagi, yuk!', 'Hampir! Coba lagi, ya.', 'Belum, ayo coba yang lain.'])); }
const cheer = () => pick(['Pintar!', 'Hebat!', 'Betul!', 'Keren!', 'Bagus sekali!']);

// ---------- 1. pasangan huruf besar & kecil ----------
function hpasang(ctx) {
  return new Promise(resolve => {
    const N = 6, letters = take('abcdefghijklmnoprstuwyz'.split(''), N);
    let r = 0, m = 0, say = () => { };
    const body = frame(ctx, () => say());
    const round = () => {
      const t = letters[r], up = r % 2 === 0; // ganjil-genap: besar→kecil lalu kecil→besar
      const grp = CONF.find(g => g.includes(t));
      let pool = 'abcdefghijklmnoprstuvwyz'.split('').filter(x => x !== t && !(['i', 'l', 'j'].includes(t) && ['i', 'l', 'j'].includes(x)));
      const ds = []; if (grp && r >= 2) ds.push(...shuffle(grp.filter(x => x !== t)).slice(0, 1));
      for (const x of shuffle(pool)) { if (ds.length >= 2) break; if (!ds.includes(x)) ds.push(x); }
      const opts = shuffle([t, ...ds]);
      const show = up ? t.toUpperCase() : t, need = up ? 'kecil' : 'besar';
      body.innerHTML = `${dots(N, r)}<div class="hcard hbig">${esc(show)}</div>
        <p class="info">Mana huruf ${need}nya?</p>
        <div class="hrow">${opts.map(o => `<button class="htile" data-v="${o}">${esc(up ? o : o.toUpperCase())}</button>`).join('')}</div>`;
      say = () => speak([`Ini huruf ${nama(t)} ${up ? 'besar' : 'kecil'}.`, 500, `Mana huruf ${nama(t)} ${need}?`]); say();
      let done = false;
      body.querySelectorAll('.htile').forEach(b => b.onclick = async () => {
        if (done) return;
        if (b.dataset.v !== t) { m++; wrong(b); return; }
        done = true; b.classList.add('hok'); sfx('ok'); speak(`${cheer()} Huruf ${nama(t)}.`);
        if (!await ctx.wait(1300)) return;
        if (++r >= N) resolve(starsOf(m)); else round();
      });
    };
    round();
  });
}

// ---------- 2. dengar suku kata ----------
function hsuku(ctx) {
  return new Promise(resolve => {
    const N = 6, K = 'bkmsptdlrng'.split('').filter(c => c !== 'g'), V = 'aiueo'.split('');
    let r = 0, m = 0, say = () => { }, cur = null;
    const body = frame(ctx, () => say(), () => cur && render(cur));
    const make = () => {
      const k = pick(K), v = pick(V), t = k + v;
      // ronde awal: konsonan sama, vokal beda (ba bi bu); ronde akhir: vokal sama, konsonan beda (ba ka ma)
      const ds = r < 3 ? shuffle(V.filter(x => x !== v)).slice(0, 2).map(x => k + x) : shuffle(K.filter(x => x !== k)).slice(0, 2).map(x => x + v);
      return { t, opts: shuffle([t, ...ds]) };
    };
    const render = q => {
      body.innerHTML = `${dots(N, r)}<div class="hcard hear">${SPK}<span>Dengarkan</span></div>
        <div class="hrow">${q.opts.map(o => `<button class="htile wide" data-v="${o}">${esc(fmt(o, r))}</button>`).join('')}</div>`;
      body.querySelector('.hear').onclick = () => say();
      let done = false;
      body.querySelectorAll('.htile').forEach(b => b.onclick = async () => {
        if (done) return;
        if (b.dataset.v !== q.t) { m++; wrong(b); setTimeout(() => ctx.alive && speak(q.t), 1300); return; }
        done = true; b.classList.add('hok'); sfx('ok'); speak([cheer(), 300, q.t]);
        if (!await ctx.wait(1300)) return;
        if (++r >= N) resolve(starsOf(m)); else { cur = make(); render(cur); say(); }
      });
    };
    cur = make(); say = () => speak(['Ketuk tulisan yang bunyinya', 400, cur.t, 700, cur.t]);
    render(cur); say();
  });
}

// ---------- 3. gabung suku kata ----------
function hgabung(ctx) {
  return new Promise(resolve => {
    const list = [...take(KATA_TK.A, 2), ...take(KATA_TK.B, 2), ...take(KATA_TK.C, 1)].map(word);
    const allSyl = [...new Set(Object.values(KATA_TK).flat().flatMap(w => w[0].split('-')))];
    let r = 0, m = 0, say = () => { };
    const body = frame(ctx, () => say(), () => render());
    let filled = 0, wrongHere = 0;
    const render = () => {
      const w = list[r];
      const extra = pick(allSyl.filter(s => !w.syl.includes(s)));
      const tiles = shuffle([...w.syl.map((s, i) => ({ s, i })), { s: extra, i: -1 }]);
      body.innerHTML = `${dots(list.length, r)}<div class="hpic">${w.pic}</div>
        <div class="hslots">${w.syl.map((s, i) => `<div class="hslot ${i < filled ? 'on' : ''}">${i < filled ? esc(fmt(s, r)) : ''}</div>`).join('')}</div>
        <div class="hrow">${tiles.map(t => `<button class="htile wide" data-i="${t.i}" data-s="${t.s}">${esc(fmt(t.s, r))}</button>`).join('')}</div>`;
      body.querySelectorAll('.htile').forEach(b => { if (+b.dataset.i >= 0 && +b.dataset.i < filled) b.classList.add('used'); });
      body.querySelectorAll('.htile').forEach(b => b.onclick = async () => {
        if (b.classList.contains('used') || filled >= w.syl.length) return;
        // suku kata kembar (SU-SU) boleh diambil dari tile mana saja
        if (b.dataset.s !== w.syl[filled]) {
          m++; wrongHere++; wrong(b);
          if (wrongHere >= 2) body.querySelectorAll('.htile').forEach(x => { if (x.dataset.s === w.syl[filled] && !x.classList.contains('used')) x.classList.add('hhint'); });
          return;
        }
        wrongHere = 0; b.classList.add('used'); body.querySelectorAll('.hhint').forEach(x => x.classList.remove('hhint'));
        const slot = body.querySelectorAll('.hslot')[filled]; slot.textContent = fmt(w.syl[filled], r); slot.classList.add('on');
        sfx('hop'); speak(w.syl[filled].toLowerCase()); filled++;
        if (filled === w.syl.length) {
          sfx('ok'); body.querySelector('.hslots').classList.add('hdone');
          speak([...w.syl.flatMap(s => [s.toLowerCase(), 350]), w.text.toLowerCase() + '!', 400, cheer()]);
          if (!await ctx.wait(2600)) return;
          filled = 0; if (++r >= list.length) return resolve(starsOf(m));
          render(); say();
        }
      });
    };
    say = () => { const w = list[r]; speak([`Ini gambar ${w.text.toLowerCase()}.`, 500, `Ayo susun kata ${w.text.toLowerCase()}!`]); };
    render(); say();
  });
}

// ---------- 4. baca kata, pilih gambar ----------
function hbaca(ctx) {
  return new Promise(resolve => {
    const list = [...take(KATA_TK.A, 2), ...take(KATA_TK.B, 2), ...take(KATA_TK.C, 2)].map(word);
    const all = Object.values(KATA_TK).flat().map(word);
    let r = 0, m = 0, say = () => { };
    const body = frame(ctx, () => say(), () => render());
    const opts = list.map(w => shuffle([w, ...take(all.filter(x => x.pic !== w.pic), 2)]));
    const render = () => {
      const w = list[r];
      body.innerHTML = `${dots(list.length, r)}<div class="hcard hbig word">${esc(fmt(w.text, r))}</div>
        <button class="btn small ghost hhelp">🔊 Bantu baca</button>
        <div class="hrow">${opts[r].map(o => `<button class="htile pic" data-v="${o.text}">${o.pic}</button>`).join('')}</div>`;
      body.querySelector('.hhelp').onclick = () => { sfx('click'); speak([...w.syl.flatMap(s => [s.toLowerCase(), 450])]); };
      let done = false;
      body.querySelectorAll('.htile').forEach(b => b.onclick = async () => {
        if (done) return;
        if (b.dataset.v !== w.text) { m++; wrong(b); return; }
        done = true; b.classList.add('hok'); sfx('ok'); speak([cheer(), 300, w.text.toLowerCase()]);
        if (!await ctx.wait(1500)) return;
        if (++r >= list.length) resolve(starsOf(m)); else { render(); say(); }
      });
    };
    say = () => speak('Baca katanya, lalu ketuk gambar yang cocok.');
    render(); say();
  });
}

// ---------- 5. susun kalimat ----------
function hkalimat(ctx) {
  return new Promise(resolve => {
    let r = 0, m = 0, say = () => { }, placed = 0;
    const body = frame(ctx, () => say(), () => render());
    const render = () => {
      const [s, pic] = KALIMAT[r], words = s.split(' ');
      let order = shuffle(words.map((w, i) => ({ w, i })));
      if (order.every((o, k) => o.i === k)) order.reverse();
      body.innerHTML = `${dots(KALIMAT.length, r)}<div class="hpic">${pic}</div>
        <div class="hsent">${words.map((w, i) => `<span class="hslot w ${i < placed ? 'on' : ''}">${i < placed ? esc(fmt(w, r)) : ''}</span>`).join('')}</div>
        <div class="hrow">${order.map(o => `<button class="htile wide" data-w="${o.w}">${esc(fmt(o.w, r))}</button>`).join('')}</div>`;
      body.querySelectorAll('.htile').forEach(b => b.onclick = async () => {
        if (b.classList.contains('used') || placed >= words.length) return;
        if (b.dataset.w !== words[placed]) { m++; wrong(b); return; }
        b.classList.add('used'); const sl = body.querySelectorAll('.hsent .hslot')[placed]; sl.textContent = fmt(words[placed], r); sl.classList.add('on');
        sfx('hop'); speak(words[placed].toLowerCase()); placed++;
        if (placed === words.length) {
          sfx('ok'); body.querySelector('.hsent').classList.add('hdone'); speak([s.toLowerCase() + '.', 500, cheer()]);
          if (!await ctx.wait(2600)) return;
          placed = 0; if (++r >= KALIMAT.length) return resolve(starsOf(m));
          render(); say();
        }
      });
    };
    say = () => speak(r === 0 ? 'Lihat gambarnya. Susun kata-katanya menjadi kalimat, mulai dari kata pertama.' : 'Ayo susun kalimat berikutnya!');
    render(); say();
  });
}

// ---------- berburu huruf: susun huruf yang ditemukan di level ----------
function hburu(ctx) {
  return new Promise(resolve => {
    const W = ctx.post.word, pic = ctx.post.pic, letters = W.split('');
    const r = getCase() === 'low' ? 1 : getCase() === 'up' ? 0 : Math.round(Math.random());
    let placed = 0, m = 0;
    const say = () => speak([`Kamu menemukan semua balon huruf!`, 400, `Ini gambar ${W.toLowerCase()}.`, 400, `Susun hurufnya menjadi kata ${W.toLowerCase()}.`]);
    const body = frame(ctx, say);
    let order = shuffle(letters.map((c, i) => ({ c, i }))); if (order.every((o, k) => o.i === k)) order.reverse();
    body.innerHTML = `<div class="hpic">${pic}</div>
      <div class="hslots">${letters.map(() => '<div class="hslot sm"></div>').join('')}</div>
      <div class="hrow">${order.map(o => `<button class="htile" data-c="${o.c}">${esc(fmt(o.c, r))}</button>`).join('')}</div>`;
    body.querySelectorAll('.htile').forEach(b => b.onclick = async () => {
      if (b.classList.contains('used') || placed >= letters.length) return;
      if (b.dataset.c !== letters[placed]) { m++; wrong(b); return; }
      b.classList.add('used'); const sl = body.querySelectorAll('.hslot')[placed]; sl.textContent = fmt(letters[placed], r); sl.classList.add('on');
      sfx('hop'); speak(nama(letters[placed])); placed++;
      if (placed === letters.length) {
        sfx('win'); body.querySelector('.hslots').classList.add('hdone');
        speak([...letters.flatMap(c => [nama(c), 250]), 300, W.toLowerCase() + '!', 400, cheer()]);
        await ctx.wait(3000); resolve(starsOf(m));
      }
    });
    say();
  });
}

export const HURUF_MISSIONS = { hpasang, hsuku, hgabung, hbaca, hkalimat, hburu };
