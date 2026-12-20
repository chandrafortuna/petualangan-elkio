# Suara via AI Studio + Claude di browser

Semua kalimat dibagi menjadi **61 batch** (B01 sampai B61), masing-masing paling banyak 20 kalimat dengan satu gaya suara.
Urutannya sudah sesuai prioritas: batch awal berisi pembuka level, dialog tokoh, dan Taman Huruf.

## Cara pakai (untuk Papap)

1. Buka Google AI Studio di Chrome yang sudah login, lalu buka Claude di browser.
2. Salin **seluruh blok "Perintah untuk Claude di browser"** di bawah, ganti `B01-B03` dengan batch yang mau dikerjakan, lalu tempel ke Claude.
   Mulai dengan **B01 saja** sebagai uji coba.
3. Setelah selesai, kumpulkan semua file WAV hasil unduhan batch itu ke satu folder, **zip foldernya** (jangan diganti nama, jangan dibuka atau disimpan ulang, supaya urutan waktu unduhnya tidak berubah), lalu kirim ke sini bersama:
   - kode batch yang dikerjakan, dan
   - catatan dari Claude browser (baris yang gagal atau dilewati).
4. Saya cocokkan file dengan kode kalimatnya berdasarkan urutan unduh, lalu cek durasinya. Kalau ada yang terlewat atau dobel, saya beri tahu barisnya.

Tips: kerjakan 2 sampai 3 batch sekali jalan. Satu folder unduhan per kiriman, jangan dicampur dengan file WAV lain.

## Perintah untuk Claude di browser

````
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
````

## Teks gaya

**narator**
```
Bacakan dalam bahasa Indonesia baku dengan logat Indonesia yang netral, seperti kakak pendongeng yang ramah untuk anak SD. Suara hangat, ceria, dan tersenyum, tapi tidak berlebihan dan tidak seperti iklan. Tempo sedikit lebih lambat dari percakapan biasa, artikulasi jelas di setiap kata. Beri jeda singkat di setiap koma dan jeda lebih panjang di setiap titik. Kalimat seruan diucapkan dengan semangat yang mengajak. Jangan terdengar seperti robot atau pembaca berita.
```

**tokoh**
```
Sama seperti gaya narator, tapi diucapkan sebagai tokoh yang sedang menyapa anak secara langsung: lebih akrab, seperti mengobrol, sedikit lebih ekspresif. Kalimat penutup misi diucapkan dengan bangga dan gembira.
```

**tk**
```
Ucapkan seperti guru TK yang sabar dan manis, sedang mengajari anak membaca. Pelan, jelas, lembut, dan menyemangati. Kata "coba lagi" diucapkan dengan nada lembut, sama sekali tidak kecewa. Pujian diucapkan dengan gembira.
```

**huruf**
```
Ucapkan seperti guru TK yang mengajari membaca. Sangat pelan dan sangat jelas. Ucapkan suku kata atau kata sebagai satu bunyi utuh, jangan dieja per huruf. Contoh: "bu" dibaca [bu], bukan "be-u". Nama huruf dibaca seperti tertulis, misalnya "be", "ce", "ef". Jangan menambahkan kata lain.
```

**instruksi**
```
Bacakan seperti kakak pembina yang memberi petunjuk permainan dengan semangat. Singkat, jelas, dan bersemangat, dengan sedikit penekanan pada kata kerja seperti "ketuk", "susun", "pilih".
```

**soal**
```
Bacakan seperti guru SD yang sedang bertanya dengan sabar di kelas. Tekankan kata kunci dalam pertanyaan, lalu akhiri dengan nada bertanya yang mengajak anak berpikir. Tempo sedang, jelas, tidak terburu-buru.
```

## Ringkasan batch

| Batch | Gaya | Prioritas | Jumlah | Status |
|---|---|---|---|---|
| B01 | narator | P1 | 10 | belum |
| B02 | tokoh | P1 | 20 | belum |
| B03 | tokoh | P1 | 20 | belum |
| B04 | tokoh | P1 | 20 | belum |
| B05 | tokoh | P1 | 20 | belum |
| B06 | tokoh | P1 | 20 | belum |
| B07 | tokoh | P1 | 20 | belum |
| B08 | tokoh | P1 | 20 | belum |
| B09 | tokoh | P1 | 9 | belum |
| B10 | tokoh | P1 | 15 | belum |
| B11 | tk | P1 | 20 | belum |
| B12 | tk | P1 | 6 | belum |
| B13 | huruf | P1 | 20 | belum |
| B14 | huruf | P1 | 20 | belum |
| B15 | huruf | P1 | 20 | belum |
| B16 | huruf | P1 | 20 | belum |
| B17 | huruf | P1 | 20 | belum |
| B18 | huruf | P1 | 20 | belum |
| B19 | huruf | P1 | 20 | belum |
| B20 | huruf | P1 | 4 | belum |
| B21 | huruf | P1 | 20 | belum |
| B22 | huruf | P1 | 20 | belum |
| B23 | huruf | P1 | 20 | belum |
| B24 | huruf | P1 | 4 | belum |
| B25 | huruf | P1 | 20 | belum |
| B26 | huruf | P1 | 20 | belum |
| B27 | huruf | P1 | 20 | belum |
| B28 | huruf | P1 | 20 | belum |
| B29 | huruf | P1 | 20 | belum |
| B30 | huruf | P1 | 20 | belum |
| B31 | huruf | P1 | 18 | belum |
| B32 | narator | P2 | 20 | belum |
| B33 | narator | P2 | 20 | belum |
| B34 | narator | P2 | 7 | belum |
| B35 | instruksi | P2 | 20 | belum |
| B36 | instruksi | P2 | 20 | belum |
| B37 | instruksi | P2 | 3 | belum |
| B38 | soal | P3 | 20 | belum |
| B39 | soal | P3 | 16 | belum |
| B40 | soal | P3 | 20 | belum |
| B41 | soal | P3 | 11 | belum |
| B42 | soal | P3 | 20 | belum |
| B43 | soal | P3 | 1 | belum |
| B44 | soal | P3 | 17 | belum |
| B45 | soal | P3 | 18 | belum |
| B46 | soal | P3 | 18 | belum |
| B47 | soal | P3 | 15 | belum |
| B48 | soal | P3 | 18 | belum |
| B49 | soal | P3 | 16 | belum |
| B50 | soal | P3 | 18 | belum |
| B51 | soal | P3 | 16 | belum |
| B52 | soal | P3 | 18 | belum |
| B53 | soal | P3 | 18 | belum |
| B54 | soal | P3 | 18 | belum |
| B55 | soal | P3 | 18 | belum |
| B56 | soal | P3 | 18 | belum |
| B57 | soal | P3 | 18 | belum |
| B58 | soal | P3 | 18 | belum |
| B59 | soal | P3 | 20 | belum |
| B60 | soal | P3 | 20 | belum |
| B61 | soal | P3 | 2 | belum |

## Daftar kalimat per batch

### B01 (gaya: narator)

1. Hutannya rimbun dan sejuk! Ada lima pos di hutan ini. Hati-hati, sungainya hanya bisa diseberangi lewat jembatan.  
   <sub>intro-L2</sub>
2. Angin pantai sepoi-sepoi! Temui nelayan, pemandu, kakak pramuka, penyelam dan penjual ikan di sepanjang pantai.  
   <sub>intro-L3</sub>
3. Dirgahayu Republik Indonesia! Ikuti lima lomba dan kuis seru di lapangan. Setelah semuanya selesai, kita ikut upacara!  
   <sub>intro-L4</sub>
4. Selamat datang di Kota Kembang! Banyak mobil di jalan, jadi menyeberanglah di zebra cross. Ada lima pos menantimu.  
   <sub>intro-L5</sub>
5. Tut tut! Ini Stasiun Kota Baru. Tunggu kereta di belakang garis kuning, ya. Ada lima pos di stasiun ini.  
   <sub>intro-L6</sub>
6. Ramai sekali Pasar Rakyat hari ini! Ada lima pedagang yang butuh bantuanmu.  
   <sub>intro-L7</sub>
7. Selamat datang di Kebun Binatang Nusantara! Kamu boleh memberi makan gajah, jerapah, kambing dan kelinci. Ada lima pos di sini.  
   <sub>intro-L8</sub>
8. Udara pegunungan sejuk sekali! Selamat datang di bumi perkemahan dan kebun teh. Ada lima pos menantimu.  
   <sub>intro-L9</sub>
9. Inilah level terakhir: kompleks candi peninggalan nenek moyang kita! Selesaikan lima pos untuk menjadi Penjelajah Nusantara.  
   <sub>intro-L10</sub>
10. Selamat datang di Taman Huruf! Di sini kita belajar membaca sambil bermain. Datangi lima teman yang membawa bendera, ya!  
   <sub>intro-taman</sub>

### B02 (gaya: tokoh)

1. Halo, anak pintar! Panen tahun ini melimpah sekali.  
   <sub>L1-P1-1</sub>
2. Bantu Bapak menghitung hasil panen, ya. Jawab dengan teliti!  
   <sub>L1-P1-2</sub>
3. Wah, hitunganmu tepat semua. Terima kasih, Nak!  
   <sub>L1-P1-win</sub>
4. Selamat datang di sekolah kami!  
   <sub>L1-P2-1</sub>
5. Huruf-huruf ini tercampur aduk. Ayo susun menjadi kata atau kalimat yang benar!  
   <sub>L1-P2-2</sub>
6. Hebat! Kamu pandai berbahasa Indonesia.  
   <sub>L1-P2-win</sub>
7. Kakek punya gambar rumah adat, tapi potongannya teracak.  
   <sub>L1-P3-1</sub>
8. Geser potongan gambarnya sampai lengkap, lalu tebak asal rumah adat itu.  
   <sub>L1-P3-2</sub>
9. Bagus sekali! Kita harus bangga pada budaya Indonesia.  
   <sub>L1-P3-win</sub>
10. Halo! Aku mengurus sapi, kambing, dan ayam di desa ini.  
   <sub>L1-P4-1</sub>
11. Seberapa banyak yang kamu tahu tentang hewan ternak dan sawah?  
   <sub>L1-P4-2</sub>
12. Pintar! Kamu cocok jadi peternak cilik.  
   <sub>L1-P4-win</sub>
13. Nak, Ibu sedang mengajari cara menanam padi.  
   <sub>L1-P5-1</sub>
14. Susun langkah-langkahnya dari yang pertama sampai terakhir, ya.  
   <sub>L1-P5-2</sub>
15. Betul semua! Sekarang kamu tahu dari mana nasi berasal.  
   <sub>L1-P5-win</sub>
16. Halo, penjelajah cilik! Aku penjaga hutan ini.  
   <sub>L2-P1-1</sub>
17. Di hutan banyak hewan dan tumbuhan. Seberapa banyak yang kamu tahu?  
   <sub>L2-P1-2</sub>
18. Luar biasa! Kamu pantas jadi ranger cilik.  
   <sub>L2-P1-win</sub>
19. Ada sungai kecil di belakang Bapak. Batu-batunya licin!  
   <sub>L2-P2-1</sub>
20. Setiap batu punya soal hitungan. Jawab benar supaya bisa melompat ke batu berikutnya.  
   <sub>L2-P2-2</sub>

### B03 (gaya: tokoh)

1. Hap! Kamu berhasil menyeberang tanpa basah. Keren!  
   <sub>L2-P2-win</sub>
2. Ada orang yang membuang sampah di labirin hutan. Sedih sekali.  
   <sub>L2-P3-1</sub>
3. Masuk ke labirin, pungut semua sampahnya, lalu cari jalan keluar!  
   <sub>L2-P3-2</sub>
4. Hutan jadi bersih lagi. Terima kasih, pahlawan lingkungan!  
   <sub>L2-P3-win</sub>
5. Aku sedang meneliti makanan satwa hutan.  
   <sub>L2-P4-1</sub>
6. Bantu aku memasangkan setiap hewan dengan makanan kesukaannya.  
   <sub>L2-P4-2</sub>
7. Tepat sekali! Catatan penelitianku jadi lengkap.  
   <sub>L2-P4-win</sub>
8. Hutan adalah rumah bagi banyak makhluk hidup.  
   <sub>L2-P5-1</sub>
9. Jawab kuis tentang cara menjaga lingkungan, ya!  
   <sub>L2-P5-2</sub>
10. Hebat! Kamu sahabat bumi sejati.  
   <sub>L2-P5-win</sub>
11. Bapak menemukan pesan rahasia di dalam botol!  
   <sub>L3-P1-1</sub>
12. Pesannya ditulis dengan kode. Bantu Bapak memecahkannya, ya.  
   <sub>L3-P1-2</sub>
13. Pesannya terbaca! Kamu detektif yang hebat.  
   <sub>L3-P1-win</sub>
14. Selamat datang di Pondok Sejarah Pantai!  
   <sub>L3-P2-1</sub>
15. Cocokkan kartu nama pahlawan dengan jasanya. Ingat-ingat letak kartunya!  
   <sub>L3-P2-2</sub>
16. Kamu kenal para pahlawan kita. Hebat!  
   <sub>L3-P2-win</sub>
17. Salam Pramuka! Siap untuk kuis kebangsaan?  
   <sub>L3-P3-1</sub>
18. Jawab pertanyaan tentang Pancasila dan provinsi di Indonesia.  
   <sub>L3-P3-2</sub>
19. Salam Pramuka! Kamu warga negara yang cerdas.  
   <sub>L3-P3-win</sub>
20. Aku baru saja menyelam di terumbu karang!  
   <sub>L3-P4-1</sub>

### B04 (gaya: tokoh)

1. Di bawah laut ada banyak keajaiban. Coba jawab kuisku!  
   <sub>L3-P4-2</sub>
2. Keren! Kamu tahu banyak tentang laut.  
   <sub>L3-P4-win</sub>
3. Ikan-ikan Ibu melompat dari keranjang!  
   <sub>L3-P5-1</sub>
4. Tangkap ikan yang membawa jawaban benar, ya.  
   <sub>L3-P5-2</sub>
5. Terima kasih! Ikannya kembali semua.  
   <sub>L3-P5-win</sub>
6. Ayo ikut lomba balap karung!  
   <sub>L4-P1-1</sub>
7. Tekan LOMPAT saat penanda berada di warna hijau supaya lompatanmu jauh.  
   <sub>L4-P1-2</sub>
8. Juara! Lompatanmu mantap sekali!  
   <sub>L4-P1-win</sub>
9. Ada dua lomba sekaligus: makan kerupuk dan bawa kelereng!  
   <sub>L4-P2-1</sub>
10. Gigit kerupuknya saat tepat di depan mulut. Lalu jaga kelereng supaya tidak jatuh dari sendok.  
   <sub>L4-P2-2</sub>
11. Wah, cepat dan seimbang. Kamu hebat!  
   <sub>L4-P2-win</sub>
12. Ini lomba puncak: panjat pinang!  
   <sub>L4-P3-1</sub>
13. Setiap jawaban benar tentang kemerdekaan membuatmu naik lebih tinggi. Ambil hadiahnya di puncak!  
   <sub>L4-P3-2</sub>
14. Kamu sampai di puncak! Merdeka!  
   <sub>L4-P3-win</sub>
15. Halo! Aku pelatih paduan suara untuk upacara.  
   <sub>L4-P4-1</sub>
16. Apa kamu hafal lagu nasional dan lambang negara kita?  
   <sub>L4-P4-2</sub>
17. Suaramu pasti merdu. Kamu hafal semuanya!  
   <sub>L4-P4-win</sub>
18. Lomba tarik tambang, ayo bergabung dengan tim kita!  
   <sub>L4-P5-1</sub>
19. Setiap jawaban benar membuat tim kita menarik tali lebih kuat.  
   <sub>L4-P5-2</sub>
20. Tim kita menang! Kompak sekali!  
   <sub>L4-P5-win</sub>

### B05 (gaya: tokoh)

1. Selamat siang! Pak Polisi bertugas menjaga lalu lintas.  
   <sub>L5-P1-1</sub>
2. Ayo kenali arti rambu-rambu di jalan supaya kita selalu aman.  
   <sub>L5-P1-2</sub>
3. Bagus! Kamu pengguna jalan yang tertib.  
   <sub>L5-P1-win</sub>
4. Halo! Aku mengantar surat ke seluruh kota.  
   <sub>L5-P2-1</sub>
5. Di kota ada banyak pekerjaan dan tempat umum. Kamu tahu apa saja?  
   <sub>L5-P2-2</sub>
6. Pintar! Suratmu akan Bapak antar dengan cepat.  
   <sub>L5-P2-win</sub>
7. Menyeberang jalan dan bersepeda ada aturannya, lho.  
   <sub>L5-P3-1</sub>
8. Susun langkah-langkahnya dengan urutan yang benar.  
   <sub>L5-P3-2</sub>
9. Tepat! Selalu ingat langkah-langkah itu, ya.  
   <sub>L5-P3-win</sub>
10. Ssst, ini perpustakaan kota.  
   <sub>L5-P4-1</sub>
11. Jawab kuis Bahasa Indonesia, nanti kamu boleh meminjam buku!  
   <sub>L5-P4-2</sub>
12. Hebat! Kamu pasti rajin membaca.  
   <sub>L5-P4-win</sub>
13. Wah, balon-balon dari toko terbang ke mana-mana!  
   <sub>L5-P5-1</sub>
14. Tangkap balon yang membawa jawaban benar, ya.  
   <sub>L5-P5-2</sub>
15. Terima kasih sudah membantu! Kamu cekatan sekali.  
   <sub>L5-P5-win</sub>
16. Halo, Bapak masinis kereta api!  
   <sub>L6-P1-1</sub>
17. Kereta harus berangkat tepat waktu. Bantu Bapak membaca jam, ya.  
   <sub>L6-P1-2</sub>
18. Tepat waktu! Kereta siap berangkat.  
   <sub>L6-P1-win</sub>
19. Selamat datang di loket tiket!  
   <sub>L6-P2-1</sub>
20. Sebelum membeli tiket, jawab dulu kuis tentang alat transportasi.  
   <sub>L6-P2-2</sub>

### B06 (gaya: tokoh)

1. Ini tiketmu. Selamat jalan!  
   <sub>L6-P2-win</sub>
2. Label koper-koper ini memakai kode rahasia!  
   <sub>L6-P3-1</sub>
3. Bantu Bapak memecahkan kodenya supaya koper tidak tertukar.  
   <sub>L6-P3-2</sub>
4. Semua koper sampai ke pemiliknya. Terima kasih!  
   <sub>L6-P3-win</sub>
5. Naik kereta harus tertib dan antre.  
   <sub>L6-P4-1</sub>
6. Coba susun langkah-langkahnya dengan benar.  
   <sub>L6-P4-2</sub>
7. Penumpang yang tertib membuat perjalanan nyaman!  
   <sub>L6-P4-win</sub>
8. Ibu mau ke kota lain, tapi bingung membaca peta.  
   <sub>L6-P5-1</sub>
9. Bisa bantu Ibu menjawab soal tentang peta dan arah?  
   <sub>L6-P5-2</sub>
10. Terima kasih! Sekarang Ibu tidak akan tersesat.  
   <sub>L6-P5-win</sub>
11. Ayo, Nak, sayurnya segar-segar!  
   <sub>L7-P1-1</sub>
12. Kalau mau belanja, bayar dengan uang pas, ya.  
   <sub>L7-P1-2</sub>
13. Uangnya pas semua. Pembeli yang cerdas!  
   <sub>L7-P1-win</sub>
14. Buah dan sayur membuat tubuh sehat dan kuat!  
   <sub>L7-P2-1</sub>
15. Coba jawab kuis tentang makanan bergizi.  
   <sub>L7-P2-2</sub>
16. Hebat! Jangan lupa makan buah setiap hari, ya.  
   <sub>L7-P2-win</sub>
17. Di pasar, semua barang ditimbang dulu.  
   <sub>L7-P3-1</sub>
18. Bantu Ibu menghitung berat dan ukuran barang, ya.  
   <sub>L7-P3-2</sub>
19. Timbanganmu tepat sekali!  
   <sub>L7-P3-win</sub>
20. Selamat datang di warung masakan nusantara!  
   <sub>L7-P4-1</sub>

### B07 (gaya: tokoh)

1. Tiap daerah punya makanan khas. Pasangkan makanan dengan asalnya!  
   <sub>L7-P4-2</sub>
2. Wah, kamu pecinta kuliner nusantara!  
   <sub>L7-P4-win</sub>
3. Aduh, gerobak jeruk terguling!  
   <sub>L7-P5-1</sub>
4. Tangkap jeruk yang membawa jawaban benar, ya.  
   <sub>L7-P5-2</sub>
5. Jeruknya terselamatkan. Terima kasih!  
   <sub>L7-P5-win</sub>
6. Halo! Aku pawang yang memberi makan satwa di sini.  
   <sub>L8-P1-1</sub>
7. Bantu aku menyiapkan makanan yang tepat untuk setiap hewan.  
   <sub>L8-P1-2</sub>
8. Semua satwa kenyang. Terima kasih!  
   <sub>L8-P1-win</sub>
9. Aku dokter hewan di kebun binatang ini.  
   <sub>L8-P2-1</sub>
10. Untuk merawat hewan, kita harus mengenal mereka. Ayo jawab kuisku!  
   <sub>L8-P2-2</sub>
11. Kamu cocok jadi dokter hewan!  
   <sub>L8-P2-win</sub>
12. Hewan tumbuh melalui beberapa tahap.  
   <sub>L8-P3-1</sub>
13. Susun tahap-tahap daur hidupnya dari awal, ya.  
   <sub>L8-P3-2</sub>
14. Benar semua! Kamu paham daur hidup hewan.  
   <sub>L8-P3-win</sub>
15. Indonesia punya banyak satwa khas yang langka.  
   <sub>L8-P4-1</sub>
16. Seberapa kenal kamu dengan satwa nusantara?  
   <sub>L8-P4-2</sub>
17. Hebat! Ayo kita lindungi satwa Indonesia.  
   <sub>L8-P4-win</sub>
18. Setiap hewan punya rumah atau habitat yang berbeda.  
   <sub>L8-P5-1</sub>
19. Cocokkan kartu hewan dengan habitatnya, ya.  
   <sub>L8-P5-2</sub>
20. Ingatanmu tajam seperti mata elang!  
   <sub>L8-P5-win</sub>

### B08 (gaya: tokoh)

1. Salam Pramuka! Kakak pembina perkemahan ini.  
   <sub>L9-P1-1</sub>
2. Apa kamu siap menjawab kuis tentang pramuka?  
   <sub>L9-P1-2</sub>
3. Salam Pramuka! Kamu pramuka teladan.  
   <sub>L9-P1-win</sub>
4. Ibu memetik pucuk daun teh setiap pagi.  
   <sub>L9-P2-1</sub>
5. Angin bertiup kencang! Tangkap daun yang jawabannya benar.  
   <sub>L9-P2-2</sub>
6. Keranjang teh Ibu penuh. Terima kasih!  
   <sub>L9-P2-win</sub>
7. Sebentar lagi malam. Kita harus mendirikan tenda!  
   <sub>L9-P3-1</sub>
8. Tenda berdiri kokoh. Kerja bagus!  
   <sub>L9-P3-win</sub>
9. Aku baru turun dari puncak gunung!  
   <sub>L9-P4-1</sub>
10. Banyak hal seru tentang bumi dan cuaca. Coba jawab kuisku.  
   <sub>L9-P4-2</sub>
11. Kamu siap jadi pendaki gunung!  
   <sub>L9-P4-win</sub>
12. Regu kami menemukan pesan bersandi di pohon!  
   <sub>L9-P5-1</sub>
13. Pecahkan sandinya supaya kita tahu jalan menuju pos berikutnya.  
   <sub>L9-P5-2</sub>
14. Sandi terpecahkan! Kamu penjelajah hebat.  
   <sub>L9-P5-win</sub>
15. Selamat datang, cucuku. Mbah menjaga candi ini sejak muda.  
   <sub>L10-P1-1</sub>
16. Mbah punya gambar rumah adat yang teracak. Bisakah kamu menyusunnya?  
   <sub>L10-P1-2</sub>
17. Pintar! Rumah adat juga warisan budaya kita.  
   <sub>L10-P1-win</sub>
18. Halo! Aku pemandu wisata candi.  
   <sub>L10-P2-1</sub>
19. Candi menyimpan banyak cerita sejarah. Ayo uji pengetahuanmu!  
   <sub>L10-P2-2</sub>
20. Kamu tahu banyak tentang sejarah. Hebat!  
   <sub>L10-P2-win</sub>

### B09 (gaya: tokoh)

1. Aku penari tradisional. Malam ini ada pentas tari!  
   <sub>L10-P3-1</sub>
2. Bantu aku memasangkan tarian dengan daerah asalnya.  
   <sub>L10-P3-2</sub>
3. Indah sekali! Tarian kita beragam dan memesona.  
   <sub>L10-P3-win</sub>
4. Ini kain batik tulis buatan Ibu.  
   <sub>L10-P4-1</sub>
5. Susun urutan membatik, lalu urutan kerajaan di nusantara.  
   <sub>L10-P4-2</sub>
6. Rapi sekali! Kamu pecinta budaya Indonesia.  
   <sub>L10-P4-win</sub>
7. Ini ujian terakhirmu, Penjelajah Nusantara!  
   <sub>L10-P5-1</sub>
8. Cocokkan kartu-kartu pahlawan dan jasanya. Semangat!  
   <sub>L10-P5-2</sub>
9. Selamat! Kamu sudah menjelajahi seluruh nusantara!  
   <sub>L10-P5-win</sub>

### B10 (gaya: tokoh)

1. Halo, Kio! Bu Guru punya huruf besar dan huruf kecil.  
   <sub>T-P1-1</sub>
2. Setiap huruf besar punya pasangan huruf kecil. Ayo cari pasangannya!  
   <sub>T-P1-2</sub>
3. Pintar! Kamu sudah kenal huruf besar dan huruf kecil.  
   <sub>T-P1-win</sub>
4. Hai! Kakak suka bercerita.  
   <sub>T-P2-1</sub>
5. Dengarkan suara Kakak baik-baik, lalu ketuk tulisan yang bunyinya sama.  
   <sub>T-P2-2</sub>
6. Hebat! Telingamu tajam sekali.  
   <sub>T-P2-win</sub>
7. Halo! Bapak menjaga taman ini.  
   <sub>T-P3-1</sub>
8. Ada potongan kata yang terpisah. Gabungkan supaya jadi kata yang cocok dengan gambarnya.  
   <sub>T-P3-2</sub>
9. Wah, kamu pandai menyambung kata!  
   <sub>T-P3-win</sub>
10. Simsalabim! Kakak pesulap kata.  
   <sub>T-P4-1</sub>
11. Baca tulisan yang muncul, lalu ketuk gambar yang cocok. Kalau bingung, tekan tombol bantu baca.  
   <sub>T-P4-2</sub>
12. Ajaib! Kamu sudah bisa membaca sendiri.  
   <sub>T-P4-win</sub>
13. Cucuku yang pintar, Nenek punya kalimat yang berantakan.  
   <sub>T-P5-1</sub>
14. Lihat gambarnya, lalu susun kata-katanya menjadi kalimat yang benar.  
   <sub>T-P5-2</sub>
15. Nenek bangga sekali padamu. Kamu sudah bisa membaca kalimat!  
   <sub>T-P5-win</sub>

### B11 (gaya: tk)

1. Baca katanya, lalu ketuk gambar yang cocok.  
   <sub>tk-baca-katanya-lalu-ketuk-gamb</sub>
2. Lihat gambarnya.  
   <sub>tk-lihat-gambarnya</sub>
3. Susun kata-katanya menjadi kalimat, mulai dari kata pertama.  
   <sub>tk-susun-kata-katanya-menjadi-k</sub>
4. Ayo susun kalimat berikutnya!  
   <sub>tk-ayo-susun-kalimat-berikutnya</sub>
5. Ketuk tulisan yang bunyinya  
   <sub>tk-ketuk-tulisan-yang-bunyinya</sub>
6. Kamu menemukan semua balon huruf!  
   <sub>tk-kamu-menemukan-semua-balon-h</sub>
7. Ada balon huruf tersembunyi di sini!  
   <sub>tk-ada-balon-huruf-tersembunyi-</sub>
8. Kumpulkan semuanya, lalu susun menjadi kata.  
   <sub>tk-kumpulkan-semuanya-lalu-susu</sub>
9. Hebat! Kamu sudah menyelesaikan semua pos di Taman Huruf. Kamu pintar membaca!  
   <sub>tk-hebat-kamu-sudah-menyelesaik</sub>
10. Huruf besar dan kecil  
   <sub>tk-huruf-besar-dan-kecil</sub>
11. Huruf besar saja  
   <sub>tk-huruf-besar-saja</sub>
12. Huruf kecil saja  
   <sub>tk-huruf-kecil-saja</sub>
13. Coba lagi, yuk!  
   <sub>puji-coba-lagi-yuk</sub>
14. Hampir!  
   <sub>puji-hampir</sub>
15. Coba lagi, ya.  
   <sub>puji-coba-lagi-ya</sub>
16. Belum, ayo coba yang lain.  
   <sub>puji-belum-ayo-coba-yang-lain</sub>
17. Pintar!  
   <sub>puji-pintar</sub>
18. Hebat!  
   <sub>puji-hebat</sub>
19. Betul!  
   <sub>puji-betul</sub>
20. Keren!  
   <sub>puji-keren</sub>

### B12 (gaya: tk)

1. Bagus sekali!  
   <sub>puji-bagus-sekali</sub>
2. Masih ada 1 balon lagi.  
   <sub>tk-masih-1</sub>
3. Masih ada 2 balon lagi.  
   <sub>tk-masih-2</sub>
4. Masih ada 3 balon lagi.  
   <sub>tk-masih-3</sub>
5. Masih ada 4 balon lagi.  
   <sub>tk-masih-4</sub>
6. Masih ada 5 balon lagi.  
   <sub>tk-masih-5</sub>

### B13 (gaya: huruf)

1. Huruf a!  
   <sub>huruf-a</sub>
2. Huruf be!  
   <sub>huruf-b</sub>
3. Huruf ce!  
   <sub>huruf-c</sub>
4. Huruf de!  
   <sub>huruf-d</sub>
5. Huruf e!  
   <sub>huruf-e</sub>
6. Huruf ef!  
   <sub>huruf-f</sub>
7. Huruf ge!  
   <sub>huruf-g</sub>
8. Huruf ha!  
   <sub>huruf-h</sub>
9. Huruf i!  
   <sub>huruf-i</sub>
10. Huruf je!  
   <sub>huruf-j</sub>
11. Huruf ka!  
   <sub>huruf-k</sub>
12. Huruf el!  
   <sub>huruf-l</sub>
13. Huruf em!  
   <sub>huruf-m</sub>
14. Huruf en!  
   <sub>huruf-n</sub>
15. Huruf o!  
   <sub>huruf-o</sub>
16. Huruf pe!  
   <sub>huruf-p</sub>
17. Huruf ki!  
   <sub>huruf-q</sub>
18. Huruf er!  
   <sub>huruf-r</sub>
19. Huruf es!  
   <sub>huruf-s</sub>
20. Huruf te!  
   <sub>huruf-t</sub>

### B14 (gaya: huruf)

1. Huruf u!  
   <sub>huruf-u</sub>
2. Huruf ve!  
   <sub>huruf-v</sub>
3. Huruf we!  
   <sub>huruf-w</sub>
4. Huruf eks!  
   <sub>huruf-x</sub>
5. Huruf ye!  
   <sub>huruf-y</sub>
6. Huruf zet!  
   <sub>huruf-z</sub>
7. a  
   <sub>nama-a</sub>
8. be  
   <sub>nama-b</sub>
9. ce  
   <sub>nama-c</sub>
10. de  
   <sub>nama-d</sub>
11. e  
   <sub>nama-e</sub>
12. ef  
   <sub>nama-f</sub>
13. ge  
   <sub>nama-g</sub>
14. ha  
   <sub>nama-h</sub>
15. i  
   <sub>nama-i</sub>
16. je  
   <sub>nama-j</sub>
17. ka  
   <sub>nama-k</sub>
18. el  
   <sub>nama-l</sub>
19. em  
   <sub>nama-m</sub>
20. en  
   <sub>nama-n</sub>

### B15 (gaya: huruf)

1. o  
   <sub>nama-o</sub>
2. pe  
   <sub>nama-p</sub>
3. ki  
   <sub>nama-q</sub>
4. er  
   <sub>nama-r</sub>
5. es  
   <sub>nama-s</sub>
6. te  
   <sub>nama-t</sub>
7. u  
   <sub>nama-u</sub>
8. ve  
   <sub>nama-v</sub>
9. we  
   <sub>nama-w</sub>
10. eks  
   <sub>nama-x</sub>
11. ye  
   <sub>nama-y</sub>
12. zet  
   <sub>nama-z</sub>
13. Ini huruf a besar.  
   <sub>pasang-a-besar</sub>
14. Mana huruf a kecil?  
   <sub>tanya-a-kecil</sub>
15. Ini huruf a kecil.  
   <sub>pasang-a-kecil</sub>
16. Mana huruf a besar?  
   <sub>tanya-a-besar</sub>
17. Ini huruf be besar.  
   <sub>pasang-b-besar</sub>
18. Mana huruf be kecil?  
   <sub>tanya-b-kecil</sub>
19. Ini huruf be kecil.  
   <sub>pasang-b-kecil</sub>
20. Mana huruf be besar?  
   <sub>tanya-b-besar</sub>

### B16 (gaya: huruf)

1. Ini huruf ce besar.  
   <sub>pasang-c-besar</sub>
2. Mana huruf ce kecil?  
   <sub>tanya-c-kecil</sub>
3. Ini huruf ce kecil.  
   <sub>pasang-c-kecil</sub>
4. Mana huruf ce besar?  
   <sub>tanya-c-besar</sub>
5. Ini huruf de besar.  
   <sub>pasang-d-besar</sub>
6. Mana huruf de kecil?  
   <sub>tanya-d-kecil</sub>
7. Ini huruf de kecil.  
   <sub>pasang-d-kecil</sub>
8. Mana huruf de besar?  
   <sub>tanya-d-besar</sub>
9. Ini huruf e besar.  
   <sub>pasang-e-besar</sub>
10. Mana huruf e kecil?  
   <sub>tanya-e-kecil</sub>
11. Ini huruf e kecil.  
   <sub>pasang-e-kecil</sub>
12. Mana huruf e besar?  
   <sub>tanya-e-besar</sub>
13. Ini huruf ef besar.  
   <sub>pasang-f-besar</sub>
14. Mana huruf ef kecil?  
   <sub>tanya-f-kecil</sub>
15. Ini huruf ef kecil.  
   <sub>pasang-f-kecil</sub>
16. Mana huruf ef besar?  
   <sub>tanya-f-besar</sub>
17. Ini huruf ge besar.  
   <sub>pasang-g-besar</sub>
18. Mana huruf ge kecil?  
   <sub>tanya-g-kecil</sub>
19. Ini huruf ge kecil.  
   <sub>pasang-g-kecil</sub>
20. Mana huruf ge besar?  
   <sub>tanya-g-besar</sub>

### B17 (gaya: huruf)

1. Ini huruf ha besar.  
   <sub>pasang-h-besar</sub>
2. Mana huruf ha kecil?  
   <sub>tanya-h-kecil</sub>
3. Ini huruf ha kecil.  
   <sub>pasang-h-kecil</sub>
4. Mana huruf ha besar?  
   <sub>tanya-h-besar</sub>
5. Ini huruf i besar.  
   <sub>pasang-i-besar</sub>
6. Mana huruf i kecil?  
   <sub>tanya-i-kecil</sub>
7. Ini huruf i kecil.  
   <sub>pasang-i-kecil</sub>
8. Mana huruf i besar?  
   <sub>tanya-i-besar</sub>
9. Ini huruf je besar.  
   <sub>pasang-j-besar</sub>
10. Mana huruf je kecil?  
   <sub>tanya-j-kecil</sub>
11. Ini huruf je kecil.  
   <sub>pasang-j-kecil</sub>
12. Mana huruf je besar?  
   <sub>tanya-j-besar</sub>
13. Ini huruf ka besar.  
   <sub>pasang-k-besar</sub>
14. Mana huruf ka kecil?  
   <sub>tanya-k-kecil</sub>
15. Ini huruf ka kecil.  
   <sub>pasang-k-kecil</sub>
16. Mana huruf ka besar?  
   <sub>tanya-k-besar</sub>
17. Ini huruf el besar.  
   <sub>pasang-l-besar</sub>
18. Mana huruf el kecil?  
   <sub>tanya-l-kecil</sub>
19. Ini huruf el kecil.  
   <sub>pasang-l-kecil</sub>
20. Mana huruf el besar?  
   <sub>tanya-l-besar</sub>

### B18 (gaya: huruf)

1. Ini huruf em besar.  
   <sub>pasang-m-besar</sub>
2. Mana huruf em kecil?  
   <sub>tanya-m-kecil</sub>
3. Ini huruf em kecil.  
   <sub>pasang-m-kecil</sub>
4. Mana huruf em besar?  
   <sub>tanya-m-besar</sub>
5. Ini huruf en besar.  
   <sub>pasang-n-besar</sub>
6. Mana huruf en kecil?  
   <sub>tanya-n-kecil</sub>
7. Ini huruf en kecil.  
   <sub>pasang-n-kecil</sub>
8. Mana huruf en besar?  
   <sub>tanya-n-besar</sub>
9. Ini huruf o besar.  
   <sub>pasang-o-besar</sub>
10. Mana huruf o kecil?  
   <sub>tanya-o-kecil</sub>
11. Ini huruf o kecil.  
   <sub>pasang-o-kecil</sub>
12. Mana huruf o besar?  
   <sub>tanya-o-besar</sub>
13. Ini huruf pe besar.  
   <sub>pasang-p-besar</sub>
14. Mana huruf pe kecil?  
   <sub>tanya-p-kecil</sub>
15. Ini huruf pe kecil.  
   <sub>pasang-p-kecil</sub>
16. Mana huruf pe besar?  
   <sub>tanya-p-besar</sub>
17. Ini huruf er besar.  
   <sub>pasang-r-besar</sub>
18. Mana huruf er kecil?  
   <sub>tanya-r-kecil</sub>
19. Ini huruf er kecil.  
   <sub>pasang-r-kecil</sub>
20. Mana huruf er besar?  
   <sub>tanya-r-besar</sub>

### B19 (gaya: huruf)

1. Ini huruf es besar.  
   <sub>pasang-s-besar</sub>
2. Mana huruf es kecil?  
   <sub>tanya-s-kecil</sub>
3. Ini huruf es kecil.  
   <sub>pasang-s-kecil</sub>
4. Mana huruf es besar?  
   <sub>tanya-s-besar</sub>
5. Ini huruf te besar.  
   <sub>pasang-t-besar</sub>
6. Mana huruf te kecil?  
   <sub>tanya-t-kecil</sub>
7. Ini huruf te kecil.  
   <sub>pasang-t-kecil</sub>
8. Mana huruf te besar?  
   <sub>tanya-t-besar</sub>
9. Ini huruf u besar.  
   <sub>pasang-u-besar</sub>
10. Mana huruf u kecil?  
   <sub>tanya-u-kecil</sub>
11. Ini huruf u kecil.  
   <sub>pasang-u-kecil</sub>
12. Mana huruf u besar?  
   <sub>tanya-u-besar</sub>
13. Ini huruf we besar.  
   <sub>pasang-w-besar</sub>
14. Mana huruf we kecil?  
   <sub>tanya-w-kecil</sub>
15. Ini huruf we kecil.  
   <sub>pasang-w-kecil</sub>
16. Mana huruf we besar?  
   <sub>tanya-w-besar</sub>
17. Ini huruf ye besar.  
   <sub>pasang-y-besar</sub>
18. Mana huruf ye kecil?  
   <sub>tanya-y-kecil</sub>
19. Ini huruf ye kecil.  
   <sub>pasang-y-kecil</sub>
20. Mana huruf ye besar?  
   <sub>tanya-y-besar</sub>

### B20 (gaya: huruf)

1. Ini huruf zet besar.  
   <sub>pasang-z-besar</sub>
2. Mana huruf zet kecil?  
   <sub>tanya-z-kecil</sub>
3. Ini huruf zet kecil.  
   <sub>pasang-z-kecil</sub>
4. Mana huruf zet besar?  
   <sub>tanya-z-besar</sub>

### B21 (gaya: huruf)

1. ba  
   <sub>suku-ba</sub>
2. bi  
   <sub>suku-bi</sub>
3. bu  
   <sub>suku-bu</sub>
4. bo  
   <sub>suku-bo</sub>
5. ku  
   <sub>suku-ku</sub>
6. ke  
   <sub>suku-ke</sub>
7. ko  
   <sub>suku-ko</sub>
8. ma  
   <sub>suku-ma</sub>
9. mi  
   <sub>suku-mi</sub>
10. mu  
   <sub>suku-mu</sub>
11. me  
   <sub>suku-me</sub>
12. mo  
   <sub>suku-mo</sub>
13. sa  
   <sub>suku-sa</sub>
14. si  
   <sub>suku-si</sub>
15. su  
   <sub>suku-su</sub>
16. se  
   <sub>suku-se</sub>
17. so  
   <sub>suku-so</sub>
18. pa  
   <sub>suku-pa</sub>
19. pi  
   <sub>suku-pi</sub>
20. pu  
   <sub>suku-pu</sub>

### B22 (gaya: huruf)

1. po  
   <sub>suku-po</sub>
2. ta  
   <sub>suku-ta</sub>
3. ti  
   <sub>suku-ti</sub>
4. tu  
   <sub>suku-tu</sub>
5. to  
   <sub>suku-to</sub>
6. da  
   <sub>suku-da</sub>
7. di  
   <sub>suku-di</sub>
8. du  
   <sub>suku-du</sub>
9. do  
   <sub>suku-do</sub>
10. la  
   <sub>suku-la</sub>
11. li  
   <sub>suku-li</sub>
12. lu  
   <sub>suku-lu</sub>
13. le  
   <sub>suku-le</sub>
14. lo  
   <sub>suku-lo</sub>
15. ra  
   <sub>suku-ra</sub>
16. ri  
   <sub>suku-ri</sub>
17. ru  
   <sub>suku-ru</sub>
18. re  
   <sub>suku-re</sub>
19. ro  
   <sub>suku-ro</sub>
20. na  
   <sub>suku-na</sub>

### B23 (gaya: huruf)

1. ni  
   <sub>suku-ni</sub>
2. nu  
   <sub>suku-nu</sub>
3. ne  
   <sub>suku-ne</sub>
4. no  
   <sub>suku-no</sub>
5. gi  
   <sub>suku-gi</sub>
6. ju  
   <sub>suku-ju</sub>
7. kan  
   <sub>suku-kan</sub>
8. lan  
   <sub>suku-lan</sub>
9. pal  
   <sub>suku-pal</sub>
10. bil  
   <sub>suku-bil</sub>
11. pel  
   <sub>suku-pel</sub>
12. ruk  
   <sub>suku-ruk</sub>
13. lur  
   <sub>suku-lur</sub>
14. ga  
   <sub>suku-ga</sub>
15. jah  
   <sub>suku-jah</sub>
16. hu  
   <sub>suku-hu</sub>
17. jan  
   <sub>suku-jan</sub>
18. mat  
   <sub>suku-mat</sub>
19. nas  
   <sub>suku-nas</sub>
20. mut  
   <sub>suku-mut</sub>

### B24 (gaya: huruf)

1. tak  
   <sub>suku-tak</sub>
2. lin  
   <sub>suku-lin</sub>
3. ci  
   <sub>suku-ci</sub>
4. wat  
   <sub>suku-wat</sub>

### B25 (gaya: huruf)

1. bola  
   <sub>kata-bola</sub>
2. Ini gambar bola.  
   <sub>gambar-bola</sub>
3. buku  
   <sub>kata-buku</sub>
4. Ini gambar buku.  
   <sub>gambar-buku</sub>
5. sapi  
   <sub>kata-sapi</sub>
6. Ini gambar sapi.  
   <sub>gambar-sapi</sub>
7. roti  
   <sub>kata-roti</sub>
8. Ini gambar roti.  
   <sub>gambar-roti</sub>
9. topi  
   <sub>kata-topi</sub>
10. Ini gambar topi.  
   <sub>gambar-topi</sub>
11. kuda  
   <sub>kata-kuda</sub>
12. Ini gambar kuda.  
   <sub>gambar-kuda</sub>
13. susu  
   <sub>kata-susu</sub>
14. Ini gambar susu.  
   <sub>gambar-susu</sub>
15. gigi  
   <sub>kata-gigi</sub>
16. Ini gambar gigi.  
   <sub>gambar-gigi</sub>
17. rusa  
   <sub>kata-rusa</sub>
18. Ini gambar rusa.  
   <sub>gambar-rusa</sub>
19. kopi  
   <sub>kata-kopi</sub>
20. Ini gambar kopi.  
   <sub>gambar-kopi</sub>

### B26 (gaya: huruf)

1. sapu  
   <sub>kata-sapu</sub>
2. Ini gambar sapu.  
   <sub>gambar-sapu</sub>
3. baju  
   <sub>kata-baju</sub>
4. Ini gambar baju.  
   <sub>gambar-baju</sub>
5. dadu  
   <sub>kata-dadu</sub>
6. Ini gambar dadu.  
   <sub>gambar-dadu</sub>
7. keju  
   <sub>kata-keju</sub>
8. Ini gambar keju.  
   <sub>gambar-keju</sub>
9. ikan  
   <sub>kata-ikan</sub>
10. Ini gambar ikan.  
   <sub>gambar-ikan</sub>
11. bulan  
   <sub>kata-bulan</sub>
12. Ini gambar bulan.  
   <sub>gambar-bulan</sub>
13. kapal  
   <sub>kata-kapal</sub>
14. Ini gambar kapal.  
   <sub>gambar-kapal</sub>
15. mobil  
   <sub>kata-mobil</sub>
16. Ini gambar mobil.  
   <sub>gambar-mobil</sub>
17. apel  
   <sub>kata-apel</sub>
18. Ini gambar apel.  
   <sub>gambar-apel</sub>
19. jeruk  
   <sub>kata-jeruk</sub>
20. Ini gambar jeruk.  
   <sub>gambar-jeruk</sub>

### B27 (gaya: huruf)

1. telur  
   <sub>kata-telur</sub>
2. Ini gambar telur.  
   <sub>gambar-telur</sub>
3. gajah  
   <sub>kata-gajah</sub>
4. Ini gambar gajah.  
   <sub>gambar-gajah</sub>
5. hujan  
   <sub>kata-hujan</sub>
6. Ini gambar hujan.  
   <sub>gambar-hujan</sub>
7. tomat  
   <sub>kata-tomat</sub>
8. Ini gambar tomat.  
   <sub>gambar-tomat</sub>
9. nanas  
   <sub>kata-nanas</sub>
10. Ini gambar nanas.  
   <sub>gambar-nanas</sub>
11. semut  
   <sub>kata-semut</sub>
12. Ini gambar semut.  
   <sub>gambar-semut</sub>
13. kotak  
   <sub>kata-kotak</sub>
14. Ini gambar kotak.  
   <sub>gambar-kotak</sub>
15. sepatu  
   <sub>kata-sepatu</sub>
16. Ini gambar sepatu.  
   <sub>gambar-sepatu</sub>
17. kelinci  
   <sub>kata-kelinci</sub>
18. Ini gambar kelinci.  
   <sub>gambar-kelinci</sub>
19. sepeda  
   <sub>kata-sepeda</sub>
20. Ini gambar sepeda.  
   <sub>gambar-sepeda</sub>

### B28 (gaya: huruf)

1. kereta  
   <sub>kata-kereta</sub>
2. Ini gambar kereta.  
   <sub>gambar-kereta</sub>
3. kelapa  
   <sub>kata-kelapa</sub>
4. Ini gambar kelapa.  
   <sub>gambar-kelapa</sub>
5. pesawat  
   <sub>kata-pesawat</sub>
6. Ini gambar pesawat.  
   <sub>gambar-pesawat</sub>
7. boneka  
   <sub>kata-boneka</sub>
8. Ini gambar boneka.  
   <sub>gambar-boneka</sub>
9. bus  
   <sub>kata-bus</sub>
10. Ini gambar bus.  
   <sub>gambar-bus</sub>
11. sayur  
   <sub>kata-sayur</sub>
12. Ini gambar sayur.  
   <sub>gambar-sayur</sub>
13. tenda  
   <sub>kata-tenda</sub>
14. Ini gambar tenda.  
   <sub>gambar-tenda</sub>
15. raja  
   <sub>kata-raja</sub>
16. Ini gambar raja.  
   <sub>gambar-raja</sub>
17. Ayo susun kata bola!  
   <sub>susun-bola</sub>
18. Ayo susun kata buku!  
   <sub>susun-buku</sub>
19. Ayo susun kata sapi!  
   <sub>susun-sapi</sub>
20. Ayo susun kata roti!  
   <sub>susun-roti</sub>

### B29 (gaya: huruf)

1. Ayo susun kata topi!  
   <sub>susun-topi</sub>
2. Ayo susun kata kuda!  
   <sub>susun-kuda</sub>
3. Ayo susun kata susu!  
   <sub>susun-susu</sub>
4. Ayo susun kata gigi!  
   <sub>susun-gigi</sub>
5. Ayo susun kata rusa!  
   <sub>susun-rusa</sub>
6. Ayo susun kata kopi!  
   <sub>susun-kopi</sub>
7. Ayo susun kata sapu!  
   <sub>susun-sapu</sub>
8. Ayo susun kata baju!  
   <sub>susun-baju</sub>
9. Ayo susun kata dadu!  
   <sub>susun-dadu</sub>
10. Ayo susun kata keju!  
   <sub>susun-keju</sub>
11. Ayo susun kata ikan!  
   <sub>susun-ikan</sub>
12. Ayo susun kata bulan!  
   <sub>susun-bulan</sub>
13. Ayo susun kata kapal!  
   <sub>susun-kapal</sub>
14. Ayo susun kata mobil!  
   <sub>susun-mobil</sub>
15. Ayo susun kata apel!  
   <sub>susun-apel</sub>
16. Ayo susun kata jeruk!  
   <sub>susun-jeruk</sub>
17. Ayo susun kata telur!  
   <sub>susun-telur</sub>
18. Ayo susun kata gajah!  
   <sub>susun-gajah</sub>
19. Ayo susun kata hujan!  
   <sub>susun-hujan</sub>
20. Ayo susun kata tomat!  
   <sub>susun-tomat</sub>

### B30 (gaya: huruf)

1. Ayo susun kata nanas!  
   <sub>susun-nanas</sub>
2. Ayo susun kata semut!  
   <sub>susun-semut</sub>
3. Ayo susun kata kotak!  
   <sub>susun-kotak</sub>
4. Ayo susun kata sepatu!  
   <sub>susun-sepatu</sub>
5. Ayo susun kata kelinci!  
   <sub>susun-kelinci</sub>
6. Ayo susun kata sepeda!  
   <sub>susun-sepeda</sub>
7. Ayo susun kata kereta!  
   <sub>susun-kereta</sub>
8. Ayo susun kata kelapa!  
   <sub>susun-kelapa</sub>
9. Ayo susun kata pesawat!  
   <sub>susun-pesawat</sub>
10. Ayo susun kata boneka!  
   <sub>susun-boneka</sub>
11. Ayo susun kata bus!  
   <sub>susun-bus</sub>
12. Ayo susun kata sayur!  
   <sub>susun-sayur</sub>
13. Ayo susun kata tenda!  
   <sub>susun-tenda</sub>
14. Ayo susun kata raja!  
   <sub>susun-raja</sub>
15. Susun hurufnya menjadi kata sapi.  
   <sub>hurufnya-sapi</sub>
16. Susun hurufnya menjadi kata rusa.  
   <sub>hurufnya-rusa</sub>
17. Susun hurufnya menjadi kata ikan.  
   <sub>hurufnya-ikan</sub>
18. Susun hurufnya menjadi kata bola.  
   <sub>hurufnya-bola</sub>
19. Susun hurufnya menjadi kata bus.  
   <sub>hurufnya-bus</sub>
20. Susun hurufnya menjadi kata kereta.  
   <sub>hurufnya-kereta</sub>

### B31 (gaya: huruf)

1. Susun hurufnya menjadi kata sayur.  
   <sub>hurufnya-sayur</sub>
2. Susun hurufnya menjadi kata gajah.  
   <sub>hurufnya-gajah</sub>
3. Susun hurufnya menjadi kata tenda.  
   <sub>hurufnya-tenda</sub>
4. Susun hurufnya menjadi kata raja.  
   <sub>hurufnya-raja</sub>
5. ini bola.  
   <sub>kalimat-1</sub>
6. ini  
   <sub>kata-ini</sub>
7. aku minum susu.  
   <sub>kalimat-2</sub>
8. aku  
   <sub>kata-aku</sub>
9. minum  
   <sub>kata-minum</sub>
10. kio main bola.  
   <sub>kalimat-3</sub>
11. kio  
   <sub>kata-kio</sub>
12. main  
   <sub>kata-main</sub>
13. papap baca buku.  
   <sub>kalimat-4</sub>
14. papap  
   <sub>kata-papap</sub>
15. baca  
   <sub>kata-baca</sub>
16. kaka el naik sepeda.  
   <sub>kalimat-5</sub>
17. kaka  
   <sub>kata-kaka</sub>
18. naik  
   <sub>kata-naik</sub>

### B32 (gaya: narator)

1. Hore! Level Hutan & Sungai Lestari sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L2</sub>
2. Hore! Level Pantai Nusa Indah sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L3</sub>
3. Hore! Level Lapangan 17 Agustus sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L4</sub>
4. Hore! Level Kota Kembang sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L5</sub>
5. Hore! Level Stasiun Kereta Api sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L6</sub>
6. Hore! Level Pasar Tradisional sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L7</sub>
7. Hore! Level Kebun Binatang sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L8</sub>
8. Hore! Level Perkemahan Gunung sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L9</sub>
9. Hore! Level Kompleks Candi sudah terbuka. Kamu boleh lanjut, atau selesaikan pos lain di sini dulu.  
   <sub>buka-L10</sub>
10. Kamu mendapat lencana Anak Desa Hebat  
   <sub>lencana-anak-desa-hebat</sub>
11. Kamu mendapat lencana Penjelajah Hutan  
   <sub>lencana-penjelajah-hutan</sub>
12. Kamu mendapat lencana Pelaut Cilik  
   <sub>lencana-pelaut-cilik</sub>
13. Kamu mendapat lencana Pahlawan Kemerdekaan  
   <sub>lencana-pahlawan-kemerdekaan</sub>
14. Kamu mendapat lencana Warga Kota Tertib  
   <sub>lencana-warga-kota-tertib</sub>
15. Kamu mendapat lencana Masinis Cilik  
   <sub>lencana-masinis-cilik</sub>
16. Kamu mendapat lencana Pembeli Cerdas  
   <sub>lencana-pembeli-cerdas</sub>
17. Kamu mendapat lencana Sahabat Satwa  
   <sub>lencana-sahabat-satwa</sub>
18. Kamu mendapat lencana Pramuka Teladan  
   <sub>lencana-pramuka-teladan</sub>
19. Kamu mendapat lencana Penjaga Warisan Budaya  
   <sub>lencana-penjaga-warisan-budaya</sub>
20. Kamu mendapat lencana Pemburu Koin  
   <sub>lencana-pemburu-koin</sub>

### B33 (gaya: narator)

1. Kamu mendapat lencana Bintang Sempurna  
   <sub>lencana-bintang-sempurna</sub>
2. Kamu mendapat lencana Sayang Hewan  
   <sub>lencana-sayang-hewan</sub>
3. Kamu mendapat lencana Pesepeda Cilik  
   <sub>lencana-pesepeda-cilik</sub>
4. Kamu mendapat lencana Pintar Membaca  
   <sub>lencana-pintar-membaca</sub>
5. Kamu mendapat lencana Pemburu Huruf  
   <sub>lencana-pemburu-huruf</sub>
6. Kamu mendapat lencana Juara Petualang  
   <sub>lencana-juara-petualang</sub>
7. Kring kring! Ayo bersepeda.  
   <sub>sistem-1</sub>
8. Selesaikan minimal tiga pos di level sebelumnya dulu, ya!  
   <sub>sistem-2</sub>
9. Upacara penaikan bendera Merah Putih. Hormat, grak!  
   <sub>sistem-4</sub>
10. Selamat! Kamu resmi menjadi Petualang Cilik Indonesia!  
   <sub>sistem-5</sub>
11. Selamat datang di Lemari Gaya! Pilih baju, topi, atau tas yang kamu suka.  
   <sub>sistem-6</sub>
12. Narasi menyala  
   <sub>sistem-7</sub>
13. Aku Kaka El! Ayo bertualang!  
   <sub>pilih-el</sub>
14. Aku Kio! Ayo kita pergi!  
   <sub>pilih-kio</sub>
15. Kerbau senang makan rumput.  
   <sub>makan-kerbau</sub>
16. Ayam senang makan jagung.  
   <sub>makan-ayam</sub>
17. Rusa senang makan wortel.  
   <sub>makan-rusa</sub>
18. Kambing senang makan daun.  
   <sub>makan-kambing</sub>
19. Kucing senang makan ikan.  
   <sub>makan-kucing</sub>
20. Gajah senang makan pisang.  
   <sub>makan-gajah</sub>

### B34 (gaya: narator)

1. Jerapah senang makan daun akasia.  
   <sub>makan-jerapah</sub>
2. Kelinci senang makan wortel.  
   <sub>makan-kelinci</sub>
3. Kuda senang makan wortel.  
   <sub>makan-kuda</sub>
4. Burung merpati senang makan biji-bijian.  
   <sub>makan-burung-merpati</sub>
5. Nyam nyam!  
   <sub>makan-nyam-nyam</sub>
6. Enak sekali!  
   <sub>makan-enak-sekali</sub>
7. Terima kasih!  
   <sub>makan-terima-kasih</sub>

### B35 (gaya: instruksi)

1. Pasangkan hewan dengan makanannya.  
   <sub>info-1</sub>
2. Geser keranjang dan tangkap ikan yang membawa jawaban benar!  
   <sub>info-2</sub>
3. Pasangkan rambu dengan artinya.  
   <sub>info-3</sub>
4. Balon-balon lepas! Tangkap balon dengan jawaban benar.  
   <sub>info-4</sub>
5. Pasangkan makanan khas dengan daerah asalnya.  
   <sub>info-5</sub>
6. Jeruk berjatuhan dari gerobak! Tangkap jeruk dengan jawaban benar.  
   <sub>info-6</sub>
7. Cocokkan hewan dengan tempat tinggalnya. Buka dua kartu sekaligus.  
   <sub>info-8</sub>
8. Daun teh berterbangan! Tangkap daun dengan jawaban benar.  
   <sub>info-9</sub>
9. Pasangkan tarian dengan daerah asalnya.  
   <sub>info-10</sub>
10. Belum tepat. Coba sekali lagi!  
   <sub>mini-1</sub>
11. Pilih dulu kartu di sebelah kiri.  
   <sub>mini-2</sub>
12. Belum. Langkah mana yang lebih dulu?  
   <sub>mini-3</sub>
13. Uangnya pas. Terima kasih!  
   <sub>mini-4</sub>
14. Hebat! Semua tertangkap.  
   <sub>mini-5</sub>
15. Tarik! Tim kita menang!  
   <sub>mini-6</sub>
16. Susun menjadi kalimat yang benar  
   <sub>mini-7</sub>
17. Seret potongan gambar ke tempat yang cocok di bingkai!  
   <sub>mini-8</sub>
18. Belum cocok, coba tempat lain.  
   <sub>mini-9</sub>
19. Ketuk potongan di samping kotak kosong untuk menggesernya.  
   <sub>mini-10</sub>
20. Tekan lompat saat penanda ada di warna hijau!  
   <sub>mini-11</sub>

### B36 (gaya: instruksi)

1. Lomba satu: tekan gigit saat kerupuk tepat di depan mulut!  
   <sub>mini-12</sub>
2. Ketuk langkah pertama.  
   <sub>mini-14</sub>
3. Pilih satu kartu di kiri, lalu pasangannya di kanan.  
   <sub>mini-15</sub>
4. Geser keranjang untuk menangkap jawaban yang benar!  
   <sub>mini-16</sub>
5. Cocokkan pasangan kartunya. Buka dua kartu sekaligus.  
   <sub>mini-17</sub>
6. Pungut 3 sampah, lalu keluar lewat gerbang di pojok kanan bawah.  
   <sub>labirin-3</sub>
7. Pungut 4 sampah, lalu keluar lewat gerbang di pojok kanan bawah.  
   <sub>labirin-4</sub>
8. Pungut 5 sampah, lalu keluar lewat gerbang di pojok kanan bawah.  
   <sub>labirin-5</sub>
9. Kamu juara 1!  
   <sub>juara-1</sub>
10. Kamu juara 2!  
   <sub>juara-2</sub>
11. Kamu juara 3!  
   <sub>juara-3</sub>
12. Sampah plastik butuh ratusan tahun untuk terurai. Ayo pakai botol minum sendiri!  
   <sub>fakta-1</sub>
13. Kaleng bisa didaur ulang menjadi barang baru.  
   <sub>fakta-2</sub>
14. Bawa tas belanja kain supaya sampah plastik berkurang.  
   <sub>fakta-3</sub>
15. Sampah organik seperti kulit pisang bisa dijadikan kompos untuk tanaman.  
   <sub>fakta-4</sub>
16. Kertas bekas bisa didaur ulang. Pakai kedua sisi kertas, ya!  
   <sub>fakta-5</sub>
17. Sedotan plastik sering mencemari sungai dan laut.  
   <sub>fakta-6</sub>
18. Benar!  
   <sub>umpan-benar</sub>
19. Pilihannya:  
   <sub>umpan-pilihannya</sub>
20. Benar! Hebat, kamu tidak menyerah.  
   <sub>umpan-benar-hebat-kamu-tidak-m</sub>

### B37 (gaya: instruksi)

1. Ups, bukan itu.  
   <sub>umpan-ups-bukan-itu</sub>
2. Lumayan  
   <sub>umpan-lumayan</sub>
3. Ups, tersandung!  
   <sub>umpan-ups-tersandung</sub>

### B38 (gaya: soal)

1. Hewan yang hidup di air dan bernapas dengan insang adalah...  
   <sub>soal-ipa-mudah-1</sub>
2. Rusa di hutan makan...  
   <sub>soal-ipa-mudah-2</sub>
3. Bagian tumbuhan yang ada di dalam tanah adalah...  
   <sub>soal-ipa-mudah-3</sub>
4. Kita melihat menggunakan...  
   <sub>soal-ipa-mudah-4</sub>
5. Matahari terbit dari sebelah...  
   <sub>soal-ipa-mudah-5</sub>
6. Air yang dibekukan akan menjadi...  
   <sub>soal-ipa-mudah-6</sub>
7. Hewan yang dapat terbang adalah...  
   <sub>soal-ipa-mudah-7</sub>
8. Ulat akan berubah menjadi...  
   <sub>soal-ipa-mudah-8</sub>
9. Bagian tumbuhan yang berwarna hijau dan biasanya lebar adalah...  
   <sub>soal-ipa-mudah-9</sub>
10. Hewan yang berkokok di pagi hari adalah...  
   <sub>soal-ipa-mudah-10</sub>
11. Monyet suka memanjat...  
   <sub>soal-ipa-mudah-11</sub>
12. Tumbuhan perlu disiram dengan...  
   <sub>soal-ipa-mudah-12</sub>
13. Hewan pemakan tumbuhan disebut...  
   <sub>soal-ipa-sedang-1</sub>
14. Tumbuhan membuat makanannya sendiri melalui proses...  
   <sub>soal-ipa-sedang-2</sub>
15. Zat hijau daun disebut...  
   <sub>soal-ipa-sedang-3</sub>
16. Urutan metamorfosis kupu-kupu yang benar adalah...  
   <sub>soal-ipa-sedang-4</sub>
17. Hewan yang berkembang biak dengan bertelur disebut...  
   <sub>soal-ipa-sedang-5</sub>
18. Benda yang dapat ditarik magnet adalah...  
   <sub>soal-ipa-sedang-6</sub>
19. Perubahan wujud dari cair menjadi gas disebut...  
   <sub>soal-ipa-sedang-7</sub>
20. Membuang sampah ke sungai dapat menyebabkan...  
   <sub>soal-ipa-sedang-8</sub>

### B39 (gaya: soal)

1. Harimau termasuk hewan pemakan daging atau...  
   <sub>soal-ipa-sedang-9</sub>
2. Gas yang kita hirup saat bernapas adalah...  
   <sub>soal-ipa-sedang-10</sub>
3. Ayam memakan biji-bijian dan cacing, jadi ayam termasuk...  
   <sub>soal-ipa-sedang-11</sub>
4. Bagian tumbuhan yang mengangkut air dari akar ke daun adalah...  
   <sub>soal-ipa-sedang-12</sub>
5. Organ utama pernapasan manusia adalah...  
   <sub>soal-ipa-sulit-1</sub>
6. Planet yang paling dekat dengan Matahari adalah...  
   <sub>soal-ipa-sulit-2</sub>
7. Sumber energi utama bagi kehidupan di Bumi adalah...  
   <sub>soal-ipa-sulit-3</sub>
8. Rangkaian peristiwa makan dan dimakan dengan urutan tertentu disebut...  
   <sub>soal-ipa-sulit-4</sub>
9. Bagian darah yang mengangkut oksigen ke seluruh tubuh adalah...  
   <sub>soal-ipa-sulit-5</sub>
10. Gaya yang membuat buah jatuh ke tanah disebut gaya...  
   <sub>soal-ipa-sulit-6</sub>
11. Hubungan lebah dan bunga yang saling menguntungkan disebut simbiosis...  
   <sub>soal-ipa-sulit-7</sub>
12. Perpindahan panas melalui benda padat, misalnya sendok logam di air panas, disebut...  
   <sub>soal-ipa-sulit-8</sub>
13. Hewan yang telurnya menetas di dalam tubuh induk, lalu anaknya dilahirkan (misalnya ular boa), disebut...  
   <sub>soal-ipa-sulit-9</sub>
14. Hutan bakau (mangrove) di pantai berguna untuk mencegah...  
   <sub>soal-ipa-sulit-10</sub>
15. Proses penyerbukan pada bunga terjadi ketika serbuk sari menempel pada...  
   <sub>soal-ipa-sulit-11</sub>
16. Perubahan wujud gas menjadi cair, seperti embun di pagi hari, disebut...  
   <sub>soal-ipa-sulit-12</sub>

### B40 (gaya: soal)

1. Dasar negara Indonesia adalah...  
   <sub>soal-pkn-mudah-1</sub>
2. Lambang negara Indonesia adalah...  
   <sub>soal-pkn-mudah-2</sub>
3. Warna bendera Indonesia adalah...  
   <sub>soal-pkn-mudah-3</sub>
4. Lagu kebangsaan Indonesia adalah...  
   <sub>soal-pkn-mudah-4</sub>
5. Pancasila terdiri dari berapa sila?  
   <sub>soal-pkn-mudah-5</sub>
6. Sikap yang baik kepada teman yang berbeda agama adalah...  
   <sub>soal-pkn-mudah-6</sub>
7. Membersihkan kelas bersama-sama disebut...  
   <sub>soal-pkn-mudah-7</sub>
8. Sebelum memutuskan sesuatu bersama, sebaiknya kita...  
   <sub>soal-pkn-mudah-8</sub>
9. Lambang sila pertama Pancasila adalah...  
   <sub>soal-pkn-sedang-1</sub>
10. Lambang sila kedua Pancasila adalah...  
   <sub>soal-pkn-sedang-2</sub>
11. Lambang sila ketiga Pancasila adalah...  
   <sub>soal-pkn-sedang-3</sub>
12. Lambang sila keempat Pancasila adalah...  
   <sub>soal-pkn-sedang-4</sub>
13. Lambang sila kelima Pancasila adalah...  
   <sub>soal-pkn-sedang-5</sub>
14. Semboyan bangsa Indonesia adalah...  
   <sub>soal-pkn-sedang-6</sub>
15. Ibu kota Provinsi Jawa Timur adalah...  
   <sub>soal-pkn-sedang-7</sub>
16. Ibu kota Provinsi Bali adalah...  
   <sub>soal-pkn-sedang-8</sub>
17. Ibu kota Provinsi Sumatera Utara adalah...  
   <sub>soal-pkn-sedang-9</sub>
18. Ibu kota Provinsi Jawa Barat adalah...  
   <sub>soal-pkn-sedang-10</sub>
19. Ibu kota Provinsi Sulawesi Selatan adalah...  
   <sub>soal-pkn-sedang-11</sub>
20. Ibu kota Provinsi Jawa Tengah adalah...  
   <sub>soal-pkn-sedang-12</sub>

### B41 (gaya: soal)

1. Arti semboyan "Bhinneka Tunggal Ika" adalah...  
   <sub>soal-pkn-sulit-1</sub>
2. Bunyi sila ketiga Pancasila adalah...  
   <sub>soal-pkn-sulit-2</sub>
3. Musyawarah untuk mencapai mufakat sesuai dengan sila ke...  
   <sub>soal-pkn-sulit-3</sub>
4. Ibu kota Provinsi Kalimantan Timur adalah...  
   <sub>soal-pkn-sulit-4</sub>
5. Ibu kota Provinsi Papua adalah...  
   <sub>soal-pkn-sulit-5</sub>
6. Ibu kota Provinsi Nusa Tenggara Timur adalah...  
   <sub>soal-pkn-sulit-6</sub>
7. Ibu kota Provinsi Sumatera Barat adalah...  
   <sub>soal-pkn-sulit-7</sub>
8. Ibu kota Provinsi Maluku adalah...  
   <sub>soal-pkn-sulit-8</sub>
9. Ibu kota Provinsi Sulawesi Utara adalah...  
   <sub>soal-pkn-sulit-9</sub>
10. Sekarang Indonesia memiliki berapa provinsi?  
   <sub>soal-pkn-sulit-10</sub>
11. Bunyi sila kedua Pancasila adalah...  
   <sub>soal-pkn-sulit-11</sub>

### B42 (gaya: soal)

1. Indonesia merdeka pada tanggal...  
   <sub>soal-sejarah-mudah-1</sub>
2. Presiden pertama Indonesia adalah...  
   <sub>soal-sejarah-mudah-2</sub>
3. Siapa yang membacakan teks proklamasi kemerdekaan?  
   <sub>soal-sejarah-mudah-3</sub>
4. Lomba yang memakai karung saat 17 Agustus adalah...  
   <sub>soal-sejarah-mudah-4</sub>
5. Bendera pusaka Indonesia disebut Sang...  
   <sub>soal-sejarah-mudah-5</sub>
6. Pada 17 Agustus kita memperingati hari...  
   <sub>soal-sejarah-mudah-6</sub>
7. Saat bendera Merah Putih dinaikkan, kita bersikap...  
   <sub>soal-sejarah-mudah-7</sub>
8. Penjahit bendera pusaka Merah Putih adalah...  
   <sub>soal-sejarah-sedang-1</sub>
9. Pencipta lagu Indonesia Raya adalah...  
   <sub>soal-sejarah-sedang-2</sub>
10. Wakil Presiden pertama Indonesia adalah...  
   <sub>soal-sejarah-sedang-3</sub>
11. Teks proklamasi dibacakan di Jalan Pegangsaan Timur nomor 56, kota...  
   <sub>soal-sejarah-sedang-4</sub>
12. Siapa yang mengetik naskah proklamasi?  
   <sub>soal-sejarah-sedang-5</sub>
13. Indonesia merdeka pada tahun...  
   <sub>soal-sejarah-sedang-6</sub>
14. Proklamator kemerdekaan Indonesia adalah...  
   <sub>soal-sejarah-sedang-7</sub>
15. Peristiwa "pengamanan" Soekarno–Hatta oleh para pemuda sebelum proklamasi disebut peristiwa...  
   <sub>soal-sejarah-sulit-1</sub>
16. Naskah proklamasi dirumuskan di rumah...  
   <sub>soal-sejarah-sulit-2</sub>
17. Sumpah Pemuda diikrarkan pada tanggal...  
   <sub>soal-sejarah-sulit-3</sub>
18. Hari Pahlawan diperingati setiap tanggal...  
   <sub>soal-sejarah-sulit-4</sub>
19. Lembaga yang mengesahkan UUD 1945 pada 18 Agustus 1945 adalah...  
   <sub>soal-sejarah-sulit-5</sub>
20. Ketua BPUPKI adalah...  
   <sub>soal-sejarah-sulit-6</sub>

### B43 (gaya: soal)

1. Hari lahir Pancasila diperingati setiap tanggal...  
   <sub>soal-sejarah-sulit-7</sub>

### B44 (gaya: soal)

1. Hewan yang menghasilkan susu adalah...  
   <sub>soal-desa-mudah-1</sub>
2. Ayam betina menghasilkan...  
   <sub>soal-desa-mudah-2</sub>
3. Petani menanam padi di...  
   <sub>soal-desa-mudah-3</sub>
4. Padi yang sudah digiling menjadi...  
   <sub>soal-desa-mudah-4</sub>
5. Hewan yang membantu petani membajak sawah adalah...  
   <sub>soal-desa-mudah-5</sub>
6. Bebek suka berenang di...  
   <sub>soal-desa-mudah-6</sub>
7. Alat untuk mencangkul tanah di sawah adalah...  
   <sub>soal-desa-sedang-1</sub>
8. Kambing termasuk hewan pemakan...  
   <sub>soal-desa-sedang-2</sub>
9. Burung pipit sering dianggap hama karena memakan...  
   <sub>soal-desa-sedang-3</sub>
10. Pupuk berguna untuk...  
   <sub>soal-desa-sedang-4</sub>
11. Hewan ternak yang menyusui anaknya adalah...  
   <sub>soal-desa-sedang-5</sub>
12. Orang-orangan sawah dipasang untuk...  
   <sub>soal-desa-sedang-6</sub>
13. Sistem pengairan sawah disebut...  
   <sub>soal-desa-sulit-2</sub>
14. Sistem pengairan sawah tradisional di Bali disebut...  
   <sub>soal-desa-sulit-3</sub>
15. Tikus di sawah dimakan ular, ular dimakan elang. Rangkaian ini disebut...  
   <sub>soal-desa-sulit-4</sub>
16. Kotoran sapi dapat diolah menjadi...  
   <sub>soal-desa-sulit-5</sub>
17. Hewan pemakan segala (tumbuhan dan daging) disebut...  
   <sub>soal-desa-sulit-6</sub>

### B45 (gaya: soal)

1. Membuang sampah yang benar adalah ke...  
   <sub>soal-lingkungan-mudah-1</sub>
2. Hutan yang gundul bisa menyebabkan...  
   <sub>soal-lingkungan-mudah-2</sub>
3. Menanam kembali pohon di hutan disebut...  
   <sub>soal-lingkungan-mudah-3</sub>
4. Pohon menghasilkan gas yang kita hirup, yaitu...  
   <sub>soal-lingkungan-mudah-4</sub>
5. Kalau melihat api unggun yang masih menyala di hutan, kita harus...  
   <sub>soal-lingkungan-mudah-5</sub>
6. Hewan langka di hutan sebaiknya...  
   <sub>soal-lingkungan-mudah-6</sub>
7. 3R untuk mengurangi sampah adalah Reduce, Reuse, dan...  
   <sub>soal-lingkungan-sedang-1</sub>
8. Contoh sampah organik adalah...  
   <sub>soal-lingkungan-sedang-2</sub>
9. Hutan disebut paru-paru dunia karena...  
   <sub>soal-lingkungan-sedang-3</sub>
10. Memakai botol minum sendiri termasuk...  
   <sub>soal-lingkungan-sedang-4</sub>
11. Penebangan hutan secara liar disebut...  
   <sub>soal-lingkungan-sedang-5</sub>
12. Kawasan yang melindungi hewan dan tumbuhan disebut...  
   <sub>soal-lingkungan-sedang-6</sub>
13. Gas yang diserap tumbuhan saat fotosintesis adalah...  
   <sub>soal-lingkungan-sulit-1</sub>
14. Naiknya suhu bumi karena gas rumah kaca disebut...  
   <sub>soal-lingkungan-sulit-2</sub>
15. Hutan bakau (mangrove) berguna untuk...  
   <sub>soal-lingkungan-sulit-3</sub>
16. Hewan yang hampir punah disebut hewan...  
   <sub>soal-lingkungan-sulit-4</sub>
17. Contoh sumber energi yang dapat diperbarui adalah...  
   <sub>soal-lingkungan-sulit-5</sub>
18. Hutan hujan tropis terluas di Indonesia ada di pulau...  
   <sub>soal-lingkungan-sulit-6</sub>

### B46 (gaya: soal)

1. Air laut rasanya...  
   <sub>soal-laut-mudah-1</sub>
2. Hewan laut yang punya delapan lengan adalah...  
   <sub>soal-laut-mudah-2</sub>
3. Orang yang pekerjaannya menangkap ikan di laut disebut...  
   <sub>soal-laut-mudah-3</sub>
4. Hewan laut berbentuk bintang adalah...  
   <sub>soal-laut-mudah-4</sub>
5. Kepiting berjalan ke arah...  
   <sub>soal-laut-mudah-5</sub>
6. Garam dapur dibuat dari...  
   <sub>soal-laut-mudah-6</sub>
7. Paus bernapas menggunakan...  
   <sub>soal-laut-sedang-1</sub>
8. Rumah bagi banyak ikan di laut dangkal adalah...  
   <sub>soal-laut-sedang-2</sub>
9. Bangunan tinggi yang memberi tanda cahaya bagi kapal disebut...  
   <sub>soal-laut-sedang-3</sub>
10. Naik turunnya air laut disebut...  
   <sub>soal-laut-sedang-4</sub>
11. Indonesia disebut negara maritim karena...  
   <sub>soal-laut-sedang-5</sub>
12. Menangkap ikan dengan bom akan...  
   <sub>soal-laut-sedang-6</sub>
13. Hewan laut yang tubuhnya lunak dan bisa menyemprotkan tinta adalah...  
   <sub>soal-laut-sulit-1</sub>
14. Selat yang memisahkan Pulau Jawa dan Sumatra adalah Selat...  
   <sub>soal-laut-sulit-2</sub>
15. Taman laut terkenal di Sulawesi Utara adalah...  
   <sub>soal-laut-sulit-3</sub>
16. Perubahan air laut menjadi uap karena panas matahari disebut...  
   <sub>soal-laut-sulit-4</sub>
17. Kawasan Indonesia, Malaysia, Filipina dan sekitarnya dengan karang paling beragam disebut...  
   <sub>soal-laut-sulit-5</sub>
18. Hewan laut yang termasuk mamalia adalah...  
   <sub>soal-laut-sulit-6</sub>

### B47 (gaya: soal)

1. "Tujuh belas Agustus tahun empat lima..." adalah lagu...  
   <sub>soal-lagu-mudah-4</sub>
2. Bahasa persatuan Indonesia adalah bahasa...  
   <sub>soal-lagu-mudah-5</sub>
3. Saat menyanyikan Indonesia Raya, sikap kita...  
   <sub>soal-lagu-mudah-6</sub>
4. Semboyan Bhinneka Tunggal Ika artinya...  
   <sub>soal-lagu-sedang-1</sub>
5. Lagu "Garuda Pancasila" diciptakan oleh...  
   <sub>soal-lagu-sedang-2</sub>
6. Jumlah bulu pada sayap Garuda Pancasila masing-masing adalah...  
   <sub>soal-lagu-sedang-3</sub>
7. Lagu "Halo-Halo Bandung" diciptakan oleh...  
   <sub>soal-lagu-sedang-4</sub>
8. Lagu daerah "Rasa Sayange" berasal dari...  
   <sub>soal-lagu-sedang-5</sub>
9. Lagu daerah "Ampar-Ampar Pisang" berasal dari...  
   <sub>soal-lagu-sedang-6</sub>
10. Lagu "Indonesia Raya" pertama kali diperdengarkan pada peristiwa...  
   <sub>soal-lagu-sulit-1</sub>
11. Lagu "Hari Merdeka" diciptakan oleh...  
   <sub>soal-lagu-sulit-2</sub>
12. Perisai di dada Garuda Pancasila terbagi menjadi ... ruang.  
   <sub>soal-lagu-sulit-3</sub>
13. Semboyan Bhinneka Tunggal Ika diambil dari kitab...  
   <sub>soal-lagu-sulit-4</sub>
14. Lagu "Bagimu Negeri" diciptakan oleh...  
   <sub>soal-lagu-sulit-5</sub>
15. Lagu "Bengawan Solo" diciptakan oleh...  
   <sub>soal-lagu-sulit-6</sub>

### B48 (gaya: soal)

1. Orang yang mengantar surat dan paket adalah...  
   <sub>soal-profesi-mudah-1</sub>
2. Orang yang mengatur lalu lintas di jalan adalah...  
   <sub>soal-profesi-mudah-2</sub>
3. Kalau sakit, kita berobat ke...  
   <sub>soal-profesi-mudah-3</sub>
4. Orang yang memadamkan kebakaran adalah...  
   <sub>soal-profesi-mudah-4</sub>
5. Tempat meminjam buku adalah...  
   <sub>soal-profesi-mudah-5</sub>
6. Tempat menabung uang adalah...  
   <sub>soal-profesi-mudah-6</sub>
7. Nomor telepon darurat polisi di Indonesia adalah...  
   <sub>soal-profesi-sedang-1</sub>
8. Fasilitas umum harus kita...  
   <sub>soal-profesi-sedang-2</sub>
9. Orang yang membuat rancangan gedung disebut...  
   <sub>soal-profesi-sedang-3</sub>
10. Tempat menunggu bus disebut...  
   <sub>soal-profesi-sedang-4</sub>
11. Orang yang membuat dan menjual roti disebut...  
   <sub>soal-profesi-sedang-5</sub>
12. Apotek adalah tempat untuk...  
   <sub>soal-profesi-sedang-6</sub>
13. Jasa yang mengirim barang dan uang milik negara di Indonesia adalah...  
   <sub>soal-profesi-sulit-1</sub>
14. Perusahaan yang menyediakan listrik di Indonesia adalah...  
   <sub>soal-profesi-sulit-2</sub>
15. Pemimpin sebuah kota disebut...  
   <sub>soal-profesi-sulit-3</sub>
16. Kegiatan menukar barang dengan barang disebut...  
   <sub>soal-profesi-sulit-4</sub>
17. Uang yang dibayarkan warga kepada negara untuk membangun fasilitas umum disebut...  
   <sub>soal-profesi-sulit-5</sub>
18. Orang yang membela orang lain di pengadilan disebut...  
   <sub>soal-profesi-sulit-6</sub>

### B49 (gaya: soal)

1. Lawan kata "besar" adalah...  
   <sub>soal-bahasa-mudah-1</sub>
2. Lawan kata "siang" adalah...  
   <sub>soal-bahasa-mudah-2</sub>
3. Huruf pertama nama orang ditulis dengan huruf...  
   <sub>soal-bahasa-mudah-3</sub>
4. Kalimat tanya diakhiri dengan tanda...  
   <sub>soal-bahasa-mudah-4</sub>
5. Persamaan kata "pandai" adalah...  
   <sub>soal-bahasa-mudah-5</sub>
6. Kata "bus" diawali huruf...  
   <sub>soal-bahasa-mudah-6</sub>
7. Sinonim kata "gembira" adalah...  
   <sub>soal-bahasa-sedang-1</sub>
8. Antonim kata "ramai" adalah...  
   <sub>soal-bahasa-sedang-2</sub>
9. "Ayo, buang sampah pada tempatnya!" termasuk kalimat...  
   <sub>soal-bahasa-sedang-3</sub>
10. Kata baku yang benar adalah...  
   <sub>soal-bahasa-sedang-4</sub>
11. "Jangan menyeberang sembarangan!" termasuk kalimat...  
   <sub>soal-bahasa-sedang-6</sub>
12. Imbuhan "me-" pada kata "sapu" menjadi...  
   <sub>soal-bahasa-sulit-2</sub>
13. Ide pokok paragraf biasanya terdapat pada...  
   <sub>soal-bahasa-sulit-3</sub>
14. Kata "dibaca" mendapat imbuhan...  
   <sub>soal-bahasa-sulit-4</sub>
15. "Kota itu bersih seperti kaca" adalah contoh majas...  
   <sub>soal-bahasa-sulit-5</sub>
16. Penulisan yang benar adalah...  
   <sub>soal-bahasa-sulit-6</sub>

### B50 (gaya: soal)

1. Kendaraan yang berjalan di atas rel adalah...  
   <sub>soal-transport-mudah-1</sub>
2. Orang yang mengemudikan kereta api disebut...  
   <sub>soal-transport-mudah-2</sub>
3. Kendaraan yang terbang di udara adalah...  
   <sub>soal-transport-mudah-3</sub>
4. Tempat naik dan turun kereta api adalah...  
   <sub>soal-transport-mudah-4</sub>
5. Saat menunggu kereta, kita berdiri di belakang...  
   <sub>soal-transport-mudah-5</sub>
6. Kendaraan beroda dua yang dikayuh adalah...  
   <sub>soal-transport-mudah-6</sub>
7. Tempat berhenti kapal laut disebut...  
   <sub>soal-transport-sedang-1</sub>
8. Bagian kereta yang menarik gerbong disebut...  
   <sub>soal-transport-sedang-2</sub>
9. Kendaraan yang paling sedikit menimbulkan polusi adalah...  
   <sub>soal-transport-sedang-3</sub>
10. Kereta listrik di Jakarta dan sekitarnya disebut...  
   <sub>soal-transport-sedang-4</sub>
11. Kendaraan tradisional beroda tiga yang dikayuh adalah...  
   <sub>soal-transport-sedang-5</sub>
12. Alat transportasi yang ditarik kuda disebut...  
   <sub>soal-transport-sedang-6</sub>
13. Kereta api pertama di Indonesia dibangun pada tahun 1867 di...  
   <sub>soal-transport-sulit-1</sub>
14. Kereta yang berjalan di bawah tanah di Jakarta adalah...  
   <sub>soal-transport-sulit-2</sub>
15. Energi yang menggerakkan KRL adalah energi...  
   <sub>soal-transport-sulit-3</sub>
16. Kereta api cepat pertama di Indonesia menghubungkan Jakarta dan...  
   <sub>soal-transport-sulit-4</sub>
17. Lokomotif zaman dulu digerakkan oleh...  
   <sub>soal-transport-sulit-5</sub>
18. Jarak 120 km ditempuh kereta dalam 2 jam. Kecepatannya...  
   <sub>soal-transport-sulit-6</sub>

### B51 (gaya: soal)

1. Matahari terbenam di sebelah...  
   <sub>soal-peta-mudah-1</sub>
2. Ibu kota negara Indonesia yang baru bernama...  
   <sub>soal-peta-mudah-2</sub>
3. Gambar permukaan bumi pada kertas disebut...  
   <sub>soal-peta-mudah-3</sub>
4. Alat penunjuk arah mata angin adalah...  
   <sub>soal-peta-mudah-4</sub>
5. Pulau tempat kota Jakarta berada adalah...  
   <sub>soal-peta-mudah-5</sub>
6. Warna biru pada peta biasanya menunjukkan...  
   <sub>soal-peta-mudah-6</sub>
7. Arah di antara utara dan timur disebut...  
   <sub>soal-peta-sedang-1</sub>
8. Pulau terbesar di Indonesia adalah...  
   <sub>soal-peta-sedang-2</sub>
9. Keterangan simbol-simbol pada peta disebut...  
   <sub>soal-peta-sedang-4</sub>
10. Ibu kota Provinsi Sumatra Utara adalah...  
   <sub>soal-peta-sedang-5</sub>
11. Garis khayal yang membagi bumi menjadi utara dan selatan disebut...  
   <sub>soal-peta-sedang-6</sub>
12. Skala peta 1 : 100.000 artinya 1 cm di peta sama dengan ... di jarak sebenarnya.  
   <sub>soal-peta-sulit-1</sub>
13. Jarak di peta 5 cm dengan skala 1 : 200.000. Jarak sebenarnya...  
   <sub>soal-peta-sulit-2</sub>
14. Kota yang dilewati garis khatulistiwa adalah...  
   <sub>soal-peta-sulit-3</sub>
15. Jumlah provinsi di Indonesia saat ini adalah...  
   <sub>soal-peta-sulit-4</sub>
16. Arah yang berlawanan dengan barat laut adalah...  
   <sub>soal-peta-sulit-6</sub>

### B52 (gaya: soal)

1. Buah berwarna kuning yang disukai monyet adalah...  
   <sub>soal-gizi-mudah-1</sub>
2. Sebelum makan, kita harus...  
   <sub>soal-gizi-mudah-2</sub>
3. Sayur berwarna oranye yang baik untuk mata adalah...  
   <sub>soal-gizi-mudah-3</sub>
4. Makanan pokok sebagian besar orang Indonesia adalah...  
   <sub>soal-gizi-mudah-4</sub>
5. Minuman yang paling sehat adalah...  
   <sub>soal-gizi-mudah-5</sub>
6. Buah dan sayur harus ... sebelum dimakan.  
   <sub>soal-gizi-mudah-6</sub>
7. Nasi, jagung, dan ubi mengandung banyak...  
   <sub>soal-gizi-sedang-1</sub>
8. Ikan, telur, dan tempe mengandung banyak...  
   <sub>soal-gizi-sedang-2</sub>
9. Jeruk banyak mengandung vitamin...  
   <sub>soal-gizi-sedang-3</sub>
10. Tempe dibuat dari...  
   <sub>soal-gizi-sedang-4</sub>
11. Kekurangan vitamin A bisa menyebabkan...  
   <sub>soal-gizi-sedang-5</sub>
12. Susu baik untuk kesehatan...  
   <sub>soal-gizi-sedang-6</sub>
13. Kekurangan vitamin C dapat menyebabkan penyakit...  
   <sub>soal-gizi-sulit-1</sub>
14. Kekurangan zat besi dapat menyebabkan...  
   <sub>soal-gizi-sulit-2</sub>
15. Kekurangan yodium dapat menyebabkan penyakit...  
   <sub>soal-gizi-sulit-3</sub>
16. Pedoman makan sehat di Indonesia sekarang disebut...  
   <sub>soal-gizi-sulit-4</sub>
17. Vitamin yang dibentuk kulit dengan bantuan sinar matahari pagi adalah vitamin...  
   <sub>soal-gizi-sulit-5</sub>
18. Zat makanan yang berfungsi sebagai cadangan energi adalah...  
   <sub>soal-gizi-sulit-6</sub>

### B53 (gaya: soal)

1. Alat untuk menimbang beras di pasar adalah...  
   <sub>soal-timbang-mudah-1</sub>
2. Mana yang lebih berat?  
   <sub>soal-timbang-mudah-2</sub>
3. 2 kg beras + 3 kg beras = ... kg  
   <sub>soal-timbang-mudah-3</sub>
4. Satuan berat yang sering dipakai di pasar adalah...  
   <sub>soal-timbang-mudah-4</sub>
5. Ibu membeli 4 kg gula, dipakai 1 kg. Sisanya ... kg  
   <sub>soal-timbang-mudah-5</sub>
6. Satuan untuk mengukur minyak goreng adalah...  
   <sub>soal-timbang-mudah-6</sub>
7. 1 kg sama dengan ... gram  
   <sub>soal-timbang-sedang-1</sub>
8. 1 kg sama dengan ... ons  
   <sub>soal-timbang-sedang-2</sub>
9. Setengah kilogram sama dengan ... gram  
   <sub>soal-timbang-sedang-3</sub>
10. 3 karung beras masing-masing 5 kg. Beratnya ... kg  
   <sub>soal-timbang-sedang-4</sub>
11. 2 liter sama dengan ... mililiter  
   <sub>soal-timbang-sedang-5</sub>
12. Ibu membeli 2 kg cabai dan 5 ons bawang. Totalnya ... gram  
   <sub>soal-timbang-sedang-6</sub>
13. 1 kuintal sama dengan ... kg  
   <sub>soal-timbang-sulit-1</sub>
14. 2,5 kg + 750 gram = ... gram  
   <sub>soal-timbang-sulit-2</sub>
15. 1 ton beras dibagi rata ke 4 toko. Tiap toko mendapat ... kg  
   <sub>soal-timbang-sulit-3</sub>
16. Harga 1 kg telur Rp28.000. Harga 1/2 kg adalah...  
   <sub>soal-timbang-sulit-4</sub>
17. Berat bersih disebut...  
   <sub>soal-timbang-sulit-5</sub>
18. Bruto sekarung gula 52 kg, taranya 2 kg. Netonya ... kg  
   <sub>soal-timbang-sulit-6</sub>

### B54 (gaya: soal)

1. Hewan berbelalai panjang adalah...  
   <sub>soal-hewan-mudah-1</sub>
2. Hewan berleher paling panjang adalah...  
   <sub>soal-hewan-mudah-2</sub>
3. Harimau termasuk hewan pemakan...  
   <sub>soal-hewan-mudah-3</sub>
4. Hewan yang tidur menggantung terbalik adalah...  
   <sub>soal-hewan-mudah-4</sub>
5. Kura-kura berjalan dengan...  
   <sub>soal-hewan-mudah-5</sub>
6. Burung yang bisa menirukan suara manusia adalah...  
   <sub>soal-hewan-mudah-6</sub>
7. Zebra memiliki kulit bercorak...  
   <sub>soal-hewan-sedang-1</sub>
8. Hewan yang menyimpan cadangan lemak di punuknya adalah...  
   <sub>soal-hewan-sedang-2</sub>
9. Hewan yang bisa mengubah warna kulitnya adalah...  
   <sub>soal-hewan-sedang-3</sub>
10. Kelinci, kambing, dan rusa termasuk hewan...  
   <sub>soal-hewan-sedang-4</sub>
11. Hewan yang aktif mencari makan di malam hari disebut hewan...  
   <sub>soal-hewan-sedang-5</sub>
12. Katak termasuk hewan...  
   <sub>soal-hewan-sedang-6</sub>
13. Hewan yang melindungi diri dengan mengeluarkan bau busuk adalah...  
   <sub>soal-hewan-sulit-1</sub>
14. Cicak memutuskan ekornya untuk melindungi diri. Ini disebut...  
   <sub>soal-hewan-sulit-2</sub>
15. Trenggiling melindungi diri dengan cara...  
   <sub>soal-hewan-sulit-3</sub>
16. Hewan berdarah dingin yang bersisik, contohnya buaya, termasuk kelompok...  
   <sub>soal-hewan-sulit-4</sub>
17. Gajah Sumatra termasuk satwa yang...  
   <sub>soal-hewan-sulit-5</sub>
18. Hewan yang dapat hidup di dua alam (air dan darat) disebut...  
   <sub>soal-hewan-sulit-6</sub>

### B55 (gaya: soal)

1. Kadal raksasa yang hanya ada di Indonesia adalah...  
   <sub>soal-langka-mudah-1</sub>
2. Kera besar berbulu jingga dari Kalimantan adalah...  
   <sub>soal-langka-mudah-2</sub>
3. Burung cendrawasih berasal dari...  
   <sub>soal-langka-mudah-3</sub>
4. Badak bercula satu hidup di Taman Nasional...  
   <sub>soal-langka-mudah-4</sub>
5. Hewan langka harus kita...  
   <sub>soal-langka-mudah-5</sub>
6. Harimau yang masih ada di Indonesia adalah harimau...  
   <sub>soal-langka-mudah-6</sub>
7. Anoa adalah hewan khas dari pulau...  
   <sub>soal-langka-sedang-1</sub>
8. Burung maleo bertelur di...  
   <sub>soal-langka-sedang-2</sub>
9. Jalak Bali berwarna...  
   <sub>soal-langka-sedang-3</sub>
10. Tarsius adalah primata kecil bermata besar dari...  
   <sub>soal-langka-sedang-4</sub>
11. Babirusa adalah hewan khas dari...  
   <sub>soal-langka-sedang-5</sub>
12. Komodo termasuk hewan...  
   <sub>soal-langka-sedang-6</sub>
13. Garis khayal yang memisahkan fauna Asia dan peralihan di Indonesia disebut garis...  
   <sub>soal-langka-sulit-1</sub>
14. Fauna di Papua mirip dengan fauna di...  
   <sub>soal-langka-sulit-2</sub>
15. Hewan khas Papua yang tidak bisa terbang adalah...  
   <sub>soal-langka-sulit-3</sub>
16. Cara melestarikan hewan di luar habitat aslinya, misalnya di kebun binatang, disebut...  
   <sub>soal-langka-sulit-4</sub>
17. Pesut Mahakam adalah lumba-lumba air tawar dari...  
   <sub>soal-langka-sulit-5</sub>
18. Elang Jawa menjadi lambang...  
   <sub>soal-langka-sulit-6</sub>

### B56 (gaya: soal)

1. Pramuka untuk anak usia 7–10 tahun disebut...  
   <sub>soal-pramuka-mudah-1</sub>
2. Rumah kain untuk berkemah disebut...  
   <sub>soal-pramuka-mudah-2</sub>
3. Api besar di malam perkemahan disebut...  
   <sub>soal-pramuka-mudah-3</sub>
4. Warna seragam pramuka adalah...  
   <sub>soal-pramuka-mudah-4</sub>
5. Salam pramuka diucapkan...  
   <sub>soal-pramuka-mudah-5</sub>
6. Sebelum tidur di tenda, api unggun harus...  
   <sub>soal-pramuka-mudah-6</sub>
7. Bapak Pramuka Indonesia adalah...  
   <sub>soal-pramuka-sedang-1</sub>
8. Hari Pramuka diperingati setiap tanggal...  
   <sub>soal-pramuka-sedang-2</sub>
9. Janji pramuka penggalang disebut...  
   <sub>soal-pramuka-sedang-3</sub>
10. Kode Kehormatan pramuka penggalang yang berisi 10 butir disebut...  
   <sub>soal-pramuka-sedang-4</sub>
11. Simpul untuk mengikat tali ke tiang tenda adalah...  
   <sub>soal-pramuka-sedang-5</sub>
12. Lambang gerakan pramuka adalah...  
   <sub>soal-pramuka-sedang-6</sub>
13. Bapak Pandu Sedunia adalah...  
   <sub>soal-pramuka-sulit-1</sub>
14. Isyarat yang memakai kode titik dan garis disebut...  
   <sub>soal-pramuka-sulit-2</sub>
15. Isyarat yang menggunakan dua bendera disebut...  
   <sub>soal-pramuka-sulit-3</sub>
16. Huruf "SOS" dalam sandi Morse berarti...  
   <sub>soal-pramuka-sulit-4</sub>
17. Tingkatan pramuka usia 21–25 tahun disebut...  
   <sub>soal-pramuka-sulit-5</sub>
18. Dasa Dharma butir pertama: Takwa kepada...  
   <sub>soal-pramuka-sulit-6</sub>

### B57 (gaya: soal)

1. Hujan turun dari...  
   <sub>soal-bumi-mudah-1</sub>
2. Busur warna-warni di langit setelah hujan disebut...  
   <sub>soal-bumi-mudah-2</sub>
3. Gunung yang masih bisa meletus disebut gunung...  
   <sub>soal-bumi-mudah-3</sub>
4. Di puncak gunung, udaranya terasa...  
   <sub>soal-bumi-mudah-4</sub>
5. Indonesia punya dua musim, yaitu musim hujan dan musim...  
   <sub>soal-bumi-mudah-5</sub>
6. Tetes air di daun pada pagi hari disebut...  
   <sub>soal-bumi-mudah-6</sub>
7. Perubahan uap air menjadi titik-titik air disebut...  
   <sub>soal-bumi-sedang-1</sub>
8. Gunung tertinggi di Pulau Jawa adalah...  
   <sub>soal-bumi-sedang-2</sub>
9. Lapisan udara yang menyelimuti bumi disebut...  
   <sub>soal-bumi-sedang-3</sub>
10. Alat untuk mengukur suhu udara adalah...  
   <sub>soal-bumi-sedang-4</sub>
11. Kebun teh banyak ditemukan di daerah...  
   <sub>soal-bumi-sedang-5</sub>
12. Batuan cair yang keluar dari gunung berapi disebut...  
   <sub>soal-bumi-sedang-6</sub>
13. Gunung tertinggi di Indonesia adalah...  
   <sub>soal-bumi-sulit-1</sub>
14. Indonesia banyak gunung berapi karena berada di...  
   <sub>soal-bumi-sulit-2</sub>
15. Alat untuk mengukur kekuatan gempa adalah...  
   <sub>soal-bumi-sulit-3</sub>
16. Letusan gunung yang pada tahun 1815 mengubah cuaca dunia adalah Gunung...  
   <sub>soal-bumi-sulit-4</sub>
17. Alat untuk mengukur tekanan udara adalah...  
   <sub>soal-bumi-sulit-5</sub>
18. Angin yang bertiup dari gunung ke lembah pada malam hari disebut angin...  
   <sub>soal-bumi-sulit-6</sub>

### B58 (gaya: soal)

1. Candi Buddha terbesar di dunia yang ada di Indonesia adalah...  
   <sub>soal-candi-mudah-1</sub>
2. Candi Prambanan adalah candi...  
   <sub>soal-candi-mudah-2</sub>
3. Candi dibuat dari...  
   <sub>soal-candi-mudah-3</sub>
4. Kain bermotif khas Indonesia yang diakui dunia adalah...  
   <sub>soal-candi-mudah-4</sub>
5. Alat musik dari bambu yang digoyang adalah...  
   <sub>soal-candi-mudah-5</sub>
6. Peninggalan sejarah harus kita...  
   <sub>soal-candi-mudah-6</sub>
7. Candi Borobudur dibangun pada masa Dinasti...  
   <sub>soal-candi-sedang-1</sub>
8. Legenda Roro Jonggrang berkaitan dengan Candi...  
   <sub>soal-candi-sedang-2</sub>
9. Kerajaan Hindu tertua di Indonesia adalah...  
   <sub>soal-candi-sedang-3</sub>
10. Patih Majapahit yang terkenal dengan Sumpah Palapa adalah...  
   <sub>soal-candi-sedang-4</sub>
11. Alat musik Gamelan berasal dari...  
   <sub>soal-candi-sedang-5</sub>
12. Relief pada dinding candi berisi...  
   <sub>soal-candi-sedang-6</sub>
13. Kerajaan maritim besar yang berpusat di Palembang adalah...  
   <sub>soal-candi-sulit-1</sub>
14. Prasasti peninggalan Kerajaan Tarumanegara yang ada telapak kakinya adalah...  
   <sub>soal-candi-sulit-2</sub>
15. Raja Majapahit yang membawa kerajaan ke masa kejayaan adalah...  
   <sub>soal-candi-sulit-3</sub>
16. Jumlah stupa berlubang di tingkat atas Borobudur adalah...  
   <sub>soal-candi-sulit-4</sub>
17. Kitab Negarakertagama ditulis oleh...  
   <sub>soal-candi-sulit-5</sub>
18. Candi Borobudur ditetapkan sebagai Warisan Dunia UNESCO pada tahun...  
   <sub>soal-candi-sulit-6</sub>

### B59 (gaya: soal)

1. Urutan menanam padi  
   <sub>urut-tanam-1</sub>
2. Dari padi menjadi nasi  
   <sub>urut-tanam-2</sub>
3. Pertumbuhan biji kacang  
   <sub>urut-tanam-3</sub>
4. Cara menyeberang jalan  
   <sub>urut-seberang-4</sub>
5. Bersepeda dengan aman  
   <sub>urut-seberang-5</sub>
6. Mengirim surat lewat pos  
   <sub>urut-seberang-6</sub>
7. Naik kereta api  
   <sub>urut-kereta-7</sub>
8. Perjalanan kereta  
   <sub>urut-kereta-8</sub>
9. Daur hidup kupu-kupu  
   <sub>urut-daur-9</sub>
10. Daur hidup katak  
   <sub>urut-daur-10</sub>
11. Daur hidup ayam  
   <sub>urut-daur-11</sub>
12. Mendirikan tenda  
   <sub>urut-kemah-12</sub>
13. Daur air  
   <sub>urut-kemah-13</sub>
14. Membuat batik tulis  
   <sub>urut-batik-14</sub>
15. Urutan kerajaan dari yang tertua  
   <sub>urut-batik-15</sub>
16. Kita membacanya di sekolah  
   <sub>tebak-1</sub>
17. Ditendang saat main sepak...  
   <sub>tebak-2</sub>
18. Berenang di kolam  
   <sub>tebak-3</sub>
19. Hewan penghasil susu  
   <sub>tebak-4</sub>
20. Ditanam di sawah  
   <sub>tebak-5</sub>

### B60 (gaya: soal)

1. Dipakai di kepala  
   <sub>tebak-6</sub>
2. Hewan yang bisa ditunggangi  
   <sub>tebak-7</sub>
3. Tempat kita tinggal  
   <sub>tebak-8</sub>
4. Tempat kita belajar bersama guru  
   <sub>tebak-9</sub>
5. Kendaraan beroda dua yang dikayuh  
   <sub>tebak-10</sub>
6. Muncul di langit setelah hujan  
   <sub>tebak-11</sub>
7. Bagian rumah untuk melihat keluar  
   <sub>tebak-12</sub>
8. Hewan bertelinga panjang suka wortel  
   <sub>tebak-13</sub>
9. Merah putih dikibarkan di tiang  
   <sub>tebak-14</sub>
10. Bebas dari penjajahan  
   <sub>tebak-15</sub>
11. Orang yang bekerja di sawah  
   <sub>tebak-16</sub>
12. ayah  
   <sub>tebak-18</sub>
13. bendera  
   <sub>tebak-19</sub>
14. padi  
   <sub>tebak-20</sub>
15. nasi  
   <sub>tebak-21</sub>
16. royong  
   <sub>tebak-23</sub>
17. Kereta berangkat pukul berapa?  
   <sub>jam-1</sub>
18. Jam stasiun menunjukkan pukul berapa?  
   <sub>jam-2</sub>
19. Gambar ini adalah Rumah Gadang. Rumah adat ini berasal dari provinsi...  
   <sub>rumah-rumah-gadang</sub>
20. Gambar ini adalah Rumah Joglo. Rumah adat ini berasal dari provinsi...  
   <sub>rumah-rumah-joglo</sub>

### B61 (gaya: soal)

1. Gambar ini adalah Honai. Rumah adat ini berasal dari provinsi...  
   <sub>rumah-honai</sub>
2. Gambar ini adalah Tongkonan. Rumah adat ini berasal dari provinsi...  
   <sub>rumah-tongkonan</sub>
