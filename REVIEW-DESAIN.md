# Review Desain: Petualangan Kaka El & Kio

Peninjau: senior game & UI/UX designer (game edukasi anak 6–12 tahun, web game mobile-first)
Tanggal: 18 Desember 2026
Cakupan: semua layar, 4 level, 12 misi, kode di `js/`. Tidak ada file proyek yang diubah.

**Cara membaca tanda bukti:**
- **[Terverifikasi]**: saya lihat sendiri di screenshot atau saya jalankan.
- **[Dari kode]**: saya baca di source, belum saya mainkan.
- **[Dugaan]**: perkiraan saya, perlu diuji di perangkat atau dengan anak.

Screenshot rujukan ada di `/tmp/claude-0/s/415077829442/scratchpad/shots/`. Screenshot baru dari review ini ada di subfolder `review/`: `faces.png` (wajah maskot diperbesar), `land-map.png`, `land-play.png`, `land-dlg.png`, `land-quiz.png`, `land-feedback.png` (HP landscape, Pixel 7).

---

## 1. Ringkasan

Untuk versi pertama, game ini sudah lengkap. Ada empat dunia 3D yang punya identitas sendiri, 12 misi yang jenisnya benar-benar berbeda, narasi suara di hampir semua teks, dan rangkaian hadiah (bintang, lencana, upacara bendera, sertifikat) yang terasa merayakan pencapaian anak. Kekuatan terbesarnya: misi-misinya bervariasi dan tema lokal Indonesianya kental. Desa, caping, panjat pinang, dan upacara benar-benar terasa "Indonesia", tidak sekadar ditempel. Ada tiga masalah terbesar. **(1)** Maskot belum memenuhi brief "kartun tapi realistis": bentuknya masih seperti boneka kayu bersendi bola, dan teman yang mengikuti berjalan di antara kamera dan pemain sehingga anak bingung yang mana dirinya. **(2)** Eksplorasinya belum memberi alasan untuk menjelajah. Peta 3D luas tapi kosong selain 12 koin, dan petunjuk arahnya kecil sekali. **(3)** Untuk Kelas 1–2 (Mudah), banyak misi masih bergantung pada kemampuan membaca. Umpan balik saat salah juga hanya memberi tahu jawaban yang benar tanpa menjelaskan alasannya, padahal di situlah pembelajaran terjadi.

## 2. Skor per aspek (1–10)

| Aspek | Skor | Alasan singkat |
|---|---|---|
| Desain karakter / maskot | 5 | Siluet topi El dan Kio sudah jelas berbeda, tapi tubuh bersendi bola dan wajah yang datar terasa seperti boneka kayu, kurang seperti anak SD sungguhan. |
| Art direction & lingkungan | 6.5 | Palet cerah dan kohesif, tiap level mudah dikenali. Tapi tanah datar hijau mendominasi dan titik penting (pos) kurang menonjol dari jauh. |
| UI / UX | 6.5 | Tombolnya besar, tipografi Baloo ramah anak, alurnya jelas. Peta rusak di HP landscape dan banner teks menumpuk dengan dialog. |
| Game design (loop, pacing, motivasi) | 5.5 | Loop pos → misi → bintang sudah solid. Eksplorasi belum berarti apa-apa, koin hampir tidak berguna, dan tidak ada alasan kuat untuk main ulang. |
| Mini game | 7 | Variasinya kuat (kuis, susun kata, sliding puzzle, labirin, memori, timing, keseimbangan). Beberapa terlalu panjang atau tidak adil untuk Kelas 1–2. |
| Desain edukasi | 5.5 | Konten akurat dan cocok dengan kurikulum. Umpan baliknya belum mengajar, dan beban membaca di tingkat Mudah terlalu tinggi. |
| Audio & narasi | 6 | Narasi otomatis sangat membantu. Loop musik hanya sekitar 9 detik (cepat membosankan), dan kualitas TTS bergantung pada perangkat. |
| Aksesibilitas & performa | 5 | Target sentuh sudah baik (≥44–48px). Tapi shadow map + antialias + ratusan pohon berisiko berat di Android murah, dan font diambil dari Google (tidak jalan offline). |
| **Keseluruhan** | **6** | Prototipe yang kuat dan bisa dimainkan. Dengan 2–3 sprint perbaikan, game ini bisa terasa seperti produk jadi. |

## 3. Yang sudah bagus (pertahankan)

1. **Identitas lokal yang kuat.** Desa Sukamaju dengan pendopo dan sawah, hutan dengan jembatan, pantai dengan mercusuar, lapangan 17-an dengan umbul-umbul segitiga merah-putih dan gapura "Dirgahayu" (`levels.png`, `cere1.png`). Jarang ada game edukasi yang tema lokalnya terasa setulus ini.
2. **Siluet topi pembeda maskot.** Topi rimba El dan caping Kio terbaca bahkan dari belakang dan dari jauh (`5walk.png`, `faces.png`). Ini keputusan desain karakter yang paling tepat di game ini.
3. **Variasi 12 misi.** Tidak ada dua pos yang terasa sama (`missions.png`). Lomba 17-an (karung, kerupuk + kelereng, panjat pinang) sudah dibuat menjadi mekanik sungguhan, tidak sekadar kuis bertema.
4. **Narasi otomatis.** Soal dan pilihan jawaban dibacakan otomatis (`askMC` di `missions.js`) dan selalu ada tombol 🔊 untuk mengulang. Ini penting untuk Kelas 1–2. [Dari kode]
5. **Tidak ada kondisi "kalah".** Setiap misi selesai minimal dengan 1 bintang. Ada ajakan "Main lagi di pos ini kapan saja untuk mengejar 3 bintang", dan menutup misi dijawab dengan "Tidak apa-apa. Kamu bisa mencoba lagi kapan saja!". Nada seperti ini tepat untuk anak.
6. **Klimaks emosional.** Upacara bendera dengan kamera sinematik dan kedua anak hormat (`cere1.png`, `cere2.png`), lalu sertifikat bernama anak. Ini momen yang akan diingat anak dan orang tuanya.
7. **Tombol dan tipografi.** Tombol bergaya "chunky" dengan bayangan bawah, minimal 48px, kontras teks tinggi, Baloo 2. Tombol pilihan jawaban besar dan mudah diketuk (`land-quiz.png`).
8. **Adaptasi tingkat di dalam mekanik**, tidak hanya di soal: zona hijau balap karung, toleransi gigit kerupuk, ukuran puzzle 3×3 vs 4×4, angka bantu di puzzle Mudah. [Dari kode]

---

## 4. Temuan & rekomendasi

### 4.1 Karakter / maskot

**K1. [Tinggi] Maskot terlihat seperti boneka kayu, belum "anak SD realistis".**
- *Masalah:* Di `faces.png` dan `sel.png`, lengan dan kaki berupa kapsul dengan sendi bola yang terlihat jelas (siku, lutut). Proporsi kepala ke badan sekitar 1:4, dan warna kulit seragam seperti kayu dipernis. Wajahnya hanya mata bola, hidung bulat, dan mulut torus tipis. Hasilnya lebih mirip figur kayu daripada anak "kartun tapi realistis".
- *Dampak:* Anak (dan orang tua, yang maskotnya dibuat dari anaknya sendiri) sulit merasa "itu aku" atau "itu Kaka El". Ikatan emosional dengan maskot adalah modal utama game petualangan.
- *Saran:*
  - Sembunyikan sendi. Pakai lengan baju yang menutupi siku (El sudah berlengan pendek, tambahkan lipatan atau cuff), celana pendek yang menutupi sampai lutut, dan sepatu atau sandal yang lebih besar.
  - Kepala lebih besar (rasio sekitar 1:3.2) supaya lebih imut dan ekspresif. Tambah pipi (bola kecil berwarna kulit sedikit lebih merah, opacity 0.3) dan telinga.
  - Rambut: tambah beberapa jumput yang keluar dari bawah topi. Saat ini rambut hampir tidak terlihat.
  - Ekspresi: mulut minimal punya 3 bentuk (senyum, "O" kaget, tertawa lebar) yang dipakai saat menang, salah, dan bicara.
  - Jangka panjang: buat model GLB sederhana di Blender (atau pesan ke ilustrator 3D) berdasarkan foto kedua anak. Ini investasi terbesar dengan dampak terbesar.

**K2. [Tinggi] Pemain sulit membedakan "aku" dan "temanku".**
- *Masalah:* Teman ditempatkan 1.6 m di belakang pemain (`main.js` sekitar baris 201), artinya di antara pemain dan kamera. Di `land-play.png` (pemain = Kio), yang paling dekat dan paling besar di layar justru Kaka El, sementara Kio tertutup. Hal yang sama terlihat di `5walk.png`.
- *Dampak:* Anak 6–8 tahun akan mengira mereka mengendalikan karakter yang paling dekat ke kamera. Itu membingungkan dan membuat pilihan karakter di awal terasa tidak berarti.
- *Saran:* Taruh teman di samping-depan pemain (offset lateral sekitar 1.2 m, maju 0.3 m), atau di samping lalu tertinggal sedikit saat berlari. Beri penanda pemain: lingkaran kuning lembut di tanah di bawah karakter pemain. Kamera bisa sedikit lebih ke kanan bahu.

**K3. [Sedang] Perbedaan El dan Kio baru di topi dan tinggi badan.**
- *Masalah:* Kepribadian di layar pilih ("pemberani" vs "ceria") belum terlihat dalam animasi. Keduanya memakai idle, jalan, dan cheer yang sama. [Dari kode: satu kelas `Character` untuk keduanya]
- *Saran:* Beri animasi pembeda yang murah. El berdiri dengan tangan di pinggang dan cheer dengan kepalan tangan ke atas. Kio melompat-lompat kecil saat idle dan cheer dengan dua tangan melambai. Dalam dialog, biarkan teman sesekali berkomentar ("Kio: Kak, aku tahu jawabannya!"). Ini juga menghidupkan cerita kakak-adik.

**K4. [Sedang] NPC terlalu kecil dan generik dari jauh.**
- *Masalah:* Di `dlg.png` dan `3map.png`, NPC hanya terlihat sebagai figur kecil gelap di dekat bendera. Di `levels.png` level Pantai, nelayan, pemandu, dan pramuka nyaris tidak terbaca.
- *Saran:* Beri tiap NPC atribut besar yang khas: caping dan cangkul untuk Pak Tani, kacamata dan buku untuk Bu Guru, topi ranger, jala ikan, setangan leher pramuka merah-putih. Tambahkan ikon "!" kuning yang memantul di atas kepala NPC yang belum diselesaikan. Konvensi ini dipahami semua anak yang pernah main game.

### 4.2 Art direction & lingkungan

**A1. [Tinggi] Pos tidak cukup menonjol dari kejauhan.**
- *Masalah:* Pos ditandai bendera kecil bernomor dan sorot cahaya pucat (`3map.png`, `dlg.png`). Sorot cahayanya tipis dan pudar, dan bendera merah bernomor kecil hilang di antara pohon (terutama Hutan dan Pantai, `levels.png`).
- *Saran:* Sorot cahaya dibuat lebih tebal dan berwarna (kuning keemasan, additive), dengan partikel naik. Bendera diperbesar dua kali dengan nomor putih tebal. Pos yang sudah selesai diberi pita hijau dan bintang yang diraih melayang di atasnya, supaya anak bisa melihat kemajuannya di dunia, tidak hanya di HUD.

**A2. [Sedang] Tanah datar mendominasi, komposisi kurang padat.**
- *Masalah:* Setengah bawah layar hampir selalu rumput hijau polos dengan kerucut rumput kecil (`5walk.png`, `levels.png` Desa dan 17-an). Pantai didominasi pasir krem polos.
- *Saran:* Pakai kamera lebih rendah (pitch 0.25) dan jarak lebih dekat (6 m) supaya cakrawala dan objek lebih banyak terlihat. Tambah variasi tanah (petak sawah, jalan setapak berbatu, pasir basah di tepi air), lalu cluster props di sekitar jalur (pagar bambu, gerobak, jemuran, perahu terbalik di pantai).

**A3. [Sedang] Level 17-an perlu lebih ramai dan meriah.**
- *Masalah:* `levels.png` (kanan bawah) dan `cere1.png`: lapangannya luas dan sepi, hanya ada beberapa NPC. Suasana 17-an yang sebenarnya adalah keramaian, sorak-sorai, dan penonton.
- *Saran:* Tambah 15–20 penonton sederhana (variasi warna baju, animasi bertepuk tangan), panggung dengan pengeras suara, penjual es atau kerupuk, gapura bambu, dan lampu hias. Di audio, tambah ambience sorakan pelan. Saat upacara, buat semua NPC berbaris.

**A4. [Rendah] Rumah adat di puzzle tidak berhubungan dengan dunia Desa.**
- *Masalah:* Puzzle Pos 3 Desa selalu menampilkan Rumah Gadang (Sumatera Barat), sementara bangunan di desa bergaya Jawa (`missions.png`, `levels.js`).
- *Saran:* Acak 4–5 rumah adat (Joglo, Gadang, Honai, Tongkonan, Rumah Panggung Betawi) sekaligus soal asalnya. Ini juga menambah nilai main ulang.

### 4.3 UX / UI

**U1. [Tinggi] Peta Petualangan terpotong di HP landscape.**
- *Masalah:* [Terverifikasi, `land-map.png`] Di Pixel 7 landscape (sekitar 863×360), `.map-board` punya `min-height:420px` sehingga papan melebihi layar. Node Level 1 terpotong di bawah, label "Pantai Nusa Indah" tidak terlihat, dan footer hilang. Karena `body{overflow:hidden}`, papan juga tidak bisa digulir.
- *Dampak:* Anak tidak bisa memulai Level 1 dengan nyaman di orientasi yang paling umum untuk game di HP.
- *Saran:* Ubah menjadi `min-height:0` dengan node berposisi persen, plus media query `(max-height:480px)` yang mengecilkan judul dan disc node (84px → 64px) dan memindahkan tombol Lencana/Ganti ke ikon. Lebih baik lagi, tambahkan saran "Putar HP-mu" untuk portrait di layar 3D, atau dukung dua orientasi secara penuh.

**U2. [Tinggi] Banner intro menumpuk dengan dialog NPC dan menutupi dunia.**
- *Masalah:* [Terverifikasi, `dlg.png`, `land-dlg.png`] Banner "Selamat datang di Desa Sukamaju…" tetap tampil 7 detik sementara dialog Pak Tani sudah muncul, jadi ada dua teks sekaligus dan dua suara bisa bertabrakan. Di landscape, banner menutupi sekitar 25% tinggi layar tepat di area pos.
- *Saran:* Tutup banner saat dialog atau misi terbuka. Pindahkan intro level menjadi kartu judul pendek di tengah ("Level 1: Desa Sukamaju", 2 detik), lalu ringkas menjadi satu baris objektif kecil yang menetap di bawah HUD kiri ("Bantu 3 warga: 0/3").

**U3. [Sedang] Dialog tidak menunjukkan siapa yang bicara di dunia 3D.**
- *Masalah:* Di `dlg.png`, kotak dialog "Pak Tani" muncul tapi Pak Tani tidak terlihat di layar. Kotak dialog juga tanpa potret. [Catatan: screenshot dibuat lewat `startPost` debug dari jauh. Dalam permainan normal pemain berdiri dekat NPC, tapi kamera tetap tidak membingkai NPC. Dari kode, mode `busy` memakai `updateCamera` biasa]
- *Saran:* Saat dialog, kamera bergeser ke bidikan dua orang (NPC + pemain). Tambahkan potret bulat NPC di kiri kotak dialog, bisa dirender sekali dari model 3D ke canvas.

**U4. [Sedang] HUD koin pindah baris di HP portrait.**
- *Masalah:* [Terverifikasi, `mobile.png` panel 2–3] Pil koin "0/12" turun ke baris kedua di bawah pil level, jadi HUD terlihat berantakan.
- *Saran:* Gabungkan bintang dan koin dalam satu pil, atau persingkat label "Level 2: Hutan" menjadi ikon level + "2".

**U5. [Sedang] Bintang di peta tidak terbaca dan tumpang tindih.**
- *Masalah:* [Terverifikasi, `3map.png`, `mobile.png`, `land-map.png`] Ada 9 bintang kecil abu-abu per level. Di portrait, deretan bintang Lapangan 17 Agustus melewati label, dan bintang pertama Desa tertutup disc.
- *Saran:* Tampilkan 3 bintang besar (satu per pos, masing-masing terisi 0–3) atau "★ 6/9" dalam satu chip. Pos yang selesai cukup diberi centang di dalam disc.

**U6. [Rendah] Label "Ganti karakter / tingkat" terlalu panjang dan berisiko.**
- *Saran:* Pakai ikon roda gigi atau foto maskot kecil. Minta konfirmasi sebelum mengganti tingkat. Perlu dicek apakah progres bintang tercampur antar tingkat (`save.stars` tidak dipisah per tingkat, [Dari kode]). Jika anak Kelas 1 dan kakaknya Kelas 5 berbagi perangkat, progres mereka akan saling menimpa. **Rekomendasi: buat profil pemain** (El dan Kio masing-masing punya simpanan sendiri). Ini sangat relevan karena klien punya dua anak.

**U7. [Rendah] Layar judul: maskot tertutup teks judul.**
- *Masalah:* [Terverifikasi, `1title.png`] Kedua maskot berdiri tepat di belakang huruf "Petualangan Kaka El & Kio".
- *Saran:* Taruh maskot di kiri dan kanan bawah dengan pose hero menghadap kamera, judul di atas. Tambahkan logo dengan treatment (outline tebal, sedikit miring) supaya terasa seperti "brand".

**U8. [Rendah] Data sertifikat perlu dicek.**
- *Masalah:* Di `flow.png`, sertifikat menulis "31 bintang" sementara peta di panel yang sama menulis "Total bintang: 23 dari 36". [Dugaan: bisa jadi karena screenshot berasal dari state debug yang berbeda, tapi perlu dipastikan] Tiga bintang di sertifikat juga dekoratif dan tidak mewakili apa pun.
- *Saran:* Sertifikat perlu menampilkan foto/render maskot pilihan, tingkat, total bintang yang konsisten, dan tombol "Simpan gambar" (canvas → PNG) supaya orang tua bisa membagikannya. Ini fitur viral yang murah.

### 4.4 Game design

**G1. [Tinggi] Eksplorasi tanpa imbalan.**
- *Masalah:* Peta 3D luas, tapi selain 3 pos hanya ada 12 koin yang hanya berguna untuk satu lencana "Pemburu Koin" (sekali seumur game, `BADGES` di `main.js`). Tidak ada rahasia, NPC sampingan, atau hal yang bisa diinteraksi. Anak akan langsung menuju pos dan dunia 3D jadi "lorong menuju kuis".
- *Saran (pilih 2–3):*
  - **Koin jadi mata uang**: beli aksesori topi/baju untuk maskot (warna topi, stiker tas). Ini motivasi terkuat untuk anak SD.
  - **Fakta tersembunyi**: 3–5 "kartu pengetahuan" per level (misal di bawah pohon beringin: "Pohon beringin adalah lambang sila ke-3!") yang terkumpul di album.
  - **Hewan yang bisa disapa**: ayam, kerbau, burung, ikan. Diketuk, keluar suara + fakta IPA singkat.
  - **Kejutan kecil**: layang-layang yang bisa dikejar, bola yang bisa ditendang.

**G2. [Tinggi] Petunjuk arah terlalu kecil.**
- *Masalah:* Panah penunjuk ke pos terdekat diletakkan di tanah, 1.3 m dari pemain, dengan tinggi 0.25 (`main.js` sekitar baris 238–244). Di `5walk.png` dan `land-play.png`, panah kuning itu hanya terlihat sebagai noda kuning kecil di dekat topi dan sering tertutup teman atau topi.
- *Saran:* Buat jejak kaki atau titik cahaya di tanah menuju pos berikutnya (seperti breadcrumb), atau panah besar yang melayang di atas kepala pemain. Tambahkan juga indikator di tepi layar saat pos di luar pandangan.

**G3. [Sedang] Tidak ada onboarding interaktif.**
- *Masalah:* Kontrol dijelaskan lewat hint teks 5–6 detik, *setelah* intro 7 detik (`main.js` baris 370–372). Anak Kelas 1 tidak membaca hint itu, dan di HP kalimat "Usap layar untuk memutar kamera" belum tentu dipahami.
- *Saran:* Buat tutorial 20 detik di awal Level 1: tangan animasi menggeser joystick → "Jalan ke ayam itu!" → ketuk "Lompat" melewati batang kayu → sampai di pos 1. Pakai ikon tangan, bukan teks.

**G4. [Sedang] Urutan pos bebas, tapi kesulitannya tidak naik di dalam level.**
- *Saran:* Biarkan urutan bebas (bagus untuk eksplorasi), tapi tingkatkan kesulitan antar level di tingkat yang sama. Saat ini bank soal sama untuk semua level per tingkat [Dari kode]. Misal: Level 1–2 memakai sub-tingkat bawah, Level 3–4 sub-tingkat atas.

**G5. [Sedang] Nilai main ulang rendah.**
- *Masalah:* Puzzle selalu Rumah Gadang dengan soal yang sama. Memori tingkat Mudah selalu 4 pahlawan yang sama (`PAHLAWAN.slice(0,4)`). Bank SEJARAH hanya 6 soal per tingkat untuk panjat pinang 5 anak tangga, jadi soal cepat berulang. [Dari kode]
- *Saran:* Perbesar bank soal (minimal 20 per mapel per tingkat). Untuk mengejar 3 bintang, beri variasi atau "mode tantangan" (waktu lebih singkat, soal level atas).

**G6. [Sedang] Bintang tidak transparan.**
- *Masalah:* Anak tidak tahu kenapa dapat 2 bintang. Karung: bintang = 4 − peringkat. Labirin: berdasarkan waktu yang tidak ditampilkan. Puzzle: berdasarkan jumlah langkah dengan ambang tersembunyi.
- *Saran:* Di layar hasil, tampilkan alasannya ("Salah 1 kali", "Juara 2", "Selesai dalam 48 detik, target 3★: 40 detik").

### 4.5 Mini game (satu per satu)

| # | Misi | Penilaian | Prioritas & saran |
|---|---|---|---|
| 1-1 | Hitung Hasil Panen (kuis matematika) | Jelas, soal cerita kontekstual. Tingkat Mudah sudah memakai emoji untuk soal menghitung. | **[Sedang]** Soal pengurangan Mudah tidak bergambar ("Ada 14 wortel. Dimakan 11", `land-quiz.png`). Untuk Kelas 1 tampilkan 14 emoji dengan 11 dicoret. Saat salah, animasikan proses menghitungnya. |
| 1-2 | Susun Kata | Bagus, ada petunjuk gambar dan teks. | **[Rendah]** Emoji 👒 untuk "TOPI" adalah topi wanita, lebih cocok 🧢. Untuk Mudah, bacakan bunyi huruf saat ubin disentuh ("Be… U… BU"), karena ini inti belajar membaca. |
| 1-3 | Puzzle Rumah Adat | Sliding puzzle cocok untuk Kelas 3–6. | **[Tinggi untuk Mudah]** Sliding puzzle sangat sulit untuk anak 6–7 tahun, bahkan dengan 18 langkah acak. Untuk Mudah, ganti menjadi drag-and-drop 4–6 potongan ke bingkai. Tombol "Lihat gambar" harus ditahan (pointerdown), jadi tambahkan instruksi "tahan". |
| 2-1 | Kenali Alam | Kuis IPA standar, konten akurat. | **[Sedang]** Hanya teks. Hutan adalah peluang emas: tunjuk hewan atau tumbuhan **di dunia 3D** ("Temukan hewan herbivora!"), dan anak berjalan lalu menyentuhnya. |
| 2-2 | Seberangi Batu Sungai | Metafora kuat: soal benar = lompat. | **[Rendah]** Sudah bagus. Saat salah tambahkan animasi karakter tercebur lalu naik lagi (sekarang hanya cipratan). |
| 2-3 | Labirin Hutan Bersih | Fakta sampah bagus. | **[Sedang]** Tombol panah 4 arah di HP agak kecil dan jauh dari ibu jari (`mobile.png` panel 4). Dukung geser (swipe) di labirin dan "tahan untuk terus berjalan". Fakta sampah tampil di teks kecil dan cepat terlewat, jadi tampilkan sebagai kartu pop-up 2 detik. |
| 3-1 | Pecahkan Kode Sandi | Ide menarik (detektif). | **[Tinggi untuk Mudah]** Tabel legenda 26 chip berukuran 14px (`missions.png`) terlalu padat untuk Kelas 1–2 dan nyaris tak terbaca di HP. Untuk Mudah, pakai sandi gambar (🐟=I, ⚓=K…) dengan 5–6 simbol saja. Sorot huruf di legenda saat angka diketuk. |
| 3-2 | Memori Pahlawan | Cocok untuk Kelas 3–6. | **[Tinggi untuk Mudah]** Kartu berisi teks seperti "Pejuang emansipasi wanita": Kelas 1 tidak bisa membaca atau memahaminya. Bacakan isi kartu saat dibuka (sekarang hanya setelah cocok). Untuk Mudah, pasangkan **foto atau ilustrasi pahlawan ↔ nama**, atau benda ↔ pahlawan (Kartini ↔ buku surat). |
| 3-3 | Kuis Pancasila & Provinsi | Akurat (38 provinsi, IKN Nusantara). | **[Sedang]** Lambang sila sebaiknya ditampilkan sebagai **gambar** (bintang, rantai, beringin, banteng, padi-kapas), bukan teks. Soal "Ibu kota negara yang baru… Nusantara" terlalu abstrak untuk Kelas 1. Status IKN juga masih berubah, jadi pantau. |
| 4-1 | Balap Karung | Timing meter klasik, adil. | **[Sedang]** Meter berada di bawah canvas dan tombol LOMPAT jauh di bawahnya. Di HP mata harus bolak-balik, jadi pindahkan meter tepat di atas pemain. Kalah dari dua AI tetap "Berhasil" 1★, dan itu sudah baik. |
| 4-2 | Kerupuk & Kelereng | Dua lomba dalam satu pos. | **[Sedang]** Instruksi fase 2 ("tahan tombol kiri/kanan supaya sendok seimbang") hanya disampaikan lewat suara di tengah permainan, jadi jika narasi mati, anak bingung. Pisahkan menjadi dua pos, atau tampilkan kartu instruksi bergambar sebelum fase 2. Batas waktu 22 detik di Sulit cukup ketat. [Dugaan] |
| 4-3 | Panjat Pinang | Metafora bagus. | **[Tinggi]** Jawaban salah membuat pemain **turun satu anak tangga dan kehilangan progres** (`pinang`, `res.pop()`). Untuk Kelas 1–2 ini menghukum dan bisa berputar lama, apalagi bank soalnya hanya 6. Sebaiknya salah = melorot sebentar lalu tetap di anak tangga yang sama, dan tampilkan penjelasan. |

### 4.6 Desain edukasi

**E1. [Tinggi] Umpan balik saat salah tidak mengajar.**
- *Masalah:* Saat salah, yang muncul hanya "Jawaban yang benar: X", lalu otomatis lanjut dalam 2 detik (`askMC`, [Terverifikasi `land-feedback.png`]). Tidak ada penjelasan, tidak ada kesempatan kedua.
- *Dampak:* Anak tahu ia salah, tapi tidak tahu kenapa. Waktu 2 detik juga terlalu singkat untuk dibaca anak Kelas 1–2.
- *Saran:* Tambah field `why` di setiap soal (`questions.js`), misal "Sapi makan rumput karena sapi adalah hewan herbivora". Tampilkan dan bacakan, lalu tunggu anak menekan "Mengerti!". Untuk Mudah, beri **satu kesempatan kedua** dengan opsi salah yang dicoret (bintang tetap dikurangi). Untuk matematika, tunjukkan cara menghitungnya secara visual.

**E2. [Tinggi] Beban membaca di tingkat Mudah.**
- *Masalah:* Narasi membantu, tapi beberapa misi tetap memerlukan membaca (memori, legenda sandi, instruksi labirin, layar hasil). Kelas 1 semester awal banyak yang belum lancar membaca.
- *Saran:* Untuk Mudah: semua teks dibacakan otomatis (termasuk kartu memori dan layar hasil), instruksi diganti ikon dan animasi tangan, kalimat soal maksimal 8–10 kata, dan sorot kata yang sedang dibacakan (karaoke) sebagai latihan membaca.

**E3. [Sedang] Konten akurat, tapi istilah tingkat Sedang dan Sulit perlu dicek terhadap Kurikulum Merdeka.**
- *Catatan:* Akurasi faktual yang saya cek: Fatmawati, Sayuti Melik, Rengasdengklok, Laksamana Maeda, PPKI, Radjiman, 38 provinsi, ibu kota provinsi. Semuanya benar. [Terverifikasi dari kode]
- *Perlu diperbaiki:*
  - "Hewan yang dapat bertelur sekaligus melahirkan… Ovovivipar" sebaiknya diubah menjadi "Hewan yang telurnya menetas di dalam tubuh induk, lalu anaknya dilahirkan…", karena rumusan sekarang menyesatkan.
  - "Kupu-kupu berasal dari… Ulat" boleh untuk Kelas 1, tapi bertentangan dengan soal metamorfosis Sedang (telur → ulat → …). Ubah menjadi "Ulat akan berubah menjadi…".
  - "Sapi dan kambing makan…" muncul di level Hutan. Lebih cocok diganti hewan hutan (rusa, monyet, orangutan).
  - Istilah seperti "Herbivora", "Ovipar", dan "Klorofil" di Sedang (Kelas 3–4) masih wajar. "Konduksi" dan "Mutualisme" di Sulit wajar untuk Kelas 5–6.
- *Saran:* Minta satu guru SD meninjau bank soal (1–2 jam kerja) dan tandai tiap soal dengan kelas atau fase kurikulum.

**E4. [Sedang] Pembacaan TTS untuk simbol matematika.**
- *Masalah:* `speak()` mengganti × ÷ −, tapi tidak "+", "=", "…", pecahan "1/3", atau "m²". Di beberapa mesin TTS, "1/3" dibaca seperti tanggal dan "+" sebagai "plus". [Dari kode, perlu diuji di HP Android]
- *Saran:* Tambah penggantian: "+" → "tambah", "=" → "sama dengan", "1/3" → "satu per tiga", "m²" → "meter persegi", "…" → "berapa".

**E5. [Rendah] Tidak ada laporan untuk orang tua.**
- *Saran:* Buat halaman kecil "Untuk Ayah/Bunda" (dibuka dengan tahan 3 detik) yang menampilkan mapel terkuat dan terlemah dan soal yang sering salah. Ini nilai jual besar untuk game edukasi.

### 4.7 Audio & narasi

**S1. [Sedang] Loop musik terlalu pendek.**
- *Masalah:* Setiap lagu berisi 32 not delapanan, sekitar 8–9 detik per putaran (`SONGS` di `audio.js`). Setelah 5 menit, lagu yang sama sudah berulang lebih dari 30 kali. Gelombang square di Pantai dan Merdeka juga cukup tajam untuk didengar lama.
- *Saran:* Buat lagu minimal 4 frase (A-A-B-A) atau sekitar 30–40 detik. Tambahkan variasi acak pada hi-hat. Musik menjadi pelan saat dialog atau narasi berbicara (ducking). Untuk level 17-an, aransemen sederhana "Hari Merdeka" (H. Mutahar) akan langsung dikenali anak. Status hak cipta lagu ini perlu dicek dulu, atau buat melodi mars orisinal.

**S2. [Sedang] Kualitas narasi bergantung pada perangkat.**
- *Masalah:* `speechSynthesis` di banyak HP Android murah tidak punya suara id-ID. Hasilnya diam, atau teks dibaca dengan aksen Inggris. [Dugaan kuat]
- *Saran:* Deteksi jika tidak ada suara id-ID, lalu tampilkan ikon peringatan dan subtitle yang lebih lama. Jangka menengah: rekam narasi asli (bisa suara orang tua atau kedua anak sebagai El dan Kio, yang akan sangat personal), atau gunakan TTS berkualitas yang di-render ke MP3 sekali.

**S3. [Rendah] Suara "talk" berupa blip tunggal.**
- *Saran:* Beri tiap NPC nada blip berbeda (Pak Tani rendah, Bu Guru tinggi) agar karakter terasa unik, meski narasi mati.

### 4.8 Aksesibilitas

- **[Sedang]** Tidak ada pengaturan kecepatan narasi dan ukuran teks. Tambahkan "Narasi lambat" (rate 0.8) untuk Kelas 1.
- **[Sedang]** Merah/hijau adalah satu-satunya pembeda benar/salah (`.opt.ok/.bad`). Tambahkan ikon ✓ dan ✗ untuk anak buta warna (sekitar 8% anak laki-laki).
- **[Rendah]** `user-scalable=no` mematikan zoom. Dapat diterima untuk game, tapi pastikan teks terkecil minimal 14px. Legenda sandi saat ini 14px dan sangat padat.
- **[Rendah]** Fokus keyboard pada tombol pilihan tidak diberi gaya `:focus-visible`. [Dari kode]

### 4.9 Performa (HP Android murah)

- **[Tinggi]** Shadow map PCF + antialias + pixel ratio 1.5 + sekitar 170 pohon per level + rumput + bunga. Di HP kelas Rp1–2 juta (GPU Mali-G52 dan sejenisnya), kemungkinan besar < 30 fps dan cepat panas. [Dugaan, belum diuji di perangkat nyata]
  - *Saran:* Buat preset kualitas otomatis. Ukur fps 3 detik pertama; jika < 40, matikan bayangan (ganti blob shadow di bawah karakter), pixel ratio 1, matikan antialias, dan kurangi kepadatan dekorasi 50%. Sediakan tombol "Mode Hemat" di pengaturan.
- **[Sedang]** Font Baloo 2 dimuat dari Google Fonts. Tanpa internet (atau di jaringan sekolah yang memblokir), tampilan jatuh ke font sistem dan karakter visual game berubah. Self-host file `.woff2` di folder `fonts/`.
- **[Sedang]** `vendor/` berukuran sekitar 2.1 MB tanpa kompresi. Pastikan hosting memakai gzip/brotli, dan tambahkan service worker sederhana agar game bisa dimainkan offline setelah dibuka sekali (PWA "Tambahkan ke layar utama"), karena banyak anak bermain dengan kuota terbatas.
- **[Rendah]** Belum ada layar loading dengan progres nyata; layar loading saat ini statis.

---

## 5. Quick wins (≤ 10 perubahan kecil, dampak besar)

1. **Pindahkan teman ke samping pemain** dan tambahkan cincin penanda di bawah pemain (K2). Kira-kira 10 baris di `main.js`.
2. **Perbaiki peta di landscape**: `min-height` papan menjadi 0, plus media query `max-height:480px` (U1).
3. **Sembunyikan banner hint saat dialog atau misi terbuka** (U2). Satu baris di `startPost`.
4. **Tambahkan "!" memantul di atas NPC** yang posnya belum selesai, dan buat sorot cahaya pos lebih tebal dan kuning (K4, A1).
5. **Panjat pinang: salah tidak membuat turun anak tangga** (tabel 4-3).
6. **Bacakan isi kartu memori saat dibuka** dan **jeda umpan balik salah menjadi "tekan untuk lanjut"** (3-2, E1).
7. **Tambahkan ikon ✓/✗ pada pilihan jawaban** (aksesibilitas).
8. **Lengkapi penggantian simbol TTS** ("+", "=", pecahan, m²) (E4).
9. **Self-host font Baloo 2** (performa/offline).
10. **Ganti emoji 👒 menjadi 🧢**, **perbaiki soal ovovivipar dan "kupu-kupu berasal dari ulat"**, dan **ganti "sapi dan kambing" di level Hutan** (E3).

## 6. Usulan roadmap perbaikan

**Sprint 1: Kejelasan & keadilan (1 minggu)**
Kerjakan semua quick wins. Lalu: profil pemain terpisah untuk El dan Kio (U6), preset kualitas otomatis dan mode hemat (performa), dan tutorial kontrol interaktif di Level 1 (G3).
*Tujuan: anak Kelas 1 bisa main sendiri tanpa dibantu, dan game lancar di HP murah.*

**Sprint 2: Belajar yang sebenarnya (1–2 minggu)**
Tambah field `why` di semua soal dengan layar penjelasan; kesempatan kedua di tingkat Mudah; versi Mudah untuk Puzzle (drag-drop), Sandi (gambar), dan Memori (gambar ↔ nama). Perbesar bank soal menjadi minimal 20 per mapel per tingkat dan minta guru SD meninjaunya. Tampilkan alasan perolehan bintang (G6).
*Tujuan: game ini mendidik, bukan hanya menguji.*

**Sprint 3: Maskot & dunia (2 minggu)**
Remodel maskot (K1). Idealnya buat GLB dari referensi foto kedua anak, dengan ekspresi wajah dan animasi kepribadian (K3). NPC dengan atribut khas dan potret dialog, plus kamera dua orang saat dialog (K4, U3). Perkaya props dan keramaian 17-an (A2, A3).
*Tujuan: anak merasa "itu aku dan kakak/adikku".*

**Sprint 4: Alasan untuk menjelajah & main ulang (1–2 minggu)**
Koin sebagai mata uang untuk kosmetik maskot (G1), kartu pengetahuan tersembunyi dan album, hewan yang bisa disapa, rumah adat acak, dan panah jejak menuju pos (G2).
*Tujuan: dunia 3D punya arti, tidak sekadar jalan menuju kuis.*

**Sprint 5: Polish & rilis**
Musik lebih panjang dengan ducking (S1); narasi rekaman (S2); sertifikat yang bisa diunduh (U8); laporan orang tua (E5); PWA offline. Terakhir, **playtest dengan 5–6 anak** (2 dari Kelas 1–2, 2 dari Kelas 3–4, 2 dari Kelas 5–6). Amati tanpa membantu, catat di mana mereka bingung, lalu perbaiki. Bagian ini tidak bisa digantikan oleh review mana pun, termasuk review ini.

---

*Catatan metodologi: semua penilaian visual berdasarkan screenshot di software renderer (SwiftShader). Warna, bayangan, dan fps di perangkat nyata bisa berbeda. Penilaian performa adalah dugaan dan perlu diukur di minimal satu HP Android kelas bawah.*
