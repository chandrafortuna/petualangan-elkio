# Panduan Isi Suara: Petualangan Kaka El & Kio

Panduan ini berisi pengaturan, gaya suara, aturan nama file, dan daftar semua kalimat yang dibacakan di game, lengkap dengan kode (ID) file-nya.
Game memutar file suara untuk kalimat yang sudah punya file. Kalimat yang belum punya file tetap dibacakan suara HP, jadi suara bisa dibuat **bertahap**.

Sudah bersuara: **231 dari 1050 kalimat**.

## 1. Pengaturan (Google AI Studio → Generate speech)

| Pengaturan | Isi |
|---|---|
| Mode | Single-speaker |
| Model | TTS terbaru (misalnya `gemini-3.1-flash-tts-preview`), pakai model yang sama untuk semua file |
| Voice | Narator **Leda**, Bu Guru **Sulafat**, tokoh laki-laki **Puck**, tokoh perempuan **Aoede** (lihat kolom Suara) |
| Temperature | 0,7 |

Pakai model yang sama untuk semua kalimat, dan voice yang sama untuk setiap pengisi suara, supaya suaranya konsisten. Pembagian batch per suara ada di naskah-browser.md.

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

1. **Prioritas 1** (161 kalimat, 8.602 karakter): pembuka level dan dialog tokoh di 10 level. Ini yang paling sering didengar.
2. **Prioritas 2** (100 kalimat, 4.341 karakter): narasi sistem, instruksi mini game, dan umpan balik.
3. **Prioritas 3** (392 kalimat, 16.768 karakter): pertanyaan soal.
4. **Prioritas 4** (397 kalimat, 6.255 karakter): seluruh Taman Huruf (dialog, petunjuk TK, huruf, suku kata, kata). Dikerjakan paling akhir.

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

| ID | Teks | Suara | |
|---|---|---|---|
| `intro-L1` | Selamat datang di Desa Sukamaju! Ada lima pos dengan bendera bernomor. Ada sepeda di dekat gapura, naiki saja kalau mau berkeliling. Jangan lupa beri makan hewan-hewannya! | Leda | ✅ |
| `intro-L2` | Hutannya rimbun dan sejuk! Ada lima pos di hutan ini. Hati-hati, sungainya hanya bisa diseberangi lewat jembatan. | Leda | ✅ |
| `intro-L3` | Angin pantai sepoi-sepoi! Temui nelayan, pemandu, kakak pramuka, penyelam dan penjual ikan di sepanjang pantai. | Leda | ✅ |
| `intro-L4` | Dirgahayu Republik Indonesia! Kita merayakan tujuh belasan di atas kapal pesiar. Ikuti lima lomba dan kuis seru di dek kapal, lalu main di kolam dan taman bermainnya. Setelah semuanya selesai, kita ikut upacara! | Leda | ✅ |
| `intro-L5` | Selamat datang di Kota Kembang! Banyak mobil di jalan, jadi menyeberanglah di zebra cross. Ada lima pos menantimu. | Leda | ✅ |
| `intro-L6` | Tut tut! Ini Stasiun Kota Baru. Tunggu kereta di belakang garis kuning, ya. Ada lima pos di stasiun ini. | Leda | ✅ |
| `intro-L7` | Ramai sekali Pasar Rakyat hari ini! Ada lima pedagang yang butuh bantuanmu. | Leda | ✅ |
| `intro-L8` | Selamat datang di Kebun Binatang Nusantara! Kamu boleh memberi makan gajah, jerapah, kambing dan kelinci. Ada lima pos di sini. | Leda | ✅ |
| `intro-L9` | Udara pegunungan sejuk sekali! Selamat datang di bumi perkemahan dan kebun teh. Ada lima pos menantimu. | Leda | ✅ |
| `intro-L10` | Inilah level terakhir: kompleks candi peninggalan nenek moyang kita! Selesaikan lima pos untuk menjadi Penjelajah Nusantara. | Leda | ✅ |
| `intro-taman` | Selamat datang di Taman Huruf! Di sini kita belajar membaca sambil bermain. Datangi lima teman yang membawa bendera, ya! | Leda | ✅ |
| `intro-mutiara` | Selamat datang di Komplek Mutiara Asri! Ayo jalan-jalan keliling komplek, main ke lapangan, dan lihat sawah di belakang. Ada lima teman yang menunggu di pos bendera. | Leda |  |

### Dialog tokoh: 10 level

Gaya: **Tokoh** (`tokoh`)

| ID | Teks | Suara | |
|---|---|---|---|
| `L1-P1-1` | Halo, anak pintar! Panen tahun ini melimpah sekali. | Puck | ✅ |
| `L1-P1-2` | Bantu Bapak menghitung hasil panen, ya. Jawab dengan teliti! | Puck | ✅ |
| `L1-P1-win` | Wah, hitunganmu tepat semua. Terima kasih, Nak! | Puck | ✅ |
| `L1-P2-1` | Selamat datang di sekolah kami! | Sulafat | ✅ |
| `L1-P2-2` | Huruf-huruf ini tercampur aduk. Ayo susun menjadi kata atau kalimat yang benar! | Sulafat | ✅ |
| `L1-P2-win` | Hebat! Kamu pandai berbahasa Indonesia. | Sulafat | ✅ |
| `L1-P3-1` | Kakek punya gambar rumah adat, tapi potongannya teracak. | Puck | ✅ |
| `L1-P3-2` | Geser potongan gambarnya sampai lengkap, lalu tebak asal rumah adat itu. | Puck | ✅ |
| `L1-P3-win` | Bagus sekali! Kita harus bangga pada budaya Indonesia. | Puck | ✅ |
| `L1-P4-1` | Halo! Aku mengurus sapi, kambing, dan ayam di desa ini. | Puck | ✅ |
| `L1-P4-2` | Seberapa banyak yang kamu tahu tentang hewan ternak dan sawah? | Puck | ✅ |
| `L1-P4-win` | Pintar! Kamu cocok jadi peternak cilik. | Puck | ✅ |
| `L1-P5-1` | Nak, Ibu sedang mengajari cara menanam padi. | Aoede | ✅ |
| `L1-P5-2` | Susun langkah-langkahnya dari yang pertama sampai terakhir, ya. | Aoede | ✅ |
| `L1-P5-win` | Betul semua! Sekarang kamu tahu dari mana nasi berasal. | Aoede | ✅ |
| `L2-P1-1` | Halo, penjelajah cilik! Aku penjaga hutan ini. | Puck | ✅ |
| `L2-P1-2` | Di hutan banyak hewan dan tumbuhan. Seberapa banyak yang kamu tahu? | Puck | ✅ |
| `L2-P1-win` | Luar biasa! Kamu pantas jadi ranger cilik. | Puck | ✅ |
| `L2-P2-1` | Ada sungai kecil di belakang Bapak. Batu-batunya licin! | Puck | ✅ |
| `L2-P2-2` | Setiap batu punya soal hitungan. Jawab benar supaya bisa melompat ke batu berikutnya. | Puck | ✅ |
| `L2-P2-win` | Hap! Kamu berhasil menyeberang tanpa basah. Keren! | Puck | ✅ |
| `L2-P3-1` | Ada orang yang membuang sampah di labirin hutan. Sedih sekali. | Aoede | ✅ |
| `L2-P3-2` | Masuk ke labirin, pungut semua sampahnya, lalu cari jalan keluar! | Aoede | ✅ |
| `L2-P3-win` | Hutan jadi bersih lagi. Terima kasih, pahlawan lingkungan! | Aoede | ✅ |
| `L2-P4-1` | Aku sedang meneliti makanan satwa hutan. | Aoede | ✅ |
| `L2-P4-2` | Bantu aku memasangkan setiap hewan dengan makanan kesukaannya. | Aoede | ✅ |
| `L2-P4-win` | Tepat sekali! Catatan penelitianku jadi lengkap. | Aoede | ✅ |
| `L2-P5-1` | Hutan adalah rumah bagi banyak makhluk hidup. | Puck | ✅ |
| `L2-P5-2` | Jawab kuis tentang cara menjaga lingkungan, ya! | Puck | ✅ |
| `L2-P5-win` | Hebat! Kamu sahabat bumi sejati. | Puck | ✅ |
| `L3-P1-1` | Bapak menemukan pesan rahasia di dalam botol! | Puck | ✅ |
| `L3-P1-2` | Pesannya ditulis dengan kode. Bantu Bapak memecahkannya, ya. | Puck | ✅ |
| `L3-P1-win` | Pesannya terbaca! Kamu detektif yang hebat. | Puck | ✅ |
| `L3-P2-1` | Selamat datang di Pondok Sejarah Pantai! | Aoede | ✅ |
| `L3-P2-2` | Cocokkan kartu nama pahlawan dengan jasanya. Ingat-ingat letak kartunya! | Aoede | ✅ |
| `L3-P2-win` | Kamu kenal para pahlawan kita. Hebat! | Aoede | ✅ |
| `L3-P3-1` | Salam Pramuka! Siap untuk kuis kebangsaan? | Puck | ✅ |
| `L3-P3-2` | Jawab pertanyaan tentang Pancasila dan provinsi di Indonesia. | Puck | ✅ |
| `L3-P3-win` | Salam Pramuka! Kamu warga negara yang cerdas. | Puck | ✅ |
| `L3-P4-1` | Aku baru saja menyelam di terumbu karang! | Puck | ✅ |
| `L3-P4-2` | Di bawah laut ada banyak keajaiban. Coba jawab kuisku! | Puck | ✅ |
| `L3-P4-win` | Keren! Kamu tahu banyak tentang laut. | Puck | ✅ |
| `L3-P5-1` | Ikan-ikan Ibu melompat dari keranjang! | Aoede | ✅ |
| `L3-P5-2` | Tangkap ikan yang membawa jawaban benar, ya. | Aoede | ✅ |
| `L3-P5-win` | Terima kasih! Ikannya kembali semua. | Aoede | ✅ |
| `L4-P1-1` | Ayo ikut lomba balap karung! | Puck | ✅ |
| `L4-P1-2` | Tekan LOMPAT saat penanda berada di warna hijau supaya lompatanmu jauh. | Puck | ✅ |
| `L4-P1-win` | Juara! Lompatanmu mantap sekali! | Puck | ✅ |
| `L4-P2-1` | Ada dua lomba sekaligus: makan kerupuk dan bawa kelereng! | Aoede | ✅ |
| `L4-P2-2` | Gigit kerupuknya saat tepat di depan mulut. Lalu jaga kelereng supaya tidak jatuh dari sendok. | Aoede | ✅ |
| `L4-P2-win` | Wah, cepat dan seimbang. Kamu hebat! | Aoede | ✅ |
| `L4-P3-1` | Ini lomba puncak: panjat pinang! | Puck | ✅ |
| `L4-P3-2` | Setiap jawaban benar tentang kemerdekaan membuatmu naik lebih tinggi. Ambil hadiahnya di puncak! | Puck | ✅ |
| `L4-P3-win` | Kamu sampai di puncak! Merdeka! | Puck | ✅ |
| `L4-P4-1` | Halo! Aku pelatih paduan suara untuk upacara. | Aoede | ✅ |
| `L4-P4-2` | Apa kamu hafal lagu nasional dan lambang negara kita? | Aoede | ✅ |
| `L4-P4-win` | Suaramu pasti merdu. Kamu hafal semuanya! | Aoede | ✅ |
| `L4-P5-1` | Lomba tarik tambang, ayo bergabung dengan tim kita! | Puck | ✅ |
| `L4-P5-2` | Setiap jawaban benar membuat tim kita menarik tali lebih kuat. | Puck | ✅ |
| `L4-P5-win` | Tim kita menang! Kompak sekali! | Puck | ✅ |
| `L5-P1-1` | Selamat siang! Pak Polisi bertugas menjaga lalu lintas. | Puck | ✅ |
| `L5-P1-2` | Ayo kenali arti rambu-rambu di jalan supaya kita selalu aman. | Puck | ✅ |
| `L5-P1-win` | Bagus! Kamu pengguna jalan yang tertib. | Puck | ✅ |
| `L5-P2-1` | Halo! Aku mengantar surat ke seluruh kota. | Puck | ✅ |
| `L5-P2-2` | Di kota ada banyak pekerjaan dan tempat umum. Kamu tahu apa saja? | Puck | ✅ |
| `L5-P2-win` | Pintar! Suratmu akan Bapak antar dengan cepat. | Puck | ✅ |
| `L5-P3-1` | Menyeberang jalan dan bersepeda ada aturannya, lho. | Aoede | ✅ |
| `L5-P3-2` | Susun langkah-langkahnya dengan urutan yang benar. | Aoede | ✅ |
| `L5-P3-win` | Tepat! Selalu ingat langkah-langkah itu, ya. | Aoede | ✅ |
| `L5-P4-1` | Ssst, ini perpustakaan kota. | Aoede | ✅ |
| `L5-P4-2` | Jawab kuis Bahasa Indonesia, nanti kamu boleh meminjam buku! | Aoede | ✅ |
| `L5-P4-win` | Hebat! Kamu pasti rajin membaca. | Aoede | ✅ |
| `L5-P5-1` | Wah, balon-balon dari toko terbang ke mana-mana! | Puck | ✅ |
| `L5-P5-2` | Tangkap balon yang membawa jawaban benar, ya. | Puck | ✅ |
| `L5-P5-win` | Terima kasih sudah membantu! Kamu cekatan sekali. | Puck | ✅ |
| `L6-P1-1` | Halo, Bapak masinis kereta api! | Puck | ✅ |
| `L6-P1-2` | Kereta harus berangkat tepat waktu. Bantu Bapak membaca jam, ya. | Puck | ✅ |
| `L6-P1-win` | Tepat waktu! Kereta siap berangkat. | Puck | ✅ |
| `L6-P2-1` | Selamat datang di loket tiket! | Aoede | ✅ |
| `L6-P2-2` | Sebelum membeli tiket, jawab dulu kuis tentang alat transportasi. | Aoede | ✅ |
| `L6-P2-win` | Ini tiketmu. Selamat jalan! | Aoede | ✅ |
| `L6-P3-1` | Label koper-koper ini memakai kode rahasia! | Puck | ✅ |
| `L6-P3-2` | Bantu Bapak memecahkan kodenya supaya koper tidak tertukar. | Puck | ✅ |
| `L6-P3-win` | Semua koper sampai ke pemiliknya. Terima kasih! | Puck | ✅ |
| `L6-P4-1` | Naik kereta harus tertib dan antre. | Puck | ✅ |
| `L6-P4-2` | Coba susun langkah-langkahnya dengan benar. | Puck | ✅ |
| `L6-P4-win` | Penumpang yang tertib membuat perjalanan nyaman! | Puck | ✅ |
| `L6-P5-1` | Ibu mau ke kota lain, tapi bingung membaca peta. | Aoede | ✅ |
| `L6-P5-2` | Bisa bantu Ibu menjawab soal tentang peta dan arah? | Aoede | ✅ |
| `L6-P5-win` | Terima kasih! Sekarang Ibu tidak akan tersesat. | Aoede | ✅ |
| `L7-P1-1` | Ayo, Nak, sayurnya segar-segar! | Aoede | ✅ |
| `L7-P1-2` | Kalau mau belanja, bayar dengan uang pas, ya. | Aoede | ✅ |
| `L7-P1-win` | Uangnya pas semua. Pembeli yang cerdas! | Aoede | ✅ |
| `L7-P2-1` | Buah dan sayur membuat tubuh sehat dan kuat! | Puck | ✅ |
| `L7-P2-2` | Coba jawab kuis tentang makanan bergizi. | Puck | ✅ |
| `L7-P2-win` | Hebat! Jangan lupa makan buah setiap hari, ya. | Puck | ✅ |
| `L7-P3-1` | Di pasar, semua barang ditimbang dulu. | Aoede | ✅ |
| `L7-P3-2` | Bantu Ibu menghitung berat dan ukuran barang, ya. | Aoede | ✅ |
| `L7-P3-win` | Timbanganmu tepat sekali! | Aoede | ✅ |
| `L7-P4-1` | Selamat datang di warung masakan nusantara! | Puck | ✅ |
| `L7-P4-2` | Tiap daerah punya makanan khas. Pasangkan makanan dengan asalnya! | Puck | ✅ |
| `L7-P4-win` | Wah, kamu pecinta kuliner nusantara! | Puck | ✅ |
| `L7-P5-1` | Aduh, gerobak jeruk terguling! | Puck | ✅ |
| `L7-P5-2` | Tangkap jeruk yang membawa jawaban benar, ya. | Puck | ✅ |
| `L7-P5-win` | Jeruknya terselamatkan. Terima kasih! | Puck | ✅ |
| `L8-P1-1` | Halo! Aku pawang yang memberi makan satwa di sini. | Puck | ✅ |
| `L8-P1-2` | Bantu aku menyiapkan makanan yang tepat untuk setiap hewan. | Puck | ✅ |
| `L8-P1-win` | Semua satwa kenyang. Terima kasih! | Puck | ✅ |
| `L8-P2-1` | Aku dokter hewan di kebun binatang ini. | Aoede | ✅ |
| `L8-P2-2` | Untuk merawat hewan, kita harus mengenal mereka. Ayo jawab kuisku! | Aoede | ✅ |
| `L8-P2-win` | Kamu cocok jadi dokter hewan! | Aoede | ✅ |
| `L8-P3-1` | Hewan tumbuh melalui beberapa tahap. | Puck | ✅ |
| `L8-P3-2` | Susun tahap-tahap daur hidupnya dari awal, ya. | Puck | ✅ |
| `L8-P3-win` | Benar semua! Kamu paham daur hidup hewan. | Puck | ✅ |
| `L8-P4-1` | Indonesia punya banyak satwa khas yang langka. | Aoede | ✅ |
| `L8-P4-2` | Seberapa kenal kamu dengan satwa nusantara? | Aoede | ✅ |
| `L8-P4-win` | Hebat! Ayo kita lindungi satwa Indonesia. | Aoede | ✅ |
| `L8-P5-1` | Setiap hewan punya rumah atau habitat yang berbeda. | Puck | ✅ |
| `L8-P5-2` | Cocokkan kartu hewan dengan habitatnya, ya. | Puck | ✅ |
| `L8-P5-win` | Ingatanmu tajam seperti mata elang! | Puck | ✅ |
| `L9-P1-1` | Salam Pramuka! Kakak pembina perkemahan ini. | Aoede | ✅ |
| `L9-P1-2` | Apa kamu siap menjawab kuis tentang pramuka? | Aoede | ✅ |
| `L9-P1-win` | Salam Pramuka! Kamu pramuka teladan. | Aoede | ✅ |
| `L9-P2-1` | Ibu memetik pucuk daun teh setiap pagi. | Aoede | ✅ |
| `L9-P2-2` | Angin bertiup kencang! Tangkap daun yang jawabannya benar. | Aoede | ✅ |
| `L9-P2-win` | Keranjang teh Ibu penuh. Terima kasih! | Aoede | ✅ |
| `L9-P3-1` | Sebentar lagi malam. Kita harus mendirikan tenda! | Puck | ✅ |
| `L9-P3-win` | Tenda berdiri kokoh. Kerja bagus! | Puck | ✅ |
| `L9-P4-1` | Aku baru turun dari puncak gunung! | Puck | ✅ |
| `L9-P4-2` | Banyak hal seru tentang bumi dan cuaca. Coba jawab kuisku. | Puck | ✅ |
| `L9-P4-win` | Kamu siap jadi pendaki gunung! | Puck | ✅ |
| `L9-P5-1` | Regu kami menemukan pesan bersandi di pohon! | Aoede | ✅ |
| `L9-P5-2` | Pecahkan sandinya supaya kita tahu jalan menuju pos berikutnya. | Aoede | ✅ |
| `L9-P5-win` | Sandi terpecahkan! Kamu penjelajah hebat. | Aoede | ✅ |
| `L10-P1-1` | Selamat datang, cucuku. Mbah menjaga candi ini sejak muda. | Puck | ✅ |
| `L10-P1-2` | Mbah punya gambar rumah adat yang teracak. Bisakah kamu menyusunnya? | Puck | ✅ |
| `L10-P1-win` | Pintar! Rumah adat juga warisan budaya kita. | Puck | ✅ |
| `L10-P2-1` | Halo! Aku pemandu wisata candi. | Aoede | ✅ |
| `L10-P2-2` | Candi menyimpan banyak cerita sejarah. Ayo uji pengetahuanmu! | Aoede | ✅ |
| `L10-P2-win` | Kamu tahu banyak tentang sejarah. Hebat! | Aoede | ✅ |
| `L10-P3-1` | Aku penari tradisional. Malam ini ada pentas tari! | Aoede | ✅ |
| `L10-P3-2` | Bantu aku memasangkan tarian dengan daerah asalnya. | Aoede | ✅ |
| `L10-P3-win` | Indah sekali! Tarian kita beragam dan memesona. | Aoede | ✅ |
| `L10-P4-1` | Ini kain batik tulis buatan Ibu. | Aoede | ✅ |
| `L10-P4-2` | Susun urutan membatik, lalu urutan kerajaan di nusantara. | Aoede | ✅ |
| `L10-P4-win` | Rapi sekali! Kamu pecinta budaya Indonesia. | Aoede | ✅ |
| `L10-P5-1` | Ini ujian terakhirmu, Penjelajah Nusantara! | Puck | ✅ |
| `L10-P5-2` | Cocokkan kartu-kartu pahlawan dan jasanya. Semangat! | Puck | ✅ |
| `L10-P5-win` | Selamat! Kamu sudah menjelajahi seluruh nusantara! | Puck | ✅ |

## Prioritas 2

### Narasi sistem

Gaya: **Narator** (`narator`)

| ID | Teks | Suara | |
|---|---|---|---|
| `buka-L2` | Hore! Level Hutan & Sungai Lestari sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `buka-L3` | Hore! Level Pantai Nusa Indah sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `buka-L4` | Hore! Level Kapal Pesiar 17-an sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `buka-L5` | Hore! Level Kota Kembang sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `buka-L6` | Hore! Level Stasiun Kereta Api sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `buka-L7` | Hore! Level Pasar Tradisional sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `buka-L8` | Hore! Level Kebun Binatang sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `buka-L9` | Hore! Level Perkemahan Gunung sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `buka-L10` | Hore! Level Kompleks Candi sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu. | Leda |  |
| `lencana-anak-desa-hebat` | Kamu mendapat lencana Anak Desa Hebat | Leda |  |
| `lencana-penjelajah-hutan` | Kamu mendapat lencana Penjelajah Hutan | Leda |  |
| `lencana-pelaut-cilik` | Kamu mendapat lencana Pelaut Cilik | Leda |  |
| `lencana-pahlawan-kemerdekaan` | Kamu mendapat lencana Pahlawan Kemerdekaan | Leda |  |
| `lencana-warga-kota-tertib` | Kamu mendapat lencana Warga Kota Tertib | Leda |  |
| `lencana-masinis-cilik` | Kamu mendapat lencana Masinis Cilik | Leda |  |
| `lencana-pembeli-cerdas` | Kamu mendapat lencana Pembeli Cerdas | Leda |  |
| `lencana-sahabat-satwa` | Kamu mendapat lencana Sahabat Satwa | Leda |  |
| `lencana-pramuka-teladan` | Kamu mendapat lencana Pramuka Teladan | Leda |  |
| `lencana-penjaga-warisan-budaya` | Kamu mendapat lencana Penjaga Warisan Budaya | Leda |  |
| `lencana-pemburu-koin` | Kamu mendapat lencana Pemburu Koin | Leda | ✅ |
| `lencana-bintang-sempurna` | Kamu mendapat lencana Bintang Sempurna | Leda | ✅ |
| `lencana-sayang-hewan` | Kamu mendapat lencana Sayang Hewan | Leda | ✅ |
| `lencana-pesepeda-cilik` | Kamu mendapat lencana Pesepeda Cilik | Leda | ✅ |
| `lencana-pintar-membaca` | Kamu mendapat lencana Pintar Membaca | Leda | ✅ |
| `lencana-pemburu-huruf` | Kamu mendapat lencana Pemburu Huruf | Leda | ✅ |
| `lencana-juara-petualang` | Kamu mendapat lencana Juara Petualang | Leda | ✅ |
| `sistem-8` | Brum brum! Ayo bonceng, kita naik motor! | Leda |  |
| `sistem-9` | Ayo naik becak! Aku yang mengayuh. | Leda |  |
| `sistem-10` | Ayo naik, aku dorong gerobaknya! | Leda |  |
| `sistem-1` | Kring kring! Ayo bonceng, kita bersepeda! | Leda | ✅ |
| `sistem-2` | Selesaikan minimal tiga pos di level sebelumnya dulu, ya! | Leda | ✅ |
| `sistem-21` | Hebat! Kamu sudah menyelesaikan semua pos di Komplek Mutiara Asri. | Leda |  |
| `sistem-4` | Upacara penaikan bendera Merah Putih. Hormat, grak! | Leda | ✅ |
| `sistem-5` | Selamat! Kamu resmi menjadi Petualang Cilik Indonesia! | Leda | ✅ |
| `sistem-6` | Selamat datang di Lemari Gaya! Pilih baju, topi, atau tas yang kamu suka. | Leda | ✅ |
| `sistem-7` | Narasi menyala | Leda | ✅ |
| `sistem-12` | Hebat! Lagunya merdu sekali! | Leda |  |
| `sistem-13` | Hebat! Kamu jago main basket! | Leda |  |
| `sistem-15` | Terima kasih sudah belanja di Kopdes! | Leda |  |
| `sistem-17` | Terima kasih, ayo belanja lagi di pasar! | Leda |  |
| `sistem-19` | Ayo jadi masinis! Bunyikan klakson dulu. | Leda |  |
| `sistem-20` | Hebat! Kereta berhenti tepat di peron. | Leda |  |
| `pilih-el` | Aku Kaka El! Ayo bertualang! | Leda | ✅ |
| `pilih-kio` | Aku Kio! Ayo kita pergi! | Leda | ✅ |
| `makan-kerbau` | Kerbau senang makan rumput. | Leda | ✅ |
| `makan-ayam` | Ayam senang makan jagung. | Leda | ✅ |
| `makan-rusa` | Rusa senang makan wortel. | Leda | ✅ |
| `makan-kambing` | Kambing senang makan daun. | Leda | ✅ |
| `makan-kucing` | Kucing senang makan ikan. | Leda | ✅ |
| `makan-gajah` | Gajah senang makan pisang. | Leda | ✅ |
| `makan-jerapah` | Jerapah senang makan daun akasia. | Leda | ✅ |
| `makan-kelinci` | Kelinci senang makan wortel. | Leda | ✅ |
| `makan-kuda` | Kuda senang makan wortel. | Leda | ✅ |
| `makan-burung-merpati` | Burung merpati senang makan biji-bijian. | Leda | ✅ |
| `makan-nyam-nyam` | Nyam nyam! | Leda | ✅ |
| `makan-enak-sekali` | Enak sekali! | Leda | ✅ |
| `makan-terima-kasih` | Terima kasih! | Leda | ✅ |

### Instruksi mini game

Gaya: **Instruksi** (`instruksi`)

| ID | Teks | Suara | |
|---|---|---|---|
| `info-1` | Pasangkan hewan dengan makanannya. | Leda | ✅ |
| `info-2` | Geser keranjang dan tangkap ikan yang membawa jawaban benar! | Leda | ✅ |
| `info-3` | Pasangkan rambu dengan artinya. | Leda | ✅ |
| `info-4` | Balon-balon lepas! Tangkap balon dengan jawaban benar. | Leda | ✅ |
| `info-5` | Pasangkan makanan khas dengan daerah asalnya. | Leda | ✅ |
| `info-6` | Jeruk berjatuhan dari gerobak! Tangkap jeruk dengan jawaban benar. | Leda | ✅ |
| `info-8` | Cocokkan hewan dengan tempat tinggalnya. Buka dua kartu sekaligus. | Leda | ✅ |
| `info-9` | Daun teh berterbangan! Tangkap daun dengan jawaban benar. | Leda | ✅ |
| `info-10` | Pasangkan tarian dengan daerah asalnya. | Leda | ✅ |
| `mini-1` | Belum tepat. Coba sekali lagi! | Leda | ✅ |
| `mini-2` | Pilih dulu kartu di sebelah kiri. | Leda | ✅ |
| `mini-3` | Belum. Langkah mana yang lebih dulu? | Leda | ✅ |
| `mini-4` | Uangnya pas. Terima kasih! | Leda | ✅ |
| `mini-5` | Hebat! Semua tertangkap. | Leda | ✅ |
| `mini-6` | Tarik! Tim kita menang! | Leda | ✅ |
| `mini-7` | Susun menjadi kalimat yang benar | Leda | ✅ |
| `mini-8` | Seret potongan gambar ke tempat yang cocok di bingkai! | Leda | ✅ |
| `mini-9` | Belum cocok, coba tempat lain. | Leda | ✅ |
| `mini-10` | Ketuk potongan di samping kotak kosong untuk menggesernya. | Leda | ✅ |
| `mini-11` | Tekan lompat saat penanda ada di warna hijau! | Leda | ✅ |
| `mini-12` | Lomba satu: tekan gigit saat kerupuk tepat di depan mulut! | Leda | ✅ |
| `mini-14` | Ketuk langkah pertama. | Leda | ✅ |
| `mini-15` | Pilih satu kartu di kiri, lalu pasangannya di kanan. | Leda | ✅ |
| `mini-16` | Geser keranjang untuk menangkap jawaban yang benar! | Leda | ✅ |
| `mini-17` | Cocokkan pasangan kartunya. Buka dua kartu sekaligus. | Leda | ✅ |
| `labirin-3` | Pungut 3 sampah, lalu keluar lewat gerbang di pojok kanan bawah. | Leda | ✅ |
| `labirin-4` | Pungut 4 sampah, lalu keluar lewat gerbang di pojok kanan bawah. | Leda | ✅ |
| `labirin-5` | Pungut 5 sampah, lalu keluar lewat gerbang di pojok kanan bawah. | Leda | ✅ |
| `juara-1` | Kamu juara 1! | Leda | ✅ |
| `juara-2` | Kamu juara 2! | Leda | ✅ |
| `juara-3` | Kamu juara 3! | Leda | ✅ |
| `fakta-1` | Sampah plastik butuh ratusan tahun untuk terurai. Ayo pakai botol minum sendiri! | Leda | ✅ |
| `fakta-2` | Kaleng bisa didaur ulang menjadi barang baru. | Leda | ✅ |
| `fakta-3` | Bawa tas belanja kain supaya sampah plastik berkurang. | Leda | ✅ |
| `fakta-4` | Sampah organik seperti kulit pisang bisa dijadikan kompos untuk tanaman. | Leda | ✅ |
| `fakta-5` | Kertas bekas bisa didaur ulang. Pakai kedua sisi kertas, ya! | Leda | ✅ |
| `fakta-6` | Sedotan plastik sering mencemari sungai dan laut. | Leda | ✅ |
| `umpan-benar` | Benar! | Leda | ✅ |
| `umpan-pilihannya` | Pilihannya: | Leda | ✅ |
| `umpan-benar-hebat-kamu-tidak-m` | Benar! Hebat, kamu tidak menyerah. | Leda | ✅ |
| `umpan-ups-bukan-itu` | Ups, bukan itu. | Leda | ✅ |
| `umpan-lumayan` | Lumayan | Leda | ✅ |
| `umpan-ups-tersandung` | Ups, tersandung! | Leda | ✅ |

## Prioritas 3

### Soal: ipa

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-ipa-mudah-1` | Hewan yang hidup di air dan bernapas dengan insang adalah... | Leda |  |
| `soal-ipa-mudah-2` | Rusa di hutan makan... | Leda |  |
| `soal-ipa-mudah-3` | Bagian tumbuhan yang ada di dalam tanah adalah... | Leda |  |
| `soal-ipa-mudah-4` | Kita melihat menggunakan... | Leda |  |
| `soal-ipa-mudah-5` | Matahari terbit dari sebelah... | Leda |  |
| `soal-ipa-mudah-6` | Air yang dibekukan akan menjadi... | Leda |  |
| `soal-ipa-mudah-7` | Hewan yang dapat terbang adalah... | Leda |  |
| `soal-ipa-mudah-8` | Ulat akan berubah menjadi... | Leda |  |
| `soal-ipa-mudah-9` | Bagian tumbuhan yang berwarna hijau dan biasanya lebar adalah... | Leda |  |
| `soal-ipa-mudah-10` | Hewan yang berkokok di pagi hari adalah... | Leda |  |
| `soal-ipa-mudah-11` | Monyet suka memanjat... | Leda |  |
| `soal-ipa-mudah-12` | Tumbuhan perlu disiram dengan... | Leda |  |
| `soal-ipa-sedang-1` | Hewan pemakan tumbuhan disebut... | Leda |  |
| `soal-ipa-sedang-2` | Tumbuhan membuat makanannya sendiri melalui proses... | Leda |  |
| `soal-ipa-sedang-3` | Zat hijau daun disebut... | Leda |  |
| `soal-ipa-sedang-4` | Urutan metamorfosis kupu-kupu yang benar adalah... | Leda |  |
| `soal-ipa-sedang-5` | Hewan yang berkembang biak dengan bertelur disebut... | Leda |  |
| `soal-ipa-sedang-6` | Benda yang dapat ditarik magnet adalah... | Leda |  |
| `soal-ipa-sedang-7` | Perubahan wujud dari cair menjadi gas disebut... | Leda |  |
| `soal-ipa-sedang-8` | Membuang sampah ke sungai dapat menyebabkan... | Leda |  |
| `soal-ipa-sedang-9` | Harimau termasuk hewan pemakan daging atau... | Leda |  |
| `soal-ipa-sedang-10` | Gas yang kita hirup saat bernapas adalah... | Leda |  |
| `soal-ipa-sedang-11` | Ayam memakan biji-bijian dan cacing, jadi ayam termasuk... | Leda |  |
| `soal-ipa-sedang-12` | Bagian tumbuhan yang mengangkut air dari akar ke daun adalah... | Leda |  |
| `soal-ipa-sulit-1` | Organ utama pernapasan manusia adalah... | Leda |  |
| `soal-ipa-sulit-2` | Planet yang paling dekat dengan Matahari adalah... | Leda |  |
| `soal-ipa-sulit-3` | Sumber energi utama bagi kehidupan di Bumi adalah... | Leda |  |
| `soal-ipa-sulit-4` | Rangkaian peristiwa makan dan dimakan dengan urutan tertentu disebut... | Leda |  |
| `soal-ipa-sulit-5` | Bagian darah yang mengangkut oksigen ke seluruh tubuh adalah... | Leda |  |
| `soal-ipa-sulit-6` | Gaya yang membuat buah jatuh ke tanah disebut gaya... | Leda |  |
| `soal-ipa-sulit-7` | Hubungan lebah dan bunga yang saling menguntungkan disebut simbiosis... | Leda |  |
| `soal-ipa-sulit-8` | Perpindahan panas melalui benda padat, misalnya sendok logam di air panas, disebut... | Leda |  |
| `soal-ipa-sulit-9` | Hewan yang telurnya menetas di dalam tubuh induk, lalu anaknya dilahirkan (misalnya ular boa), disebut... | Leda |  |
| `soal-ipa-sulit-10` | Hutan bakau (mangrove) di pantai berguna untuk mencegah... | Leda |  |
| `soal-ipa-sulit-11` | Proses penyerbukan pada bunga terjadi ketika serbuk sari menempel pada... | Leda |  |
| `soal-ipa-sulit-12` | Perubahan wujud gas menjadi cair, seperti embun di pagi hari, disebut... | Leda |  |

### Soal: pkn

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-pkn-mudah-1` | Dasar negara Indonesia adalah... | Leda |  |
| `soal-pkn-mudah-2` | Lambang negara Indonesia adalah... | Leda |  |
| `soal-pkn-mudah-3` | Warna bendera Indonesia adalah... | Leda |  |
| `soal-pkn-mudah-4` | Lagu kebangsaan Indonesia adalah... | Leda |  |
| `soal-pkn-mudah-5` | Pancasila terdiri dari berapa sila? | Leda |  |
| `soal-pkn-mudah-6` | Sikap yang baik kepada teman yang berbeda agama adalah... | Leda |  |
| `soal-pkn-mudah-7` | Membersihkan kelas bersama-sama disebut... | Leda |  |
| `soal-pkn-mudah-8` | Sebelum memutuskan sesuatu bersama, sebaiknya kita... | Leda |  |
| `soal-pkn-sedang-1` | Lambang sila pertama Pancasila adalah... | Leda |  |
| `soal-pkn-sedang-2` | Lambang sila kedua Pancasila adalah... | Leda |  |
| `soal-pkn-sedang-3` | Lambang sila ketiga Pancasila adalah... | Leda |  |
| `soal-pkn-sedang-4` | Lambang sila keempat Pancasila adalah... | Leda |  |
| `soal-pkn-sedang-5` | Lambang sila kelima Pancasila adalah... | Leda |  |
| `soal-pkn-sedang-6` | Semboyan bangsa Indonesia adalah... | Leda |  |
| `soal-pkn-sedang-7` | Ibu kota Provinsi Jawa Timur adalah... | Leda |  |
| `soal-pkn-sedang-8` | Ibu kota Provinsi Bali adalah... | Leda |  |
| `soal-pkn-sedang-9` | Ibu kota Provinsi Sumatera Utara adalah... | Leda |  |
| `soal-pkn-sedang-10` | Ibu kota Provinsi Jawa Barat adalah... | Leda |  |
| `soal-pkn-sedang-11` | Ibu kota Provinsi Sulawesi Selatan adalah... | Leda |  |
| `soal-pkn-sedang-12` | Ibu kota Provinsi Jawa Tengah adalah... | Leda |  |
| `soal-pkn-sulit-1` | Arti semboyan "Bhinneka Tunggal Ika" adalah... | Leda |  |
| `soal-pkn-sulit-2` | Bunyi sila ketiga Pancasila adalah... | Leda |  |
| `soal-pkn-sulit-3` | Musyawarah untuk mencapai mufakat sesuai dengan sila ke... | Leda |  |
| `soal-pkn-sulit-4` | Ibu kota Provinsi Kalimantan Timur adalah... | Leda |  |
| `soal-pkn-sulit-5` | Ibu kota Provinsi Papua adalah... | Leda |  |
| `soal-pkn-sulit-6` | Ibu kota Provinsi Nusa Tenggara Timur adalah... | Leda |  |
| `soal-pkn-sulit-7` | Ibu kota Provinsi Sumatera Barat adalah... | Leda |  |
| `soal-pkn-sulit-8` | Ibu kota Provinsi Maluku adalah... | Leda |  |
| `soal-pkn-sulit-9` | Ibu kota Provinsi Sulawesi Utara adalah... | Leda |  |
| `soal-pkn-sulit-10` | Sekarang Indonesia memiliki berapa provinsi? | Leda |  |
| `soal-pkn-sulit-11` | Bunyi sila kedua Pancasila adalah... | Leda |  |

### Soal: sejarah

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-sejarah-mudah-1` | Indonesia merdeka pada tanggal... | Leda |  |
| `soal-sejarah-mudah-2` | Presiden pertama Indonesia adalah... | Leda |  |
| `soal-sejarah-mudah-3` | Siapa yang membacakan teks proklamasi kemerdekaan? | Leda |  |
| `soal-sejarah-mudah-4` | Lomba yang memakai karung saat 17 Agustus adalah... | Leda |  |
| `soal-sejarah-mudah-5` | Bendera pusaka Indonesia disebut Sang... | Leda |  |
| `soal-sejarah-mudah-6` | Pada 17 Agustus kita memperingati hari... | Leda |  |
| `soal-sejarah-mudah-7` | Saat bendera Merah Putih dinaikkan, kita bersikap... | Leda |  |
| `soal-sejarah-sedang-1` | Penjahit bendera pusaka Merah Putih adalah... | Leda |  |
| `soal-sejarah-sedang-2` | Pencipta lagu Indonesia Raya adalah... | Leda |  |
| `soal-sejarah-sedang-3` | Wakil Presiden pertama Indonesia adalah... | Leda |  |
| `soal-sejarah-sedang-4` | Teks proklamasi dibacakan di Jalan Pegangsaan Timur nomor 56, kota... | Leda |  |
| `soal-sejarah-sedang-5` | Siapa yang mengetik naskah proklamasi? | Leda |  |
| `soal-sejarah-sedang-6` | Indonesia merdeka pada tahun... | Leda |  |
| `soal-sejarah-sedang-7` | Proklamator kemerdekaan Indonesia adalah... | Leda |  |
| `soal-sejarah-sulit-1` | Peristiwa "pengamanan" Soekarno–Hatta oleh para pemuda sebelum proklamasi disebut peristiwa... | Leda |  |
| `soal-sejarah-sulit-2` | Naskah proklamasi dirumuskan di rumah... | Leda |  |
| `soal-sejarah-sulit-3` | Sumpah Pemuda diikrarkan pada tanggal... | Leda |  |
| `soal-sejarah-sulit-4` | Hari Pahlawan diperingati setiap tanggal... | Leda |  |
| `soal-sejarah-sulit-5` | Lembaga yang mengesahkan UUD 1945 pada 18 Agustus 1945 adalah... | Leda |  |
| `soal-sejarah-sulit-6` | Ketua BPUPKI adalah... | Leda |  |
| `soal-sejarah-sulit-7` | Hari lahir Pancasila diperingati setiap tanggal... | Leda |  |

### Soal: desa

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-desa-mudah-1` | Hewan yang menghasilkan susu adalah... | Leda |  |
| `soal-desa-mudah-2` | Ayam betina menghasilkan... | Leda |  |
| `soal-desa-mudah-3` | Petani menanam padi di... | Leda |  |
| `soal-desa-mudah-4` | Padi yang sudah digiling menjadi... | Leda |  |
| `soal-desa-mudah-5` | Hewan yang membantu petani membajak sawah adalah... | Leda |  |
| `soal-desa-mudah-6` | Bebek suka berenang di... | Leda |  |
| `soal-desa-sedang-1` | Alat untuk mencangkul tanah di sawah adalah... | Leda |  |
| `soal-desa-sedang-2` | Kambing termasuk hewan pemakan... | Leda |  |
| `soal-desa-sedang-3` | Burung pipit sering dianggap hama karena memakan... | Leda |  |
| `soal-desa-sedang-4` | Pupuk berguna untuk... | Leda |  |
| `soal-desa-sedang-5` | Hewan ternak yang menyusui anaknya adalah... | Leda |  |
| `soal-desa-sedang-6` | Orang-orangan sawah dipasang untuk... | Leda |  |
| `soal-desa-sulit-2` | Sistem pengairan sawah disebut... | Leda |  |
| `soal-desa-sulit-3` | Sistem pengairan sawah tradisional di Bali disebut... | Leda |  |
| `soal-desa-sulit-4` | Tikus di sawah dimakan ular, ular dimakan elang. Rangkaian ini disebut... | Leda |  |
| `soal-desa-sulit-5` | Kotoran sapi dapat diolah menjadi... | Leda |  |
| `soal-desa-sulit-6` | Hewan pemakan segala (tumbuhan dan daging) disebut... | Leda |  |

### Soal: lingkungan

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-lingkungan-mudah-1` | Membuang sampah yang benar adalah ke... | Leda |  |
| `soal-lingkungan-mudah-2` | Hutan yang gundul bisa menyebabkan... | Leda |  |
| `soal-lingkungan-mudah-3` | Menanam kembali pohon di hutan disebut... | Leda |  |
| `soal-lingkungan-mudah-4` | Pohon menghasilkan gas yang kita hirup, yaitu... | Leda |  |
| `soal-lingkungan-mudah-5` | Kalau melihat api unggun yang masih menyala di hutan, kita harus... | Leda |  |
| `soal-lingkungan-mudah-6` | Hewan langka di hutan sebaiknya... | Leda |  |
| `soal-lingkungan-sedang-1` | 3R untuk mengurangi sampah adalah Reduce, Reuse, dan... | Leda |  |
| `soal-lingkungan-sedang-2` | Contoh sampah organik adalah... | Leda |  |
| `soal-lingkungan-sedang-3` | Hutan disebut paru-paru dunia karena... | Leda |  |
| `soal-lingkungan-sedang-4` | Memakai botol minum sendiri termasuk... | Leda |  |
| `soal-lingkungan-sedang-5` | Penebangan hutan secara liar disebut... | Leda |  |
| `soal-lingkungan-sedang-6` | Kawasan yang melindungi hewan dan tumbuhan disebut... | Leda |  |
| `soal-lingkungan-sulit-1` | Gas yang diserap tumbuhan saat fotosintesis adalah... | Leda |  |
| `soal-lingkungan-sulit-2` | Naiknya suhu bumi karena gas rumah kaca disebut... | Leda |  |
| `soal-lingkungan-sulit-3` | Hutan bakau (mangrove) berguna untuk... | Leda |  |
| `soal-lingkungan-sulit-4` | Hewan yang hampir punah disebut hewan... | Leda |  |
| `soal-lingkungan-sulit-5` | Contoh sumber energi yang dapat diperbarui adalah... | Leda |  |
| `soal-lingkungan-sulit-6` | Hutan hujan tropis terluas di Indonesia ada di pulau... | Leda |  |

### Soal: laut

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-laut-mudah-1` | Air laut rasanya... | Leda |  |
| `soal-laut-mudah-2` | Hewan laut yang punya delapan lengan adalah... | Leda |  |
| `soal-laut-mudah-3` | Orang yang pekerjaannya menangkap ikan di laut disebut... | Leda |  |
| `soal-laut-mudah-4` | Hewan laut berbentuk bintang adalah... | Leda |  |
| `soal-laut-mudah-5` | Kepiting berjalan ke arah... | Leda |  |
| `soal-laut-mudah-6` | Garam dapur dibuat dari... | Leda |  |
| `soal-laut-sedang-1` | Paus bernapas menggunakan... | Leda |  |
| `soal-laut-sedang-2` | Rumah bagi banyak ikan di laut dangkal adalah... | Leda |  |
| `soal-laut-sedang-3` | Bangunan tinggi yang memberi tanda cahaya bagi kapal disebut... | Leda |  |
| `soal-laut-sedang-4` | Naik turunnya air laut disebut... | Leda |  |
| `soal-laut-sedang-5` | Indonesia disebut negara maritim karena... | Leda |  |
| `soal-laut-sedang-6` | Menangkap ikan dengan bom akan... | Leda |  |
| `soal-laut-sulit-1` | Hewan laut yang tubuhnya lunak dan bisa menyemprotkan tinta adalah... | Leda |  |
| `soal-laut-sulit-2` | Selat yang memisahkan Pulau Jawa dan Sumatra adalah Selat... | Leda |  |
| `soal-laut-sulit-3` | Taman laut terkenal di Sulawesi Utara adalah... | Leda |  |
| `soal-laut-sulit-4` | Perubahan air laut menjadi uap karena panas matahari disebut... | Leda |  |
| `soal-laut-sulit-5` | Kawasan Indonesia, Malaysia, Filipina dan sekitarnya dengan karang paling beragam disebut... | Leda |  |
| `soal-laut-sulit-6` | Hewan laut yang termasuk mamalia adalah... | Leda |  |

### Soal: lagu

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-lagu-mudah-4` | "Tujuh belas Agustus tahun empat lima..." adalah lagu... | Leda |  |
| `soal-lagu-mudah-5` | Bahasa persatuan Indonesia adalah bahasa... | Leda |  |
| `soal-lagu-mudah-6` | Saat menyanyikan Indonesia Raya, sikap kita... | Leda |  |
| `soal-lagu-sedang-1` | Semboyan Bhinneka Tunggal Ika artinya... | Leda |  |
| `soal-lagu-sedang-2` | Lagu "Garuda Pancasila" diciptakan oleh... | Leda |  |
| `soal-lagu-sedang-3` | Jumlah bulu pada sayap Garuda Pancasila masing-masing adalah... | Leda |  |
| `soal-lagu-sedang-4` | Lagu "Halo-Halo Bandung" diciptakan oleh... | Leda |  |
| `soal-lagu-sedang-5` | Lagu daerah "Rasa Sayange" berasal dari... | Leda |  |
| `soal-lagu-sedang-6` | Lagu daerah "Ampar-Ampar Pisang" berasal dari... | Leda |  |
| `soal-lagu-sulit-1` | Lagu "Indonesia Raya" pertama kali diperdengarkan pada peristiwa... | Leda |  |
| `soal-lagu-sulit-2` | Lagu "Hari Merdeka" diciptakan oleh... | Leda |  |
| `soal-lagu-sulit-3` | Perisai di dada Garuda Pancasila terbagi menjadi ... ruang. | Leda |  |
| `soal-lagu-sulit-4` | Semboyan Bhinneka Tunggal Ika diambil dari kitab... | Leda |  |
| `soal-lagu-sulit-5` | Lagu "Bagimu Negeri" diciptakan oleh... | Leda |  |
| `soal-lagu-sulit-6` | Lagu "Bengawan Solo" diciptakan oleh... | Leda |  |

### Soal: profesi

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-profesi-mudah-1` | Orang yang mengantar surat dan paket adalah... | Leda |  |
| `soal-profesi-mudah-2` | Orang yang mengatur lalu lintas di jalan adalah... | Leda |  |
| `soal-profesi-mudah-3` | Kalau sakit, kita berobat ke... | Leda |  |
| `soal-profesi-mudah-4` | Orang yang memadamkan kebakaran adalah... | Leda |  |
| `soal-profesi-mudah-5` | Tempat meminjam buku adalah... | Leda |  |
| `soal-profesi-mudah-6` | Tempat menabung uang adalah... | Leda |  |
| `soal-profesi-sedang-1` | Nomor telepon darurat polisi di Indonesia adalah... | Leda |  |
| `soal-profesi-sedang-2` | Fasilitas umum harus kita... | Leda |  |
| `soal-profesi-sedang-3` | Orang yang membuat rancangan gedung disebut... | Leda |  |
| `soal-profesi-sedang-4` | Tempat menunggu bus disebut... | Leda |  |
| `soal-profesi-sedang-5` | Orang yang membuat dan menjual roti disebut... | Leda |  |
| `soal-profesi-sedang-6` | Apotek adalah tempat untuk... | Leda |  |
| `soal-profesi-sulit-1` | Jasa yang mengirim barang dan uang milik negara di Indonesia adalah... | Leda |  |
| `soal-profesi-sulit-2` | Perusahaan yang menyediakan listrik di Indonesia adalah... | Leda |  |
| `soal-profesi-sulit-3` | Pemimpin sebuah kota disebut... | Leda |  |
| `soal-profesi-sulit-4` | Kegiatan menukar barang dengan barang disebut... | Leda |  |
| `soal-profesi-sulit-5` | Uang yang dibayarkan warga kepada negara untuk membangun fasilitas umum disebut... | Leda |  |
| `soal-profesi-sulit-6` | Orang yang membela orang lain di pengadilan disebut... | Leda |  |

### Soal: bahasa

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-bahasa-mudah-1` | Lawan kata "besar" adalah... | Leda |  |
| `soal-bahasa-mudah-2` | Lawan kata "siang" adalah... | Leda |  |
| `soal-bahasa-mudah-3` | Huruf pertama nama orang ditulis dengan huruf... | Leda |  |
| `soal-bahasa-mudah-4` | Kalimat tanya diakhiri dengan tanda... | Leda |  |
| `soal-bahasa-mudah-5` | Persamaan kata "pandai" adalah... | Leda |  |
| `soal-bahasa-mudah-6` | Kata "bus" diawali huruf... | Leda |  |
| `soal-bahasa-sedang-1` | Sinonim kata "gembira" adalah... | Leda |  |
| `soal-bahasa-sedang-2` | Antonim kata "ramai" adalah... | Leda |  |
| `soal-bahasa-sedang-3` | "Ayo, buang sampah pada tempatnya!" termasuk kalimat... | Leda |  |
| `soal-bahasa-sedang-4` | Kata baku yang benar adalah... | Leda |  |
| `soal-bahasa-sedang-6` | "Jangan menyeberang sembarangan!" termasuk kalimat... | Leda |  |
| `soal-bahasa-sulit-2` | Imbuhan "me-" pada kata "sapu" menjadi... | Leda |  |
| `soal-bahasa-sulit-3` | Ide pokok paragraf biasanya terdapat pada... | Leda |  |
| `soal-bahasa-sulit-4` | Kata "dibaca" mendapat imbuhan... | Leda |  |
| `soal-bahasa-sulit-5` | "Kota itu bersih seperti kaca" adalah contoh majas... | Leda |  |
| `soal-bahasa-sulit-6` | Penulisan yang benar adalah... | Leda |  |

### Soal: transport

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-transport-mudah-1` | Kendaraan yang berjalan di atas rel adalah... | Leda |  |
| `soal-transport-mudah-2` | Orang yang mengemudikan kereta api disebut... | Leda |  |
| `soal-transport-mudah-3` | Kendaraan yang terbang di udara adalah... | Leda |  |
| `soal-transport-mudah-4` | Tempat naik dan turun kereta api adalah... | Leda |  |
| `soal-transport-mudah-5` | Saat menunggu kereta, kita berdiri di belakang... | Leda |  |
| `soal-transport-mudah-6` | Kendaraan beroda dua yang dikayuh adalah... | Leda |  |
| `soal-transport-sedang-1` | Tempat berhenti kapal laut disebut... | Leda |  |
| `soal-transport-sedang-2` | Bagian kereta yang menarik gerbong disebut... | Leda |  |
| `soal-transport-sedang-3` | Kendaraan yang paling sedikit menimbulkan polusi adalah... | Leda |  |
| `soal-transport-sedang-4` | Kereta listrik di Jakarta dan sekitarnya disebut... | Leda |  |
| `soal-transport-sedang-5` | Kendaraan tradisional beroda tiga yang dikayuh adalah... | Leda |  |
| `soal-transport-sedang-6` | Alat transportasi yang ditarik kuda disebut... | Leda |  |
| `soal-transport-sulit-1` | Kereta api pertama di Indonesia dibangun pada tahun 1867 di... | Leda |  |
| `soal-transport-sulit-2` | Kereta yang berjalan di bawah tanah di Jakarta adalah... | Leda |  |
| `soal-transport-sulit-3` | Energi yang menggerakkan KRL adalah energi... | Leda |  |
| `soal-transport-sulit-4` | Kereta api cepat pertama di Indonesia menghubungkan Jakarta dan... | Leda |  |
| `soal-transport-sulit-5` | Lokomotif zaman dulu digerakkan oleh... | Leda |  |
| `soal-transport-sulit-6` | Jarak 120 km ditempuh kereta dalam 2 jam. Kecepatannya... | Leda |  |

### Soal: peta

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-peta-mudah-1` | Matahari terbenam di sebelah... | Leda |  |
| `soal-peta-mudah-2` | Ibu kota negara Indonesia yang baru bernama... | Leda |  |
| `soal-peta-mudah-3` | Gambar permukaan bumi pada kertas disebut... | Leda |  |
| `soal-peta-mudah-4` | Alat penunjuk arah mata angin adalah... | Leda |  |
| `soal-peta-mudah-5` | Pulau tempat kota Jakarta berada adalah... | Leda |  |
| `soal-peta-mudah-6` | Warna biru pada peta biasanya menunjukkan... | Leda |  |
| `soal-peta-sedang-1` | Arah di antara utara dan timur disebut... | Leda |  |
| `soal-peta-sedang-2` | Pulau terbesar di Indonesia adalah... | Leda |  |
| `soal-peta-sedang-4` | Keterangan simbol-simbol pada peta disebut... | Leda |  |
| `soal-peta-sedang-5` | Ibu kota Provinsi Sumatra Utara adalah... | Leda |  |
| `soal-peta-sedang-6` | Garis khayal yang membagi bumi menjadi utara dan selatan disebut... | Leda |  |
| `soal-peta-sulit-1` | Skala peta 1 : 100.000 artinya 1 cm di peta sama dengan ... di jarak sebenarnya. | Leda |  |
| `soal-peta-sulit-2` | Jarak di peta 5 cm dengan skala 1 : 200.000. Jarak sebenarnya... | Leda |  |
| `soal-peta-sulit-3` | Kota yang dilewati garis khatulistiwa adalah... | Leda |  |
| `soal-peta-sulit-4` | Jumlah provinsi di Indonesia saat ini adalah... | Leda |  |
| `soal-peta-sulit-6` | Arah yang berlawanan dengan barat laut adalah... | Leda |  |

### Soal: gizi

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-gizi-mudah-1` | Buah berwarna kuning yang disukai monyet adalah... | Leda |  |
| `soal-gizi-mudah-2` | Sebelum makan, kita harus... | Leda |  |
| `soal-gizi-mudah-3` | Sayur berwarna oranye yang baik untuk mata adalah... | Leda |  |
| `soal-gizi-mudah-4` | Makanan pokok sebagian besar orang Indonesia adalah... | Leda |  |
| `soal-gizi-mudah-5` | Minuman yang paling sehat adalah... | Leda |  |
| `soal-gizi-mudah-6` | Buah dan sayur harus ... sebelum dimakan. | Leda |  |
| `soal-gizi-sedang-1` | Nasi, jagung, dan ubi mengandung banyak... | Leda |  |
| `soal-gizi-sedang-2` | Ikan, telur, dan tempe mengandung banyak... | Leda |  |
| `soal-gizi-sedang-3` | Jeruk banyak mengandung vitamin... | Leda |  |
| `soal-gizi-sedang-4` | Tempe dibuat dari... | Leda |  |
| `soal-gizi-sedang-5` | Kekurangan vitamin A bisa menyebabkan... | Leda |  |
| `soal-gizi-sedang-6` | Susu baik untuk kesehatan... | Leda |  |
| `soal-gizi-sulit-1` | Kekurangan vitamin C dapat menyebabkan penyakit... | Leda |  |
| `soal-gizi-sulit-2` | Kekurangan zat besi dapat menyebabkan... | Leda |  |
| `soal-gizi-sulit-3` | Kekurangan yodium dapat menyebabkan penyakit... | Leda |  |
| `soal-gizi-sulit-4` | Pedoman makan sehat di Indonesia sekarang disebut... | Leda |  |
| `soal-gizi-sulit-5` | Vitamin yang dibentuk kulit dengan bantuan sinar matahari pagi adalah vitamin... | Leda |  |
| `soal-gizi-sulit-6` | Zat makanan yang berfungsi sebagai cadangan energi adalah... | Leda |  |

### Soal: timbang

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-timbang-mudah-1` | Alat untuk menimbang beras di pasar adalah... | Leda |  |
| `soal-timbang-mudah-2` | Mana yang lebih berat? | Leda |  |
| `soal-timbang-mudah-3` | 2 kg beras + 3 kg beras = ... kg | Leda |  |
| `soal-timbang-mudah-4` | Satuan berat yang sering dipakai di pasar adalah... | Leda |  |
| `soal-timbang-mudah-5` | Ibu membeli 4 kg gula, dipakai 1 kg. Sisanya ... kg | Leda |  |
| `soal-timbang-mudah-6` | Satuan untuk mengukur minyak goreng adalah... | Leda |  |
| `soal-timbang-sedang-1` | 1 kg sama dengan ... gram | Leda |  |
| `soal-timbang-sedang-2` | 1 kg sama dengan ... ons | Leda |  |
| `soal-timbang-sedang-3` | Setengah kilogram sama dengan ... gram | Leda |  |
| `soal-timbang-sedang-4` | 3 karung beras masing-masing 5 kg. Beratnya ... kg | Leda |  |
| `soal-timbang-sedang-5` | 2 liter sama dengan ... mililiter | Leda |  |
| `soal-timbang-sedang-6` | Ibu membeli 2 kg cabai dan 5 ons bawang. Totalnya ... gram | Leda |  |
| `soal-timbang-sulit-1` | 1 kuintal sama dengan ... kg | Leda |  |
| `soal-timbang-sulit-2` | 2,5 kg + 750 gram = ... gram | Leda |  |
| `soal-timbang-sulit-3` | 1 ton beras dibagi rata ke 4 toko. Tiap toko mendapat ... kg | Leda |  |
| `soal-timbang-sulit-4` | Harga 1 kg telur Rp28.000. Harga 1/2 kg adalah... | Leda |  |
| `soal-timbang-sulit-5` | Berat bersih disebut... | Leda |  |
| `soal-timbang-sulit-6` | Bruto sekarung gula 52 kg, taranya 2 kg. Netonya ... kg | Leda |  |

### Soal: hewan

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-hewan-mudah-1` | Hewan berbelalai panjang adalah... | Leda |  |
| `soal-hewan-mudah-2` | Hewan berleher paling panjang adalah... | Leda |  |
| `soal-hewan-mudah-3` | Harimau termasuk hewan pemakan... | Leda |  |
| `soal-hewan-mudah-4` | Hewan yang tidur menggantung terbalik adalah... | Leda |  |
| `soal-hewan-mudah-5` | Kura-kura berjalan dengan... | Leda |  |
| `soal-hewan-mudah-6` | Burung yang bisa menirukan suara manusia adalah... | Leda |  |
| `soal-hewan-sedang-1` | Zebra memiliki kulit bercorak... | Leda |  |
| `soal-hewan-sedang-2` | Hewan yang menyimpan cadangan lemak di punuknya adalah... | Leda |  |
| `soal-hewan-sedang-3` | Hewan yang bisa mengubah warna kulitnya adalah... | Leda |  |
| `soal-hewan-sedang-4` | Kelinci, kambing, dan rusa termasuk hewan... | Leda |  |
| `soal-hewan-sedang-5` | Hewan yang aktif mencari makan di malam hari disebut hewan... | Leda |  |
| `soal-hewan-sedang-6` | Katak termasuk hewan... | Leda |  |
| `soal-hewan-sulit-1` | Hewan yang melindungi diri dengan mengeluarkan bau busuk adalah... | Leda |  |
| `soal-hewan-sulit-2` | Cicak memutuskan ekornya untuk melindungi diri. Ini disebut... | Leda |  |
| `soal-hewan-sulit-3` | Trenggiling melindungi diri dengan cara... | Leda |  |
| `soal-hewan-sulit-4` | Hewan berdarah dingin yang bersisik, contohnya buaya, termasuk kelompok... | Leda |  |
| `soal-hewan-sulit-5` | Gajah Sumatra termasuk satwa yang... | Leda |  |
| `soal-hewan-sulit-6` | Hewan yang dapat hidup di dua alam (air dan darat) disebut... | Leda |  |

### Soal: langka

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-langka-mudah-1` | Kadal raksasa yang hanya ada di Indonesia adalah... | Leda |  |
| `soal-langka-mudah-2` | Kera besar berbulu jingga dari Kalimantan adalah... | Leda |  |
| `soal-langka-mudah-3` | Burung cendrawasih berasal dari... | Leda |  |
| `soal-langka-mudah-4` | Badak bercula satu hidup di Taman Nasional... | Leda |  |
| `soal-langka-mudah-5` | Hewan langka harus kita... | Leda |  |
| `soal-langka-mudah-6` | Harimau yang masih ada di Indonesia adalah harimau... | Leda |  |
| `soal-langka-sedang-1` | Anoa adalah hewan khas dari pulau... | Leda |  |
| `soal-langka-sedang-2` | Burung maleo bertelur di... | Leda |  |
| `soal-langka-sedang-3` | Jalak Bali berwarna... | Leda |  |
| `soal-langka-sedang-4` | Tarsius adalah primata kecil bermata besar dari... | Leda |  |
| `soal-langka-sedang-5` | Babirusa adalah hewan khas dari... | Leda |  |
| `soal-langka-sedang-6` | Komodo termasuk hewan... | Leda |  |
| `soal-langka-sulit-1` | Garis khayal yang memisahkan fauna Asia dan peralihan di Indonesia disebut garis... | Leda |  |
| `soal-langka-sulit-2` | Fauna di Papua mirip dengan fauna di... | Leda |  |
| `soal-langka-sulit-3` | Hewan khas Papua yang tidak bisa terbang adalah... | Leda |  |
| `soal-langka-sulit-4` | Cara melestarikan hewan di luar habitat aslinya, misalnya di kebun binatang, disebut... | Leda |  |
| `soal-langka-sulit-5` | Pesut Mahakam adalah lumba-lumba air tawar dari... | Leda |  |
| `soal-langka-sulit-6` | Elang Jawa menjadi lambang... | Leda |  |

### Soal: pramuka

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-pramuka-mudah-1` | Pramuka untuk anak usia 7–10 tahun disebut... | Leda |  |
| `soal-pramuka-mudah-2` | Rumah kain untuk berkemah disebut... | Leda |  |
| `soal-pramuka-mudah-3` | Api besar di malam perkemahan disebut... | Leda |  |
| `soal-pramuka-mudah-4` | Warna seragam pramuka adalah... | Leda |  |
| `soal-pramuka-mudah-5` | Salam pramuka diucapkan... | Leda |  |
| `soal-pramuka-mudah-6` | Sebelum tidur di tenda, api unggun harus... | Leda |  |
| `soal-pramuka-sedang-1` | Bapak Pramuka Indonesia adalah... | Leda |  |
| `soal-pramuka-sedang-2` | Hari Pramuka diperingati setiap tanggal... | Leda |  |
| `soal-pramuka-sedang-3` | Janji pramuka penggalang disebut... | Leda |  |
| `soal-pramuka-sedang-4` | Kode Kehormatan pramuka penggalang yang berisi 10 butir disebut... | Leda |  |
| `soal-pramuka-sedang-5` | Simpul untuk mengikat tali ke tiang tenda adalah... | Leda |  |
| `soal-pramuka-sedang-6` | Lambang gerakan pramuka adalah... | Leda |  |
| `soal-pramuka-sulit-1` | Bapak Pandu Sedunia adalah... | Leda |  |
| `soal-pramuka-sulit-2` | Isyarat yang memakai kode titik dan garis disebut... | Leda |  |
| `soal-pramuka-sulit-3` | Isyarat yang menggunakan dua bendera disebut... | Leda |  |
| `soal-pramuka-sulit-4` | Huruf "SOS" dalam sandi Morse berarti... | Leda |  |
| `soal-pramuka-sulit-5` | Tingkatan pramuka usia 21–25 tahun disebut... | Leda |  |
| `soal-pramuka-sulit-6` | Dasa Dharma butir pertama: Takwa kepada... | Leda |  |

### Soal: bumi

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-bumi-mudah-1` | Hujan turun dari... | Leda |  |
| `soal-bumi-mudah-2` | Busur warna-warni di langit setelah hujan disebut... | Leda |  |
| `soal-bumi-mudah-3` | Gunung yang masih bisa meletus disebut gunung... | Leda |  |
| `soal-bumi-mudah-4` | Di puncak gunung, udaranya terasa... | Leda |  |
| `soal-bumi-mudah-5` | Indonesia punya dua musim, yaitu musim hujan dan musim... | Leda |  |
| `soal-bumi-mudah-6` | Tetes air di daun pada pagi hari disebut... | Leda |  |
| `soal-bumi-sedang-1` | Perubahan uap air menjadi titik-titik air disebut... | Leda |  |
| `soal-bumi-sedang-2` | Gunung tertinggi di Pulau Jawa adalah... | Leda |  |
| `soal-bumi-sedang-3` | Lapisan udara yang menyelimuti bumi disebut... | Leda |  |
| `soal-bumi-sedang-4` | Alat untuk mengukur suhu udara adalah... | Leda |  |
| `soal-bumi-sedang-5` | Kebun teh banyak ditemukan di daerah... | Leda |  |
| `soal-bumi-sedang-6` | Batuan cair yang keluar dari gunung berapi disebut... | Leda |  |
| `soal-bumi-sulit-1` | Gunung tertinggi di Indonesia adalah... | Leda |  |
| `soal-bumi-sulit-2` | Indonesia banyak gunung berapi karena berada di... | Leda |  |
| `soal-bumi-sulit-3` | Alat untuk mengukur kekuatan gempa adalah... | Leda |  |
| `soal-bumi-sulit-4` | Letusan gunung yang pada tahun 1815 mengubah cuaca dunia adalah Gunung... | Leda |  |
| `soal-bumi-sulit-5` | Alat untuk mengukur tekanan udara adalah... | Leda |  |
| `soal-bumi-sulit-6` | Angin yang bertiup dari gunung ke lembah pada malam hari disebut angin... | Leda |  |

### Soal: candi

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `soal-candi-mudah-1` | Candi Buddha terbesar di dunia yang ada di Indonesia adalah... | Leda |  |
| `soal-candi-mudah-2` | Candi Prambanan adalah candi... | Leda |  |
| `soal-candi-mudah-3` | Candi dibuat dari... | Leda |  |
| `soal-candi-mudah-4` | Kain bermotif khas Indonesia yang diakui dunia adalah... | Leda |  |
| `soal-candi-mudah-5` | Alat musik dari bambu yang digoyang adalah... | Leda |  |
| `soal-candi-mudah-6` | Peninggalan sejarah harus kita... | Leda |  |
| `soal-candi-sedang-1` | Candi Borobudur dibangun pada masa Dinasti... | Leda |  |
| `soal-candi-sedang-2` | Legenda Roro Jonggrang berkaitan dengan Candi... | Leda |  |
| `soal-candi-sedang-3` | Kerajaan Hindu tertua di Indonesia adalah... | Leda |  |
| `soal-candi-sedang-4` | Patih Majapahit yang terkenal dengan Sumpah Palapa adalah... | Leda |  |
| `soal-candi-sedang-5` | Alat musik Gamelan berasal dari... | Leda |  |
| `soal-candi-sedang-6` | Relief pada dinding candi berisi... | Leda |  |
| `soal-candi-sulit-1` | Kerajaan maritim besar yang berpusat di Palembang adalah... | Leda |  |
| `soal-candi-sulit-2` | Prasasti peninggalan Kerajaan Tarumanegara yang ada telapak kakinya adalah... | Leda |  |
| `soal-candi-sulit-3` | Raja Majapahit yang membawa kerajaan ke masa kejayaan adalah... | Leda |  |
| `soal-candi-sulit-4` | Jumlah stupa berlubang di tingkat atas Borobudur adalah... | Leda |  |
| `soal-candi-sulit-5` | Kitab Negarakertagama ditulis oleh... | Leda |  |
| `soal-candi-sulit-6` | Candi Borobudur ditetapkan sebagai Warisan Dunia UNESCO pada tahun... | Leda |  |

### Soal lain (urutan, tebak kata, jam, rumah adat)

Gaya: **Soal** (`soal`)

| ID | Teks | Suara | |
|---|---|---|---|
| `urut-tanam-1` | Urutan menanam padi | Leda |  |
| `urut-tanam-2` | Dari padi menjadi nasi | Leda |  |
| `urut-tanam-3` | Pertumbuhan biji kacang | Leda |  |
| `urut-seberang-4` | Cara menyeberang jalan | Leda |  |
| `urut-seberang-5` | Bersepeda dengan aman | Leda |  |
| `urut-seberang-6` | Mengirim surat lewat pos | Leda |  |
| `urut-kereta-7` | Naik kereta api | Leda |  |
| `urut-kereta-8` | Perjalanan kereta | Leda |  |
| `urut-daur-9` | Daur hidup kupu-kupu | Leda |  |
| `urut-daur-10` | Daur hidup katak | Leda |  |
| `urut-daur-11` | Daur hidup ayam | Leda |  |
| `urut-kemah-12` | Mendirikan tenda | Leda |  |
| `urut-kemah-13` | Daur air | Leda |  |
| `urut-batik-14` | Membuat batik tulis | Leda |  |
| `urut-batik-15` | Urutan kerajaan dari yang tertua | Leda |  |
| `tebak-1` | Kita membacanya di sekolah | Leda |  |
| `tebak-2` | Ditendang saat main sepak... | Leda |  |
| `tebak-3` | Berenang di kolam | Leda |  |
| `tebak-4` | Hewan penghasil susu | Leda |  |
| `tebak-5` | Ditanam di sawah | Leda |  |
| `tebak-6` | Dipakai di kepala | Leda |  |
| `tebak-7` | Hewan yang bisa ditunggangi | Leda |  |
| `tebak-8` | Tempat kita tinggal | Leda |  |
| `tebak-9` | Tempat kita belajar bersama guru | Leda |  |
| `tebak-10` | Kendaraan beroda dua yang dikayuh | Leda |  |
| `tebak-11` | Muncul di langit setelah hujan | Leda |  |
| `tebak-12` | Bagian rumah untuk melihat keluar | Leda |  |
| `tebak-13` | Hewan bertelinga panjang suka wortel | Leda |  |
| `tebak-14` | Merah putih dikibarkan di tiang | Leda |  |
| `tebak-15` | Bebas dari penjajahan | Leda |  |
| `tebak-16` | Orang yang bekerja di sawah | Leda |  |
| `tebak-18` | ayah | Leda |  |
| `tebak-19` | bendera | Leda |  |
| `tebak-20` | padi | Leda |  |
| `tebak-21` | nasi | Leda |  |
| `tebak-23` | royong | Leda |  |
| `jam-1` | Kereta berangkat pukul berapa? | Leda |  |
| `jam-2` | Jam stasiun menunjukkan pukul berapa? | Leda |  |
| `rumah-rumah-gadang` | Gambar ini adalah Rumah Gadang. Rumah adat ini berasal dari provinsi... | Leda |  |
| `rumah-rumah-joglo` | Gambar ini adalah Rumah Joglo. Rumah adat ini berasal dari provinsi... | Leda |  |
| `rumah-honai` | Gambar ini adalah Honai. Rumah adat ini berasal dari provinsi... | Leda |  |
| `rumah-tongkonan` | Gambar ini adalah Tongkonan. Rumah adat ini berasal dari provinsi... | Leda |  |

## Prioritas 4

### Taman Huruf: dialog tokoh

Gaya: **Tokoh** (`tokoh`)

| ID | Teks | Suara | |
|---|---|---|---|
| `T-P1-1` | Halo, Kio! Bu Guru punya huruf besar dan huruf kecil. | Sulafat |  |
| `T-P1-2` | Setiap huruf besar punya pasangan huruf kecil. Ayo cari pasangannya! | Sulafat |  |
| `T-P1-win` | Pintar! Kamu sudah kenal huruf besar dan huruf kecil. | Sulafat |  |
| `T-P2-1` | Hai! Kakak suka bercerita. | Aoede |  |
| `T-P2-2` | Dengarkan suara Kakak baik-baik, lalu ketuk tulisan yang bunyinya sama. | Aoede |  |
| `T-P2-win` | Hebat! Telingamu tajam sekali. | Aoede |  |
| `T-P3-1` | Halo! Bapak menjaga taman ini. | Puck |  |
| `T-P3-2` | Ada potongan kata yang terpisah. Gabungkan supaya jadi kata yang cocok dengan gambarnya. | Puck |  |
| `T-P3-win` | Wah, kamu pandai menyambung kata! | Puck |  |
| `T-P4-1` | Simsalabim! Kakak pesulap kata. | Puck |  |
| `T-P4-2` | Baca tulisan yang muncul, lalu ketuk gambar yang cocok. Kalau bingung, tekan tombol bantu baca. | Puck |  |
| `T-P4-win` | Ajaib! Kamu sudah bisa membaca sendiri. | Puck |  |
| `T-P5-1` | Cucuku yang pintar, Nenek punya kalimat yang berantakan. | Aoede |  |
| `T-P5-2` | Lihat gambarnya, lalu susun kata-katanya menjadi kalimat yang benar. | Aoede |  |
| `T-P5-win` | Nenek bangga sekali padamu. Kamu sudah bisa membaca kalimat! | Aoede |  |
| `M-P1-1` | Selamat datang di Mutiara Asri! Bapak menjaga keamanan komplek. | Puck |  |
| `M-P1-2` | Di jalan komplek juga banyak motor lewat. Susun langkah aman menyeberang dan bersepeda, ya. | Puck |  |
| `M-P1-win` | Tepat! Hati-hati di jalan, ya. | Puck |  |
| `M-P2-1` | Sayur, sayur! Ibu keliling komplek setiap pagi. | Aoede |  |
| `M-P3-1` | Halo! Bapak ketua RT di komplek ini. | Puck |  |
| `M-P3-2` | Warga yang baik tahu tentang Pancasila dan provinsi di Indonesia. Ayo jawab kuisnya! | Puck |  |
| `M-P3-win` | Hebat! Kamu warga cilik yang cerdas. | Puck |  |
| `M-P4-1` | Sore-sore enaknya main di lapangan. Ayo ikut lomba tarik tambang! | Puck |  |
| `M-P5-1` | Halo, Nak! Ini sawah Bapak di belakang komplek. | Puck |  |
| `M-P5-2` | Susun langkah-langkah menanam padi dari yang pertama sampai terakhir, ya. | Puck |  |

### Taman Huruf: petunjuk dan pujian

Gaya: **Guru TK** (`tk`)

| ID | Teks | Suara | |
|---|---|---|---|
| `tk-baca-katanya-lalu-ketuk-gamb` | Baca katanya, lalu ketuk gambar yang cocok. | Sulafat |  |
| `tk-lihat-gambarnya` | Lihat gambarnya. | Sulafat |  |
| `tk-susun-kata-katanya-menjadi-k` | Susun kata-katanya menjadi kalimat, mulai dari kata pertama. | Sulafat |  |
| `tk-ayo-susun-kalimat-berikutnya` | Ayo susun kalimat berikutnya! | Sulafat |  |
| `tk-ketuk-tulisan-yang-bunyinya` | Ketuk tulisan yang bunyinya | Sulafat |  |
| `tk-kamu-menemukan-semua-balon-h` | Kamu menemukan semua balon huruf! | Sulafat |  |
| `tk-ada-balon-huruf-tersembunyi-` | Ada balon huruf tersembunyi di sini! | Sulafat |  |
| `tk-kumpulkan-semuanya-lalu-susu` | Kumpulkan semuanya, lalu susun menjadi kata. | Sulafat |  |
| `tk-hebat-kamu-sudah-menyelesaik` | Hebat! Kamu sudah menyelesaikan semua pos di Taman Huruf. Kamu pintar membaca! | Sulafat |  |
| `tk-huruf-besar-dan-kecil` | Huruf besar dan kecil | Sulafat |  |
| `tk-huruf-besar-saja` | Huruf besar saja | Sulafat |  |
| `tk-huruf-kecil-saja` | Huruf kecil saja | Sulafat |  |
| `puji-coba-lagi-yuk` | Coba lagi, yuk! | Sulafat |  |
| `puji-hampir` | Hampir! | Sulafat |  |
| `puji-coba-lagi-ya` | Coba lagi, ya. | Sulafat |  |
| `puji-belum-ayo-coba-yang-lain` | Belum, ayo coba yang lain. | Sulafat |  |
| `puji-pintar` | Pintar! | Sulafat |  |
| `puji-hebat` | Hebat! | Sulafat |  |
| `puji-betul` | Betul! | Sulafat |  |
| `puji-keren` | Keren! | Sulafat |  |
| `puji-bagus-sekali` | Bagus sekali! | Sulafat |  |
| `tk-masih-1` | Masih ada 1 balon lagi. | Sulafat |  |
| `tk-masih-2` | Masih ada 2 balon lagi. | Sulafat |  |
| `tk-masih-3` | Masih ada 3 balon lagi. | Sulafat |  |
| `tk-masih-4` | Masih ada 4 balon lagi. | Sulafat |  |
| `tk-masih-5` | Masih ada 5 balon lagi. | Sulafat |  |

### Taman Huruf: nama huruf

Gaya: **Huruf & suku kata** (`huruf`)

| ID | Teks | Suara | |
|---|---|---|---|
| `huruf-a` | Huruf a! | Sulafat |  |
| `huruf-b` | Huruf be! | Sulafat |  |
| `huruf-c` | Huruf ce! | Sulafat |  |
| `huruf-d` | Huruf de! | Sulafat |  |
| `huruf-e` | Huruf e! | Sulafat |  |
| `huruf-f` | Huruf ef! | Sulafat |  |
| `huruf-g` | Huruf ge! | Sulafat |  |
| `huruf-h` | Huruf ha! | Sulafat |  |
| `huruf-i` | Huruf i! | Sulafat |  |
| `huruf-j` | Huruf je! | Sulafat |  |
| `huruf-k` | Huruf ka! | Sulafat |  |
| `huruf-l` | Huruf el! | Sulafat |  |
| `huruf-m` | Huruf em! | Sulafat |  |
| `huruf-n` | Huruf en! | Sulafat |  |
| `huruf-o` | Huruf o! | Sulafat |  |
| `huruf-p` | Huruf pe! | Sulafat |  |
| `huruf-q` | Huruf ki! | Sulafat |  |
| `huruf-r` | Huruf er! | Sulafat |  |
| `huruf-s` | Huruf es! | Sulafat |  |
| `huruf-t` | Huruf te! | Sulafat |  |
| `huruf-u` | Huruf u! | Sulafat |  |
| `huruf-v` | Huruf ve! | Sulafat |  |
| `huruf-w` | Huruf we! | Sulafat |  |
| `huruf-x` | Huruf eks! | Sulafat |  |
| `huruf-y` | Huruf ye! | Sulafat |  |
| `huruf-z` | Huruf zet! | Sulafat |  |
| `nama-a` | a | Sulafat |  |
| `nama-b` | be | Sulafat |  |
| `nama-c` | ce | Sulafat |  |
| `nama-d` | de | Sulafat |  |
| `nama-e` | e | Sulafat |  |
| `nama-f` | ef | Sulafat |  |
| `nama-g` | ge | Sulafat |  |
| `nama-h` | ha | Sulafat |  |
| `nama-i` | i | Sulafat |  |
| `nama-j` | je | Sulafat |  |
| `nama-k` | ka | Sulafat |  |
| `nama-l` | el | Sulafat |  |
| `nama-m` | em | Sulafat |  |
| `nama-n` | en | Sulafat |  |
| `nama-o` | o | Sulafat |  |
| `nama-p` | pe | Sulafat |  |
| `nama-q` | ki | Sulafat |  |
| `nama-r` | er | Sulafat |  |
| `nama-s` | es | Sulafat |  |
| `nama-t` | te | Sulafat |  |
| `nama-u` | u | Sulafat |  |
| `nama-v` | ve | Sulafat |  |
| `nama-w` | we | Sulafat |  |
| `nama-x` | eks | Sulafat |  |
| `nama-y` | ye | Sulafat |  |
| `nama-z` | zet | Sulafat |  |
| `pasang-a-besar` | Ini huruf a besar. | Sulafat |  |
| `tanya-a-kecil` | Mana huruf a kecil? | Sulafat |  |
| `pasang-a-kecil` | Ini huruf a kecil. | Sulafat |  |
| `tanya-a-besar` | Mana huruf a besar? | Sulafat |  |
| `pasang-b-besar` | Ini huruf be besar. | Sulafat |  |
| `tanya-b-kecil` | Mana huruf be kecil? | Sulafat |  |
| `pasang-b-kecil` | Ini huruf be kecil. | Sulafat |  |
| `tanya-b-besar` | Mana huruf be besar? | Sulafat |  |
| `pasang-c-besar` | Ini huruf ce besar. | Sulafat |  |
| `tanya-c-kecil` | Mana huruf ce kecil? | Sulafat |  |
| `pasang-c-kecil` | Ini huruf ce kecil. | Sulafat |  |
| `tanya-c-besar` | Mana huruf ce besar? | Sulafat |  |
| `pasang-d-besar` | Ini huruf de besar. | Sulafat |  |
| `tanya-d-kecil` | Mana huruf de kecil? | Sulafat |  |
| `pasang-d-kecil` | Ini huruf de kecil. | Sulafat |  |
| `tanya-d-besar` | Mana huruf de besar? | Sulafat |  |
| `pasang-e-besar` | Ini huruf e besar. | Sulafat |  |
| `tanya-e-kecil` | Mana huruf e kecil? | Sulafat |  |
| `pasang-e-kecil` | Ini huruf e kecil. | Sulafat |  |
| `tanya-e-besar` | Mana huruf e besar? | Sulafat |  |
| `pasang-f-besar` | Ini huruf ef besar. | Sulafat |  |
| `tanya-f-kecil` | Mana huruf ef kecil? | Sulafat |  |
| `pasang-f-kecil` | Ini huruf ef kecil. | Sulafat |  |
| `tanya-f-besar` | Mana huruf ef besar? | Sulafat |  |
| `pasang-g-besar` | Ini huruf ge besar. | Sulafat |  |
| `tanya-g-kecil` | Mana huruf ge kecil? | Sulafat |  |
| `pasang-g-kecil` | Ini huruf ge kecil. | Sulafat |  |
| `tanya-g-besar` | Mana huruf ge besar? | Sulafat |  |
| `pasang-h-besar` | Ini huruf ha besar. | Sulafat |  |
| `tanya-h-kecil` | Mana huruf ha kecil? | Sulafat |  |
| `pasang-h-kecil` | Ini huruf ha kecil. | Sulafat |  |
| `tanya-h-besar` | Mana huruf ha besar? | Sulafat |  |
| `pasang-i-besar` | Ini huruf i besar. | Sulafat |  |
| `tanya-i-kecil` | Mana huruf i kecil? | Sulafat |  |
| `pasang-i-kecil` | Ini huruf i kecil. | Sulafat |  |
| `tanya-i-besar` | Mana huruf i besar? | Sulafat |  |
| `pasang-j-besar` | Ini huruf je besar. | Sulafat |  |
| `tanya-j-kecil` | Mana huruf je kecil? | Sulafat |  |
| `pasang-j-kecil` | Ini huruf je kecil. | Sulafat |  |
| `tanya-j-besar` | Mana huruf je besar? | Sulafat |  |
| `pasang-k-besar` | Ini huruf ka besar. | Sulafat |  |
| `tanya-k-kecil` | Mana huruf ka kecil? | Sulafat |  |
| `pasang-k-kecil` | Ini huruf ka kecil. | Sulafat |  |
| `tanya-k-besar` | Mana huruf ka besar? | Sulafat |  |
| `pasang-l-besar` | Ini huruf el besar. | Sulafat |  |
| `tanya-l-kecil` | Mana huruf el kecil? | Sulafat |  |
| `pasang-l-kecil` | Ini huruf el kecil. | Sulafat |  |
| `tanya-l-besar` | Mana huruf el besar? | Sulafat |  |
| `pasang-m-besar` | Ini huruf em besar. | Sulafat |  |
| `tanya-m-kecil` | Mana huruf em kecil? | Sulafat |  |
| `pasang-m-kecil` | Ini huruf em kecil. | Sulafat |  |
| `tanya-m-besar` | Mana huruf em besar? | Sulafat |  |
| `pasang-n-besar` | Ini huruf en besar. | Sulafat |  |
| `tanya-n-kecil` | Mana huruf en kecil? | Sulafat |  |
| `pasang-n-kecil` | Ini huruf en kecil. | Sulafat |  |
| `tanya-n-besar` | Mana huruf en besar? | Sulafat |  |
| `pasang-o-besar` | Ini huruf o besar. | Sulafat |  |
| `tanya-o-kecil` | Mana huruf o kecil? | Sulafat |  |
| `pasang-o-kecil` | Ini huruf o kecil. | Sulafat |  |
| `tanya-o-besar` | Mana huruf o besar? | Sulafat |  |
| `pasang-p-besar` | Ini huruf pe besar. | Sulafat |  |
| `tanya-p-kecil` | Mana huruf pe kecil? | Sulafat |  |
| `pasang-p-kecil` | Ini huruf pe kecil. | Sulafat |  |
| `tanya-p-besar` | Mana huruf pe besar? | Sulafat |  |
| `pasang-r-besar` | Ini huruf er besar. | Sulafat |  |
| `tanya-r-kecil` | Mana huruf er kecil? | Sulafat |  |
| `pasang-r-kecil` | Ini huruf er kecil. | Sulafat |  |
| `tanya-r-besar` | Mana huruf er besar? | Sulafat |  |
| `pasang-s-besar` | Ini huruf es besar. | Sulafat |  |
| `tanya-s-kecil` | Mana huruf es kecil? | Sulafat |  |
| `pasang-s-kecil` | Ini huruf es kecil. | Sulafat |  |
| `tanya-s-besar` | Mana huruf es besar? | Sulafat |  |
| `pasang-t-besar` | Ini huruf te besar. | Sulafat |  |
| `tanya-t-kecil` | Mana huruf te kecil? | Sulafat |  |
| `pasang-t-kecil` | Ini huruf te kecil. | Sulafat |  |
| `tanya-t-besar` | Mana huruf te besar? | Sulafat |  |
| `pasang-u-besar` | Ini huruf u besar. | Sulafat |  |
| `tanya-u-kecil` | Mana huruf u kecil? | Sulafat |  |
| `pasang-u-kecil` | Ini huruf u kecil. | Sulafat |  |
| `tanya-u-besar` | Mana huruf u besar? | Sulafat |  |
| `pasang-w-besar` | Ini huruf we besar. | Sulafat |  |
| `tanya-w-kecil` | Mana huruf we kecil? | Sulafat |  |
| `pasang-w-kecil` | Ini huruf we kecil. | Sulafat |  |
| `tanya-w-besar` | Mana huruf we besar? | Sulafat |  |
| `pasang-y-besar` | Ini huruf ye besar. | Sulafat |  |
| `tanya-y-kecil` | Mana huruf ye kecil? | Sulafat |  |
| `pasang-y-kecil` | Ini huruf ye kecil. | Sulafat |  |
| `tanya-y-besar` | Mana huruf ye besar? | Sulafat |  |
| `pasang-z-besar` | Ini huruf zet besar. | Sulafat |  |
| `tanya-z-kecil` | Mana huruf zet kecil? | Sulafat |  |
| `pasang-z-kecil` | Ini huruf zet kecil. | Sulafat |  |
| `tanya-z-besar` | Mana huruf zet besar? | Sulafat |  |

### Taman Huruf: suku kata (tulis huruf kecil, baca sebagai satu bunyi)

Gaya: **Huruf & suku kata** (`huruf`)

| ID | Teks | Suara | |
|---|---|---|---|
| `suku-ba` | ba | Sulafat |  |
| `suku-bi` | bi | Sulafat |  |
| `suku-bu` | bu | Sulafat |  |
| `suku-bo` | bo | Sulafat |  |
| `suku-ku` | ku | Sulafat |  |
| `suku-ke` | ke | Sulafat |  |
| `suku-ko` | ko | Sulafat |  |
| `suku-ma` | ma | Sulafat |  |
| `suku-mi` | mi | Sulafat |  |
| `suku-mu` | mu | Sulafat |  |
| `suku-me` | me | Sulafat |  |
| `suku-mo` | mo | Sulafat |  |
| `suku-sa` | sa | Sulafat |  |
| `suku-si` | si | Sulafat |  |
| `suku-su` | su | Sulafat |  |
| `suku-se` | se | Sulafat |  |
| `suku-so` | so | Sulafat |  |
| `suku-pa` | pa | Sulafat |  |
| `suku-pi` | pi | Sulafat |  |
| `suku-pu` | pu | Sulafat |  |
| `suku-po` | po | Sulafat |  |
| `suku-ta` | ta | Sulafat |  |
| `suku-ti` | ti | Sulafat |  |
| `suku-tu` | tu | Sulafat |  |
| `suku-to` | to | Sulafat |  |
| `suku-da` | da | Sulafat |  |
| `suku-di` | di | Sulafat |  |
| `suku-du` | du | Sulafat |  |
| `suku-do` | do | Sulafat |  |
| `suku-la` | la | Sulafat |  |
| `suku-li` | li | Sulafat |  |
| `suku-lu` | lu | Sulafat |  |
| `suku-le` | le | Sulafat |  |
| `suku-lo` | lo | Sulafat |  |
| `suku-ra` | ra | Sulafat |  |
| `suku-ri` | ri | Sulafat |  |
| `suku-ru` | ru | Sulafat |  |
| `suku-re` | re | Sulafat |  |
| `suku-ro` | ro | Sulafat |  |
| `suku-na` | na | Sulafat |  |
| `suku-ni` | ni | Sulafat |  |
| `suku-nu` | nu | Sulafat |  |
| `suku-ne` | ne | Sulafat |  |
| `suku-no` | no | Sulafat |  |
| `suku-gi` | gi | Sulafat |  |
| `suku-ju` | ju | Sulafat |  |
| `suku-kan` | kan | Sulafat |  |
| `suku-lan` | lan | Sulafat |  |
| `suku-pal` | pal | Sulafat |  |
| `suku-bil` | bil | Sulafat |  |
| `suku-pel` | pel | Sulafat |  |
| `suku-ruk` | ruk | Sulafat |  |
| `suku-lur` | lur | Sulafat |  |
| `suku-ga` | ga | Sulafat |  |
| `suku-jah` | jah | Sulafat |  |
| `suku-hu` | hu | Sulafat |  |
| `suku-jan` | jan | Sulafat |  |
| `suku-mat` | mat | Sulafat |  |
| `suku-nas` | nas | Sulafat |  |
| `suku-mut` | mut | Sulafat |  |
| `suku-tak` | tak | Sulafat |  |
| `suku-lin` | lin | Sulafat |  |
| `suku-ci` | ci | Sulafat |  |
| `suku-wat` | wat | Sulafat |  |

### Taman Huruf: kata dan kalimat

Gaya: **Huruf & suku kata** (`huruf`)

| ID | Teks | Suara | |
|---|---|---|---|
| `kata-bola` | bola | Sulafat |  |
| `gambar-bola` | Ini gambar bola. | Sulafat |  |
| `kata-buku` | buku | Sulafat |  |
| `gambar-buku` | Ini gambar buku. | Sulafat |  |
| `kata-sapi` | sapi | Sulafat |  |
| `gambar-sapi` | Ini gambar sapi. | Sulafat |  |
| `kata-roti` | roti | Sulafat |  |
| `gambar-roti` | Ini gambar roti. | Sulafat |  |
| `kata-topi` | topi | Sulafat |  |
| `gambar-topi` | Ini gambar topi. | Sulafat |  |
| `kata-kuda` | kuda | Sulafat |  |
| `gambar-kuda` | Ini gambar kuda. | Sulafat |  |
| `kata-susu` | susu | Sulafat |  |
| `gambar-susu` | Ini gambar susu. | Sulafat |  |
| `kata-gigi` | gigi | Sulafat |  |
| `gambar-gigi` | Ini gambar gigi. | Sulafat |  |
| `kata-rusa` | rusa | Sulafat |  |
| `gambar-rusa` | Ini gambar rusa. | Sulafat |  |
| `kata-kopi` | kopi | Sulafat |  |
| `gambar-kopi` | Ini gambar kopi. | Sulafat |  |
| `kata-sapu` | sapu | Sulafat |  |
| `gambar-sapu` | Ini gambar sapu. | Sulafat |  |
| `kata-baju` | baju | Sulafat |  |
| `gambar-baju` | Ini gambar baju. | Sulafat |  |
| `kata-dadu` | dadu | Sulafat |  |
| `gambar-dadu` | Ini gambar dadu. | Sulafat |  |
| `kata-keju` | keju | Sulafat |  |
| `gambar-keju` | Ini gambar keju. | Sulafat |  |
| `kata-ikan` | ikan | Sulafat |  |
| `gambar-ikan` | Ini gambar ikan. | Sulafat |  |
| `kata-bulan` | bulan | Sulafat |  |
| `gambar-bulan` | Ini gambar bulan. | Sulafat |  |
| `kata-kapal` | kapal | Sulafat |  |
| `gambar-kapal` | Ini gambar kapal. | Sulafat |  |
| `kata-mobil` | mobil | Sulafat |  |
| `gambar-mobil` | Ini gambar mobil. | Sulafat |  |
| `kata-apel` | apel | Sulafat |  |
| `gambar-apel` | Ini gambar apel. | Sulafat |  |
| `kata-jeruk` | jeruk | Sulafat |  |
| `gambar-jeruk` | Ini gambar jeruk. | Sulafat |  |
| `kata-telur` | telur | Sulafat |  |
| `gambar-telur` | Ini gambar telur. | Sulafat |  |
| `kata-gajah` | gajah | Sulafat |  |
| `gambar-gajah` | Ini gambar gajah. | Sulafat |  |
| `kata-hujan` | hujan | Sulafat |  |
| `gambar-hujan` | Ini gambar hujan. | Sulafat |  |
| `kata-tomat` | tomat | Sulafat |  |
| `gambar-tomat` | Ini gambar tomat. | Sulafat |  |
| `kata-nanas` | nanas | Sulafat |  |
| `gambar-nanas` | Ini gambar nanas. | Sulafat |  |
| `kata-semut` | semut | Sulafat |  |
| `gambar-semut` | Ini gambar semut. | Sulafat |  |
| `kata-kotak` | kotak | Sulafat |  |
| `gambar-kotak` | Ini gambar kotak. | Sulafat |  |
| `kata-sepatu` | sepatu | Sulafat |  |
| `gambar-sepatu` | Ini gambar sepatu. | Sulafat |  |
| `kata-kelinci` | kelinci | Sulafat |  |
| `gambar-kelinci` | Ini gambar kelinci. | Sulafat |  |
| `kata-sepeda` | sepeda | Sulafat |  |
| `gambar-sepeda` | Ini gambar sepeda. | Sulafat |  |
| `kata-kereta` | kereta | Sulafat |  |
| `gambar-kereta` | Ini gambar kereta. | Sulafat |  |
| `kata-kelapa` | kelapa | Sulafat |  |
| `gambar-kelapa` | Ini gambar kelapa. | Sulafat |  |
| `kata-pesawat` | pesawat | Sulafat |  |
| `gambar-pesawat` | Ini gambar pesawat. | Sulafat |  |
| `kata-boneka` | boneka | Sulafat |  |
| `gambar-boneka` | Ini gambar boneka. | Sulafat |  |
| `kata-bus` | bus | Sulafat |  |
| `gambar-bus` | Ini gambar bus. | Sulafat |  |
| `kata-sayur` | sayur | Sulafat |  |
| `gambar-sayur` | Ini gambar sayur. | Sulafat |  |
| `kata-tenda` | tenda | Sulafat |  |
| `gambar-tenda` | Ini gambar tenda. | Sulafat |  |
| `kata-raja` | raja | Sulafat |  |
| `gambar-raja` | Ini gambar raja. | Sulafat |  |
| `susun-bola` | Ayo susun kata bola! | Sulafat |  |
| `susun-buku` | Ayo susun kata buku! | Sulafat |  |
| `susun-sapi` | Ayo susun kata sapi! | Sulafat |  |
| `susun-roti` | Ayo susun kata roti! | Sulafat |  |
| `susun-topi` | Ayo susun kata topi! | Sulafat |  |
| `susun-kuda` | Ayo susun kata kuda! | Sulafat |  |
| `susun-susu` | Ayo susun kata susu! | Sulafat |  |
| `susun-gigi` | Ayo susun kata gigi! | Sulafat |  |
| `susun-rusa` | Ayo susun kata rusa! | Sulafat |  |
| `susun-kopi` | Ayo susun kata kopi! | Sulafat |  |
| `susun-sapu` | Ayo susun kata sapu! | Sulafat |  |
| `susun-baju` | Ayo susun kata baju! | Sulafat |  |
| `susun-dadu` | Ayo susun kata dadu! | Sulafat |  |
| `susun-keju` | Ayo susun kata keju! | Sulafat |  |
| `susun-ikan` | Ayo susun kata ikan! | Sulafat |  |
| `susun-bulan` | Ayo susun kata bulan! | Sulafat |  |
| `susun-kapal` | Ayo susun kata kapal! | Sulafat |  |
| `susun-mobil` | Ayo susun kata mobil! | Sulafat |  |
| `susun-apel` | Ayo susun kata apel! | Sulafat |  |
| `susun-jeruk` | Ayo susun kata jeruk! | Sulafat |  |
| `susun-telur` | Ayo susun kata telur! | Sulafat |  |
| `susun-gajah` | Ayo susun kata gajah! | Sulafat |  |
| `susun-hujan` | Ayo susun kata hujan! | Sulafat |  |
| `susun-tomat` | Ayo susun kata tomat! | Sulafat |  |
| `susun-nanas` | Ayo susun kata nanas! | Sulafat |  |
| `susun-semut` | Ayo susun kata semut! | Sulafat |  |
| `susun-kotak` | Ayo susun kata kotak! | Sulafat |  |
| `susun-sepatu` | Ayo susun kata sepatu! | Sulafat |  |
| `susun-kelinci` | Ayo susun kata kelinci! | Sulafat |  |
| `susun-sepeda` | Ayo susun kata sepeda! | Sulafat |  |
| `susun-kereta` | Ayo susun kata kereta! | Sulafat |  |
| `susun-kelapa` | Ayo susun kata kelapa! | Sulafat |  |
| `susun-pesawat` | Ayo susun kata pesawat! | Sulafat |  |
| `susun-boneka` | Ayo susun kata boneka! | Sulafat |  |
| `susun-bus` | Ayo susun kata bus! | Sulafat |  |
| `susun-sayur` | Ayo susun kata sayur! | Sulafat |  |
| `susun-tenda` | Ayo susun kata tenda! | Sulafat |  |
| `susun-raja` | Ayo susun kata raja! | Sulafat |  |
| `hurufnya-sapi` | Susun hurufnya menjadi kata sapi. | Sulafat |  |
| `hurufnya-rusa` | Susun hurufnya menjadi kata rusa. | Sulafat |  |
| `hurufnya-ikan` | Susun hurufnya menjadi kata ikan. | Sulafat |  |
| `hurufnya-bola` | Susun hurufnya menjadi kata bola. | Sulafat |  |
| `hurufnya-bus` | Susun hurufnya menjadi kata bus. | Sulafat |  |
| `hurufnya-kereta` | Susun hurufnya menjadi kata kereta. | Sulafat |  |
| `hurufnya-sayur` | Susun hurufnya menjadi kata sayur. | Sulafat |  |
| `hurufnya-gajah` | Susun hurufnya menjadi kata gajah. | Sulafat |  |
| `hurufnya-tenda` | Susun hurufnya menjadi kata tenda. | Sulafat |  |
| `hurufnya-raja` | Susun hurufnya menjadi kata raja. | Sulafat |  |
| `kalimat-1` | ini bola. | Sulafat |  |
| `kata-ini` | ini | Sulafat |  |
| `kalimat-2` | aku minum susu. | Sulafat |  |
| `kata-aku` | aku | Sulafat |  |
| `kata-minum` | minum | Sulafat |  |
| `kalimat-3` | kio main bola. | Sulafat |  |
| `kata-kio` | kio | Sulafat |  |
| `kata-main` | main | Sulafat |  |
| `kalimat-4` | papap baca buku. | Sulafat |  |
| `kata-papap` | papap | Sulafat |  |
| `kata-baca` | baca | Sulafat |  |
| `kalimat-5` | kaka el naik sepeda. | Sulafat |  |
| `kata-kaka` | kaka | Sulafat |  |
| `kata-naik` | naik | Sulafat |  |

