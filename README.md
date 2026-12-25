# Petualangan Kaka El & Kio

Game petualangan 3D edukasi untuk anak SD (Three.js, tanpa build step).

## Menjalankan
Butuh server statis karena memakai ES modules:

```
cd petualangan
python3 -m http.server 8000
```
Lalu buka http://localhost:8000. Untuk hosting, unggah seluruh folder ke Netlify, Vercel, atau GitHub Pages.

## Struktur
- `index.html`, `style.css`: layar menu, HUD, dialog, panel misi
- `js/main.js`: renderer, kontrol (keyboard, joystick sentuh), kamera, alur game, simpanan (localStorage)
- `js/character.js`: model 3D prosedural Kaka El, Kio dan NPC, beserta animasinya
- `js/world.js`: pembangun dunia 3D tiap level (desa, hutan & sungai, pantai, lomba 17-an di dek kapal pesiar), sepeda dan hewan yang bisa diberi makan
- `js/world2.js`: kapal pesiar level 4 (dek, kolam & seluncuran, taman bermain, lapangan basket, pancuran air) dan suasana level 5-10 (kota, stasiun kereta, pasar, kebun binatang, perkemahan, candi)
- `js/aktivitas.js`: permainan bebas di dalam level: belanja pakai koin di Kopdes desa dan di setiap lapak pasar (keranjang dengan penjumlahan harga), simulasi masinis di stasiun (klakson, maju, rem, berhenti tepat di tanda STOP), pianika di Sanggar Musik perkemahan (main bebas atau ikuti lagu dengan not angka) dan lempar bola basket di lapangan kapal pesiar
- `js/mutiara-data.js`: tata letak Komplek Perumahan Mutiara Asri (level samping): 3 blok rumah petak di antara 4 jalan/gang, lapangan di utara, sawah di selatan, kampung di sekeliling; digambar dari citra satelit dan jalan © OpenStreetMap contributors (ODbL, https://www.openstreetmap.org/copyright). Rumah yang menghalangi kamera dibuat tembus pandang
- `js/fauna.js`: model hewan (rusa, kambing, gajah, jerapah, harimau, dll) dan kendaraan yang bisa dinaiki: sepeda, motor, becak (teman dibonceng atau duduk di depan), dan gerobak dorong (teman duduk di atasnya)
- `js/levels.js`: data 10 level × 5 pos, NPC, dialog. Level berikutnya terbuka setelah 3 pos selesai. **Ubah teks dan dialog di sini.**
- `js/questions.js`: bank soal per mapel dan tingkat, lengkap dengan penjelasan "kenapa" (`why`). **Tambah atau ubah soal di sini.**
- `js/missions.js`: 19 mini game (kuis, jodohkan, urutkan, belanja di pasar, baca jam, tangkap jawaban, tarik tambang, dll)
- `js/huruf.js`: Taman Huruf, mini game belajar membaca untuk anak TK (pasangan huruf, suku kata, gabung suku kata, baca kata, susun kalimat) dan Berburu Huruf
- `js/vo.js` dan `audio/vo/`: file suara narasi. Panduan dan daftar ID ada di `naskah-suara.md`; impor file dengan `node tools/vo.mjs import <folder>`
- `js/bank.js`: bank soal untuk level 5-10 dan pos tambahan
- `js/audio.js`: musik dan efek suara sintetis, narasi suara (speechSynthesis)
- `js/wardrobe.js`: barang Lemari Gaya (baju, topi, tas), harga, dan hitungan saldo koin. **Ubah harga atau tambah barang di sini.**
- `js/props.js`: benda-benda latar (tiang listrik, pohon pisang, bambu, warung, motor, kerbau, jukung, dermaga, bazar, dll) dan gunung di kejauhan
- `vendor/`: Three.js r187

Taman Huruf: pulau di pojok kiri atas peta, selalu terbuka dan tidak memengaruhi progres 10 level. Di profil Kio, setiap level juga punya balon huruf tersembunyi yang disusun menjadi kata (+3 koin). Tombol **Aa** di mini game membaca mengatur huruf besar, huruf kecil, atau keduanya.

Kontrol: tombol E / Enter atau tombol bicara di layar untuk bicara dengan NPC, memberi makan hewan, naik dan turun sepeda, motor, atau becak, mendorong gerobak, main pianika di perkemahan, dan main basket di kapal pesiar. Pianika bisa dimainkan dengan keyboard (Q sampai tombol \\ di baris atas), basket dilempar dengan Spasi atau E.

Mode debug: tambahkan `?debug` di URL untuk membuka `window.__g` di konsol.

### Suara lewat AI Studio + Claude di browser
- `node tools/vo-batch.mjs` membuat `tools/vo-batches.json` (batch per pengisi suara: N narator Leda, G Bu Guru Sulafat, L tokoh laki-laki Puck, P tokoh perempuan Aoede; kode tetap) dan `naskah-browser.md` (perintah untuk Claude di browser + daftar kalimat per batch).
- File unduhan AI Studio bernama acak, jadi dicocokkan menurut urutan unduh:
  `node tools/vo.mjs import-order <folder> B01,B02 --dry [--skip=ID,..] [--redo=ID,..]`, lalu jalankan lagi tanpa `--dry`.
  `--skip` dan `--redo` diisi dari laporan Claude browser; durasi dipakai sebagai cek tambahan.
