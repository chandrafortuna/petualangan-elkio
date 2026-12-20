# Panduan Isi Suara: Petualangan Kaka El & Kio

Panduan ini berisi pengaturan, gaya suara, aturan nama file, dan daftar semua kalimat yang dibacakan di game, lengkap dengan kode (ID) file-nya.
Game memutar file suara untuk kalimat yang sudah punya file. Kalimat yang belum punya file tetap dibacakan suara HP, jadi suara bisa dibuat **bertahap**.

Sudah bersuara: **1 dari 1029 kalimat**.

## 1. Pengaturan (Google AI Studio → Generate speech)

| Pengaturan | Isi |
|---|---|
| Mode | Single-speaker |
| Model | TTS terbaru (misalnya `gemini-3.1-flash-tts-preview`), pakai model yang sama untuk semua file |
| Voice | **Leda** (sudah diuji di `intro-L1`, hasilnya cocok) |
| Temperature | 0,7 |

Pakai voice dan model yang sama untuk semua kalimat supaya suaranya konsisten.

## 2. Gaya suara (kolom Style instructions)

Setiap baris di daftar punya kolom **Gaya**. Salin teks gaya di bawah ini **persis sama** setiap kali generate.

**Narator** (`narator`)
```
Bacakan dalam bahasa Indonesia baku dengan logat Indonesia yang netral, seperti kakak pendongeng yang ramah untuk anak SD. Suara hangat, ceria, dan tersenyum, tapi tidak berlebihan dan tidak seperti iklan. Tempo sedikit lebih lambat dari percakapan biasa, artikulasi jelas di setiap kata. Beri jeda singkat di setiap koma dan jeda lebih panjang di setiap titik. Kalimat seruan diucapkan dengan semangat yang mengajak. Jangan terdengar seperti robot atau pembaca berita.
```

**Tokoh** (`tokoh`)
```
Sama seperti gaya narator, tapi diucapkan sebagai tokoh yang sedang menyapa anak secara langsung: lebih akrab, seperti mengobrol, sedikit lebih ekspresif. Kalimat penutup misi diucapkan dengan bangga dan gembira.
```

**Guru TK** (`tk`)
```
Ucapkan seperti guru TK yang sabar dan manis, sedang mengajari anak membaca. Pelan, jelas, lembut, dan menyemangati. Kata "coba lagi" diucapkan dengan nada lembut, sama sekali tidak kecewa. Pujian diucapkan dengan gembira.
```

**Huruf & suku kata** (`huruf`)
```
Ucapkan seperti guru TK yang mengajari membaca. Sangat pelan dan sangat jelas. Ucapkan suku kata atau kata sebagai satu bunyi utuh, jangan dieja per huruf. Contoh: "bu" dibaca [bu], bukan "be-u". Nama huruf dibaca seperti tertulis, misalnya "be", "ce", "ef". Jangan menambahkan kata lain.
```

**Instruksi** (`instruksi`)
```
Bacakan seperti kakak pembina yang memberi petunjuk permainan dengan semangat. Singkat, jelas, dan bersemangat, dengan sedikit penekanan pada kata kerja seperti "ketuk", "susun", "pilih".
```

**Soal** (`soal`)
```
Bacakan seperti guru SD yang sedang bertanya dengan sabar di kelas. Tekankan kata kunci dalam pertanyaan, lalu akhiri dengan nada bertanya yang mengajak anak berpikir. Tempo sedang, jelas, tidak terburu-buru.
```

## 3. Aturan nama file

- Nama file **harus sama persis dengan kolom ID**, misalnya `intro-L2.wav` atau `suku-bu.wav`.
- Format bebas: `.wav`, `.mp3`, `.m4a`, atau `.ogg`. Nanti otomatis diperkecil.
- Kolom Text diisi **hanya teks di kolom Teks**, tanpa ID dan tanpa tanda kutip.
- File yang namanya tidak cocok dengan ID mana pun tidak akan dipakai, jadi tidak merusak apa-apa.

## 4. Cara menyerahkan file

Kumpulkan file dalam satu folder atau zip, lalu kirim ke Claude Code di chat. Claude akan menjalankan:
```
node tools/vo.mjs import <folder>
```
Perintah ini memotong diam di awal dan akhir, menyamakan volume, mengubah ke mp3 kecil, lalu memperbarui `js/vo.js`. Setelah itu tinggal deploy.

## 5. Urutan kerja yang disarankan

1. **Prioritas 1** (547 kalimat, 14.027 karakter): pembuka level, dialog tokoh, dan seluruh Taman Huruf. Ini yang paling sering didengar, dan paling penting untuk Kio.
2. **Prioritas 2** (90 kalimat, 3.944 karakter): narasi sistem, instruksi mini game, dan umpan balik.
3. **Prioritas 3** (392 kalimat, 16.768 karakter): pertanyaan soal.

Jawaban pilihan ganda, angka acak, harga, dan jam tidak dibuat suaranya. Bagian itu tetap dibacakan suara HP.

## 6. Instruksi untuk Claude di browser (kalau dipakai)

```
Buka https://aistudio.google.com/generate-speech. Atur mode Single-speaker, voice Leda, temperature 0,7.
Untuk setiap baris di tabel prioritas yang saya berikan, kerjakan berurutan:
1. Isi kolom Style instructions dengan teks gaya sesuai kolom "Gaya" baris itu (lihat bagian 2).
2. Isi kolom Text dengan isi kolom "Teks" saja.
3. Klik Run dan tunggu audio selesai.
4. Unduh audionya dan simpan dengan nama <ID>.wav sesuai kolom ID.
5. Catat ID yang gagal, lalu lanjut ke baris berikutnya.
Jangan mengubah teks. Berhenti dan tanya saya kalau halaman meminta login, pembayaran, atau persetujuan.
```
Catatan: langkah 4 (mengganti nama file unduhan) sering tidak bisa dilakukan otomatis dari browser. Periksa dulu dengan 3–5 baris sebelum menjalankan semuanya.

## Prioritas 1

### Pembuka level

Gaya: **Narator** (`narator`)

| ID | Teks | |
|---|---|---|
| `intro-L1` | Selamat datang di Desa Sukamaju! Ada lima pos dengan bendera bernomor. Ada sepeda di dekat gapura, naiki saja kalau mau berkeliling. Jangan lupa beri makan hewan-hewannya! | ✅ |
| `intro-L2` | Hutannya rimbun dan sejuk! Ada lima pos di hutan ini. Hati-hati, sungainya hanya bisa diseberangi lewat jembatan. |  |
| `intro-L3` | Angin pantai sepoi-sepoi! Temui nelayan, pemandu, kakak pramuka, penyelam dan penjual ikan di sepanjang pantai. |  |
| `intro-L4` | Dirgahayu Republik Indonesia! Ikuti lima lomba dan kuis seru di lapangan. Setelah semuanya selesai, kita ikut upacara! |  |
| `intro-L5` | Selamat datang di Kota Kembang! Banyak mobil di jalan, jadi menyeberanglah di zebra cross. Ada lima pos menantimu. |  |
| `intro-L6` | Tut tut! Ini Stasiun Kota Baru. Tunggu kereta di belakang garis kuning, ya. Ada lima pos di stasiun ini. |  |
| `intro-L7` | Ramai sekali Pasar Rakyat hari ini! Ada lima pedagang yang butuh bantuanmu. |  |
| `intro-L8` | Selamat datang di Kebun Binatang Nusantara! Kamu boleh memberi makan gajah, jerapah, kambing dan kelinci. Ada lima pos di sini. |  |
| `intro-L9` | Udara pegunungan sejuk sekali! Selamat datang di bumi perkemahan dan kebun teh. Ada lima pos menantimu. |  |
| `intro-L10` | Inilah level terakhir: kompleks candi peninggalan nenek moyang kita! Selesaikan lima pos untuk menjadi Penjelajah Nusantara. |  |
| `intro-taman` | Selamat datang di Taman Huruf! Di sini kita belajar membaca sambil bermain. Datangi lima teman yang membawa bendera, ya! |  |

### Dialog tokoh: 10 level

Gaya: **Tokoh** (`tokoh`)

| ID | Teks | |
|---|---|---|
| `L1-P1-1` | Halo, anak pintar! Panen tahun ini melimpah sekali. |  |
| `L1-P1-2` | Bantu Bapak menghitung hasil panen, ya. Jawab dengan teliti! |  |
| `L1-P1-win` | Wah, hitunganmu tepat semua. Terima kasih, Nak! |  |
| `L1-P2-1` | Selamat datang di sekolah kami! |  |
| `L1-P2-2` | Huruf-huruf ini tercampur aduk. Ayo susun menjadi kata atau kalimat yang benar! |  |
| `L1-P2-win` | Hebat! Kamu pandai berbahasa Indonesia. |  |
| `L1-P3-1` | Kakek punya gambar rumah adat, tapi potongannya teracak. |  |
| `L1-P3-2` | Geser potongan gambarnya sampai lengkap, lalu tebak asal rumah adat itu. |  |
| `L1-P3-win` | Bagus sekali! Kita harus bangga pada budaya Indonesia. |  |
| `L1-P4-1` | Halo! Aku mengurus sapi, kambing, dan ayam di desa ini. |  |
| `L1-P4-2` | Seberapa banyak yang kamu tahu tentang hewan ternak dan sawah? |  |
| `L1-P4-win` | Pintar! Kamu cocok jadi peternak cilik. |  |
| `L1-P5-1` | Nak, Ibu sedang mengajari cara menanam padi. |  |
| `L1-P5-2` | Susun langkah-langkahnya dari yang pertama sampai terakhir, ya. |  |
| `L1-P5-win` | Betul semua! Sekarang kamu tahu dari mana nasi berasal. |  |
| `L2-P1-1` | Halo, penjelajah cilik! Aku penjaga hutan ini. |  |
| `L2-P1-2` | Di hutan banyak hewan dan tumbuhan. Seberapa banyak yang kamu tahu? |  |
| `L2-P1-win` | Luar biasa! Kamu pantas jadi ranger cilik. |  |
| `L2-P2-1` | Ada sungai kecil di belakang Bapak. Batu-batunya licin! |  |
| `L2-P2-2` | Setiap batu punya soal hitungan. Jawab benar supaya bisa melompat ke batu berikutnya. |  |
| `L2-P2-win` | Hap! Kamu berhasil menyeberang tanpa basah. Keren! |  |
| `L2-P3-1` | Ada orang yang membuang sampah di labirin hutan. Sedih sekali. |  |
| `L2-P3-2` | Masuk ke labirin, pungut semua sampahnya, lalu cari jalan keluar! |  |
| `L2-P3-win` | Hutan jadi bersih lagi. Terima kasih, pahlawan lingkungan! |  |
| `L2-P4-1` | Aku sedang meneliti makanan satwa hutan. |  |
| `L2-P4-2` | Bantu aku memasangkan setiap hewan dengan makanan kesukaannya. |  |
| `L2-P4-win` | Tepat sekali! Catatan penelitianku jadi lengkap. |  |
| `L2-P5-1` | Hutan adalah rumah bagi banyak makhluk hidup. |  |
| `L2-P5-2` | Jawab kuis tentang cara menjaga lingkungan, ya! |  |
| `L2-P5-win` | Hebat! Kamu sahabat bumi sejati. |  |
| `L3-P1-1` | Bapak menemukan pesan rahasia di dalam botol! |  |
| `L3-P1-2` | Pesannya ditulis dengan kode. Bantu Bapak memecahkannya, ya. |  |
| `L3-P1-win` | Pesannya terbaca! Kamu detektif yang hebat. |  |
| `L3-P2-1` | Selamat datang di Pondok Sejarah Pantai! |  |
| `L3-P2-2` | Cocokkan kartu nama pahlawan dengan jasanya. Ingat-ingat letak kartunya! |  |
| `L3-P2-win` | Kamu kenal para pahlawan kita. Hebat! |  |
| `L3-P3-1` | Salam Pramuka! Siap untuk kuis kebangsaan? |  |
| `L3-P3-2` | Jawab pertanyaan tentang Pancasila dan provinsi di Indonesia. |  |
| `L3-P3-win` | Salam Pramuka! Kamu warga negara yang cerdas. |  |
| `L3-P4-1` | Aku baru saja menyelam di terumbu karang! |  |
| `L3-P4-2` | Di bawah laut ada banyak keajaiban. Coba jawab kuisku! |  |
| `L3-P4-win` | Keren! Kamu tahu banyak tentang laut. |  |
| `L3-P5-1` | Ikan-ikan Ibu melompat dari keranjang! |  |
| `L3-P5-2` | Tangkap ikan yang membawa jawaban benar, ya. |  |
| `L3-P5-win` | Terima kasih! Ikannya kembali semua. |  |
| `L4-P1-1` | Ayo ikut lomba balap karung! |  |
| `L4-P1-2` | Tekan LOMPAT saat penanda berada di warna hijau supaya lompatanmu jauh. |  |
| `L4-P1-win` | Juara! Lompatanmu mantap sekali! |  |
| `L4-P2-1` | Ada dua lomba sekaligus: makan kerupuk dan bawa kelereng! |  |
| `L4-P2-2` | Gigit kerupuknya saat tepat di depan mulut. Lalu jaga kelereng supaya tidak jatuh dari sendok. |  |
| `L4-P2-win` | Wah, cepat dan seimbang. Kamu hebat! |  |
| `L4-P3-1` | Ini lomba puncak: panjat pinang! |  |
| `L4-P3-2` | Setiap jawaban benar tentang kemerdekaan membuatmu naik lebih tinggi. Ambil hadiahnya di puncak! |  |
| `L4-P3-win` | Kamu sampai di puncak! Merdeka! |  |
| `L4-P4-1` | Halo! Aku pelatih paduan suara untuk upacara. |  |
| `L4-P4-2` | Apa kamu hafal lagu nasional dan lambang negara kita? |  |
| `L4-P4-win` | Suaramu pasti merdu. Kamu hafal semuanya! |  |
| `L4-P5-1` | Lomba tarik tambang, ayo bergabung dengan tim kita! |  |
| `L4-P5-2` | Setiap jawaban benar membuat tim kita menarik tali lebih kuat. |  |
| `L4-P5-win` | Tim kita menang! Kompak sekali! |  |
| `L5-P1-1` | Selamat siang! Pak Polisi bertugas menjaga lalu lintas. |  |
| `L5-P1-2` | Ayo kenali arti rambu-rambu di jalan supaya kita selalu aman. |  |
| `L5-P1-win` | Bagus! Kamu pengguna jalan yang tertib. |  |
| `L5-P2-1` | Halo! Aku mengantar surat ke seluruh kota. |  |
| `L5-P2-2` | Di kota ada banyak pekerjaan dan tempat umum. Kamu tahu apa saja? |  |
| `L5-P2-win` | Pintar! Suratmu akan Bapak antar dengan cepat. |  |
| `L5-P3-1` | Menyeberang jalan dan bersepeda ada aturannya, lho. |  |
| `L5-P3-2` | Susun langkah-langkahnya dengan urutan yang benar. |  |
| `L5-P3-win` | Tepat! Selalu ingat langkah-langkah itu, ya. |  |
| `L5-P4-1` | Ssst, ini perpustakaan kota. |  |
| `L5-P4-2` | Jawab kuis Bahasa Indonesia, nanti kamu boleh meminjam buku! |  |
| `L5-P4-win` | Hebat! Kamu pasti rajin membaca. |  |
| `L5-P5-1` | Wah, balon-balon dari toko terbang ke mana-mana! |  |
| `L5-P5-2` | Tangkap balon yang membawa jawaban benar, ya. |  |
| `L5-P5-win` | Terima kasih sudah membantu! Kamu cekatan sekali. |  |
| `L6-P1-1` | Halo, Bapak masinis kereta api! |  |
| `L6-P1-2` | Kereta harus berangkat tepat waktu. Bantu Bapak membaca jam, ya. |  |
| `L6-P1-win` | Tepat waktu! Kereta siap berangkat. |  |
| `L6-P2-1` | Selamat datang di loket tiket! |  |
| `L6-P2-2` | Sebelum membeli tiket, jawab dulu kuis tentang alat transportasi. |  |
| `L6-P2-win` | Ini tiketmu. Selamat jalan! |  |
| `L6-P3-1` | Label koper-koper ini memakai kode rahasia! |  |
| `L6-P3-2` | Bantu Bapak memecahkan kodenya supaya koper tidak tertukar. |  |
| `L6-P3-win` | Semua koper sampai ke pemiliknya. Terima kasih! |  |
| `L6-P4-1` | Naik kereta harus tertib dan antre. |  |
| `L6-P4-2` | Coba susun langkah-langkahnya dengan benar. |  |
| `L6-P4-win` | Penumpang yang tertib membuat perjalanan nyaman! |  |
| `L6-P5-1` | Ibu mau ke kota lain, tapi bingung membaca peta. |  |
| `L6-P5-2` | Bisa bantu Ibu menjawab soal tentang peta dan arah? |  |
| `L6-P5-win` | Terima kasih! Sekarang Ibu tidak akan tersesat. |  |
| `L7-P1-1` | Ayo, Nak, sayurnya segar-segar! |  |
| `L7-P1-2` | Kalau mau belanja, bayar dengan uang pas, ya. |  |
| `L7-P1-win` | Uangnya pas semua. Pembeli yang cerdas! |  |
| `L7-P2-1` | Buah dan sayur membuat tubuh sehat dan kuat! |  |
| `L7-P2-2` | Coba jawab kuis tentang makanan bergizi. |  |
| `L7-P2-win` | Hebat! Jangan lupa makan buah setiap hari, ya. |  |
| `L7-P3-1` | Di pasar, semua barang ditimbang dulu. |  |
| `L7-P3-2` | Bantu Ibu menghitung berat dan ukuran barang, ya. |  |
| `L7-P3-win` | Timbanganmu tepat sekali! |  |
| `L7-P4-1` | Selamat datang di warung masakan nusantara! |  |
| `L7-P4-2` | Tiap daerah punya makanan khas. Pasangkan makanan dengan asalnya! |  |
| `L7-P4-win` | Wah, kamu pecinta kuliner nusantara! |  |
| `L7-P5-1` | Aduh, gerobak jeruk terguling! |  |
| `L7-P5-2` | Tangkap jeruk yang membawa jawaban benar, ya. |  |
| `L7-P5-win` | Jeruknya terselamatkan. Terima kasih! |  |
| `L8-P1-1` | Halo! Aku pawang yang memberi makan satwa di sini. |  |
| `L8-P1-2` | Bantu aku menyiapkan makanan yang tepat untuk setiap hewan. |  |
| `L8-P1-win` | Semua satwa kenyang. Terima kasih! |  |
| `L8-P2-1` | Aku dokter hewan di kebun binatang ini. |  |
| `L8-P2-2` | Untuk merawat hewan, kita harus mengenal mereka. Ayo jawab kuisku! |  |
| `L8-P2-win` | Kamu cocok jadi dokter hewan! |  |
| `L8-P3-1` | Hewan tumbuh melalui beberapa tahap. |  |
| `L8-P3-2` | Susun tahap-tahap daur hidupnya dari awal, ya. |  |
| `L8-P3-win` | Benar semua! Kamu paham daur hidup hewan. |  |
| `L8-P4-1` | Indonesia punya banyak satwa khas yang langka. |  |
| `L8-P4-2` | Seberapa kenal kamu dengan satwa nusantara? |  |
| `L8-P4-win` | Hebat! Ayo kita lindungi satwa Indonesia. |  |
| `L8-P5-1` | Setiap hewan punya rumah atau habitat yang berbeda. |  |
| `L8-P5-2` | Cocokkan kartu hewan dengan habitatnya, ya. |  |
| `L8-P5-win` | Ingatanmu tajam seperti mata elang! |  |
| `L9-P1-1` | Salam Pramuka! Kakak pembina perkemahan ini. |  |
| `L9-P1-2` | Apa kamu siap menjawab kuis tentang pramuka? |  |
| `L9-P1-win` | Salam Pramuka! Kamu pramuka teladan. |  |
| `L9-P2-1` | Ibu memetik pucuk daun teh setiap pagi. |  |
| `L9-P2-2` | Angin bertiup kencang! Tangkap daun yang jawabannya benar. |  |
| `L9-P2-win` | Keranjang teh Ibu penuh. Terima kasih! |  |
| `L9-P3-1` | Sebentar lagi malam. Kita harus mendirikan tenda! |  |
| `L9-P3-win` | Tenda berdiri kokoh. Kerja bagus! |  |
| `L9-P4-1` | Aku baru turun dari puncak gunung! |  |
| `L9-P4-2` | Banyak hal seru tentang bumi dan cuaca. Coba jawab kuisku. |  |
| `L9-P4-win` | Kamu siap jadi pendaki gunung! |  |
| `L9-P5-1` | Regu kami menemukan pesan bersandi di pohon! |  |
| `L9-P5-2` | Pecahkan sandinya supaya kita tahu jalan menuju pos berikutnya. |  |
| `L9-P5-win` | Sandi terpecahkan! Kamu penjelajah hebat. |  |
| `L10-P1-1` | Selamat datang, cucuku. Mbah menjaga candi ini sejak muda. |  |
| `L10-P1-2` | Mbah punya gambar rumah adat yang teracak. Bisakah kamu menyusunnya? |  |
| `L10-P1-win` | Pintar! Rumah adat juga warisan budaya kita. |  |
| `L10-P2-1` | Halo! Aku pemandu wisata candi. |  |
| `L10-P2-2` | Candi menyimpan banyak cerita sejarah. Ayo uji pengetahuanmu! |  |
| `L10-P2-win` | Kamu tahu banyak tentang sejarah. Hebat! |  |
| `L10-P3-1` | Aku penari tradisional. Malam ini ada pentas tari! |  |
| `L10-P3-2` | Bantu aku memasangkan tarian dengan daerah asalnya. |  |
| `L10-P3-win` | Indah sekali! Tarian kita beragam dan memesona. |  |
| `L10-P4-1` | Ini kain batik tulis buatan Ibu. |  |
| `L10-P4-2` | Susun urutan membatik, lalu urutan kerajaan di nusantara. |  |
| `L10-P4-win` | Rapi sekali! Kamu pecinta budaya Indonesia. |  |
| `L10-P5-1` | Ini ujian terakhirmu, Penjelajah Nusantara! |  |
| `L10-P5-2` | Cocokkan kartu-kartu pahlawan dan jasanya. Semangat! |  |
| `L10-P5-win` | Selamat! Kamu sudah menjelajahi seluruh nusantara! |  |

### Taman Huruf: dialog tokoh

Gaya: **Tokoh** (`tokoh`)

| ID | Teks | |
|---|---|---|
| `T-P1-1` | Halo, Kio! Bu Guru punya huruf besar dan huruf kecil. |  |
| `T-P1-2` | Setiap huruf besar punya pasangan huruf kecil. Ayo cari pasangannya! |  |
| `T-P1-win` | Pintar! Kamu sudah kenal huruf besar dan huruf kecil. |  |
| `T-P2-1` | Hai! Kakak suka bercerita. |  |
| `T-P2-2` | Dengarkan suara Kakak baik-baik, lalu ketuk tulisan yang bunyinya sama. |  |
| `T-P2-win` | Hebat! Telingamu tajam sekali. |  |
| `T-P3-1` | Halo! Bapak menjaga taman ini. |  |
| `T-P3-2` | Ada potongan kata yang terpisah. Gabungkan supaya jadi kata yang cocok dengan gambarnya. |  |
| `T-P3-win` | Wah, kamu pandai menyambung kata! |  |
| `T-P4-1` | Simsalabim! Kakak pesulap kata. |  |
| `T-P4-2` | Baca tulisan yang muncul, lalu ketuk gambar yang cocok. Kalau bingung, tekan tombol bantu baca. |  |
| `T-P4-win` | Ajaib! Kamu sudah bisa membaca sendiri. |  |
| `T-P5-1` | Cucuku yang pintar, Nenek punya kalimat yang berantakan. |  |
| `T-P5-2` | Lihat gambarnya, lalu susun kata-katanya menjadi kalimat yang benar. |  |
| `T-P5-win` | Nenek bangga sekali padamu. Kamu sudah bisa membaca kalimat! |  |

### Taman Huruf: petunjuk dan pujian

Gaya: **Guru TK** (`tk`)

| ID | Teks | |
|---|---|---|
| `tk-baca-katanya-lalu-ketuk-gamb` | Baca katanya, lalu ketuk gambar yang cocok. |  |
| `tk-lihat-gambarnya` | Lihat gambarnya. |  |
| `tk-susun-kata-katanya-menjadi-k` | Susun kata-katanya menjadi kalimat, mulai dari kata pertama. |  |
| `tk-ayo-susun-kalimat-berikutnya` | Ayo susun kalimat berikutnya! |  |
| `tk-ketuk-tulisan-yang-bunyinya` | Ketuk tulisan yang bunyinya |  |
| `tk-kamu-menemukan-semua-balon-h` | Kamu menemukan semua balon huruf! |  |
| `tk-ada-balon-huruf-tersembunyi-` | Ada balon huruf tersembunyi di sini! |  |
| `tk-kumpulkan-semuanya-lalu-susu` | Kumpulkan semuanya, lalu susun menjadi kata. |  |
| `tk-hebat-kamu-sudah-menyelesaik` | Hebat! Kamu sudah menyelesaikan semua pos di Taman Huruf. Kamu pintar membaca! |  |
| `tk-huruf-besar-dan-kecil` | Huruf besar dan kecil |  |
| `tk-huruf-besar-saja` | Huruf besar saja |  |
| `tk-huruf-kecil-saja` | Huruf kecil saja |  |
| `puji-coba-lagi-yuk` | Coba lagi, yuk! |  |
| `puji-hampir` | Hampir! |  |
| `puji-coba-lagi-ya` | Coba lagi, ya. |  |
| `puji-belum-ayo-coba-yang-lain` | Belum, ayo coba yang lain. |  |
| `puji-pintar` | Pintar! |  |
| `puji-hebat` | Hebat! |  |
| `puji-betul` | Betul! |  |
| `puji-keren` | Keren! |  |
| `puji-bagus-sekali` | Bagus sekali! |  |
| `tk-masih-1` | Masih ada 1 balon lagi. |  |
| `tk-masih-2` | Masih ada 2 balon lagi. |  |
| `tk-masih-3` | Masih ada 3 balon lagi. |  |
| `tk-masih-4` | Masih ada 4 balon lagi. |  |
| `tk-masih-5` | Masih ada 5 balon lagi. |  |

### Taman Huruf: nama huruf

Gaya: **Huruf & suku kata** (`huruf`)

| ID | Teks | |
|---|---|---|
| `huruf-a` | Huruf a! |  |
| `huruf-b` | Huruf be! |  |
| `huruf-c` | Huruf ce! |  |
| `huruf-d` | Huruf de! |  |
| `huruf-e` | Huruf e! |  |
| `huruf-f` | Huruf ef! |  |
| `huruf-g` | Huruf ge! |  |
| `huruf-h` | Huruf ha! |  |
| `huruf-i` | Huruf i! |  |
| `huruf-j` | Huruf je! |  |
| `huruf-k` | Huruf ka! |  |
| `huruf-l` | Huruf el! |  |
| `huruf-m` | Huruf em! |  |
| `huruf-n` | Huruf en! |  |
| `huruf-o` | Huruf o! |  |
| `huruf-p` | Huruf pe! |  |
| `huruf-q` | Huruf ki! |  |
| `huruf-r` | Huruf er! |  |
| `huruf-s` | Huruf es! |  |
| `huruf-t` | Huruf te! |  |
| `huruf-u` | Huruf u! |  |
| `huruf-v` | Huruf ve! |  |
| `huruf-w` | Huruf we! |  |
| `huruf-x` | Huruf eks! |  |
| `huruf-y` | Huruf ye! |  |
| `huruf-z` | Huruf zet! |  |
| `nama-a` | a |  |
| `nama-b` | be |  |
| `nama-c` | ce |  |
| `nama-d` | de |  |
| `nama-e` | e |  |
| `nama-f` | ef |  |
| `nama-g` | ge |  |
| `nama-h` | ha |  |
| `nama-i` | i |  |
| `nama-j` | je |  |
| `nama-k` | ka |  |
| `nama-l` | el |  |
| `nama-m` | em |  |
| `nama-n` | en |  |
| `nama-o` | o |  |
| `nama-p` | pe |  |
| `nama-q` | ki |  |
| `nama-r` | er |  |
| `nama-s` | es |  |
| `nama-t` | te |  |
| `nama-u` | u |  |
| `nama-v` | ve |  |
| `nama-w` | we |  |
| `nama-x` | eks |  |
| `nama-y` | ye |  |
| `nama-z` | zet |  |
| `pasang-a-besar` | Ini huruf a besar. |  |
| `tanya-a-kecil` | Mana huruf a kecil? |  |
| `pasang-a-kecil` | Ini huruf a kecil. |  |
| `tanya-a-besar` | Mana huruf a besar? |  |
| `pasang-b-besar` | Ini huruf be besar. |  |
| `tanya-b-kecil` | Mana huruf be kecil? |  |
| `pasang-b-kecil` | Ini huruf be kecil. |  |
| `tanya-b-besar` | Mana huruf be besar? |  |
| `pasang-c-besar` | Ini huruf ce besar. |  |
| `tanya-c-kecil` | Mana huruf ce kecil? |  |
| `pasang-c-kecil` | Ini huruf ce kecil. |  |
| `tanya-c-besar` | Mana huruf ce besar? |  |
| `pasang-d-besar` | Ini huruf de besar. |  |
| `tanya-d-kecil` | Mana huruf de kecil? |  |
| `pasang-d-kecil` | Ini huruf de kecil. |  |
| `tanya-d-besar` | Mana huruf de besar? |  |
| `pasang-e-besar` | Ini huruf e besar. |  |
| `tanya-e-kecil` | Mana huruf e kecil? |  |
| `pasang-e-kecil` | Ini huruf e kecil. |  |
| `tanya-e-besar` | Mana huruf e besar? |  |
| `pasang-f-besar` | Ini huruf ef besar. |  |
| `tanya-f-kecil` | Mana huruf ef kecil? |  |
| `pasang-f-kecil` | Ini huruf ef kecil. |  |
| `tanya-f-besar` | Mana huruf ef besar? |  |
| `pasang-g-besar` | Ini huruf ge besar. |  |
| `tanya-g-kecil` | Mana huruf ge kecil? |  |
| `pasang-g-kecil` | Ini huruf ge kecil. |  |
| `tanya-g-besar` | Mana huruf ge besar? |  |
| `pasang-h-besar` | Ini huruf ha besar. |  |
| `tanya-h-kecil` | Mana huruf ha kecil? |  |
| `pasang-h-kecil` | Ini huruf ha kecil. |  |
| `tanya-h-besar` | Mana huruf ha besar? |  |
| `pasang-i-besar` | Ini huruf i besar. |  |
| `tanya-i-kecil` | Mana huruf i kecil? |  |
| `pasang-i-kecil` | Ini huruf i kecil. |  |
| `tanya-i-besar` | Mana huruf i besar? |  |
| `pasang-j-besar` | Ini huruf je besar. |  |
| `tanya-j-kecil` | Mana huruf je kecil? |  |
| `pasang-j-kecil` | Ini huruf je kecil. |  |
| `tanya-j-besar` | Mana huruf je besar? |  |
| `pasang-k-besar` | Ini huruf ka besar. |  |
| `tanya-k-kecil` | Mana huruf ka kecil? |  |
| `pasang-k-kecil` | Ini huruf ka kecil. |  |
| `tanya-k-besar` | Mana huruf ka besar? |  |
| `pasang-l-besar` | Ini huruf el besar. |  |
| `tanya-l-kecil` | Mana huruf el kecil? |  |
| `pasang-l-kecil` | Ini huruf el kecil. |  |
| `tanya-l-besar` | Mana huruf el besar? |  |
| `pasang-m-besar` | Ini huruf em besar. |  |
| `tanya-m-kecil` | Mana huruf em kecil? |  |
| `pasang-m-kecil` | Ini huruf em kecil. |  |
| `tanya-m-besar` | Mana huruf em besar? |  |
| `pasang-n-besar` | Ini huruf en besar. |  |
| `tanya-n-kecil` | Mana huruf en kecil? |  |
| `pasang-n-kecil` | Ini huruf en kecil. |  |
| `tanya-n-besar` | Mana huruf en besar? |  |
| `pasang-o-besar` | Ini huruf o besar. |  |
| `tanya-o-kecil` | Mana huruf o kecil? |  |
| `pasang-o-kecil` | Ini huruf o kecil. |  |
| `tanya-o-besar` | Mana huruf o besar? |  |
| `pasang-p-besar` | Ini huruf pe besar. |  |
| `tanya-p-kecil` | Mana huruf pe kecil? |  |
| `pasang-p-kecil` | Ini huruf pe kecil. |  |
| `tanya-p-besar` | Mana huruf pe besar? |  |
| `pasang-r-besar` | Ini huruf er besar. |  |
| `tanya-r-kecil` | Mana huruf er kecil? |  |
| `pasang-r-kecil` | Ini huruf er kecil. |  |
| `tanya-r-besar` | Mana huruf er besar? |  |
| `pasang-s-besar` | Ini huruf es besar. |  |
| `tanya-s-kecil` | Mana huruf es kecil? |  |
| `pasang-s-kecil` | Ini huruf es kecil. |  |
| `tanya-s-besar` | Mana huruf es besar? |  |
| `pasang-t-besar` | Ini huruf te besar. |  |
| `tanya-t-kecil` | Mana huruf te kecil? |  |
| `pasang-t-kecil` | Ini huruf te kecil. |  |
| `tanya-t-besar` | Mana huruf te besar? |  |
| `pasang-u-besar` | Ini huruf u besar. |  |
| `tanya-u-kecil` | Mana huruf u kecil? |  |
| `pasang-u-kecil` | Ini huruf u kecil. |  |
| `tanya-u-besar` | Mana huruf u besar? |  |
| `pasang-w-besar` | Ini huruf we besar. |  |
| `tanya-w-kecil` | Mana huruf we kecil? |  |
| `pasang-w-kecil` | Ini huruf we kecil. |  |
| `tanya-w-besar` | Mana huruf we besar? |  |
| `pasang-y-besar` | Ini huruf ye besar. |  |
| `tanya-y-kecil` | Mana huruf ye kecil? |  |
| `pasang-y-kecil` | Ini huruf ye kecil. |  |
| `tanya-y-besar` | Mana huruf ye besar? |  |
| `pasang-z-besar` | Ini huruf zet besar. |  |
| `tanya-z-kecil` | Mana huruf zet kecil? |  |
| `pasang-z-kecil` | Ini huruf zet kecil. |  |
| `tanya-z-besar` | Mana huruf zet besar? |  |

### Taman Huruf: suku kata (tulis huruf kecil, baca sebagai satu bunyi)

Gaya: **Huruf & suku kata** (`huruf`)

| ID | Teks | |
|---|---|---|
| `suku-ba` | ba |  |
| `suku-bi` | bi |  |
| `suku-bu` | bu |  |
| `suku-bo` | bo |  |
| `suku-ku` | ku |  |
| `suku-ke` | ke |  |
| `suku-ko` | ko |  |
| `suku-ma` | ma |  |
| `suku-mi` | mi |  |
| `suku-mu` | mu |  |
| `suku-me` | me |  |
| `suku-mo` | mo |  |
| `suku-sa` | sa |  |
| `suku-si` | si |  |
| `suku-su` | su |  |
| `suku-se` | se |  |
| `suku-so` | so |  |
| `suku-pa` | pa |  |
| `suku-pi` | pi |  |
| `suku-pu` | pu |  |
| `suku-po` | po |  |
| `suku-ta` | ta |  |
| `suku-ti` | ti |  |
| `suku-tu` | tu |  |
| `suku-to` | to |  |
| `suku-da` | da |  |
| `suku-di` | di |  |
| `suku-du` | du |  |
| `suku-do` | do |  |
| `suku-la` | la |  |
| `suku-li` | li |  |
| `suku-lu` | lu |  |
| `suku-le` | le |  |
| `suku-lo` | lo |  |
| `suku-ra` | ra |  |
| `suku-ri` | ri |  |
| `suku-ru` | ru |  |
| `suku-re` | re |  |
| `suku-ro` | ro |  |
| `suku-na` | na |  |
| `suku-ni` | ni |  |
| `suku-nu` | nu |  |
| `suku-ne` | ne |  |
| `suku-no` | no |  |
| `suku-gi` | gi |  |
| `suku-ju` | ju |  |
| `suku-kan` | kan |  |
| `suku-lan` | lan |  |
| `suku-pal` | pal |  |
| `suku-bil` | bil |  |
| `suku-pel` | pel |  |
| `suku-ruk` | ruk |  |
| `suku-lur` | lur |  |
| `suku-ga` | ga |  |
| `suku-jah` | jah |  |
| `suku-hu` | hu |  |
| `suku-jan` | jan |  |
| `suku-mat` | mat |  |
| `suku-nas` | nas |  |
| `suku-mut` | mut |  |
| `suku-tak` | tak |  |
| `suku-lin` | lin |  |
| `suku-ci` | ci |  |
| `suku-wat` | wat |  |

### Taman Huruf: kata dan kalimat

Gaya: **Huruf & suku kata** (`huruf`)

| ID | Teks | |
|---|---|---|
| `kata-bola` | bola |  |
| `gambar-bola` | Ini gambar bola. |  |
| `kata-buku` | buku |  |
| `gambar-buku` | Ini gambar buku. |  |
| `kata-sapi` | sapi |  |
| `gambar-sapi` | Ini gambar sapi. |  |
| `kata-roti` | roti |  |
| `gambar-roti` | Ini gambar roti. |  |
| `kata-topi` | topi |  |
| `gambar-topi` | Ini gambar topi. |  |
| `kata-kuda` | kuda |  |
| `gambar-kuda` | Ini gambar kuda. |  |
| `kata-susu` | susu |  |
| `gambar-susu` | Ini gambar susu. |  |
| `kata-gigi` | gigi |  |
| `gambar-gigi` | Ini gambar gigi. |  |
| `kata-rusa` | rusa |  |
| `gambar-rusa` | Ini gambar rusa. |  |
| `kata-kopi` | kopi |  |
| `gambar-kopi` | Ini gambar kopi. |  |
| `kata-sapu` | sapu |  |
| `gambar-sapu` | Ini gambar sapu. |  |
| `kata-baju` | baju |  |
| `gambar-baju` | Ini gambar baju. |  |
| `kata-dadu` | dadu |  |
| `gambar-dadu` | Ini gambar dadu. |  |
| `kata-keju` | keju |  |
| `gambar-keju` | Ini gambar keju. |  |
| `kata-ikan` | ikan |  |
| `gambar-ikan` | Ini gambar ikan. |  |
| `kata-bulan` | bulan |  |
| `gambar-bulan` | Ini gambar bulan. |  |
| `kata-kapal` | kapal |  |
| `gambar-kapal` | Ini gambar kapal. |  |
| `kata-mobil` | mobil |  |
| `gambar-mobil` | Ini gambar mobil. |  |
| `kata-apel` | apel |  |
| `gambar-apel` | Ini gambar apel. |  |
| `kata-jeruk` | jeruk |  |
| `gambar-jeruk` | Ini gambar jeruk. |  |
| `kata-telur` | telur |  |
| `gambar-telur` | Ini gambar telur. |  |
| `kata-gajah` | gajah |  |
| `gambar-gajah` | Ini gambar gajah. |  |
| `kata-hujan` | hujan |  |
| `gambar-hujan` | Ini gambar hujan. |  |
| `kata-tomat` | tomat |  |
| `gambar-tomat` | Ini gambar tomat. |  |
| `kata-nanas` | nanas |  |
| `gambar-nanas` | Ini gambar nanas. |  |
| `kata-semut` | semut |  |
| `gambar-semut` | Ini gambar semut. |  |
| `kata-kotak` | kotak |  |
| `gambar-kotak` | Ini gambar kotak. |  |
| `kata-sepatu` | sepatu |  |
| `gambar-sepatu` | Ini gambar sepatu. |  |
| `kata-kelinci` | kelinci |  |
| `gambar-kelinci` | Ini gambar kelinci. |  |
| `kata-sepeda` | sepeda |  |
| `gambar-sepeda` | Ini gambar sepeda. |  |
| `kata-kereta` | kereta |  |
| `gambar-kereta` | Ini gambar kereta. |  |
| `kata-kelapa` | kelapa |  |
| `gambar-kelapa` | Ini gambar kelapa. |  |
| `kata-pesawat` | pesawat |  |
| `gambar-pesawat` | Ini gambar pesawat. |  |
| `kata-boneka` | boneka |  |
| `gambar-boneka` | Ini gambar boneka. |  |
| `kata-bus` | bus |  |
| `gambar-bus` | Ini gambar bus. |  |
| `kata-sayur` | sayur |  |
| `gambar-sayur` | Ini gambar sayur. |  |
| `kata-tenda` | tenda |  |
| `gambar-tenda` | Ini gambar tenda. |  |
| `kata-raja` | raja |  |
| `gambar-raja` | Ini gambar raja. |  |
| `susun-bola` | Ayo susun kata bola! |  |
| `susun-buku` | Ayo susun kata buku! |  |
| `susun-sapi` | Ayo susun kata sapi! |  |
| `susun-roti` | Ayo susun kata roti! |  |
| `susun-topi` | Ayo susun kata topi! |  |
| `susun-kuda` | Ayo susun kata kuda! |  |
| `susun-susu` | Ayo susun kata susu! |  |
| `susun-gigi` | Ayo susun kata gigi! |  |
| `susun-rusa` | Ayo susun kata rusa! |  |
| `susun-kopi` | Ayo susun kata kopi! |  |
| `susun-sapu` | Ayo susun kata sapu! |  |
| `susun-baju` | Ayo susun kata baju! |  |
| `susun-dadu` | Ayo susun kata dadu! |  |
| `susun-keju` | Ayo susun kata keju! |  |
| `susun-ikan` | Ayo susun kata ikan! |  |
| `susun-bulan` | Ayo susun kata bulan! |  |
| `susun-kapal` | Ayo susun kata kapal! |  |
| `susun-mobil` | Ayo susun kata mobil! |  |
| `susun-apel` | Ayo susun kata apel! |  |
| `susun-jeruk` | Ayo susun kata jeruk! |  |
| `susun-telur` | Ayo susun kata telur! |  |
| `susun-gajah` | Ayo susun kata gajah! |  |
| `susun-hujan` | Ayo susun kata hujan! |  |
| `susun-tomat` | Ayo susun kata tomat! |  |
| `susun-nanas` | Ayo susun kata nanas! |  |
| `susun-semut` | Ayo susun kata semut! |  |
| `susun-kotak` | Ayo susun kata kotak! |  |
| `susun-sepatu` | Ayo susun kata sepatu! |  |
| `susun-kelinci` | Ayo susun kata kelinci! |  |
| `susun-sepeda` | Ayo susun kata sepeda! |  |
| `susun-kereta` | Ayo susun kata kereta! |  |
| `susun-kelapa` | Ayo susun kata kelapa! |  |
| `susun-pesawat` | Ayo susun kata pesawat! |  |
| `susun-boneka` | Ayo susun kata boneka! |  |
| `susun-bus` | Ayo susun kata bus! |  |
| `susun-sayur` | Ayo susun kata sayur! |  |
| `susun-tenda` | Ayo susun kata tenda! |  |
| `susun-raja` | Ayo susun kata raja! |  |
| `hurufnya-sapi` | Susun hurufnya menjadi kata sapi. |  |
| `hurufnya-rusa` | Susun hurufnya menjadi kata rusa. |  |
| `hurufnya-ikan` | Susun hurufnya menjadi kata ikan. |  |
| `hurufnya-bola` | Susun hurufnya menjadi kata bola. |  |
| `hurufnya-bus` | Susun hurufnya menjadi kata bus. |  |
| `hurufnya-kereta` | Susun hurufnya menjadi kata kereta. |  |
| `hurufnya-sayur` | Susun hurufnya menjadi kata sayur. |  |
| `hurufnya-gajah` | Susun hurufnya menjadi kata gajah. |  |
| `hurufnya-tenda` | Susun hurufnya menjadi kata tenda. |  |
| `hurufnya-raja` | Susun hurufnya menjadi kata raja. |  |
| `kalimat-1` | ini bola. |  |
| `kata-ini` | ini |  |
| `kalimat-2` | aku minum susu. |  |
| `kata-aku` | aku |  |
| `kata-minum` | minum |  |
| `kalimat-3` | kio main bola. |  |
| `kata-kio` | kio |  |
| `kata-main` | main |  |
| `kalimat-4` | papap baca buku. |  |
| `kata-papap` | papap |  |
| `kata-baca` | baca |  |
| `kalimat-5` | kaka el naik sepeda. |  |
| `kata-kaka` | kaka |  |
| `kata-naik` | naik |  |

## Prioritas 2

### Narasi sistem

Gaya: **Narator** (`narator`)

| ID | Teks | |
|---|---|---|
| `buka-L2` | Hore! Level Hutan & Sungai Lestari sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `buka-L3` | Hore! Level Pantai Nusa Indah sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `buka-L4` | Hore! Level Lapangan 17 Agustus sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `buka-L5` | Hore! Level Kota Kembang sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `buka-L6` | Hore! Level Stasiun Kereta Api sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `buka-L7` | Hore! Level Pasar Tradisional sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `buka-L8` | Hore! Level Kebun Binatang sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `buka-L9` | Hore! Level Perkemahan Gunung sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `buka-L10` | Hore! Level Kompleks Candi sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. |  |
| `lencana-anak-desa-hebat` | Kamu mendapat lencana Anak Desa Hebat |  |
| `lencana-penjelajah-hutan` | Kamu mendapat lencana Penjelajah Hutan |  |
| `lencana-pelaut-cilik` | Kamu mendapat lencana Pelaut Cilik |  |
| `lencana-pahlawan-kemerdekaan` | Kamu mendapat lencana Pahlawan Kemerdekaan |  |
| `lencana-warga-kota-tertib` | Kamu mendapat lencana Warga Kota Tertib |  |
| `lencana-masinis-cilik` | Kamu mendapat lencana Masinis Cilik |  |
| `lencana-pembeli-cerdas` | Kamu mendapat lencana Pembeli Cerdas |  |
| `lencana-sahabat-satwa` | Kamu mendapat lencana Sahabat Satwa |  |
| `lencana-pramuka-teladan` | Kamu mendapat lencana Pramuka Teladan |  |
| `lencana-penjaga-warisan-budaya` | Kamu mendapat lencana Penjaga Warisan Budaya |  |
| `lencana-pemburu-koin` | Kamu mendapat lencana Pemburu Koin |  |
| `lencana-bintang-sempurna` | Kamu mendapat lencana Bintang Sempurna |  |
| `lencana-sayang-hewan` | Kamu mendapat lencana Sayang Hewan |  |
| `lencana-pesepeda-cilik` | Kamu mendapat lencana Pesepeda Cilik |  |
| `lencana-pintar-membaca` | Kamu mendapat lencana Pintar Membaca |  |
| `lencana-pemburu-huruf` | Kamu mendapat lencana Pemburu Huruf |  |
| `lencana-juara-petualang` | Kamu mendapat lencana Juara Petualang |  |
| `sistem-1` | Kring kring! Ayo bersepeda. |  |
| `sistem-2` | Selesaikan minimal tiga pos di level sebelumnya dulu, ya! |  |
| `sistem-4` | Upacara penaikan bendera Merah Putih. Hormat, grak! |  |
| `sistem-5` | Selamat! Kamu resmi menjadi Petualang Cilik Indonesia! |  |
| `sistem-6` | Selamat datang di Lemari Gaya! Pilih baju, topi, atau tas yang kamu suka. |  |
| `sistem-7` | Narasi menyala |  |
| `pilih-el` | Aku Kaka El! Ayo bertualang! |  |
| `pilih-kio` | Aku Kio! Ayo kita pergi! |  |
| `makan-kerbau` | Kerbau senang makan rumput. |  |
| `makan-ayam` | Ayam senang makan jagung. |  |
| `makan-rusa` | Rusa senang makan wortel. |  |
| `makan-kambing` | Kambing senang makan daun. |  |
| `makan-kucing` | Kucing senang makan ikan. |  |
| `makan-gajah` | Gajah senang makan pisang. |  |
| `makan-jerapah` | Jerapah senang makan daun akasia. |  |
| `makan-kelinci` | Kelinci senang makan wortel. |  |
| `makan-kuda` | Kuda senang makan wortel. |  |
| `makan-burung-merpati` | Burung merpati senang makan biji-bijian. |  |
| `makan-nyam-nyam` | Nyam nyam! |  |
| `makan-enak-sekali` | Enak sekali! |  |
| `makan-terima-kasih` | Terima kasih! |  |

### Instruksi mini game

Gaya: **Instruksi** (`instruksi`)

| ID | Teks | |
|---|---|---|
| `info-1` | Pasangkan hewan dengan makanannya. |  |
| `info-2` | Geser keranjang dan tangkap ikan yang membawa jawaban benar! |  |
| `info-3` | Pasangkan rambu dengan artinya. |  |
| `info-4` | Balon-balon lepas! Tangkap balon dengan jawaban benar. |  |
| `info-5` | Pasangkan makanan khas dengan daerah asalnya. |  |
| `info-6` | Jeruk berjatuhan dari gerobak! Tangkap jeruk dengan jawaban benar. |  |
| `info-8` | Cocokkan hewan dengan tempat tinggalnya. Buka dua kartu sekaligus. |  |
| `info-9` | Daun teh berterbangan! Tangkap daun dengan jawaban benar. |  |
| `info-10` | Pasangkan tarian dengan daerah asalnya. |  |
| `mini-1` | Belum tepat. Coba sekali lagi! |  |
| `mini-2` | Pilih dulu kartu di sebelah kiri. |  |
| `mini-3` | Belum. Langkah mana yang lebih dulu? |  |
| `mini-4` | Uangnya pas. Terima kasih! |  |
| `mini-5` | Hebat! Semua tertangkap. |  |
| `mini-6` | Tarik! Tim kita menang! |  |
| `mini-7` | Susun menjadi kalimat yang benar |  |
| `mini-8` | Seret potongan gambar ke tempat yang cocok di bingkai! |  |
| `mini-9` | Belum cocok, coba tempat lain. |  |
| `mini-10` | Ketuk potongan di samping kotak kosong untuk menggesernya. |  |
| `mini-11` | Tekan lompat saat penanda ada di warna hijau! |  |
| `mini-12` | Lomba satu: tekan gigit saat kerupuk tepat di depan mulut! |  |
| `mini-14` | Ketuk langkah pertama. |  |
| `mini-15` | Pilih satu kartu di kiri, lalu pasangannya di kanan. |  |
| `mini-16` | Geser keranjang untuk menangkap jawaban yang benar! |  |
| `mini-17` | Cocokkan pasangan kartunya. Buka dua kartu sekaligus. |  |
| `labirin-3` | Pungut 3 sampah, lalu keluar lewat gerbang di pojok kanan bawah. |  |
| `labirin-4` | Pungut 4 sampah, lalu keluar lewat gerbang di pojok kanan bawah. |  |
| `labirin-5` | Pungut 5 sampah, lalu keluar lewat gerbang di pojok kanan bawah. |  |
| `juara-1` | Kamu juara 1! |  |
| `juara-2` | Kamu juara 2! |  |
| `juara-3` | Kamu juara 3! |  |
| `fakta-1` | Sampah plastik butuh ratusan tahun untuk terurai. Ayo pakai botol minum sendiri! |  |
| `fakta-2` | Kaleng bisa didaur ulang menjadi barang baru. |  |
| `fakta-3` | Bawa tas belanja kain supaya sampah plastik berkurang. |  |
| `fakta-4` | Sampah organik seperti kulit pisang bisa dijadikan kompos untuk tanaman. |  |
| `fakta-5` | Kertas bekas bisa didaur ulang. Pakai kedua sisi kertas, ya! |  |
| `fakta-6` | Sedotan plastik sering mencemari sungai dan laut. |  |
| `umpan-benar` | Benar! |  |
| `umpan-pilihannya` | Pilihannya: |  |
| `umpan-benar-hebat-kamu-tidak-m` | Benar! Hebat, kamu tidak menyerah. |  |
| `umpan-ups-bukan-itu` | Ups, bukan itu. |  |
| `umpan-lumayan` | Lumayan |  |
| `umpan-ups-tersandung` | Ups, tersandung! |  |

## Prioritas 3

### Soal: ipa

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-ipa-mudah-1` | Hewan yang hidup di air dan bernapas dengan insang adalah... |  |
| `soal-ipa-mudah-2` | Rusa di hutan makan... |  |
| `soal-ipa-mudah-3` | Bagian tumbuhan yang ada di dalam tanah adalah... |  |
| `soal-ipa-mudah-4` | Kita melihat menggunakan... |  |
| `soal-ipa-mudah-5` | Matahari terbit dari sebelah... |  |
| `soal-ipa-mudah-6` | Air yang dibekukan akan menjadi... |  |
| `soal-ipa-mudah-7` | Hewan yang dapat terbang adalah... |  |
| `soal-ipa-mudah-8` | Ulat akan berubah menjadi... |  |
| `soal-ipa-mudah-9` | Bagian tumbuhan yang berwarna hijau dan biasanya lebar adalah... |  |
| `soal-ipa-mudah-10` | Hewan yang berkokok di pagi hari adalah... |  |
| `soal-ipa-mudah-11` | Monyet suka memanjat... |  |
| `soal-ipa-mudah-12` | Tumbuhan perlu disiram dengan... |  |
| `soal-ipa-sedang-1` | Hewan pemakan tumbuhan disebut... |  |
| `soal-ipa-sedang-2` | Tumbuhan membuat makanannya sendiri melalui proses... |  |
| `soal-ipa-sedang-3` | Zat hijau daun disebut... |  |
| `soal-ipa-sedang-4` | Urutan metamorfosis kupu-kupu yang benar adalah... |  |
| `soal-ipa-sedang-5` | Hewan yang berkembang biak dengan bertelur disebut... |  |
| `soal-ipa-sedang-6` | Benda yang dapat ditarik magnet adalah... |  |
| `soal-ipa-sedang-7` | Perubahan wujud dari cair menjadi gas disebut... |  |
| `soal-ipa-sedang-8` | Membuang sampah ke sungai dapat menyebabkan... |  |
| `soal-ipa-sedang-9` | Harimau termasuk hewan pemakan daging atau... |  |
| `soal-ipa-sedang-10` | Gas yang kita hirup saat bernapas adalah... |  |
| `soal-ipa-sedang-11` | Ayam memakan biji-bijian dan cacing, jadi ayam termasuk... |  |
| `soal-ipa-sedang-12` | Bagian tumbuhan yang mengangkut air dari akar ke daun adalah... |  |
| `soal-ipa-sulit-1` | Organ utama pernapasan manusia adalah... |  |
| `soal-ipa-sulit-2` | Planet yang paling dekat dengan Matahari adalah... |  |
| `soal-ipa-sulit-3` | Sumber energi utama bagi kehidupan di Bumi adalah... |  |
| `soal-ipa-sulit-4` | Rangkaian peristiwa makan dan dimakan dengan urutan tertentu disebut... |  |
| `soal-ipa-sulit-5` | Bagian darah yang mengangkut oksigen ke seluruh tubuh adalah... |  |
| `soal-ipa-sulit-6` | Gaya yang membuat buah jatuh ke tanah disebut gaya... |  |
| `soal-ipa-sulit-7` | Hubungan lebah dan bunga yang saling menguntungkan disebut simbiosis... |  |
| `soal-ipa-sulit-8` | Perpindahan panas melalui benda padat, misalnya sendok logam di air panas, disebut... |  |
| `soal-ipa-sulit-9` | Hewan yang telurnya menetas di dalam tubuh induk, lalu anaknya dilahirkan (misalnya ular boa), disebut... |  |
| `soal-ipa-sulit-10` | Hutan bakau (mangrove) di pantai berguna untuk mencegah... |  |
| `soal-ipa-sulit-11` | Proses penyerbukan pada bunga terjadi ketika serbuk sari menempel pada... |  |
| `soal-ipa-sulit-12` | Perubahan wujud gas menjadi cair, seperti embun di pagi hari, disebut... |  |

### Soal: pkn

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-pkn-mudah-1` | Dasar negara Indonesia adalah... |  |
| `soal-pkn-mudah-2` | Lambang negara Indonesia adalah... |  |
| `soal-pkn-mudah-3` | Warna bendera Indonesia adalah... |  |
| `soal-pkn-mudah-4` | Lagu kebangsaan Indonesia adalah... |  |
| `soal-pkn-mudah-5` | Pancasila terdiri dari berapa sila? |  |
| `soal-pkn-mudah-6` | Sikap yang baik kepada teman yang berbeda agama adalah... |  |
| `soal-pkn-mudah-7` | Membersihkan kelas bersama-sama disebut... |  |
| `soal-pkn-mudah-8` | Sebelum memutuskan sesuatu bersama, sebaiknya kita... |  |
| `soal-pkn-sedang-1` | Lambang sila pertama Pancasila adalah... |  |
| `soal-pkn-sedang-2` | Lambang sila kedua Pancasila adalah... |  |
| `soal-pkn-sedang-3` | Lambang sila ketiga Pancasila adalah... |  |
| `soal-pkn-sedang-4` | Lambang sila keempat Pancasila adalah... |  |
| `soal-pkn-sedang-5` | Lambang sila kelima Pancasila adalah... |  |
| `soal-pkn-sedang-6` | Semboyan bangsa Indonesia adalah... |  |
| `soal-pkn-sedang-7` | Ibu kota Provinsi Jawa Timur adalah... |  |
| `soal-pkn-sedang-8` | Ibu kota Provinsi Bali adalah... |  |
| `soal-pkn-sedang-9` | Ibu kota Provinsi Sumatera Utara adalah... |  |
| `soal-pkn-sedang-10` | Ibu kota Provinsi Jawa Barat adalah... |  |
| `soal-pkn-sedang-11` | Ibu kota Provinsi Sulawesi Selatan adalah... |  |
| `soal-pkn-sedang-12` | Ibu kota Provinsi Jawa Tengah adalah... |  |
| `soal-pkn-sulit-1` | Arti semboyan "Bhinneka Tunggal Ika" adalah... |  |
| `soal-pkn-sulit-2` | Bunyi sila ketiga Pancasila adalah... |  |
| `soal-pkn-sulit-3` | Musyawarah untuk mencapai mufakat sesuai dengan sila ke... |  |
| `soal-pkn-sulit-4` | Ibu kota Provinsi Kalimantan Timur adalah... |  |
| `soal-pkn-sulit-5` | Ibu kota Provinsi Papua adalah... |  |
| `soal-pkn-sulit-6` | Ibu kota Provinsi Nusa Tenggara Timur adalah... |  |
| `soal-pkn-sulit-7` | Ibu kota Provinsi Sumatera Barat adalah... |  |
| `soal-pkn-sulit-8` | Ibu kota Provinsi Maluku adalah... |  |
| `soal-pkn-sulit-9` | Ibu kota Provinsi Sulawesi Utara adalah... |  |
| `soal-pkn-sulit-10` | Sekarang Indonesia memiliki berapa provinsi? |  |
| `soal-pkn-sulit-11` | Bunyi sila kedua Pancasila adalah... |  |

### Soal: sejarah

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-sejarah-mudah-1` | Indonesia merdeka pada tanggal... |  |
| `soal-sejarah-mudah-2` | Presiden pertama Indonesia adalah... |  |
| `soal-sejarah-mudah-3` | Siapa yang membacakan teks proklamasi kemerdekaan? |  |
| `soal-sejarah-mudah-4` | Lomba yang memakai karung saat 17 Agustus adalah... |  |
| `soal-sejarah-mudah-5` | Bendera pusaka Indonesia disebut Sang... |  |
| `soal-sejarah-mudah-6` | Pada 17 Agustus kita memperingati hari... |  |
| `soal-sejarah-mudah-7` | Saat bendera Merah Putih dinaikkan, kita bersikap... |  |
| `soal-sejarah-sedang-1` | Penjahit bendera pusaka Merah Putih adalah... |  |
| `soal-sejarah-sedang-2` | Pencipta lagu Indonesia Raya adalah... |  |
| `soal-sejarah-sedang-3` | Wakil Presiden pertama Indonesia adalah... |  |
| `soal-sejarah-sedang-4` | Teks proklamasi dibacakan di Jalan Pegangsaan Timur nomor 56, kota... |  |
| `soal-sejarah-sedang-5` | Siapa yang mengetik naskah proklamasi? |  |
| `soal-sejarah-sedang-6` | Indonesia merdeka pada tahun... |  |
| `soal-sejarah-sedang-7` | Proklamator kemerdekaan Indonesia adalah... |  |
| `soal-sejarah-sulit-1` | Peristiwa "pengamanan" Soekarno–Hatta oleh para pemuda sebelum proklamasi disebut peristiwa... |  |
| `soal-sejarah-sulit-2` | Naskah proklamasi dirumuskan di rumah... |  |
| `soal-sejarah-sulit-3` | Sumpah Pemuda diikrarkan pada tanggal... |  |
| `soal-sejarah-sulit-4` | Hari Pahlawan diperingati setiap tanggal... |  |
| `soal-sejarah-sulit-5` | Lembaga yang mengesahkan UUD 1945 pada 18 Agustus 1945 adalah... |  |
| `soal-sejarah-sulit-6` | Ketua BPUPKI adalah... |  |
| `soal-sejarah-sulit-7` | Hari lahir Pancasila diperingati setiap tanggal... |  |

### Soal: desa

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-desa-mudah-1` | Hewan yang menghasilkan susu adalah... |  |
| `soal-desa-mudah-2` | Ayam betina menghasilkan... |  |
| `soal-desa-mudah-3` | Petani menanam padi di... |  |
| `soal-desa-mudah-4` | Padi yang sudah digiling menjadi... |  |
| `soal-desa-mudah-5` | Hewan yang membantu petani membajak sawah adalah... |  |
| `soal-desa-mudah-6` | Bebek suka berenang di... |  |
| `soal-desa-sedang-1` | Alat untuk mencangkul tanah di sawah adalah... |  |
| `soal-desa-sedang-2` | Kambing termasuk hewan pemakan... |  |
| `soal-desa-sedang-3` | Burung pipit sering dianggap hama karena memakan... |  |
| `soal-desa-sedang-4` | Pupuk berguna untuk... |  |
| `soal-desa-sedang-5` | Hewan ternak yang menyusui anaknya adalah... |  |
| `soal-desa-sedang-6` | Orang-orangan sawah dipasang untuk... |  |
| `soal-desa-sulit-2` | Sistem pengairan sawah disebut... |  |
| `soal-desa-sulit-3` | Sistem pengairan sawah tradisional di Bali disebut... |  |
| `soal-desa-sulit-4` | Tikus di sawah dimakan ular, ular dimakan elang. Rangkaian ini disebut... |  |
| `soal-desa-sulit-5` | Kotoran sapi dapat diolah menjadi... |  |
| `soal-desa-sulit-6` | Hewan pemakan segala (tumbuhan dan daging) disebut... |  |

### Soal: lingkungan

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-lingkungan-mudah-1` | Membuang sampah yang benar adalah ke... |  |
| `soal-lingkungan-mudah-2` | Hutan yang gundul bisa menyebabkan... |  |
| `soal-lingkungan-mudah-3` | Menanam kembali pohon di hutan disebut... |  |
| `soal-lingkungan-mudah-4` | Pohon menghasilkan gas yang kita hirup, yaitu... |  |
| `soal-lingkungan-mudah-5` | Kalau melihat api unggun yang masih menyala di hutan, kita harus... |  |
| `soal-lingkungan-mudah-6` | Hewan langka di hutan sebaiknya... |  |
| `soal-lingkungan-sedang-1` | 3R untuk mengurangi sampah adalah Reduce, Reuse, dan... |  |
| `soal-lingkungan-sedang-2` | Contoh sampah organik adalah... |  |
| `soal-lingkungan-sedang-3` | Hutan disebut paru-paru dunia karena... |  |
| `soal-lingkungan-sedang-4` | Memakai botol minum sendiri termasuk... |  |
| `soal-lingkungan-sedang-5` | Penebangan hutan secara liar disebut... |  |
| `soal-lingkungan-sedang-6` | Kawasan yang melindungi hewan dan tumbuhan disebut... |  |
| `soal-lingkungan-sulit-1` | Gas yang diserap tumbuhan saat fotosintesis adalah... |  |
| `soal-lingkungan-sulit-2` | Naiknya suhu bumi karena gas rumah kaca disebut... |  |
| `soal-lingkungan-sulit-3` | Hutan bakau (mangrove) berguna untuk... |  |
| `soal-lingkungan-sulit-4` | Hewan yang hampir punah disebut hewan... |  |
| `soal-lingkungan-sulit-5` | Contoh sumber energi yang dapat diperbarui adalah... |  |
| `soal-lingkungan-sulit-6` | Hutan hujan tropis terluas di Indonesia ada di pulau... |  |

### Soal: laut

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-laut-mudah-1` | Air laut rasanya... |  |
| `soal-laut-mudah-2` | Hewan laut yang punya delapan lengan adalah... |  |
| `soal-laut-mudah-3` | Orang yang pekerjaannya menangkap ikan di laut disebut... |  |
| `soal-laut-mudah-4` | Hewan laut berbentuk bintang adalah... |  |
| `soal-laut-mudah-5` | Kepiting berjalan ke arah... |  |
| `soal-laut-mudah-6` | Garam dapur dibuat dari... |  |
| `soal-laut-sedang-1` | Paus bernapas menggunakan... |  |
| `soal-laut-sedang-2` | Rumah bagi banyak ikan di laut dangkal adalah... |  |
| `soal-laut-sedang-3` | Bangunan tinggi yang memberi tanda cahaya bagi kapal disebut... |  |
| `soal-laut-sedang-4` | Naik turunnya air laut disebut... |  |
| `soal-laut-sedang-5` | Indonesia disebut negara maritim karena... |  |
| `soal-laut-sedang-6` | Menangkap ikan dengan bom akan... |  |
| `soal-laut-sulit-1` | Hewan laut yang tubuhnya lunak dan bisa menyemprotkan tinta adalah... |  |
| `soal-laut-sulit-2` | Selat yang memisahkan Pulau Jawa dan Sumatra adalah Selat... |  |
| `soal-laut-sulit-3` | Taman laut terkenal di Sulawesi Utara adalah... |  |
| `soal-laut-sulit-4` | Perubahan air laut menjadi uap karena panas matahari disebut... |  |
| `soal-laut-sulit-5` | Kawasan Indonesia, Malaysia, Filipina dan sekitarnya dengan karang paling beragam disebut... |  |
| `soal-laut-sulit-6` | Hewan laut yang termasuk mamalia adalah... |  |

### Soal: lagu

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-lagu-mudah-4` | "Tujuh belas Agustus tahun empat lima..." adalah lagu... |  |
| `soal-lagu-mudah-5` | Bahasa persatuan Indonesia adalah bahasa... |  |
| `soal-lagu-mudah-6` | Saat menyanyikan Indonesia Raya, sikap kita... |  |
| `soal-lagu-sedang-1` | Semboyan Bhinneka Tunggal Ika artinya... |  |
| `soal-lagu-sedang-2` | Lagu "Garuda Pancasila" diciptakan oleh... |  |
| `soal-lagu-sedang-3` | Jumlah bulu pada sayap Garuda Pancasila masing-masing adalah... |  |
| `soal-lagu-sedang-4` | Lagu "Halo-Halo Bandung" diciptakan oleh... |  |
| `soal-lagu-sedang-5` | Lagu daerah "Rasa Sayange" berasal dari... |  |
| `soal-lagu-sedang-6` | Lagu daerah "Ampar-Ampar Pisang" berasal dari... |  |
| `soal-lagu-sulit-1` | Lagu "Indonesia Raya" pertama kali diperdengarkan pada peristiwa... |  |
| `soal-lagu-sulit-2` | Lagu "Hari Merdeka" diciptakan oleh... |  |
| `soal-lagu-sulit-3` | Perisai di dada Garuda Pancasila terbagi menjadi ... ruang. |  |
| `soal-lagu-sulit-4` | Semboyan Bhinneka Tunggal Ika diambil dari kitab... |  |
| `soal-lagu-sulit-5` | Lagu "Bagimu Negeri" diciptakan oleh... |  |
| `soal-lagu-sulit-6` | Lagu "Bengawan Solo" diciptakan oleh... |  |

### Soal: profesi

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-profesi-mudah-1` | Orang yang mengantar surat dan paket adalah... |  |
| `soal-profesi-mudah-2` | Orang yang mengatur lalu lintas di jalan adalah... |  |
| `soal-profesi-mudah-3` | Kalau sakit, kita berobat ke... |  |
| `soal-profesi-mudah-4` | Orang yang memadamkan kebakaran adalah... |  |
| `soal-profesi-mudah-5` | Tempat meminjam buku adalah... |  |
| `soal-profesi-mudah-6` | Tempat menabung uang adalah... |  |
| `soal-profesi-sedang-1` | Nomor telepon darurat polisi di Indonesia adalah... |  |
| `soal-profesi-sedang-2` | Fasilitas umum harus kita... |  |
| `soal-profesi-sedang-3` | Orang yang membuat rancangan gedung disebut... |  |
| `soal-profesi-sedang-4` | Tempat menunggu bus disebut... |  |
| `soal-profesi-sedang-5` | Orang yang membuat dan menjual roti disebut... |  |
| `soal-profesi-sedang-6` | Apotek adalah tempat untuk... |  |
| `soal-profesi-sulit-1` | Jasa yang mengirim barang dan uang milik negara di Indonesia adalah... |  |
| `soal-profesi-sulit-2` | Perusahaan yang menyediakan listrik di Indonesia adalah... |  |
| `soal-profesi-sulit-3` | Pemimpin sebuah kota disebut... |  |
| `soal-profesi-sulit-4` | Kegiatan menukar barang dengan barang disebut... |  |
| `soal-profesi-sulit-5` | Uang yang dibayarkan warga kepada negara untuk membangun fasilitas umum disebut... |  |
| `soal-profesi-sulit-6` | Orang yang membela orang lain di pengadilan disebut... |  |

### Soal: bahasa

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-bahasa-mudah-1` | Lawan kata "besar" adalah... |  |
| `soal-bahasa-mudah-2` | Lawan kata "siang" adalah... |  |
| `soal-bahasa-mudah-3` | Huruf pertama nama orang ditulis dengan huruf... |  |
| `soal-bahasa-mudah-4` | Kalimat tanya diakhiri dengan tanda... |  |
| `soal-bahasa-mudah-5` | Persamaan kata "pandai" adalah... |  |
| `soal-bahasa-mudah-6` | Kata "bus" diawali huruf... |  |
| `soal-bahasa-sedang-1` | Sinonim kata "gembira" adalah... |  |
| `soal-bahasa-sedang-2` | Antonim kata "ramai" adalah... |  |
| `soal-bahasa-sedang-3` | "Ayo, buang sampah pada tempatnya!" termasuk kalimat... |  |
| `soal-bahasa-sedang-4` | Kata baku yang benar adalah... |  |
| `soal-bahasa-sedang-6` | "Jangan menyeberang sembarangan!" termasuk kalimat... |  |
| `soal-bahasa-sulit-2` | Imbuhan "me-" pada kata "sapu" menjadi... |  |
| `soal-bahasa-sulit-3` | Ide pokok paragraf biasanya terdapat pada... |  |
| `soal-bahasa-sulit-4` | Kata "dibaca" mendapat imbuhan... |  |
| `soal-bahasa-sulit-5` | "Kota itu bersih seperti kaca" adalah contoh majas... |  |
| `soal-bahasa-sulit-6` | Penulisan yang benar adalah... |  |

### Soal: transport

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-transport-mudah-1` | Kendaraan yang berjalan di atas rel adalah... |  |
| `soal-transport-mudah-2` | Orang yang mengemudikan kereta api disebut... |  |
| `soal-transport-mudah-3` | Kendaraan yang terbang di udara adalah... |  |
| `soal-transport-mudah-4` | Tempat naik dan turun kereta api adalah... |  |
| `soal-transport-mudah-5` | Saat menunggu kereta, kita berdiri di belakang... |  |
| `soal-transport-mudah-6` | Kendaraan beroda dua yang dikayuh adalah... |  |
| `soal-transport-sedang-1` | Tempat berhenti kapal laut disebut... |  |
| `soal-transport-sedang-2` | Bagian kereta yang menarik gerbong disebut... |  |
| `soal-transport-sedang-3` | Kendaraan yang paling sedikit menimbulkan polusi adalah... |  |
| `soal-transport-sedang-4` | Kereta listrik di Jakarta dan sekitarnya disebut... |  |
| `soal-transport-sedang-5` | Kendaraan tradisional beroda tiga yang dikayuh adalah... |  |
| `soal-transport-sedang-6` | Alat transportasi yang ditarik kuda disebut... |  |
| `soal-transport-sulit-1` | Kereta api pertama di Indonesia dibangun pada tahun 1867 di... |  |
| `soal-transport-sulit-2` | Kereta yang berjalan di bawah tanah di Jakarta adalah... |  |
| `soal-transport-sulit-3` | Energi yang menggerakkan KRL adalah energi... |  |
| `soal-transport-sulit-4` | Kereta api cepat pertama di Indonesia menghubungkan Jakarta dan... |  |
| `soal-transport-sulit-5` | Lokomotif zaman dulu digerakkan oleh... |  |
| `soal-transport-sulit-6` | Jarak 120 km ditempuh kereta dalam 2 jam. Kecepatannya... |  |

### Soal: peta

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-peta-mudah-1` | Matahari terbenam di sebelah... |  |
| `soal-peta-mudah-2` | Ibu kota negara Indonesia yang baru bernama... |  |
| `soal-peta-mudah-3` | Gambar permukaan bumi pada kertas disebut... |  |
| `soal-peta-mudah-4` | Alat penunjuk arah mata angin adalah... |  |
| `soal-peta-mudah-5` | Pulau tempat kota Jakarta berada adalah... |  |
| `soal-peta-mudah-6` | Warna biru pada peta biasanya menunjukkan... |  |
| `soal-peta-sedang-1` | Arah di antara utara dan timur disebut... |  |
| `soal-peta-sedang-2` | Pulau terbesar di Indonesia adalah... |  |
| `soal-peta-sedang-4` | Keterangan simbol-simbol pada peta disebut... |  |
| `soal-peta-sedang-5` | Ibu kota Provinsi Sumatra Utara adalah... |  |
| `soal-peta-sedang-6` | Garis khayal yang membagi bumi menjadi utara dan selatan disebut... |  |
| `soal-peta-sulit-1` | Skala peta 1 : 100.000 artinya 1 cm di peta sama dengan ... di jarak sebenarnya. |  |
| `soal-peta-sulit-2` | Jarak di peta 5 cm dengan skala 1 : 200.000. Jarak sebenarnya... |  |
| `soal-peta-sulit-3` | Kota yang dilewati garis khatulistiwa adalah... |  |
| `soal-peta-sulit-4` | Jumlah provinsi di Indonesia saat ini adalah... |  |
| `soal-peta-sulit-6` | Arah yang berlawanan dengan barat laut adalah... |  |

### Soal: gizi

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-gizi-mudah-1` | Buah berwarna kuning yang disukai monyet adalah... |  |
| `soal-gizi-mudah-2` | Sebelum makan, kita harus... |  |
| `soal-gizi-mudah-3` | Sayur berwarna oranye yang baik untuk mata adalah... |  |
| `soal-gizi-mudah-4` | Makanan pokok sebagian besar orang Indonesia adalah... |  |
| `soal-gizi-mudah-5` | Minuman yang paling sehat adalah... |  |
| `soal-gizi-mudah-6` | Buah dan sayur harus ... sebelum dimakan. |  |
| `soal-gizi-sedang-1` | Nasi, jagung, dan ubi mengandung banyak... |  |
| `soal-gizi-sedang-2` | Ikan, telur, dan tempe mengandung banyak... |  |
| `soal-gizi-sedang-3` | Jeruk banyak mengandung vitamin... |  |
| `soal-gizi-sedang-4` | Tempe dibuat dari... |  |
| `soal-gizi-sedang-5` | Kekurangan vitamin A bisa menyebabkan... |  |
| `soal-gizi-sedang-6` | Susu baik untuk kesehatan... |  |
| `soal-gizi-sulit-1` | Kekurangan vitamin C dapat menyebabkan penyakit... |  |
| `soal-gizi-sulit-2` | Kekurangan zat besi dapat menyebabkan... |  |
| `soal-gizi-sulit-3` | Kekurangan yodium dapat menyebabkan penyakit... |  |
| `soal-gizi-sulit-4` | Pedoman makan sehat di Indonesia sekarang disebut... |  |
| `soal-gizi-sulit-5` | Vitamin yang dibentuk kulit dengan bantuan sinar matahari pagi adalah vitamin... |  |
| `soal-gizi-sulit-6` | Zat makanan yang berfungsi sebagai cadangan energi adalah... |  |

### Soal: timbang

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-timbang-mudah-1` | Alat untuk menimbang beras di pasar adalah... |  |
| `soal-timbang-mudah-2` | Mana yang lebih berat? |  |
| `soal-timbang-mudah-3` | 2 kg beras + 3 kg beras = ... kg |  |
| `soal-timbang-mudah-4` | Satuan berat yang sering dipakai di pasar adalah... |  |
| `soal-timbang-mudah-5` | Ibu membeli 4 kg gula, dipakai 1 kg. Sisanya ... kg |  |
| `soal-timbang-mudah-6` | Satuan untuk mengukur minyak goreng adalah... |  |
| `soal-timbang-sedang-1` | 1 kg sama dengan ... gram |  |
| `soal-timbang-sedang-2` | 1 kg sama dengan ... ons |  |
| `soal-timbang-sedang-3` | Setengah kilogram sama dengan ... gram |  |
| `soal-timbang-sedang-4` | 3 karung beras masing-masing 5 kg. Beratnya ... kg |  |
| `soal-timbang-sedang-5` | 2 liter sama dengan ... mililiter |  |
| `soal-timbang-sedang-6` | Ibu membeli 2 kg cabai dan 5 ons bawang. Totalnya ... gram |  |
| `soal-timbang-sulit-1` | 1 kuintal sama dengan ... kg |  |
| `soal-timbang-sulit-2` | 2,5 kg + 750 gram = ... gram |  |
| `soal-timbang-sulit-3` | 1 ton beras dibagi rata ke 4 toko. Tiap toko mendapat ... kg |  |
| `soal-timbang-sulit-4` | Harga 1 kg telur Rp28.000. Harga 1/2 kg adalah... |  |
| `soal-timbang-sulit-5` | Berat bersih disebut... |  |
| `soal-timbang-sulit-6` | Bruto sekarung gula 52 kg, taranya 2 kg. Netonya ... kg |  |

### Soal: hewan

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-hewan-mudah-1` | Hewan berbelalai panjang adalah... |  |
| `soal-hewan-mudah-2` | Hewan berleher paling panjang adalah... |  |
| `soal-hewan-mudah-3` | Harimau termasuk hewan pemakan... |  |
| `soal-hewan-mudah-4` | Hewan yang tidur menggantung terbalik adalah... |  |
| `soal-hewan-mudah-5` | Kura-kura berjalan dengan... |  |
| `soal-hewan-mudah-6` | Burung yang bisa menirukan suara manusia adalah... |  |
| `soal-hewan-sedang-1` | Zebra memiliki kulit bercorak... |  |
| `soal-hewan-sedang-2` | Hewan yang menyimpan cadangan lemak di punuknya adalah... |  |
| `soal-hewan-sedang-3` | Hewan yang bisa mengubah warna kulitnya adalah... |  |
| `soal-hewan-sedang-4` | Kelinci, kambing, dan rusa termasuk hewan... |  |
| `soal-hewan-sedang-5` | Hewan yang aktif mencari makan di malam hari disebut hewan... |  |
| `soal-hewan-sedang-6` | Katak termasuk hewan... |  |
| `soal-hewan-sulit-1` | Hewan yang melindungi diri dengan mengeluarkan bau busuk adalah... |  |
| `soal-hewan-sulit-2` | Cicak memutuskan ekornya untuk melindungi diri. Ini disebut... |  |
| `soal-hewan-sulit-3` | Trenggiling melindungi diri dengan cara... |  |
| `soal-hewan-sulit-4` | Hewan berdarah dingin yang bersisik, contohnya buaya, termasuk kelompok... |  |
| `soal-hewan-sulit-5` | Gajah Sumatra termasuk satwa yang... |  |
| `soal-hewan-sulit-6` | Hewan yang dapat hidup di dua alam (air dan darat) disebut... |  |

### Soal: langka

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-langka-mudah-1` | Kadal raksasa yang hanya ada di Indonesia adalah... |  |
| `soal-langka-mudah-2` | Kera besar berbulu jingga dari Kalimantan adalah... |  |
| `soal-langka-mudah-3` | Burung cendrawasih berasal dari... |  |
| `soal-langka-mudah-4` | Badak bercula satu hidup di Taman Nasional... |  |
| `soal-langka-mudah-5` | Hewan langka harus kita... |  |
| `soal-langka-mudah-6` | Harimau yang masih ada di Indonesia adalah harimau... |  |
| `soal-langka-sedang-1` | Anoa adalah hewan khas dari pulau... |  |
| `soal-langka-sedang-2` | Burung maleo bertelur di... |  |
| `soal-langka-sedang-3` | Jalak Bali berwarna... |  |
| `soal-langka-sedang-4` | Tarsius adalah primata kecil bermata besar dari... |  |
| `soal-langka-sedang-5` | Babirusa adalah hewan khas dari... |  |
| `soal-langka-sedang-6` | Komodo termasuk hewan... |  |
| `soal-langka-sulit-1` | Garis khayal yang memisahkan fauna Asia dan peralihan di Indonesia disebut garis... |  |
| `soal-langka-sulit-2` | Fauna di Papua mirip dengan fauna di... |  |
| `soal-langka-sulit-3` | Hewan khas Papua yang tidak bisa terbang adalah... |  |
| `soal-langka-sulit-4` | Cara melestarikan hewan di luar habitat aslinya, misalnya di kebun binatang, disebut... |  |
| `soal-langka-sulit-5` | Pesut Mahakam adalah lumba-lumba air tawar dari... |  |
| `soal-langka-sulit-6` | Elang Jawa menjadi lambang... |  |

### Soal: pramuka

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-pramuka-mudah-1` | Pramuka untuk anak usia 7–10 tahun disebut... |  |
| `soal-pramuka-mudah-2` | Rumah kain untuk berkemah disebut... |  |
| `soal-pramuka-mudah-3` | Api besar di malam perkemahan disebut... |  |
| `soal-pramuka-mudah-4` | Warna seragam pramuka adalah... |  |
| `soal-pramuka-mudah-5` | Salam pramuka diucapkan... |  |
| `soal-pramuka-mudah-6` | Sebelum tidur di tenda, api unggun harus... |  |
| `soal-pramuka-sedang-1` | Bapak Pramuka Indonesia adalah... |  |
| `soal-pramuka-sedang-2` | Hari Pramuka diperingati setiap tanggal... |  |
| `soal-pramuka-sedang-3` | Janji pramuka penggalang disebut... |  |
| `soal-pramuka-sedang-4` | Kode Kehormatan pramuka penggalang yang berisi 10 butir disebut... |  |
| `soal-pramuka-sedang-5` | Simpul untuk mengikat tali ke tiang tenda adalah... |  |
| `soal-pramuka-sedang-6` | Lambang gerakan pramuka adalah... |  |
| `soal-pramuka-sulit-1` | Bapak Pandu Sedunia adalah... |  |
| `soal-pramuka-sulit-2` | Isyarat yang memakai kode titik dan garis disebut... |  |
| `soal-pramuka-sulit-3` | Isyarat yang menggunakan dua bendera disebut... |  |
| `soal-pramuka-sulit-4` | Huruf "SOS" dalam sandi Morse berarti... |  |
| `soal-pramuka-sulit-5` | Tingkatan pramuka usia 21–25 tahun disebut... |  |
| `soal-pramuka-sulit-6` | Dasa Dharma butir pertama: Takwa kepada... |  |

### Soal: bumi

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-bumi-mudah-1` | Hujan turun dari... |  |
| `soal-bumi-mudah-2` | Busur warna-warni di langit setelah hujan disebut... |  |
| `soal-bumi-mudah-3` | Gunung yang masih bisa meletus disebut gunung... |  |
| `soal-bumi-mudah-4` | Di puncak gunung, udaranya terasa... |  |
| `soal-bumi-mudah-5` | Indonesia punya dua musim, yaitu musim hujan dan musim... |  |
| `soal-bumi-mudah-6` | Tetes air di daun pada pagi hari disebut... |  |
| `soal-bumi-sedang-1` | Perubahan uap air menjadi titik-titik air disebut... |  |
| `soal-bumi-sedang-2` | Gunung tertinggi di Pulau Jawa adalah... |  |
| `soal-bumi-sedang-3` | Lapisan udara yang menyelimuti bumi disebut... |  |
| `soal-bumi-sedang-4` | Alat untuk mengukur suhu udara adalah... |  |
| `soal-bumi-sedang-5` | Kebun teh banyak ditemukan di daerah... |  |
| `soal-bumi-sedang-6` | Batuan cair yang keluar dari gunung berapi disebut... |  |
| `soal-bumi-sulit-1` | Gunung tertinggi di Indonesia adalah... |  |
| `soal-bumi-sulit-2` | Indonesia banyak gunung berapi karena berada di... |  |
| `soal-bumi-sulit-3` | Alat untuk mengukur kekuatan gempa adalah... |  |
| `soal-bumi-sulit-4` | Letusan gunung yang pada tahun 1815 mengubah cuaca dunia adalah Gunung... |  |
| `soal-bumi-sulit-5` | Alat untuk mengukur tekanan udara adalah... |  |
| `soal-bumi-sulit-6` | Angin yang bertiup dari gunung ke lembah pada malam hari disebut angin... |  |

### Soal: candi

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `soal-candi-mudah-1` | Candi Buddha terbesar di dunia yang ada di Indonesia adalah... |  |
| `soal-candi-mudah-2` | Candi Prambanan adalah candi... |  |
| `soal-candi-mudah-3` | Candi dibuat dari... |  |
| `soal-candi-mudah-4` | Kain bermotif khas Indonesia yang diakui dunia adalah... |  |
| `soal-candi-mudah-5` | Alat musik dari bambu yang digoyang adalah... |  |
| `soal-candi-mudah-6` | Peninggalan sejarah harus kita... |  |
| `soal-candi-sedang-1` | Candi Borobudur dibangun pada masa Dinasti... |  |
| `soal-candi-sedang-2` | Legenda Roro Jonggrang berkaitan dengan Candi... |  |
| `soal-candi-sedang-3` | Kerajaan Hindu tertua di Indonesia adalah... |  |
| `soal-candi-sedang-4` | Patih Majapahit yang terkenal dengan Sumpah Palapa adalah... |  |
| `soal-candi-sedang-5` | Alat musik Gamelan berasal dari... |  |
| `soal-candi-sedang-6` | Relief pada dinding candi berisi... |  |
| `soal-candi-sulit-1` | Kerajaan maritim besar yang berpusat di Palembang adalah... |  |
| `soal-candi-sulit-2` | Prasasti peninggalan Kerajaan Tarumanegara yang ada telapak kakinya adalah... |  |
| `soal-candi-sulit-3` | Raja Majapahit yang membawa kerajaan ke masa kejayaan adalah... |  |
| `soal-candi-sulit-4` | Jumlah stupa berlubang di tingkat atas Borobudur adalah... |  |
| `soal-candi-sulit-5` | Kitab Negarakertagama ditulis oleh... |  |
| `soal-candi-sulit-6` | Candi Borobudur ditetapkan sebagai Warisan Dunia UNESCO pada tahun... |  |

### Soal lain (urutan, tebak kata, jam, rumah adat)

Gaya: **Soal** (`soal`)

| ID | Teks | |
|---|---|---|
| `urut-tanam-1` | Urutan menanam padi |  |
| `urut-tanam-2` | Dari padi menjadi nasi |  |
| `urut-tanam-3` | Pertumbuhan biji kacang |  |
| `urut-seberang-4` | Cara menyeberang jalan |  |
| `urut-seberang-5` | Bersepeda dengan aman |  |
| `urut-seberang-6` | Mengirim surat lewat pos |  |
| `urut-kereta-7` | Naik kereta api |  |
| `urut-kereta-8` | Perjalanan kereta |  |
| `urut-daur-9` | Daur hidup kupu-kupu |  |
| `urut-daur-10` | Daur hidup katak |  |
| `urut-daur-11` | Daur hidup ayam |  |
| `urut-kemah-12` | Mendirikan tenda |  |
| `urut-kemah-13` | Daur air |  |
| `urut-batik-14` | Membuat batik tulis |  |
| `urut-batik-15` | Urutan kerajaan dari yang tertua |  |
| `tebak-1` | Kita membacanya di sekolah |  |
| `tebak-2` | Ditendang saat main sepak... |  |
| `tebak-3` | Berenang di kolam |  |
| `tebak-4` | Hewan penghasil susu |  |
| `tebak-5` | Ditanam di sawah |  |
| `tebak-6` | Dipakai di kepala |  |
| `tebak-7` | Hewan yang bisa ditunggangi |  |
| `tebak-8` | Tempat kita tinggal |  |
| `tebak-9` | Tempat kita belajar bersama guru |  |
| `tebak-10` | Kendaraan beroda dua yang dikayuh |  |
| `tebak-11` | Muncul di langit setelah hujan |  |
| `tebak-12` | Bagian rumah untuk melihat keluar |  |
| `tebak-13` | Hewan bertelinga panjang suka wortel |  |
| `tebak-14` | Merah putih dikibarkan di tiang |  |
| `tebak-15` | Bebas dari penjajahan |  |
| `tebak-16` | Orang yang bekerja di sawah |  |
| `tebak-18` | ayah |  |
| `tebak-19` | bendera |  |
| `tebak-20` | padi |  |
| `tebak-21` | nasi |  |
| `tebak-23` | royong |  |
| `jam-1` | Kereta berangkat pukul berapa? |  |
| `jam-2` | Jam stasiun menunjukkan pukul berapa? |  |
| `rumah-rumah-gadang` | Gambar ini adalah Rumah Gadang. Rumah adat ini berasal dari provinsi... |  |
| `rumah-rumah-joglo` | Gambar ini adalah Rumah Joglo. Rumah adat ini berasal dari provinsi... |  |
| `rumah-honai` | Gambar ini adalah Honai. Rumah adat ini berasal dari provinsi... |  |
| `rumah-tongkonan` | Gambar ini adalah Tongkonan. Rumah adat ini berasal dari provinsi... |  |

