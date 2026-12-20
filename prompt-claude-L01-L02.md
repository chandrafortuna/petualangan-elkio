# Salin semua teks di bawah garis ini ke Claude di browser

---

Tolong buatkan file suara di Google AI Studio (tab yang sudah terbuka, menu Generate speech) untuk batch: L01, L02.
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

Teks gaya "tokoh" (salin persis ke Style instructions):
Sama seperti gaya narator, tapi diucapkan sebagai tokoh yang sedang menyapa anak secara langsung: lebih akrab, seperti mengobrol, sedikit lebih ekspresif. Kalimat penutup misi diucapkan dengan bangga dan gembira.

Daftar kalimat:

### L01 (voice: Puck, gaya: tokoh)

1. Halo, anak pintar! Panen tahun ini melimpah sekali.
   (ID: L1-P1-1)
2. Bantu Bapak menghitung hasil panen, ya. Jawab dengan teliti!
   (ID: L1-P1-2)
3. Wah, hitunganmu tepat semua. Terima kasih, Nak!
   (ID: L1-P1-win)
4. Kakek punya gambar rumah adat, tapi potongannya teracak.
   (ID: L1-P3-1)
5. Geser potongan gambarnya sampai lengkap, lalu tebak asal rumah adat itu.
   (ID: L1-P3-2)
6. Bagus sekali! Kita harus bangga pada budaya Indonesia.
   (ID: L1-P3-win)
7. Halo! Aku mengurus sapi, kambing, dan ayam di desa ini.
   (ID: L1-P4-1)
8. Seberapa banyak yang kamu tahu tentang hewan ternak dan sawah?
   (ID: L1-P4-2)
9. Pintar! Kamu cocok jadi peternak cilik.
   (ID: L1-P4-win)
10. Halo, penjelajah cilik! Aku penjaga hutan ini.
   (ID: L2-P1-1)
11. Di hutan banyak hewan dan tumbuhan. Seberapa banyak yang kamu tahu?
   (ID: L2-P1-2)
12. Luar biasa! Kamu pantas jadi ranger cilik.
   (ID: L2-P1-win)
13. Ada sungai kecil di belakang Bapak. Batu-batunya licin!
   (ID: L2-P2-1)
14. Setiap batu punya soal hitungan. Jawab benar supaya bisa melompat ke batu berikutnya.
   (ID: L2-P2-2)
15. Hap! Kamu berhasil menyeberang tanpa basah. Keren!
   (ID: L2-P2-win)
16. Hutan adalah rumah bagi banyak makhluk hidup.
   (ID: L2-P5-1)
17. Jawab kuis tentang cara menjaga lingkungan, ya!
   (ID: L2-P5-2)
18. Hebat! Kamu sahabat bumi sejati.
   (ID: L2-P5-win)
19. Bapak menemukan pesan rahasia di dalam botol!
   (ID: L3-P1-1)
20. Pesannya ditulis dengan kode. Bantu Bapak memecahkannya, ya.
   (ID: L3-P1-2)

### L02 (voice: Puck, gaya: tokoh)

1. Pesannya terbaca! Kamu detektif yang hebat.
   (ID: L3-P1-win)
2. Salam Pramuka! Siap untuk kuis kebangsaan?
   (ID: L3-P3-1)
3. Jawab pertanyaan tentang Pancasila dan provinsi di Indonesia.
   (ID: L3-P3-2)
4. Salam Pramuka! Kamu warga negara yang cerdas.
   (ID: L3-P3-win)
5. Aku baru saja menyelam di terumbu karang!
   (ID: L3-P4-1)
6. Di bawah laut ada banyak keajaiban. Coba jawab kuisku!
   (ID: L3-P4-2)
7. Keren! Kamu tahu banyak tentang laut.
   (ID: L3-P4-win)
8. Ayo ikut lomba balap karung!
   (ID: L4-P1-1)
9. Tekan LOMPAT saat penanda berada di warna hijau supaya lompatanmu jauh.
   (ID: L4-P1-2)
10. Juara! Lompatanmu mantap sekali!
   (ID: L4-P1-win)
11. Ini lomba puncak: panjat pinang!
   (ID: L4-P3-1)
12. Setiap jawaban benar tentang kemerdekaan membuatmu naik lebih tinggi. Ambil hadiahnya di puncak!
   (ID: L4-P3-2)
13. Kamu sampai di puncak! Merdeka!
   (ID: L4-P3-win)
14. Lomba tarik tambang, ayo bergabung dengan tim kita!
   (ID: L4-P5-1)
15. Setiap jawaban benar membuat tim kita menarik tali lebih kuat.
   (ID: L4-P5-2)
16. Tim kita menang! Kompak sekali!
   (ID: L4-P5-win)
17. Selamat siang! Pak Polisi bertugas menjaga lalu lintas.
   (ID: L5-P1-1)
18. Ayo kenali arti rambu-rambu di jalan supaya kita selalu aman.
   (ID: L5-P1-2)
19. Bagus! Kamu pengguna jalan yang tertib.
   (ID: L5-P1-win)
20. Halo! Aku mengantar surat ke seluruh kota.
   (ID: L5-P2-1)
