# Handoff: Batch TTS N02-N06 (Google AI Studio)

Status: **selesai, 71 dari 71 kalimat diunduh.** Tidak ada kalimat yang dilewati atau diulang.
Waktu kerja: 20-21 Desember 2026. Tab: aistudio.google.com/generate-speech (Audio, Playground).

## Pengaturan yang dipakai

- Voice: **Leda** (Speaker 1) untuk semua kalimat.
- Temperature: **0.7** (tetap sama setelah ganti model).
- Gaya "narator": N02-N03. Gaya "instruksi": N04-N06.
- Teks gaya persis seperti di perintah awal. Pada model 3.8 diisi di kolom **Style**. Pada model 3.1 tidak ada kolom Style, jadi teks gaya "instruksi" diisi di kolom **Scene**.

## Model yang dipakai (urut waktu)

| Model | Nomor urut download | Alasan ganti |
|---|---|---|
| gemini-3.8-flash-tts | 1-26 | Kuota habis di kalimat ke-27 |
| gemini-3.8-flash-lite-tts | 27-54 | Kuota habis lagi di kalimat ke-55 |
| gemini-3.1-flash-tts-preview | 55-71 | Selesai. Model ini deprecated, mati 30 Jan 2027 |

Cadangan berikutnya (tidak terpakai): gemini-2.5-pro-preview-tts, lalu gemini-2.5-flash-preview-tts.
Kalimat nomor 27 (`makan-enak-sekali`) dan nomor 55 (`labirin-4`) gagal di model sebelumnya karena kuota. Audio tidak dibuat dan tidak diunduh, lalu dibuat ulang di model berikutnya. Jadi tidak ada duplikat.

## Cara kerja per kalimat

1. Klik kolom teks, pilih semua, ketik HANYA teks kalimatnya (tanpa nomor atau ID).
2. Klik **Run**, tunggu sekitar 8 detik sampai pemutar audio muncul.
3. Klik ikon **download** di pemutar, satu kali.
4. Lanjut ke kalimat berikutnya.

Catatan UI: di model 3.8, kolom teks ada di sekitar y=225 dan Run di sekitar (767, 703). Di model 3.1 ada kolom Scene dan Sample Context di atas, jadi kolom teks turun ke sekitar y=395.

## Catatan penting

- Nama file hasil unduhan adalah nama bawaan AI Studio dan **tidak memuat kode ID**. Pemetaan ke ID hanya bisa dilakukan lewat **urutan unduhan** di tabel bawah. Urutkan folder Downloads berdasarkan waktu unduh (terlama ke terbaru) lalu cocokkan dengan nomor urut.
- Tidak ada konfirmasi unduhan di layar. Jumlah file sebenarnya perlu dicek di folder Downloads (seharusnya 71).
- Audio belum didengarkan. Kalimat yang salah baca belum terdeteksi.
- Kalimat dengan gaya berbeda secara teknis: nomor 55-71 memakai Scene (model 3.1), bukan Style, jadi nada bisa sedikit berbeda dari nomor 29-54.
- Nama model berubah di tengah batch, jadi nada suara bisa tidak seragam antar kelompok.

## Urutan download lengkap

| No | Batch | ID | Teks | Model | Gaya |
|---|---|---|---|---|---|
| 1 | N02 | lencana-pemburu-koin | Kamu mendapat lencana Pemburu Koin | 3.8 Flash | narator |
| 2 | N02 | lencana-bintang-sempurna | Kamu mendapat lencana Bintang Sempurna | 3.8 Flash | narator |
| 3 | N02 | lencana-sayang-hewan | Kamu mendapat lencana Sayang Hewan | 3.8 Flash | narator |
| 4 | N02 | lencana-pesepeda-cilik | Kamu mendapat lencana Pesepeda Cilik | 3.8 Flash | narator |
| 5 | N02 | lencana-pintar-membaca | Kamu mendapat lencana Pintar Membaca | 3.8 Flash | narator |
| 6 | N02 | lencana-pemburu-huruf | Kamu mendapat lencana Pemburu Huruf | 3.8 Flash | narator |
| 7 | N02 | lencana-juara-petualang | Kamu mendapat lencana Juara Petualang | 3.8 Flash | narator |
| 8 | N02 | sistem-1 | Kring kring! Ayo bonceng, kita bersepeda! | 3.8 Flash | narator |
| 9 | N02 | sistem-2 | Selesaikan minimal tiga pos di level sebelumnya dulu, ya! | 3.8 Flash | narator |
| 10 | N02 | sistem-4 | Upacara penaikan bendera Merah Putih. Hormat, grak! | 3.8 Flash | narator |
| 11 | N02 | sistem-5 | Selamat! Kamu resmi menjadi Petualang Cilik Indonesia! | 3.8 Flash | narator |
| 12 | N02 | sistem-6 | Selamat datang di Lemari Gaya! Pilih baju, topi, atau tas yang kamu suka. | 3.8 Flash | narator |
| 13 | N02 | sistem-7 | Narasi menyala | 3.8 Flash | narator |
| 14 | N02 | pilih-el | Aku Kaka El! Ayo bertualang! | 3.8 Flash | narator |
| 15 | N02 | pilih-kio | Aku Kio! Ayo kita pergi! | 3.8 Flash | narator |
| 16 | N02 | makan-kerbau | Kerbau senang makan rumput. | 3.8 Flash | narator |
| 17 | N02 | makan-ayam | Ayam senang makan jagung. | 3.8 Flash | narator |
| 18 | N02 | makan-rusa | Rusa senang makan wortel. | 3.8 Flash | narator |
| 19 | N02 | makan-kambing | Kambing senang makan daun. | 3.8 Flash | narator |
| 20 | N02 | makan-kucing | Kucing senang makan ikan. | 3.8 Flash | narator |
| 21 | N03 | makan-gajah | Gajah senang makan pisang. | 3.8 Flash | narator |
| 22 | N03 | makan-jerapah | Jerapah senang makan daun akasia. | 3.8 Flash | narator |
| 23 | N03 | makan-kelinci | Kelinci senang makan wortel. | 3.8 Flash | narator |
| 24 | N03 | makan-kuda | Kuda senang makan wortel. | 3.8 Flash | narator |
| 25 | N03 | makan-burung-merpati | Burung merpati senang makan biji-bijian. | 3.8 Flash | narator |
| 26 | N03 | makan-nyam-nyam | Nyam nyam! | 3.8 Flash | narator |
| 27 | N03 | makan-enak-sekali | Enak sekali! | 3.8 Flash Lite | narator |
| 28 | N03 | makan-terima-kasih | Terima kasih! | 3.8 Flash Lite | narator |
| 29 | N04 | info-1 | Pasangkan hewan dengan makanannya. | 3.8 Flash Lite | instruksi |
| 30 | N04 | info-2 | Geser keranjang dan tangkap ikan yang membawa jawaban benar! | 3.8 Flash Lite | instruksi |
| 31 | N04 | info-3 | Pasangkan rambu dengan artinya. | 3.8 Flash Lite | instruksi |
| 32 | N04 | info-4 | Balon-balon lepas! Tangkap balon dengan jawaban benar. | 3.8 Flash Lite | instruksi |
| 33 | N04 | info-5 | Pasangkan makanan khas dengan daerah asalnya. | 3.8 Flash Lite | instruksi |
| 34 | N04 | info-6 | Jeruk berjatuhan dari gerobak! Tangkap jeruk dengan jawaban benar. | 3.8 Flash Lite | instruksi |
| 35 | N04 | info-8 | Cocokkan hewan dengan tempat tinggalnya. Buka dua kartu sekaligus. | 3.8 Flash Lite | instruksi |
| 36 | N04 | info-9 | Daun teh berterbangan! Tangkap daun dengan jawaban benar. | 3.8 Flash Lite | instruksi |
| 37 | N04 | info-10 | Pasangkan tarian dengan daerah asalnya. | 3.8 Flash Lite | instruksi |
| 38 | N04 | mini-1 | Belum tepat. Coba sekali lagi! | 3.8 Flash Lite | instruksi |
| 39 | N04 | mini-2 | Pilih dulu kartu di sebelah kiri. | 3.8 Flash Lite | instruksi |
| 40 | N04 | mini-3 | Belum. Langkah mana yang lebih dulu? | 3.8 Flash Lite | instruksi |
| 41 | N04 | mini-4 | Uangnya pas. Terima kasih! | 3.8 Flash Lite | instruksi |
| 42 | N04 | mini-5 | Hebat! Semua tertangkap. | 3.8 Flash Lite | instruksi |
| 43 | N04 | mini-6 | Tarik! Tim kita menang! | 3.8 Flash Lite | instruksi |
| 44 | N04 | mini-7 | Susun menjadi kalimat yang benar | 3.8 Flash Lite | instruksi |
| 45 | N04 | mini-8 | Seret potongan gambar ke tempat yang cocok di bingkai! | 3.8 Flash Lite | instruksi |
| 46 | N04 | mini-9 | Belum cocok, coba tempat lain. | 3.8 Flash Lite | instruksi |
| 47 | N04 | mini-10 | Ketuk potongan di samping kotak kosong untuk menggesernya. | 3.8 Flash Lite | instruksi |
| 48 | N04 | mini-11 | Tekan lompat saat penanda ada di warna hijau! | 3.8 Flash Lite | instruksi |
| 49 | N05 | mini-12 | Lomba satu: tekan gigit saat kerupuk tepat di depan mulut! | 3.8 Flash Lite | instruksi |
| 50 | N05 | mini-14 | Ketuk langkah pertama. | 3.8 Flash Lite | instruksi |
| 51 | N05 | mini-15 | Pilih satu kartu di kiri, lalu pasangannya di kanan. | 3.8 Flash Lite | instruksi |
| 52 | N05 | mini-16 | Geser keranjang untuk menangkap jawaban yang benar! | 3.8 Flash Lite | instruksi |
| 53 | N05 | mini-17 | Cocokkan pasangan kartunya. Buka dua kartu sekaligus. | 3.8 Flash Lite | instruksi |
| 54 | N05 | labirin-3 | Pungut 3 sampah, lalu keluar lewat gerbang di pojok kanan bawah. | 3.8 Flash Lite | instruksi |
| 55 | N05 | labirin-4 | Pungut 4 sampah, lalu keluar lewat gerbang di pojok kanan bawah. | 3.1 Flash Preview | instruksi (Scene) |
| 56 | N05 | labirin-5 | Pungut 5 sampah, lalu keluar lewat gerbang di pojok kanan bawah. | 3.1 Flash Preview | instruksi (Scene) |
| 57 | N05 | juara-1 | Kamu juara 1! | 3.1 Flash Preview | instruksi (Scene) |
| 58 | N05 | juara-2 | Kamu juara 2! | 3.1 Flash Preview | instruksi (Scene) |
| 59 | N05 | juara-3 | Kamu juara 3! | 3.1 Flash Preview | instruksi (Scene) |
| 60 | N05 | fakta-1 | Sampah plastik butuh ratusan tahun untuk terurai. Ayo pakai botol minum sendiri! | 3.1 Flash Preview | instruksi (Scene) |
| 61 | N05 | fakta-2 | Kaleng bisa didaur ulang menjadi barang baru. | 3.1 Flash Preview | instruksi (Scene) |
| 62 | N05 | fakta-3 | Bawa tas belanja kain supaya sampah plastik berkurang. | 3.1 Flash Preview | instruksi (Scene) |
| 63 | N05 | fakta-4 | Sampah organik seperti kulit pisang bisa dijadikan kompos untuk tanaman. | 3.1 Flash Preview | instruksi (Scene) |
| 64 | N05 | fakta-5 | Kertas bekas bisa didaur ulang. Pakai kedua sisi kertas, ya! | 3.1 Flash Preview | instruksi (Scene) |
| 65 | N05 | fakta-6 | Sedotan plastik sering mencemari sungai dan laut. | 3.1 Flash Preview | instruksi (Scene) |
| 66 | N05 | umpan-benar | Benar! | 3.1 Flash Preview | instruksi (Scene) |
| 67 | N05 | umpan-pilihannya | Pilihannya: | 3.1 Flash Preview | instruksi (Scene) |
| 68 | N05 | umpan-benar-hebat-kamu-tidak-m | Benar! Hebat, kamu tidak menyerah. | 3.1 Flash Preview | instruksi (Scene) |
| 69 | N06 | umpan-ups-bukan-itu | Ups, bukan itu. | 3.1 Flash Preview | instruksi (Scene) |
| 70 | N06 | umpan-lumayan | Lumayan | 3.1 Flash Preview | instruksi (Scene) |
| 71 | N06 | umpan-ups-tersandung | Ups, tersandung! | 3.1 Flash Preview | instruksi (Scene) |

## Ringkasan jumlah

- N02: 20 file (nomor 1-20)
- N03: 8 file (nomor 21-28)
- N04: 20 file (nomor 29-48)
- N05: 20 file (nomor 49-68)
- N06: 3 file (nomor 69-71)
- Total: 71 file

Catatan teks: dua teks di daftar asli tanpa tanda baca akhir diketik apa adanya ("Narasi menyala", "Lumayan", "Susun menjadi kalimat yang benar"). Tanda titik dua pada "Pilihannya:" ikut diketik seperti di daftar.

## Kalau perlu lanjut atau ulang

- Untuk membuat ulang satu kalimat: pilih voice Leda, temperature 0.7, isi gaya sesuai tabel, tempel teks, Run, unduh sekali. File baru akan berada di akhir urutan unduhan, jadi catat ID-nya sebagai "diulang".
- Jika kuota habis lagi, ganti ke gemini-2.5-pro-preview-tts, lalu gemini-2.5-flash-preview-tts, dan sesuaikan teks gaya (kemungkinan dimasukkan di awal teks kalimat atau kolom gaya yang tersedia di model itu).
