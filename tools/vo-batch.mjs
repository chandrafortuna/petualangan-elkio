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
const BF = ROOT + 'tools/vo-batches.json', SIZE = 20;
let batches;
if (fs.existsSync(BF)) batches = JSON.parse(fs.readFileSync(BF, 'utf8'));
else {
  batches = {}; let n = 0;
  for (const g of groups) {
    const ids = g.rows.map(r => r[0]).filter(id => !have.has(id));
    for (let i = 0; i < ids.length; i += SIZE) batches['B' + String(++n).padStart(2, '0')] = ids.slice(i, i + SIZE);
  }
  fs.writeFileSync(BF, JSON.stringify(batches, null, 1));
}
const keys = Object.keys(batches);
const status = b => { const d = batches[b].filter(id => have.has(id)).length; return d === batches[b].length ? '✅ selesai' : d ? `${d}/${batches[b].length}` : 'belum'; };
const prioOf = new Map(groups.flatMap(g => g.rows.map(r => [r[0], g.prio])));
let md = `# Suara via AI Studio + Claude di browser

Semua kalimat dibagi menjadi **${keys.length} batch** (B01 sampai ${keys.at(-1)}), masing-masing paling banyak ${SIZE} kalimat dengan satu gaya suara.
Urutannya sudah sesuai prioritas: batch awal berisi pembuka level, dialog tokoh, dan Taman Huruf.

## Cara pakai (untuk Papap)

1. Buka Google AI Studio di Chrome yang sudah login, lalu buka Claude di browser.
2. Salin **seluruh blok "Perintah untuk Claude di browser"** di bawah, ganti \`B01-B03\` dengan batch yang mau dikerjakan, lalu tempel ke Claude.
   Mulai dengan **B01 saja** sebagai uji coba.
3. Setelah selesai, kumpulkan semua file WAV hasil unduhan batch itu ke satu folder, **zip foldernya** (jangan diganti nama, jangan dibuka atau disimpan ulang, supaya urutan waktu unduhnya tidak berubah), lalu kirim ke sini bersama:
   - kode batch yang dikerjakan, dan
   - catatan dari Claude browser (baris yang gagal atau dilewati).
4. Saya cocokkan file dengan kode kalimatnya berdasarkan urutan unduh, lalu cek durasinya. Kalau ada yang terlewat atau dobel, saya beri tahu barisnya.

Tips: kerjakan 2 sampai 3 batch sekali jalan. Satu folder unduhan per kiriman, jangan dicampur dengan file WAV lain.

## Perintah untuk Claude di browser

\`\`\`\`
Tolong buatkan file suara di Google AI Studio (tab yang sudah terbuka, menu Generate speech) untuk batch: B01-B03.
Daftar kalimat ada di dokumen "Suara via AI Studio + Claude di browser" di bawah perintah ini. Kerjakan batch sesuai urutan nomornya.

Pengaturan (cek sekali di awal):
- Mode: Single-speaker audio
- Model: pilih model TTS yang sama untuk semua batch (catat nama modelnya di laporan)
- Voice: Leda
- Temperature: 0.7

Untuk setiap batch:
1. Isi kolom Style instructions dengan teks gaya yang tertulis di judul batch (salin persis dari bagian "Teks gaya"). Kalau gayanya sama dengan batch sebelumnya, tidak perlu diganti.
2. Untuk setiap kalimat, mulai dari nomor 1 secara berurutan:
   a. Kosongkan kolom teks, lalu tempel HANYA teks kalimatnya (tanpa nomor, tanpa kode ID, tanpa tanda kutip tambahan).
   b. Klik Run dan tunggu sampai audio selesai dibuat.
   c. Unduh audionya SATU KALI. Pastikan unduhan selesai sebelum lanjut ke kalimat berikutnya.
3. Jangan mengubah teks kalimat sedikit pun. Jangan mengunduh ulang kalimat yang sudah diunduh.
4. Kalau satu kalimat gagal dua kali, LEWATI (jangan unduh apa pun untuk kalimat itu), catat kode ID-nya, lalu lanjut ke kalimat berikutnya.
5. Kalau hasil sebuah kalimat terdengar salah (salah baca, ada kata tambahan), ulangi SAAT ITU JUGA sebelum pindah ke kalimat berikutnya: Run lagi, unduh lagi, lalu catat kode ID-nya sebagai "diulang". Jangan kembali ke kalimat lama setelah pindah.
6. Jangan menghapus atau mengganti nama file yang sudah diunduh.

Berhenti dan lapor ke saya kalau: diminta login, diminta pembayaran atau upgrade, muncul batas pemakaian (quota/rate limit), atau tampilan AI Studio berbeda dari yang dijelaskan di sini.

Di akhir, tulis laporan singkat:
- batch yang selesai,
- nama model yang dipakai,
- jumlah file yang diunduh per batch,
- kode ID yang dilewati dan yang diulang (kalau ada).
\`\`\`\`

## Teks gaya

${Object.entries(STYLE).map(([k, v]) => `**${k}**\n\`\`\`\n${v}\n\`\`\``).join('\n\n')}

## Ringkasan batch

| Batch | Gaya | Prioritas | Jumlah | Status |
|---|---|---|---|---|
${keys.map(b => `| ${b} | ${styleOf.get(batches[b][0])} | P${prioOf.get(batches[b][0])} | ${batches[b].length} | ${status(b)} |`).join('\n')}

## Daftar kalimat per batch

${keys.map(b => `### ${b} (gaya: ${styleOf.get(batches[b][0])})\n\n${batches[b].map((id, i) => `${i + 1}. ${text.get(id)}  \n   <sub>${id}${have.has(id) ? ' ✅' : ''}</sub>`).join('\n')}`).join('\n\n')}
`;
fs.writeFileSync(ROOT + 'naskah-browser.md', md);
console.log(`${keys.length} batch, ${keys.reduce((a, b) => a + batches[b].length, 0)} kalimat → naskah-browser.md`);
