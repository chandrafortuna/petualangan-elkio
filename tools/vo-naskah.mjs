// Susun daftar naskah suara ber-ID dari data game → tools/vo-naskah.json (dipakai tools/vo.mjs). Jalankan: node tools/vo-naskah.mjs
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname, R = ROOT + 'js/';
const { LEVELS, TAMAN, MUTIARA } = await import(R + 'levels.js');
const Q = await import(R + 'questions.js');
const { BANK, URUT } = await import(R + 'bank.js');
const mis = fs.readFileSync(R + 'missions.js', 'utf8'), main = fs.readFileSync(R + 'main.js', 'utf8') + fs.readFileSync(R + 'aktivitas.js', 'utf8'), fauna = fs.readFileSync(R + 'fauna.js', 'utf8'), hur = fs.readFileSync(R + 'huruf.js', 'utf8');
// ambil data huruf.js tanpa menjalankan audio
const H = await import('data:text/javascript,' + encodeURIComponent(hur.replace(/^import .*$/gm, '').replace(/export const HURUF_MISSIONS[^\n]*/, '') + '\nexport { KALIMAT, NAMA };'));
const noEmo = s => s.replace(/[\p{Extended_Pictographic}\u{1F1E6}-\u{1F1FF}\u{FE0F}\u{200D}]/gu, '').replace(/\s+/g, ' ').trim();
const clean = s => noEmo(s.replace(/…/g, '...'));
const key = s => s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
// suara per tokoh: Bu Guru → 'guru', perempuan → 'perempuan', laki-laki → 'laki' (dibaca dari data karakter)
const chr = fs.readFileSync(R + 'character.js', 'utf8'), NPCV = {};
for (const [, k, n, rest] of chr.matchAll(/^  (\w+): \{ name: '([^']+)'([^\n]*)\},?$/gm))
  NPCV[k] = /Bu Guru/.test(n) ? 'guru' : (/^(Bu |Nenek)/.test(n) || /hat: 'hijab'|hair: 'long'|hair: 'bun'/.test(rest) || (/skirt: true/.test(rest) && !/^(Pak|Kakek|Mbah)/.test(n))) ? 'perempuan' : 'laki';
const STYLE_VOICE = { narator: 'narator', instruksi: 'narator', soal: 'narator', tk: 'guru', huruf: 'guru' };
let who = null; // tokoh yang sedang bicara (untuk gaya 'tokoh')
const seen = new Map(); const groups = []; let cur;
const grp = (prio, t, style) => { cur = { prio, t, style, rows: [] }; groups.push(cur); };
const add = (id, s) => { s = clean(s); const k = key(s); if (!k || seen.has(k)) return; seen.set(k, id); cur.rows.push([id, s, cur.style === 'tokoh' ? NPCV[who] || 'laki' : STYLE_VOICE[cur.style] || 'narator']); };
const slug = s => key(s).replace(/ /g, '-');

// ---- PRIORITAS 1 ----
grp(1, 'Pembuka level', 'narator');
LEVELS.forEach(L => add(`intro-L${L.id}`, L.intro)); add('intro-taman', TAMAN.intro); add('intro-mutiara', MUTIARA.intro);
grp(1, 'Dialog tokoh: 10 level', 'tokoh');
for (const L of LEVELS) for (const p of L.posts) { who = p.npc; [].concat(p.say).forEach((s, i) => add(`L${L.id}-P${p.n}-${i + 1}`, s)); add(`L${L.id}-P${p.n}-win`, p.win); }
grp(4, 'Taman Huruf: dialog tokoh', 'tokoh');
for (const p of TAMAN.posts) { who = p.npc; p.say.forEach((s, i) => add(`T-P${p.n}-${i + 1}`, s)); add(`T-P${p.n}-win`, p.win); }
for (const p of MUTIARA.posts) { who = p.npc; p.say.forEach((s, i) => add(`M-P${p.n}-${i + 1}`, s)); add(`M-P${p.n}-win`, p.win); }
grp(4, 'Taman Huruf: petunjuk dan pujian', 'tk');
for (const s of ['Baca katanya, lalu ketuk gambar yang cocok.', 'Lihat gambarnya.', 'Susun kata-katanya menjadi kalimat, mulai dari kata pertama.', 'Ayo susun kalimat berikutnya!', 'Ketuk tulisan yang bunyinya', 'Kamu menemukan semua balon huruf!', 'Ada balon huruf tersembunyi di sini!', 'Kumpulkan semuanya, lalu susun menjadi kata.', 'Hebat! Kamu sudah menyelesaikan semua pos di Taman Huruf. Kamu pintar membaca!', 'Huruf besar dan kecil', 'Huruf besar saja', 'Huruf kecil saja']) add('tk-' + slug(s).slice(0, 28), s);
for (const s of ['Coba lagi, yuk!', 'Hampir!', 'Coba lagi, ya.', 'Belum, ayo coba yang lain.', 'Pintar!', 'Hebat!', 'Betul!', 'Keren!', 'Bagus sekali!']) add('puji-' + slug(s), s);
for (let n = 1; n <= 5; n++) add(`tk-masih-${n}`, `Masih ada ${n} balon lagi.`);
grp(4, 'Taman Huruf: nama huruf', 'huruf');
const NAMA = H.NAMA;
for (const c of 'abcdefghijklmnopqrstuvwxyz') add(`huruf-${c}`, `Huruf ${NAMA[c]}!`);
for (const c of 'abcdefghijklmnopqrstuvwxyz') add(`nama-${c}`, NAMA[c]);
for (const c of 'abcdefghijklmnoprstuwyz') for (const [a, b] of [['besar', 'kecil'], ['kecil', 'besar']]) { add(`pasang-${c}-${a}`, `Ini huruf ${NAMA[c]} ${a}.`); add(`tanya-${c}-${b}`, `Mana huruf ${NAMA[c]} ${b}?`); }
grp(4, 'Taman Huruf: suku kata (tulis huruf kecil, baca sebagai satu bunyi)', 'huruf');
const syl = new Set(); for (const k of 'bkmsptdlrn') for (const v of 'aiueo') syl.add(k + v);
Object.values(H.KATA_TK).flat().forEach(w => w[0].toLowerCase().split('-').forEach(s => syl.add(s)));
[...syl].forEach(s => add(`suku-${s}`, s));
grp(4, 'Taman Huruf: kata dan kalimat', 'huruf');
const words = [...Object.values(H.KATA_TK).flat().map(w => w[0].replace(/-/g, '').toLowerCase()), ...LEVELS.map(l => l.hunt.word.toLowerCase())];
for (const w of new Set(words)) { add(`kata-${w}`, w); add(`gambar-${w}`, `Ini gambar ${w}.`); }
for (const w of new Set(words)) add(`susun-${w}`, `Ayo susun kata ${w}!`);
for (const l of LEVELS) add(`hurufnya-${l.hunt.word.toLowerCase()}`, `Susun hurufnya menjadi kata ${l.hunt.word.toLowerCase()}.`);
H.KALIMAT.forEach(([s], i) => { add(`kalimat-${i + 1}`, s.toLowerCase() + '.'); s.toLowerCase().split(' ').forEach(w => add(`kata-${w}`, w)); });

// ---- PRIORITAS 2 ----
grp(2, 'Narasi sistem', 'narator');
LEVELS.slice(1).forEach(L => add(`buka-L${L.id}`, `Hore! Level ${L.name} sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.`));
const badgeNames = [...LEVELS.map(l => l.badge.name), ...[...main.matchAll(/\{ id: '\w+', name: '([^']+)'/g)].map(m => m[1])];
badgeNames.forEach(b => add('lencana-' + slug(b), 'Kamu mendapat lencana ' + b));
// ID sistem-N harus tetap walau kalimat baru disisipkan di kode: pakai ID lama untuk teks yang sama, kalimat baru dapat nomor berikutnya
{ const prev = new Map(); let max = 0;
  try { for (const g of JSON.parse(fs.readFileSync(R + '../tools/vo-naskah.json', 'utf8'))) for (const [id, t] of g.rows) { const m = id.match(/^sistem-(\d+)$/); if (m) { prev.set(t, id); max = Math.max(max, +m[1]); } } } catch (e) {}
  for (const m of main.matchAll(/speak\('([^']+)'\)/g)) add(prev.get(m[1]) || (prev.set(m[1], `sistem-${++max}`), prev.get(m[1])), m[1]); }
add('pilih-el', 'Aku Kaka El! Ayo bertualang!'); add('pilih-kio', 'Aku Kio! Ayo kita pergi!');
for (const m of fauna.matchAll(/name: '([^']+)', food: '[^']+', foodName: '([^']+)'/g)) add('makan-' + slug(m[1]), `${m[1][0].toUpperCase() + m[1].slice(1)} senang makan ${m[2]}.`);
for (const s of ['Nyam nyam!', 'Enak sekali!', 'Terima kasih!']) add('makan-' + slug(s), s);
grp(2, 'Instruksi mini game', 'instruksi');
let i = 0; for (const L of LEVELS) for (const p of L.posts) if (p.info) add(`info-${++i}`, p.info);
i = 0; for (const m of mis.matchAll(/speak\('([^']+)'\)/g)) add(`mini-${++i}`, m[1]);
for (const m of mis.matchAll(/speak\(\[[^,]+, \d+, '([^']+)'\]\)/g)) add(`mini-${++i}`, m[1]);
for (const m of mis.matchAll(/ctx\.post\.info \|\| '([^']+)'/g)) add(`mini-${++i}`, m[1]);
for (const n of [3, 4, 5]) add(`labirin-${n}`, `Pungut ${n} sampah, lalu keluar lewat gerbang di pojok kanan bawah.`);
for (const n of [1, 2, 3]) add(`juara-${n}`, `Kamu juara ${n}!`);
Q.FAKTA_SAMPAH.forEach((f, k) => add(`fakta-${k + 1}`, f[1]));
for (const s of ['Benar!', 'Pilihannya:', 'Benar! Hebat, kamu tidak menyerah.', 'Belum tepat. Coba sekali lagi!', 'Ups, bukan itu.', 'Uangnya pas. Terima kasih!', 'Lumayan', 'Ups, tersandung!']) add('umpan-' + slug(s).slice(0, 24), s);

// ---- PRIORITAS 3 ----
const banks = [['ipa', Q.IPA], ['pkn', Q.PKN], ['sejarah', Q.SEJARAH], ...Object.entries(BANK)];
for (const [b, data] of banks) { grp(3, `Soal: ${b}`, 'soal'); for (const d of ['mudah', 'sedang', 'sulit']) (data[d] || []).forEach((q, k) => add(`soal-${b}-${d}-${k + 1}`, q.q)); }
grp(3, 'Soal lain (urutan, tebak kata, jam, rumah adat)', 'soal');
i = 0; for (const k of Object.keys(URUT)) for (const r of URUT[k]) add(`urut-${k}-${++i}`, r.t);
i = 0; for (const d of ['mudah', 'sedang', 'sulit']) for (const k of Q.KATA[d]) if (typeof k[2] === 'string') add(`tebak-${++i}`, k[2]);
add('jam-1', 'Kereta berangkat pukul berapa?'); add('jam-2', 'Jam stasiun menunjukkan pukul berapa?');
for (const m of mis.slice(mis.indexOf('Rumah Gadang') - 20, mis.indexOf('const PROVS')).matchAll(/\{ name: '([^']+)'/g)) add('rumah-' + slug(m[1]), `Gambar ini adalah ${m[1]}. Rumah adat ini berasal dari provinsi...`);

// duplikat ID?
const ids = groups.flatMap(g => g.rows.map(r => r[0])); const dup = ids.filter((x, k) => ids.indexOf(x) !== k);
if (dup.length) { console.error('DUP', dup); process.exit(1); }
fs.writeFileSync(ROOT + 'tools/vo-naskah.json', JSON.stringify(groups, null, 0));
const P = [1, 2, 3].map(p => groups.filter(g => g.prio === p)); 
console.log(P.map((g, k) => `P${k + 1}: ${g.reduce((a, x) => a + x.rows.length, 0)} baris, ${g.reduce((a, x) => a + x.rows.reduce((b, r) => b + r[1].length, 0), 0)} karakter`).join('\n'), '\ntotal', ids.length);
