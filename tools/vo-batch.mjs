// Bagi naskah jadi batch untuk dikerjakan Claude di browser (AI Studio), lalu tulis naskah-browser.md.
// Jalankan: node tools/vo-batch.mjs
// tools/vo-batches.json dibuat sekali lalu dipakai ulang, supaya kode batch tidak bergeser.
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const groups = JSON.parse(fs.readFileSync(ROOT + 'tools/vo-naskah.json', 'utf8'));
const have = new Set(fs.readdirSync(ROOT + 'audio/vo').filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));
const md0 = fs.readFileSync(ROOT + 'tools/vo-md.mjs', 'utf8');
const STYLE = eval('(' + md0.match(/const STYLE = (\{[\s\S]*?\n\});/)[1] + ')');
const text = new Map(groups.flatMap(g => g.rows));
const styleOf = new Map(groups.flatMap(g => g.rows.map(r => [r[0], g.style])));
const voiceOf = new Map(groups.flatMap(g => g.rows.map(r => [r[0], r[2] || 'narator'])));
// pengisi suara per kelompok (Google AI Studio)
const VOICE = { narator: ['N', 'Leda', 'Narator'], guru: ['G', 'Sulafat', 'Bu Guru'], laki: ['L', 'Puck', 'Tokoh laki-laki'], perempuan: ['P', 'Aoede', 'Tokoh perempuan'] };
const BF = ROOT + 'tools/vo-batches.json', SIZE = 20;
let batches = fs.existsSync(BF) ? JSON.parse(fs.readFileSync(BF, 'utf8')) : {};
// batch dibuat sekali: kode lama tetap, kalimat yang belum masuk batch mana pun dibagi ke batch baru per suara & gaya
const inBatch = new Set(Object.values(batches).flat()), cnt = {};
for (const k of Object.keys(batches)) { const m = k.match(/^([NGLP])(\d+)$/); if (m) cnt[m[1]] = Math.max(cnt[m[1]] || 0, +m[2]); }
const pending = {};
for (const g of groups) for (const [id, , v = 'narator'] of g.rows) {
  if (inBatch.has(id) || have.has(id)) continue;
  const k = g.prio + '|' + v + '|' + g.style; (pending[k] ||= []).push(id);
}
// prioritas tinggi dapat nomor batch lebih dulu; prioritas berbeda tidak dicampur dalam satu batch
for (const [k, ids] of Object.entries(pending).sort((a, b) => a[0].split('|')[0] - b[0].split('|')[0])) {
  const P = VOICE[k.split('|')[1]][0];
  for (let i = 0; i < ids.length; i += SIZE) { cnt[P] = (cnt[P] || 0) + 1; batches[P + String(cnt[P]).padStart(2, '0')] = ids.slice(i, i + SIZE); }
}
// batch lama yang memuat kalimat yang sudah dihapus/diganti teksnya: buang ID yang tidak ada lagi
for (const k of Object.keys(batches)) batches[k] = batches[k].filter(id => text.has(id));
fs.writeFileSync(BF, JSON.stringify(batches, null, 1));
const keys = Object.keys(batches).filter(k => k !== 'B01'); // B01 (pembuka level, Leda) sudah selesai
const status = b => { const d = batches[b].filter(id => have.has(id)).length; return d === batches[b].length ? '✅ selesai' : d ? `${d}/${batches[b].length}` : 'belum'; };
const prioOf = new Map(groups.flatMap(g => g.rows.map(r => [r[0], g.prio])));
const V = b => VOICE[voiceOf.get(batches[b][0])];
const order = keys.slice().sort((a, b) => prioOf.get(batches[a][0]) - prioOf.get(batches[b][0]) || 'NGLP'.indexOf(a[0]) - 'NGLP'.indexOf(b[0]) || a.localeCompare(b));
let md = `# Suara via AI Studio + Claude di browser

Ada **4 pengisi suara**. Setiap batch hanya memakai satu suara dan satu gaya:

| Kode batch | Pengisi suara | Voice di AI Studio | Untuk |
|---|---|---|---|
| N01, N02, … | Narator | **Leda** | pembuka level, narasi, instruksi, soal |
| G01, G02, … | Bu Guru | **Sulafat** | Bu Guru Sari, Bu Guru Tina, petunjuk TK, huruf & kata di Taman Huruf |
| L01, L02, … | Tokoh laki-laki | **Puck** | Pak, Kakek, Mbah, Kak (laki-laki) |
| P01, P02, … | Tokoh perempuan | **Aoede** | Bu, Nenek, Kak (perempuan) selain Bu Guru |

Total **${keys.length} batch**, paling banyak ${SIZE} kalimat per batch. B01 (pembuka level, Leda) sudah selesai.
Urutan yang disarankan ada di tabel "Ringkasan batch": mulai dari prioritas 1.

## Cara pakai (untuk Papap)

1. Buka Google AI Studio di Chrome yang sudah login, lalu buka Claude di browser.
2. Salin **blok "Perintah untuk Claude di browser"**, ganti \`L01, P01\` dengan batch yang mau dikerjakan, lalu tempel ke Claude bersama bagian "Teks gaya" dan daftar kalimat batch tersebut.
3. Setelah selesai, kumpulkan file WAV hasil unduhan ke satu folder, **zip foldernya** (jangan diganti nama, jangan dibuka atau disimpan ulang, supaya urutan waktu unduhnya tidak berubah), lalu kirim ke sini bersama:
   - kode batch yang dikerjakan, dan
   - laporan dari Claude browser (baris yang dilewati atau diulang).
4. Saya cocokkan file dengan kode kalimatnya berdasarkan urutan unduh, lalu cek durasinya.

Tips: kerjakan 2 sampai 3 batch sekali jalan, sebaiknya dengan suara yang sama supaya voice tidak perlu sering diganti.

## Perintah untuk Claude di browser

\`\`\`\`
Tolong buatkan file suara di Google AI Studio (tab yang sudah terbuka, menu Generate speech) untuk batch: L01, P01.
Daftar kalimat ada di bawah perintah ini. Kerjakan batch sesuai urutan yang saya tulis.

Pengaturan (cek sekali di awal):
- Mode: Single-speaker audio
- Model: pilih model TTS yang sama untuk semua batch (catat nama modelnya di laporan)
- Temperature: 0.7

Untuk setiap batch:
1. Pilih Voice sesuai yang tertulis di judul batch (Leda, Sulafat, Puck, atau Aoede). Pastikan voice sudah benar sebelum Run.
2. Isi kolom Style instructions dengan teks gaya yang tertulis di judul batch (salin persis dari bagian "Teks gaya"). Kalau gayanya sama dengan batch sebelumnya, tidak perlu diganti.
3. Untuk setiap kalimat, mulai dari nomor 1 secara berurutan:
   a. Kosongkan kolom teks, lalu tempel HANYA teks kalimatnya (tanpa nomor, tanpa kode ID, tanpa tanda kutip tambahan).
   b. Klik Run dan tunggu sampai audio selesai dibuat.
   c. Unduh audionya SATU KALI. Pastikan unduhan selesai sebelum lanjut ke kalimat berikutnya.
4. Jangan mengubah teks kalimat sedikit pun. Jangan mengunduh ulang kalimat yang sudah diunduh.
5. Kalau satu kalimat gagal dua kali, LEWATI (jangan unduh apa pun untuk kalimat itu), catat kode ID-nya, lalu lanjut ke kalimat berikutnya.
6. Kalau hasil sebuah kalimat terdengar salah (salah baca, ada kata tambahan, voice salah), ulangi SAAT ITU JUGA sebelum pindah ke kalimat berikutnya: Run lagi, unduh lagi, lalu catat kode ID-nya sebagai "diulang". Jangan kembali ke kalimat lama setelah pindah.
7. Jangan menghapus atau mengganti nama file yang sudah diunduh.

Berhenti dan lapor ke saya kalau: diminta login, diminta pembayaran atau upgrade, muncul batas pemakaian (quota/rate limit), atau tampilan AI Studio berbeda dari yang dijelaskan di sini.

Di akhir, tulis laporan singkat:
- batch yang selesai dan voice yang dipakai,
- nama model yang dipakai,
- jumlah file yang diunduh per batch,
- kode ID yang dilewati dan yang diulang (kalau ada).
\`\`\`\`

## Teks gaya

${Object.entries(STYLE).map(([k, v]) => `**${k}**\n\`\`\`\n${v}\n\`\`\``).join('\n\n')}

## Ringkasan batch (urutan yang disarankan)

| Batch | Voice | Gaya | Prioritas | Jumlah | Status |
|---|---|---|---|---|---|
${order.map(b => `| ${b} | ${V(b)[1]} (${V(b)[2]}) | ${styleOf.get(batches[b][0])} | P${prioOf.get(batches[b][0])} | ${batches[b].length} | ${status(b)} |`).join('\n')}

## Daftar kalimat per batch

${order.map(b => `### ${b} (voice: ${V(b)[1]}, gaya: ${styleOf.get(batches[b][0])})\n\n${batches[b].map((id, i) => `${i + 1}. ${text.get(id)}  \n   <sub>${id}${have.has(id) ? ' ✅' : ''}</sub>`).join('\n')}`).join('\n\n')}
`;
fs.writeFileSync(ROOT + 'naskah-browser.md', md);
console.log(`${keys.length} batch baru, ${keys.reduce((a, b) => a + batches[b].length, 0)} kalimat → naskah-browser.md`);
