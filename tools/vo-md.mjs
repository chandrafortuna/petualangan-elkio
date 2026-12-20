// Tulis naskah-suara.md dari tools/vo-naskah.json. Jalankan: node tools/vo-md.mjs
import fs from 'fs';
const ROOT = new URL('..', import.meta.url).pathname;
const groups = JSON.parse(fs.readFileSync(ROOT + 'tools/vo-naskah.json', 'utf8'));
const have = new Set(fs.readdirSync(ROOT + 'audio/vo').filter(f => f.endsWith('.mp3')).map(f => f.slice(0, -4)));
const STYLE = {
  narator: 'Bacakan dalam bahasa Indonesia baku dengan logat Indonesia yang netral, seperti kakak pendongeng yang ramah untuk anak SD. Suara hangat, ceria, dan tersenyum, tapi tidak berlebihan dan tidak seperti iklan. Tempo sedikit lebih lambat dari percakapan biasa, artikulasi jelas di setiap kata. Beri jeda singkat di setiap koma dan jeda lebih panjang di setiap titik. Kalimat seruan diucapkan dengan semangat yang mengajak. Jangan terdengar seperti robot atau pembaca berita.',
  tokoh: 'Sama seperti gaya narator, tapi diucapkan sebagai tokoh yang sedang menyapa anak secara langsung: lebih akrab, seperti mengobrol, sedikit lebih ekspresif. Kalimat penutup misi diucapkan dengan bangga dan gembira.',
  tk: 'Ucapkan seperti guru TK yang sabar dan manis, sedang mengajari anak membaca. Pelan, jelas, lembut, dan menyemangati. Kata "coba lagi" diucapkan dengan nada lembut, sama sekali tidak kecewa. Pujian diucapkan dengan gembira.',
  huruf: 'Ucapkan seperti guru TK yang mengajari membaca. Sangat pelan dan sangat jelas. Ucapkan suku kata atau kata sebagai satu bunyi utuh, jangan dieja per huruf. Contoh: "bu" dibaca [bu], bukan "be-u". Nama huruf dibaca seperti tertulis, misalnya "be", "ce", "ef". Jangan menambahkan kata lain.',
  instruksi: 'Bacakan seperti kakak pembina yang memberi petunjuk permainan dengan semangat. Singkat, jelas, dan bersemangat, dengan sedikit penekanan pada kata kerja seperti "ketuk", "susun", "pilih".',
  soal: 'Bacakan seperti guru SD yang sedang bertanya dengan sabar di kelas. Tekankan kata kunci dalam pertanyaan, lalu akhiri dengan nada bertanya yang mengajak anak berpikir. Tempo sedang, jelas, tidak terburu-buru.',
};
const NAMA_STYLE = { narator: 'Narator', tokoh: 'Tokoh', tk: 'Guru TK', huruf: 'Huruf & suku kata', instruksi: 'Instruksi', soal: 'Soal' };
const all = groups.flatMap(g => g.rows), done = all.filter(r => have.has(r[0])).length;
const stat = p => { const rs = groups.filter(g => g.prio === p).flatMap(g => g.rows); return `${rs.length} kalimat, ${rs.reduce((a, r) => a + r[1].length, 0).toLocaleString('id-ID')} karakter`; };
let md = `# Panduan Isi Suara: Petualangan Kaka El & Kio

Panduan ini berisi pengaturan, gaya suara, aturan nama file, dan daftar semua kalimat yang dibacakan di game, lengkap dengan kode (ID) file-nya.
Game memutar file suara untuk kalimat yang sudah punya file. Kalimat yang belum punya file tetap dibacakan suara HP, jadi suara bisa dibuat **bertahap**.

Sudah bersuara: **${done} dari ${all.length} kalimat**.

## 1. Pengaturan (Google AI Studio → Generate speech)

| Pengaturan | Isi |
|---|---|
| Mode | Single-speaker |
| Model | TTS terbaru (misalnya \`gemini-3.1-flash-tts-preview\`), pakai model yang sama untuk semua file |
| Voice | Narator **Leda**, Bu Guru **Sulafat**, tokoh laki-laki **Puck**, tokoh perempuan **Aoede** (lihat kolom Suara) |
| Temperature | 0,7 |

Pakai model yang sama untuk semua kalimat, dan voice yang sama untuk setiap pengisi suara, supaya suaranya konsisten. Pembagian batch per suara ada di naskah-browser.md.

## 2. Gaya suara (kolom Style instructions)

Setiap baris di daftar punya kolom **Gaya**. Salin teks gaya di bawah ini **persis sama** setiap kali generate.

${Object.entries(STYLE).map(([k, v]) => `**${NAMA_STYLE[k]}** (\`${k}\`)\n\`\`\`\n${v}\n\`\`\``).join('\n\n')}

## 3. Aturan nama file

- Nama file **harus sama persis dengan kolom ID**, misalnya \`intro-L2.wav\` atau \`suku-bu.wav\`.
- Format bebas: \`.wav\`, \`.mp3\`, \`.m4a\`, atau \`.ogg\`. Nanti otomatis diperkecil.
- Kolom Text diisi **hanya teks di kolom Teks**, tanpa ID dan tanpa tanda kutip.
- File yang namanya tidak cocok dengan ID mana pun tidak akan dipakai, jadi tidak merusak apa-apa.

## 4. Cara menyerahkan file

Kumpulkan file dalam satu folder atau zip, lalu kirim ke Claude Code di chat. Claude akan menjalankan:
\`\`\`
node tools/vo.mjs import <folder>
\`\`\`
Perintah ini memotong diam di awal dan akhir, menyamakan volume, mengubah ke mp3 kecil, lalu memperbarui \`js/vo.js\`. Setelah itu tinggal deploy.

## 5. Urutan kerja yang disarankan

1. **Prioritas 1** (${stat(1)}): pembuka level dan dialog tokoh di 10 level. Ini yang paling sering didengar.
2. **Prioritas 2** (${stat(2)}): narasi sistem, instruksi mini game, dan umpan balik.
3. **Prioritas 3** (${stat(3)}): pertanyaan soal.
4. **Prioritas 4** (${stat(4)}): seluruh Taman Huruf (dialog, petunjuk TK, huruf, suku kata, kata). Dikerjakan paling akhir.

Jawaban pilihan ganda, angka acak, harga, dan jam tidak dibuat suaranya. Bagian itu tetap dibacakan suara HP.

## 6. Instruksi untuk Claude di browser (kalau dipakai)

\`\`\`
Buka https://aistudio.google.com/generate-speech. Atur mode Single-speaker, voice Leda, temperature 0,7.
Untuk setiap baris di tabel prioritas yang saya berikan, kerjakan berurutan:
1. Isi kolom Style instructions dengan teks gaya sesuai kolom "Gaya" baris itu (lihat bagian 2).
2. Isi kolom Text dengan isi kolom "Teks" saja.
3. Klik Run dan tunggu audio selesai.
4. Unduh audionya dan simpan dengan nama <ID>.wav sesuai kolom ID.
5. Catat ID yang gagal, lalu lanjut ke baris berikutnya.
Jangan mengubah teks. Berhenti dan tanya saya kalau halaman meminta login, pembayaran, atau persetujuan.
\`\`\`
Catatan: langkah 4 (mengganti nama file unduhan) sering tidak bisa dilakukan otomatis dari browser. Periksa dulu dengan 3–5 baris sebelum menjalankan semuanya.

`;
for (const p of [1, 2, 3, 4]) {
  md += `## Prioritas ${p}\n\n`;
  for (const g of groups.filter(x => x.prio === p)) {
    md += `### ${g.t}\n\nGaya: **${NAMA_STYLE[g.style]}** (\`${g.style}\`)\n\n| ID | Teks | Suara | |\n|---|---|---|---|\n`;
    for (const [id, t, v] of g.rows) md += `| \`${id}\` | ${t.replace(/\|/g, '/')} | ${{ narator: 'Leda', guru: 'Sulafat', laki: 'Puck', perempuan: 'Aoede' }[v] || 'Leda'} | ${have.has(id) ? '✅' : ''} |\n`;
    md += '\n';
  }
}
fs.writeFileSync(ROOT + 'naskah-suara.md', md);
console.log('naskah-suara.md ditulis');
