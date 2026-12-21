# Handoff: Generate Audio Google AI Studio (TTS)

## Status ringkas
- Selesai: L03 (20), L04 (20), L05 (3), P01 (20), P02 (20), P03 (20), P04 (3) = 106 file, plus G01 2 dari 3 = **108 klik unduh**.
- **Sisa 1 kalimat G01** (suara Sulafat): `L1-P2-win` ("Hebat! Kamu pandai berbahasa Indonesia.").
- Setelah user ganti model manual ke gemini-2.5-pro-preview-tts, L1-P2-2 berhasil diunduh, lalu kuota habis lagi saat L1-P2-win. Dialog kuota sudah ditutup. Kuota reset sekitar 15 jam. Dilewati: tidak ada. Diulang: `L5-P2-win`.
- Unduhan tidak bisa diverifikasi di disk (Chrome memblokir chrome://downloads). Nama file generik, jadi urutan file = urutan di tabel di bawah. Mohon cek jumlah file di folder Downloads (target total 109).

## Aturan asli dari pengguna
- Temperature 0.7. Voice: L03-L05 Puck, P01-P04 Aoede, G01 Sulafat.
- Teks gaya (salin persis; di model 3.1/2.5 dimasukkan ke kolom **Scene** karena tidak ada kolom Style): "Sama seperti gaya narator, tapi diucapkan sebagai tokoh yang sedang menyapa anak secara langsung: lebih akrab, seperti mengobrol, sedikit lebih ekspresif. Kalimat penutup misi diucapkan dengan bangga dan gembira."
- Per kalimat: kosongkan field Text, isi hanya teks kalimat, Run, unduh SEKALI. Jangan ubah teks, jangan unduh ulang, jangan hapus/ganti nama file.
- Gagal dua kali: lewati dan catat ID. Hasil salah: ulangi saat itu juga dan catat "diulang".
- Berhenti dan lapor bila diminta login, bayar/upgrade, atau muncul kuota. Jangan klik tombol "Choose a Google AI plan" atau "Set up API billing", cukup tutup dialog dengan X.
- Instruksi model terakhir dari pengguna: bila limit, pakai gemini-2.5-pro-preview-tts, lalu gemini-2.5-flash-preview-tts, sesuaikan teks gaya, dan berhenti hanya bila tidak ada model lain.

## Cara melanjutkan G01
1. Ganti model manual atau tunggu kuota reset (sekitar 15 jam). Bila modelnya punya kolom Style, isi Style dengan teks gaya di atas. Bila tidak, isi Scene.
2. Pastikan voice **Sulafat**, temperature 0.7.
3. Field Text saat ini berisi teks L1-P2-win. Cukup Run, pastikan audio baru muncul, unduh sekali.
4. Lapor hasil akhir (total target 109 file).

## Catatan teknis UI (Chrome, tab AI Studio, frame 1434x840, Mac: pakai Cmd)
- Field Text (680,375); Run (1098,806); Download (906,806); Scene (680,133).
- Kartu model di panel kanan ~(1294,85-118) membuka pemilih model (cari "tts").
- Kartu Speaker membuka panel Speaker settings: kolom cari voice, klik hasilnya, tutup X (1408,31).
- Pola per kalimat: klik Download, tunggu 1 dtk, klik Text, Cmd+A, ketik kalimat, Run, tunggu 7-8 dtk, cek screenshot.

## Model yang dipakai (bukan satu model untuk semua batch)
gemini-3.8-flash-tts, gemini-3.8-flash-lite-tts, gemini-3.1-flash-tts-preview, gemini-2.5-pro-preview-tts, gemini-2.5-flash-preview-tts. Model 3.1 dan 2.5 ditandai deprecated (shutdown 30 Jan 2027).

## Urutan unduhan (urutan = urutan file yang diunduh)
| No | Batch | Voice | ID | Kalimat | Model | Status |
|---|---|---|---|---|---|---|
| 1 | L03 | Puck | L5-P2-2 | Di kota ada banyak pekerjaan dan tempat umum. Kamu tahu apa saja? | gemini-3.8-flash-tts | diunduh |
| 2 | L03 | Puck | L5-P2-win | Pintar! Suratmu akan Bapak antar dengan cepat. | gemini-3.8-flash-tts | diunduh (diulang 1x; hasil pertama salah, tidak diunduh) |
| 3 | L03 | Puck | L5-P5-1 | Wah, balon-balon dari toko terbang ke mana-mana! | gemini-3.8-flash-tts | diunduh |
| 4 | L03 | Puck | L5-P5-2 | Tangkap balon yang membawa jawaban benar, ya. | gemini-3.8-flash-tts | diunduh |
| 5 | L03 | Puck | L5-P5-win | Terima kasih sudah membantu! Kamu cekatan sekali. | gemini-3.8-flash-tts | diunduh |
| 6 | L03 | Puck | L6-P1-1 | Halo, Bapak masinis kereta api! | gemini-3.8-flash-tts | diunduh |
| 7 | L03 | Puck | L6-P1-2 | Kereta harus berangkat tepat waktu. Bantu Bapak membaca jam, ya. | gemini-3.8-flash-tts | diunduh |
| 8 | L03 | Puck | L6-P1-win | Tepat waktu! Kereta siap berangkat. | gemini-3.8-flash-tts | diunduh |
| 9 | L03 | Puck | L6-P3-1 | Label koper-koper ini memakai kode rahasia! | gemini-3.8-flash-tts | diunduh |
| 10 | L03 | Puck | L6-P3-2 | Bantu Bapak memecahkan kodenya supaya koper tidak tertukar. | gemini-3.8-flash-tts | diunduh |
| 11 | L03 | Puck | L6-P3-win | Semua koper sampai ke pemiliknya. Terima kasih! | gemini-3.8-flash-tts | diunduh |
| 12 | L03 | Puck | L6-P4-1 | Naik kereta harus tertib dan antre. | gemini-3.8-flash-tts | diunduh |
| 13 | L03 | Puck | L6-P4-2 | Coba susun langkah-langkahnya dengan benar. | gemini-3.8-flash-tts | diunduh |
| 14 | L03 | Puck | L6-P4-win | Penumpang yang tertib membuat perjalanan nyaman! | gemini-3.8-flash-tts | diunduh |
| 15 | L03 | Puck | L7-P2-1 | Buah dan sayur membuat tubuh sehat dan kuat! | gemini-3.8-flash-tts | diunduh |
| 16 | L03 | Puck | L7-P2-2 | Coba jawab kuis tentang makanan bergizi. | gemini-3.8-flash-tts | diunduh |
| 17 | L03 | Puck | L7-P2-win | Hebat! Jangan lupa makan buah setiap hari, ya. | gemini-3.8-flash-tts | diunduh |
| 18 | L03 | Puck | L7-P4-1 | Selamat datang di warung masakan nusantara! | gemini-3.8-flash-tts | diunduh |
| 19 | L03 | Puck | L7-P4-2 | Tiap daerah punya makanan khas. Pasangkan makanan dengan asalnya! | gemini-3.8-flash-tts | diunduh |
| 20 | L03 | Puck | L7-P4-win | Wah, kamu pecinta kuliner nusantara! | gemini-3.8-flash-tts | diunduh |
| 21 | L04 | Puck | L7-P5-1 | Aduh, gerobak jeruk terguling! | gemini-3.8-flash-tts | diunduh |
| 22 | L04 | Puck | L7-P5-2 | Tangkap jeruk yang membawa jawaban benar, ya. | gemini-3.8-flash-tts | diunduh |
| 23 | L04 | Puck | L7-P5-win | Jeruknya terselamatkan. Terima kasih! | gemini-3.8-flash-lite-tts | diunduh |
| 24 | L04 | Puck | L8-P1-1 | Halo! Aku pawang yang memberi makan satwa di sini. | gemini-3.8-flash-lite-tts | diunduh |
| 25 | L04 | Puck | L8-P1-2 | Bantu aku menyiapkan makanan yang tepat untuk setiap hewan. | gemini-3.8-flash-lite-tts | diunduh |
| 26 | L04 | Puck | L8-P1-win | Semua satwa kenyang. Terima kasih! | gemini-3.8-flash-lite-tts | diunduh |
| 27 | L04 | Puck | L8-P3-1 | Hewan tumbuh melalui beberapa tahap. | gemini-3.8-flash-lite-tts | diunduh |
| 28 | L04 | Puck | L8-P3-2 | Susun tahap-tahap daur hidupnya dari awal, ya. | gemini-3.8-flash-lite-tts | diunduh |
| 29 | L04 | Puck | L8-P3-win | Benar semua! Kamu paham daur hidup hewan. | gemini-3.8-flash-lite-tts | diunduh |
| 30 | L04 | Puck | L8-P5-1 | Setiap hewan punya rumah atau habitat yang berbeda. | gemini-3.8-flash-lite-tts | diunduh |
| 31 | L04 | Puck | L8-P5-2 | Cocokkan kartu hewan dengan habitatnya, ya. | gemini-3.8-flash-lite-tts | diunduh |
| 32 | L04 | Puck | L8-P5-win | Ingatanmu tajam seperti mata elang! | gemini-3.8-flash-lite-tts | diunduh |
| 33 | L04 | Puck | L9-P3-1 | Sebentar lagi malam. Kita harus mendirikan tenda! | gemini-3.8-flash-lite-tts | diunduh |
| 34 | L04 | Puck | L9-P3-win | Tenda berdiri kokoh. Kerja bagus! | gemini-3.8-flash-lite-tts | diunduh |
| 35 | L04 | Puck | L9-P4-1 | Aku baru turun dari puncak gunung! | gemini-3.8-flash-lite-tts | diunduh |
| 36 | L04 | Puck | L9-P4-2 | Banyak hal seru tentang bumi dan cuaca. Coba jawab kuisku. | gemini-3.8-flash-lite-tts | diunduh |
| 37 | L04 | Puck | L9-P4-win | Kamu siap jadi pendaki gunung! | gemini-3.8-flash-lite-tts | diunduh |
| 38 | L04 | Puck | L10-P1-1 | Selamat datang, cucuku. Mbah menjaga candi ini sejak muda. | gemini-3.8-flash-lite-tts | diunduh |
| 39 | L04 | Puck | L10-P1-2 | Mbah punya gambar rumah adat yang teracak. Bisakah kamu menyusunnya? | gemini-3.8-flash-lite-tts | diunduh |
| 40 | L04 | Puck | L10-P1-win | Pintar! Rumah adat juga warisan budaya kita. | gemini-3.8-flash-lite-tts | diunduh |
| 41 | L05 | Puck | L10-P5-1 | Ini ujian terakhirmu, Penjelajah Nusantara! | gemini-3.8-flash-lite-tts | diunduh |
| 42 | L05 | Puck | L10-P5-2 | Cocokkan kartu-kartu pahlawan dan jasanya. Semangat! | gemini-3.8-flash-lite-tts | diunduh |
| 43 | L05 | Puck | L10-P5-win | Selamat! Kamu sudah menjelajahi seluruh nusantara! | gemini-3.8-flash-lite-tts | diunduh |
| 44 | P01 | Aoede | L1-P5-1 | Nak, Ibu sedang mengajari cara menanam padi. | gemini-3.8-flash-lite-tts | diunduh |
| 45 | P01 | Aoede | L1-P5-2 | Susun langkah-langkahnya dari yang pertama sampai terakhir, ya. | gemini-3.8-flash-lite-tts | diunduh |
| 46 | P01 | Aoede | L1-P5-win | Betul semua! Sekarang kamu tahu dari mana nasi berasal. | gemini-3.8-flash-lite-tts | diunduh |
| 47 | P01 | Aoede | L2-P3-1 | Ada orang yang membuang sampah di labirin hutan. Sedih sekali. | gemini-3.8-flash-lite-tts | diunduh |
| 48 | P01 | Aoede | L2-P3-2 | Masuk ke labirin, pungut semua sampahnya, lalu cari jalan keluar! | gemini-3.8-flash-lite-tts | diunduh |
| 49 | P01 | Aoede | L2-P3-win | Hutan jadi bersih lagi. Terima kasih, pahlawan lingkungan! | gemini-3.1-flash-tts-preview | diunduh |
| 50 | P01 | Aoede | L2-P4-1 | Aku sedang meneliti makanan satwa hutan. | gemini-3.1-flash-tts-preview | diunduh |
| 51 | P01 | Aoede | L2-P4-2 | Bantu aku memasangkan setiap hewan dengan makanan kesukaannya. | gemini-3.1-flash-tts-preview | diunduh |
| 52 | P01 | Aoede | L2-P4-win | Tepat sekali! Catatan penelitianku jadi lengkap. | gemini-3.1-flash-tts-preview | diunduh |
| 53 | P01 | Aoede | L3-P2-1 | Selamat datang di Pondok Sejarah Pantai! | gemini-3.1-flash-tts-preview | diunduh |
| 54 | P01 | Aoede | L3-P2-2 | Cocokkan kartu nama pahlawan dengan jasanya. Ingat-ingat letak kartunya! | gemini-3.1-flash-tts-preview | diunduh |
| 55 | P01 | Aoede | L3-P2-win | Kamu kenal para pahlawan kita. Hebat! | gemini-3.1-flash-tts-preview | diunduh |
| 56 | P01 | Aoede | L3-P5-1 | Ikan-ikan Ibu melompat dari keranjang! | gemini-3.1-flash-tts-preview | diunduh |
| 57 | P01 | Aoede | L3-P5-2 | Tangkap ikan yang membawa jawaban benar, ya. | gemini-3.1-flash-tts-preview | diunduh |
| 58 | P01 | Aoede | L3-P5-win | Terima kasih! Ikannya kembali semua. | gemini-3.1-flash-tts-preview | diunduh |
| 59 | P01 | Aoede | L4-P2-1 | Ada dua lomba sekaligus: makan kerupuk dan bawa kelereng! | gemini-3.1-flash-tts-preview | diunduh |
| 60 | P01 | Aoede | L4-P2-2 | Gigit kerupuknya saat tepat di depan mulut. Lalu jaga kelereng supaya tidak jatuh dari sendok. | gemini-3.1-flash-tts-preview | diunduh |
| 61 | P01 | Aoede | L4-P2-win | Wah, cepat dan seimbang. Kamu hebat! | gemini-3.1-flash-tts-preview | diunduh |
| 62 | P01 | Aoede | L4-P4-1 | Halo! Aku pelatih paduan suara untuk upacara. | gemini-3.1-flash-tts-preview | diunduh |
| 63 | P01 | Aoede | L4-P4-2 | Apa kamu hafal lagu nasional dan lambang negara kita? | gemini-3.1-flash-tts-preview | diunduh |
| 64 | P02 | Aoede | L4-P4-win | Suaramu pasti merdu. Kamu hafal semuanya! | gemini-3.1-flash-tts-preview | diunduh |
| 65 | P02 | Aoede | L5-P3-1 | Menyeberang jalan dan bersepeda ada aturannya, lho. | gemini-3.1-flash-tts-preview | diunduh |
| 66 | P02 | Aoede | L5-P3-2 | Susun langkah-langkahnya dengan urutan yang benar. | gemini-3.1-flash-tts-preview | diunduh |
| 67 | P02 | Aoede | L5-P3-win | Tepat! Selalu ingat langkah-langkah itu, ya. | gemini-3.1-flash-tts-preview | diunduh |
| 68 | P02 | Aoede | L5-P4-1 | Ssst, ini perpustakaan kota. | gemini-3.1-flash-tts-preview | diunduh |
| 69 | P02 | Aoede | L5-P4-2 | Jawab kuis Bahasa Indonesia, nanti kamu boleh meminjam buku! | gemini-3.1-flash-tts-preview | diunduh |
| 70 | P02 | Aoede | L5-P4-win | Hebat! Kamu pasti rajin membaca. | gemini-3.1-flash-tts-preview | diunduh |
| 71 | P02 | Aoede | L6-P2-1 | Selamat datang di loket tiket! | gemini-3.1-flash-tts-preview | diunduh |
| 72 | P02 | Aoede | L6-P2-2 | Sebelum membeli tiket, jawab dulu kuis tentang alat transportasi. | gemini-3.1-flash-tts-preview | diunduh |
| 73 | P02 | Aoede | L6-P2-win | Ini tiketmu. Selamat jalan! | gemini-3.1-flash-tts-preview | diunduh |
| 74 | P02 | Aoede | L6-P5-1 | Ibu mau ke kota lain, tapi bingung membaca peta. | gemini-2.5-pro-preview-tts | diunduh |
| 75 | P02 | Aoede | L6-P5-2 | Bisa bantu Ibu menjawab soal tentang peta dan arah? | gemini-2.5-pro-preview-tts | diunduh |
| 76 | P02 | Aoede | L6-P5-win | Terima kasih! Sekarang Ibu tidak akan tersesat. | gemini-2.5-pro-preview-tts | diunduh |
| 77 | P02 | Aoede | L7-P1-1 | Ayo, Nak, sayurnya segar-segar! | gemini-2.5-pro-preview-tts | diunduh |
| 78 | P02 | Aoede | L7-P1-2 | Kalau mau belanja, bayar dengan uang pas, ya. | gemini-2.5-pro-preview-tts | diunduh |
| 79 | P02 | Aoede | L7-P1-win | Uangnya pas semua. Pembeli yang cerdas! | gemini-2.5-pro-preview-tts | diunduh |
| 80 | P02 | Aoede | L7-P3-1 | Di pasar, semua barang ditimbang dulu. | gemini-2.5-pro-preview-tts | diunduh |
| 81 | P02 | Aoede | L7-P3-2 | Bantu Ibu menghitung berat dan ukuran barang, ya. | gemini-2.5-flash-preview-tts | diunduh |
| 82 | P02 | Aoede | L7-P3-win | Timbanganmu tepat sekali! | gemini-2.5-flash-preview-tts | diunduh |
| 83 | P02 | Aoede | L8-P2-1 | Aku dokter hewan di kebun binatang ini. | gemini-2.5-flash-preview-tts | diunduh |
| 84 | P03 | Aoede | L8-P2-2 | Untuk merawat hewan, kita harus mengenal mereka. Ayo jawab kuisku! | gemini-2.5-flash-preview-tts | diunduh |
| 85 | P03 | Aoede | L8-P2-win | Kamu cocok jadi dokter hewan! | gemini-2.5-flash-preview-tts | diunduh |
| 86 | P03 | Aoede | L8-P4-1 | Indonesia punya banyak satwa khas yang langka. | gemini-2.5-flash-preview-tts | diunduh |
| 87 | P03 | Aoede | L8-P4-2 | Seberapa kenal kamu dengan satwa nusantara? | gemini-2.5-flash-preview-tts | diunduh |
| 88 | P03 | Aoede | L8-P4-win | Hebat! Ayo kita lindungi satwa Indonesia. | gemini-2.5-flash-preview-tts | diunduh |
| 89 | P03 | Aoede | L9-P1-1 | Salam Pramuka! Kakak pembina perkemahan ini. | gemini-2.5-flash-preview-tts | diunduh |
| 90 | P03 | Aoede | L9-P1-2 | Apa kamu siap menjawab kuis tentang pramuka? | gemini-2.5-flash-preview-tts | diunduh |
| 91 | P03 | Aoede | L9-P1-win | Salam Pramuka! Kamu pramuka teladan. | gemini-2.5-flash-preview-tts | diunduh |
| 92 | P03 | Aoede | L9-P2-1 | Ibu memetik pucuk daun teh setiap pagi. | gemini-2.5-flash-preview-tts | diunduh |
| 93 | P03 | Aoede | L9-P2-2 | Angin bertiup kencang! Tangkap daun yang jawabannya benar. | gemini-2.5-flash-preview-tts | diunduh |
| 94 | P03 | Aoede | L9-P2-win | Keranjang teh Ibu penuh. Terima kasih! | gemini-2.5-flash-preview-tts | diunduh |
| 95 | P03 | Aoede | L9-P5-1 | Regu kami menemukan pesan bersandi di pohon! | gemini-2.5-flash-preview-tts | diunduh |
| 96 | P03 | Aoede | L9-P5-2 | Pecahkan sandinya supaya kita tahu jalan menuju pos berikutnya. | gemini-2.5-flash-preview-tts | diunduh |
| 97 | P03 | Aoede | L9-P5-win | Sandi terpecahkan! Kamu penjelajah hebat. | gemini-2.5-flash-preview-tts | diunduh |
| 98 | P03 | Aoede | L10-P2-1 | Halo! Aku pemandu wisata candi. | gemini-2.5-flash-preview-tts | diunduh |
| 99 | P03 | Aoede | L10-P2-2 | Candi menyimpan banyak cerita sejarah. Ayo uji pengetahuanmu! | gemini-2.5-flash-preview-tts | diunduh |
| 100 | P03 | Aoede | L10-P2-win | Kamu tahu banyak tentang sejarah. Hebat! | gemini-2.5-flash-preview-tts | diunduh |
| 101 | P03 | Aoede | L10-P3-1 | Aku penari tradisional. Malam ini ada pentas tari! | gemini-2.5-flash-preview-tts | diunduh |
| 102 | P03 | Aoede | L10-P3-2 | Bantu aku memasangkan tarian dengan daerah asalnya. | gemini-2.5-flash-preview-tts | diunduh |
| 103 | P03 | Aoede | L10-P3-win | Indah sekali! Tarian kita beragam dan memesona. | gemini-2.5-flash-preview-tts | diunduh |
| 104 | P04 | Aoede | L10-P4-1 | Ini kain batik tulis buatan Ibu. | gemini-2.5-flash-preview-tts | diunduh |
| 105 | P04 | Aoede | L10-P4-2 | Susun urutan membatik, lalu urutan kerajaan di nusantara. | gemini-2.5-flash-preview-tts | diunduh |
| 106 | P04 | Aoede | L10-P4-win | Rapi sekali! Kamu pecinta budaya Indonesia. | gemini-2.5-flash-preview-tts | diunduh |
| 107 | G01 | Sulafat | L1-P2-1 | Selamat datang di sekolah kami! | gemini-2.5-flash-preview-tts | diunduh |
| 108 | G01 | Sulafat | L1-P2-2 | Huruf-huruf ini tercampur aduk. Ayo susun menjadi kata atau kalimat yang benar! | gemini-2.5-pro-preview-tts | diunduh (model gemini-2.5-pro-preview-tts, setelah user ganti model) |
| 109 | G01 | Sulafat | L1-P2-win | Hebat! Kamu pandai berbahasa Indonesia. | gemini-2.5-flash-preview-tts | BELUM (kuota habis lagi di 2.5 Pro; teks masih terisi di field Text) |
