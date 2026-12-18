// Bank soal tambahan untuk pos 4–5 dan level 5–10.
// Format sama dengan questions.js: {q, a, w:[pengecoh], why, vis?}
const Q = (q, a, w, why, vis) => ({ q, a, w, why, vis });

export const BANK = {
  // ---------- L1 Desa: hewan ternak & pertanian ----------
  desa: {
    mudah: [
      Q('Hewan yang menghasilkan susu adalah…', 'Sapi', ['Ayam', 'Bebek', 'Ikan'], 'Sapi perah menghasilkan susu yang bisa kita minum.', '🐄'),
      Q('Ayam betina menghasilkan…', 'Telur', ['Susu', 'Madu', 'Wol'], 'Ayam betina bertelur. Telur bisa dimasak atau dierami menjadi anak ayam.', '🐔'),
      Q('Petani menanam padi di…', 'Sawah', ['Laut', 'Gurun', 'Atap rumah'], 'Padi tumbuh di sawah yang banyak airnya.', '🌾'),
      Q('Padi yang sudah digiling menjadi…', 'Beras', ['Tepung jagung', 'Gula', 'Garam'], 'Padi digiling menjadi beras, lalu beras dimasak menjadi nasi.'),
      Q('Hewan yang membantu petani membajak sawah adalah…', 'Kerbau', ['Kucing', 'Ayam', 'Kelinci'], 'Kerbau kuat dan suka lumpur, jadi dulu sering membantu membajak sawah.', '🐃'),
      Q('Bebek suka berenang di…', 'Kolam', ['Pohon', 'Atap', 'Kandang ayam'], 'Bebek punya kaki berselaput sehingga pandai berenang di kolam.', '🦆'),
    ],
    sedang: [
      Q('Alat untuk mencangkul tanah di sawah adalah…', 'Cangkul', ['Gunting', 'Palu', 'Sendok'], 'Cangkul dipakai untuk menggemburkan dan membalik tanah.'),
      Q('Kambing termasuk hewan pemakan…', 'Tumbuhan (herbivora)', ['Daging (karnivora)', 'Segala (omnivora)', 'Serangga'], 'Kambing makan rumput dan daun, jadi termasuk herbivora.', '🐐'),
      Q('Burung pipit sering dianggap hama karena memakan…', 'Padi', ['Tikus', 'Rumput liar', 'Ulat'], 'Burung pipit memakan bulir padi, sehingga petani memasang orang-orangan sawah.'),
      Q('Pupuk berguna untuk…', 'Menyuburkan tanaman', ['Mengusir burung', 'Menyiram sawah', 'Membuat tanah keras'], 'Pupuk memberi zat makanan agar tanaman tumbuh subur.'),
      Q('Hewan ternak yang menyusui anaknya adalah…', 'Kambing', ['Ayam', 'Bebek', 'Angsa'], 'Kambing termasuk mamalia: melahirkan dan menyusui anaknya.'),
      Q('Orang-orangan sawah dipasang untuk…', 'Mengusir burung', ['Menyiram padi', 'Memanen padi', 'Menjaga kerbau'], 'Bentuknya seperti manusia sehingga burung takut mendekat.'),
    ],
    sulit: [
      Q('Hewan yang berkembang biak dengan bertelur disebut…', 'Ovipar', ['Vivipar', 'Ovovivipar', 'Herbivora'], 'Ovipar = bertelur (ayam, bebek). Vivipar = melahirkan (sapi, kambing).'),
      Q('Sistem pengairan sawah disebut…', 'Irigasi', ['Reboisasi', 'Erosi', 'Evaporasi'], 'Irigasi mengalirkan air dari sungai atau bendungan ke sawah.'),
      Q('Sistem pengairan sawah tradisional di Bali disebut…', 'Subak', ['Sasi', 'Gotong royong', 'Lumbung'], 'Subak adalah sistem irigasi tradisional Bali yang diakui UNESCO.'),
      Q('Tikus di sawah dimakan ular, ular dimakan elang. Rangkaian ini disebut…', 'Rantai makanan', ['Daur air', 'Fotosintesis', 'Metamorfosis'], 'Rantai makanan adalah urutan makan dan dimakan antar makhluk hidup.'),
      Q('Kotoran sapi dapat diolah menjadi…', 'Pupuk kandang dan biogas', ['Plastik', 'Bensin', 'Semen'], 'Kotoran ternak bisa jadi pupuk kandang, bahkan gas untuk memasak (biogas).'),
      Q('Hewan pemakan segala (tumbuhan dan daging) disebut…', 'Omnivora', ['Herbivora', 'Karnivora', 'Insektivora'], 'Ayam termasuk omnivora: makan biji-bijian dan juga cacing.'),
    ],
  },
  // ---------- L2 Hutan: menjaga lingkungan ----------
  lingkungan: {
    mudah: [
      Q('Membuang sampah yang benar adalah ke…', 'Tempat sampah', ['Sungai', 'Hutan', 'Jalan'], 'Sampah di sungai bisa menyebabkan banjir dan meracuni ikan.', '🗑️'),
      Q('Hutan yang gundul bisa menyebabkan…', 'Banjir dan longsor', ['Udara makin segar', 'Hujan berhenti', 'Hewan bertambah'], 'Akar pohon menahan tanah dan air. Tanpa pohon, tanah mudah longsor.'),
      Q('Menanam kembali pohon di hutan disebut…', 'Reboisasi', ['Rekreasi', 'Renovasi', 'Reuni'], 'Reboisasi artinya menanam kembali hutan yang gundul.'),
      Q('Pohon menghasilkan gas yang kita hirup, yaitu…', 'Oksigen', ['Asap', 'Karbon monoksida', 'Uap knalpot'], 'Pohon menghasilkan oksigen untuk kita bernapas.', '🌳'),
      Q('Kalau melihat api unggun yang masih menyala di hutan, kita harus…', 'Memadamkannya', ['Menambah kayu', 'Membiarkannya', 'Meninggalkannya'], 'Api yang ditinggal bisa menyebabkan kebakaran hutan.'),
      Q('Hewan langka di hutan sebaiknya…', 'Dilindungi', ['Diburu', 'Dijual', 'Ditangkap'], 'Hewan langka dilindungi supaya tidak punah.'),
    ],
    sedang: [
      Q('3R untuk mengurangi sampah adalah Reduce, Reuse, dan…', 'Recycle', ['Remove', 'Return', 'Repair'], 'Reduce = kurangi, Reuse = pakai ulang, Recycle = daur ulang.'),
      Q('Contoh sampah organik adalah…', 'Daun kering', ['Botol plastik', 'Kaleng', 'Kaca'], 'Sampah organik berasal dari makhluk hidup dan mudah membusuk.'),
      Q('Hutan disebut paru-paru dunia karena…', 'Menghasilkan banyak oksigen', ['Banyak hewannya', 'Ada sungainya', 'Selalu hujan'], 'Pohon-pohon hutan menyerap karbon dioksida dan mengeluarkan oksigen.'),
      Q('Memakai botol minum sendiri termasuk…', 'Reuse', ['Recycle', 'Reduce', 'Reboisasi'], 'Reuse = memakai ulang barang supaya tidak menjadi sampah.'),
      Q('Penebangan hutan secara liar disebut…', 'Pembalakan liar', ['Reboisasi', 'Panen raya', 'Tebang pilih'], 'Pembalakan liar merusak hutan dan rumah hewan.'),
      Q('Kawasan yang melindungi hewan dan tumbuhan disebut…', 'Taman nasional', ['Taman kota', 'Kebun sayur', 'Pasar'], 'Contohnya Taman Nasional Komodo dan Ujung Kulon.'),
    ],
    sulit: [
      Q('Gas yang diserap tumbuhan saat fotosintesis adalah…', 'Karbon dioksida', ['Oksigen', 'Nitrogen', 'Helium'], 'Tumbuhan menyerap karbon dioksida dan melepaskan oksigen.'),
      Q('Naiknya suhu bumi karena gas rumah kaca disebut…', 'Pemanasan global', ['Gerhana', 'Musim kemarau', 'Angin topan'], 'Pemanasan global membuat es di kutub mencair dan cuaca berubah.'),
      Q('Hutan bakau (mangrove) berguna untuk…', 'Menahan abrasi pantai', ['Menanam padi', 'Membuat jalan', 'Menyimpan minyak'], 'Akar bakau menahan ombak sehingga pantai tidak terkikis.'),
      Q('Hewan yang hampir punah disebut hewan…', 'Langka', ['Liar', 'Peliharaan', 'Ternak'], 'Hewan langka jumlahnya sedikit sehingga harus dilindungi.'),
      Q('Contoh sumber energi yang dapat diperbarui adalah…', 'Cahaya matahari', ['Minyak bumi', 'Batu bara', 'Gas alam'], 'Cahaya matahari tidak akan habis, berbeda dengan minyak bumi.'),
      Q('Hutan hujan tropis terluas di Indonesia ada di pulau…', 'Kalimantan dan Papua', ['Jawa', 'Bali', 'Madura'], 'Kalimantan dan Papua punya hutan hujan tropis yang sangat luas.'),
    ],
  },
  // ---------- L3 Pantai: laut ----------
  laut: {
    mudah: [
      Q('Air laut rasanya…', 'Asin', ['Manis', 'Pahit', 'Asam'], 'Air laut mengandung banyak garam, jadi rasanya asin.', '🌊'),
      Q('Hewan laut yang punya delapan lengan adalah…', 'Gurita', ['Ikan pari', 'Kepiting', 'Udang'], 'Gurita punya delapan lengan yang ada alat pengisapnya.', '🐙'),
      Q('Orang yang pekerjaannya menangkap ikan di laut disebut…', 'Nelayan', ['Petani', 'Pilot', 'Masinis'], 'Nelayan berlayar dengan perahu untuk menangkap ikan.'),
      Q('Hewan laut berbentuk bintang adalah…', 'Bintang laut', ['Ubur-ubur', 'Cumi-cumi', 'Kerang'], 'Bintang laut biasanya punya lima lengan.', '⭐'),
      Q('Kepiting berjalan ke arah…', 'Samping', ['Depan saja', 'Atas', 'Belakang saja'], 'Kaki kepiting lebih mudah ditekuk ke samping, jadi ia berjalan menyamping.', '🦀'),
      Q('Garam dapur dibuat dari…', 'Air laut', ['Air sungai', 'Air hujan', 'Air sumur'], 'Air laut dijemur di tambak garam sampai airnya menguap dan tersisa garam.'),
    ],
    sedang: [
      Q('Paus bernapas menggunakan…', 'Paru-paru', ['Insang', 'Kulit', 'Sirip'], 'Paus adalah mamalia, jadi bernapas dengan paru-paru dan harus naik ke permukaan.', '🐋'),
      Q('Rumah bagi banyak ikan di laut dangkal adalah…', 'Terumbu karang', ['Pasir pantai', 'Mercusuar', 'Dermaga'], 'Terumbu karang adalah tempat ikan bertelur, bersembunyi, dan mencari makan.'),
      Q('Bangunan tinggi yang memberi tanda cahaya bagi kapal disebut…', 'Mercusuar', ['Menara masjid', 'Tugu', 'Gapura'], 'Lampu mercusuar membantu kapal mengetahui arah pantai di malam hari.'),
      Q('Naik turunnya air laut disebut…', 'Pasang surut', ['Ombak besar', 'Arus sungai', 'Banjir'], 'Pasang surut terjadi karena tarikan gravitasi bulan.'),
      Q('Indonesia disebut negara maritim karena…', 'Lautnya sangat luas', ['Banyak gunungnya', 'Banyak kotanya', 'Selalu panas'], 'Sebagian besar wilayah Indonesia adalah lautan.'),
      Q('Menangkap ikan dengan bom akan…', 'Merusak terumbu karang', ['Membuat ikan bertambah', 'Membersihkan laut', 'Menyehatkan ikan'], 'Bom ikan menghancurkan karang dan membunuh ikan kecil.'),
    ],
    sulit: [
      Q('Hewan laut yang tubuhnya lunak dan bisa menyemprotkan tinta adalah…', 'Cumi-cumi', ['Ubur-ubur', 'Teripang', 'Bintang laut'], 'Cumi-cumi menyemprotkan tinta hitam untuk mengelabui pemangsa.'),
      Q('Selat yang memisahkan Pulau Jawa dan Sumatra adalah Selat…', 'Sunda', ['Bali', 'Makassar', 'Malaka'], 'Selat Sunda ada di antara Jawa dan Sumatra.'),
      Q('Taman laut terkenal di Sulawesi Utara adalah…', 'Bunaken', ['Raja Ampat', 'Wakatobi', 'Derawan'], 'Bunaken ada di dekat Manado, Sulawesi Utara. Raja Ampat ada di Papua Barat Daya.'),
      Q('Perubahan air laut menjadi uap karena panas matahari disebut…', 'Penguapan (evaporasi)', ['Pengembunan', 'Pembekuan', 'Pencairan'], 'Evaporasi adalah langkah pertama dalam daur air.'),
      Q('Kawasan Indonesia, Malaysia, Filipina dan sekitarnya dengan karang paling beragam disebut…', 'Segitiga Terumbu Karang', ['Cincin Api', 'Garis Wallace', 'Khatulistiwa'], 'Segitiga Terumbu Karang (Coral Triangle) punya jenis karang terbanyak di dunia.'),
      Q('Hewan laut yang termasuk mamalia adalah…', 'Lumba-lumba', ['Hiu', 'Pari', 'Tuna'], 'Lumba-lumba menyusui anaknya dan bernapas dengan paru-paru.'),
    ],
  },
  // ---------- L4 Merdeka: lagu & simbol negara ----------
  lagu: {
    mudah: [
      Q('Lagu kebangsaan Indonesia adalah…', 'Indonesia Raya', ['Halo-Halo Bandung', 'Garuda Pancasila', 'Hari Merdeka'], 'Indonesia Raya dinyanyikan saat upacara bendera.'),
      Q('Warna bendera Indonesia adalah…', 'Merah dan putih', ['Merah dan biru', 'Hijau dan putih', 'Kuning dan merah'], 'Merah berarti berani, putih berarti suci.', '🇮🇩'),
      Q('Lambang negara Indonesia adalah…', 'Garuda Pancasila', ['Harimau', 'Banteng', 'Elang Jawa'], 'Garuda Pancasila memegang semboyan Bhinneka Tunggal Ika.', '🦅'),
      Q('"Tujuh belas Agustus tahun empat lima…" adalah lagu…', 'Hari Merdeka', ['Indonesia Raya', 'Bagimu Negeri', 'Padamu Negeri'], 'Lagu Hari Merdeka diciptakan oleh H. Mutahar.'),
      Q('Bahasa persatuan Indonesia adalah bahasa…', 'Indonesia', ['Jawa', 'Inggris', 'Sunda'], 'Bahasa Indonesia mempersatukan suku-suku di seluruh nusantara.'),
      Q('Saat menyanyikan Indonesia Raya, sikap kita…', 'Berdiri tegak', ['Duduk santai', 'Berlari', 'Bermain HP'], 'Kita berdiri tegak sebagai tanda hormat.'),
    ],
    sedang: [
      Q('Semboyan Bhinneka Tunggal Ika artinya…', 'Berbeda-beda tetapi tetap satu', ['Bersatu kita teguh', 'Merdeka atau mati', 'Gotong royong'], 'Walau berbeda suku dan agama, kita tetap satu bangsa Indonesia.'),
      Q('Lagu "Garuda Pancasila" diciptakan oleh…', 'Sudharnoto', ['W.R. Supratman', 'Ibu Sud', 'Ismail Marzuki'], 'Lagu Garuda Pancasila diciptakan oleh Sudharnoto.'),
      Q('Jumlah bulu pada sayap Garuda Pancasila masing-masing adalah…', '17', ['8', '45', '19'], 'Bulu sayap 17, ekor 8, leher 45: tanggal 17-8-1945.'),
      Q('Lagu "Halo-Halo Bandung" diciptakan oleh…', 'Ismail Marzuki', ['W.R. Supratman', 'H. Mutahar', 'C. Simanjuntak'], 'Lagu ini mengenang peristiwa Bandung Lautan Api.'),
      Q('Lagu daerah "Rasa Sayange" berasal dari…', 'Maluku', ['Jawa Barat', 'Bali', 'Aceh'], 'Rasa Sayange adalah lagu daerah dari Maluku.'),
      Q('Lagu daerah "Ampar-Ampar Pisang" berasal dari…', 'Kalimantan Selatan', ['Sumatra Barat', 'Papua', 'Jawa Tengah'], 'Ampar-Ampar Pisang adalah lagu dari Kalimantan Selatan.'),
    ],
    sulit: [
      Q('Lagu "Indonesia Raya" pertama kali diperdengarkan pada peristiwa…', 'Sumpah Pemuda 1928', ['Proklamasi 1945', 'Kebangkitan Nasional 1908', 'Konferensi Asia Afrika'], 'W.R. Supratman memainkannya dengan biola pada Kongres Pemuda II, 28 Oktober 1928.'),
      Q('Lagu "Hari Merdeka" diciptakan oleh…', 'H. Mutahar', ['Ismail Marzuki', 'Sudharnoto', 'L. Manik'], 'Husein Mutahar juga dikenal sebagai pembentuk Paskibraka.'),
      Q('Perisai di dada Garuda Pancasila terbagi menjadi … ruang.', '5', ['4', '8', '17'], 'Lima ruang melambangkan lima sila Pancasila.'),
      Q('Semboyan Bhinneka Tunggal Ika diambil dari kitab…', 'Sutasoma', ['Negarakertagama', 'Pararaton', 'Arjunawiwaha'], 'Kitab Sutasoma ditulis Mpu Tantular pada masa Majapahit.'),
      Q('Lagu "Bagimu Negeri" diciptakan oleh…', 'Kusbini', ['Ibu Sud', 'W.R. Supratman', 'Gesang'], 'Bagimu Negeri diciptakan oleh Kusbini.'),
      Q('Lagu "Bengawan Solo" diciptakan oleh…', 'Gesang', ['Kusbini', 'Ismail Marzuki', 'Sudharnoto'], 'Gesang menciptakan lagu tentang Sungai Bengawan Solo.'),
    ],
  },
  // ---------- L5 Kota: profesi & fasilitas umum ----------
  profesi: {
    mudah: [
      Q('Orang yang mengantar surat dan paket adalah…', 'Tukang pos', ['Dokter', 'Pilot', 'Koki'], 'Tukang pos mengantar surat dan paket ke rumah-rumah.', '✉️'),
      Q('Orang yang mengatur lalu lintas di jalan adalah…', 'Polisi', ['Guru', 'Petani', 'Nelayan'], 'Polisi lalu lintas menjaga agar jalan tertib dan aman.', '👮'),
      Q('Kalau sakit, kita berobat ke…', 'Dokter', ['Tukang cukur', 'Montir', 'Pilot'], 'Dokter memeriksa dan mengobati orang sakit.', '🩺'),
      Q('Orang yang memadamkan kebakaran adalah…', 'Pemadam kebakaran', ['Polisi', 'Satpam', 'Tukang kebun'], 'Petugas pemadam kebakaran menyemprotkan air untuk memadamkan api.', '🚒'),
      Q('Tempat meminjam buku adalah…', 'Perpustakaan', ['Pasar', 'Bengkel', 'Kolam renang'], 'Di perpustakaan kita bisa membaca dan meminjam buku.', '📚'),
      Q('Tempat menabung uang adalah…', 'Bank', ['Rumah sakit', 'Stasiun', 'Kebun'], 'Uang di bank aman dan bisa diambil saat diperlukan.', '🏦'),
    ],
    sedang: [
      Q('Nomor telepon darurat polisi di Indonesia adalah…', '110', ['113', '118', '123'], '110 untuk polisi, 113 pemadam kebakaran, 118/119 ambulans.'),
      Q('Fasilitas umum harus kita…', 'Jaga bersama', ['Coret-coret', 'Rusak', 'Bawa pulang'], 'Fasilitas umum dipakai semua orang, jadi harus dirawat bersama.'),
      Q('Orang yang membuat rancangan gedung disebut…', 'Arsitek', ['Apoteker', 'Akuntan', 'Atlet'], 'Arsitek merancang bentuk bangunan.'),
      Q('Tempat menunggu bus disebut…', 'Halte', ['Peron', 'Dermaga', 'Bandara'], 'Halte adalah tempat menunggu bus. Peron ada di stasiun kereta.'),
      Q('Orang yang membuat dan menjual roti disebut…', 'Pembuat roti', ['Penjahit', 'Tukang las', 'Masinis'], 'Pembuat roti mengolah tepung menjadi roti.'),
      Q('Apotek adalah tempat untuk…', 'Membeli obat', ['Menabung', 'Mengirim surat', 'Membeli sayur'], 'Apoteker menyiapkan obat sesuai resep dokter.'),
    ],
    sulit: [
      Q('Jasa yang mengirim barang dan uang milik negara di Indonesia adalah…', 'PT Pos Indonesia', ['PT KAI', 'PLN', 'PDAM'], 'PT Pos Indonesia melayani surat, paket dan wesel. PT KAI mengurus kereta api.'),
      Q('Perusahaan yang menyediakan listrik di Indonesia adalah…', 'PLN', ['PDAM', 'Pertamina', 'Telkom'], 'PLN = Perusahaan Listrik Negara. PDAM mengurus air minum.'),
      Q('Pemimpin sebuah kota disebut…', 'Wali kota', ['Bupati', 'Gubernur', 'Camat'], 'Kota dipimpin wali kota, kabupaten dipimpin bupati, provinsi dipimpin gubernur.'),
      Q('Kegiatan menukar barang dengan barang disebut…', 'Barter', ['Kredit', 'Tabungan', 'Pajak'], 'Sebelum ada uang, orang melakukan barter.'),
      Q('Uang yang dibayarkan warga kepada negara untuk membangun fasilitas umum disebut…', 'Pajak', ['Gaji', 'Hadiah', 'Diskon'], 'Pajak dipakai membangun jalan, sekolah dan rumah sakit.'),
      Q('Orang yang membela orang lain di pengadilan disebut…', 'Pengacara', ['Hakim', 'Jaksa', 'Panitera'], 'Pengacara membela, jaksa menuntut, dan hakim memutuskan perkara.'),
    ],
  },
  // ---------- L5 Kota: Bahasa Indonesia ----------
  bahasa: {
    mudah: [
      Q('Lawan kata "besar" adalah…', 'Kecil', ['Tinggi', 'Luas', 'Berat'], 'Besar >< kecil. Lawan kata disebut antonim.'),
      Q('Lawan kata "siang" adalah…', 'Malam', ['Pagi', 'Sore', 'Terang'], 'Siang >< malam.'),
      Q('Huruf pertama nama orang ditulis dengan huruf…', 'Kapital', ['Kecil', 'Miring', 'Angka'], 'Nama orang selalu diawali huruf kapital, misalnya Kio.'),
      Q('Kalimat tanya diakhiri dengan tanda…', 'Tanya (?)', ['Titik (.)', 'Seru (!)', 'Koma (,)'], 'Contoh: Kamu mau ke mana?'),
      Q('Persamaan kata "pandai" adalah…', 'Pintar', ['Bodoh', 'Malas', 'Lambat'], 'Pandai = pintar. Persamaan kata disebut sinonim.'),
      Q('Kata "bus" diawali huruf…', 'B', ['D', 'P', 'S'], 'Bus dieja B-U-S.', '🚌'),
    ],
    sedang: [
      Q('Sinonim kata "gembira" adalah…', 'Senang', ['Sedih', 'Marah', 'Takut'], 'Gembira = senang.'),
      Q('Antonim kata "ramai" adalah…', 'Sepi', ['Padat', 'Riuh', 'Penuh'], 'Kota yang ramai, desa yang sepi.'),
      Q('"Ayo, buang sampah pada tempatnya!" termasuk kalimat…', 'Ajakan', ['Tanya', 'Berita', 'Larangan'], 'Kalimat ajakan biasanya memakai kata ayo atau mari.'),
      Q('Kata baku yang benar adalah…', 'Apotek', ['Apotik', 'Apotiek', 'Aputek'], 'Menurut KBBI, kata bakunya adalah apotek.'),
      Q('Kata baku yang benar adalah…', 'Jadwal', ['Jadual', 'Jadwel', 'Jedwal'], 'Kata bakunya jadwal.'),
      Q('"Jangan menyeberang sembarangan!" termasuk kalimat…', 'Larangan', ['Ajakan', 'Tanya', 'Pujian'], 'Kalimat larangan memakai kata jangan.'),
    ],
    sulit: [
      Q('Kata baku yang benar adalah…', 'Nasihat', ['Nasehat', 'Nasihet', 'Naseat'], 'Menurut KBBI, bentuk bakunya nasihat.'),
      Q('Imbuhan "me-" pada kata "sapu" menjadi…', 'Menyapu', ['Mensapu', 'Mesapu', 'Mengsapu'], 'Huruf s luluh menjadi ny: me + sapu = menyapu.'),
      Q('Ide pokok paragraf biasanya terdapat pada…', 'Kalimat utama', ['Kalimat penjelas', 'Judul buku', 'Tanda baca'], 'Kalimat utama memuat ide pokok, kalimat penjelas mendukungnya.'),
      Q('Kata "dibaca" mendapat imbuhan…', 'di-', ['me-', 'ber-', 'ter-'], 'Di + baca = dibaca (bentuk pasif).'),
      Q('"Kota itu bersih seperti kaca" adalah contoh majas…', 'Perumpamaan', ['Personifikasi', 'Hiperbola', 'Ironi'], 'Majas perumpamaan memakai kata seperti, bagai, atau laksana.'),
      Q('Penulisan yang benar adalah…', 'di sekolah', ['disekolah', 'di-sekolah', 'Di Sekolah'], 'Di sebagai kata depan tempat ditulis terpisah: di sekolah.'),
    ],
  },
  // ---------- L6 Stasiun: alat transportasi ----------
  transport: {
    mudah: [
      Q('Kendaraan yang berjalan di atas rel adalah…', 'Kereta api', ['Bus', 'Kapal', 'Pesawat'], 'Kereta api berjalan di atas rel besi.', '🚆'),
      Q('Orang yang mengemudikan kereta api disebut…', 'Masinis', ['Pilot', 'Nakhoda', 'Sopir'], 'Masinis menjalankan kereta, pilot menerbangkan pesawat, nakhoda memimpin kapal.'),
      Q('Kendaraan yang terbang di udara adalah…', 'Pesawat', ['Kereta', 'Becak', 'Perahu'], 'Pesawat terbang di udara dan berangkat dari bandara.', '✈️'),
      Q('Tempat naik dan turun kereta api adalah…', 'Stasiun', ['Bandara', 'Pelabuhan', 'Terminal bus'], 'Kereta berhenti di stasiun. Pesawat di bandara, kapal di pelabuhan.'),
      Q('Saat menunggu kereta, kita berdiri di belakang…', 'Garis kuning', ['Rel kereta', 'Kereta yang lewat', 'Lokomotif'], 'Garis kuning di peron menjaga kita tetap aman dari kereta yang lewat.'),
      Q('Kendaraan beroda dua yang dikayuh adalah…', 'Sepeda', ['Mobil', 'Bus', 'Truk'], 'Sepeda dikayuh memakai kaki dan tidak membuat polusi.', '🚲'),
    ],
    sedang: [
      Q('Tempat berhenti kapal laut disebut…', 'Pelabuhan', ['Stasiun', 'Halte', 'Bandara'], 'Kapal berlabuh di pelabuhan.'),
      Q('Bagian kereta yang menarik gerbong disebut…', 'Lokomotif', ['Peron', 'Rel', 'Sinyal'], 'Lokomotif punya mesin untuk menarik gerbong-gerbong.'),
      Q('Kendaraan yang paling sedikit menimbulkan polusi adalah…', 'Sepeda', ['Motor', 'Mobil', 'Truk'], 'Sepeda tidak memakai bensin, jadi tidak membuang asap.'),
      Q('Kereta listrik di Jakarta dan sekitarnya disebut…', 'KRL', ['MRT', 'Bus Trans', 'Bajaj'], 'KRL = Kereta Rel Listrik Commuter Line.'),
      Q('Kendaraan tradisional beroda tiga yang dikayuh adalah…', 'Becak', ['Delman', 'Bajaj', 'Sepeda'], 'Becak dikayuh oleh pengemudinya. Delman ditarik kuda.'),
      Q('Alat transportasi yang ditarik kuda disebut…', 'Delman', ['Becak', 'Gerobak sapi', 'Ojek'], 'Delman atau andong ditarik oleh kuda.'),
    ],
    sulit: [
      Q('Kereta api pertama di Indonesia dibangun pada tahun 1867 di…', 'Semarang', ['Jakarta', 'Bandung', 'Surabaya'], 'Jalur pertama menghubungkan Semarang dan Tanggung, Jawa Tengah.'),
      Q('Kereta yang berjalan di bawah tanah di Jakarta adalah…', 'MRT', ['KRL', 'LRT', 'Kereta Argo'], 'MRT Jakarta sebagian jalurnya berada di bawah tanah.'),
      Q('Energi yang menggerakkan KRL adalah energi…', 'Listrik', ['Uap', 'Angin', 'Otot'], 'KRL mendapat listrik dari kabel di atas rel.'),
      Q('Kereta api cepat pertama di Indonesia menghubungkan Jakarta dan…', 'Bandung', ['Surabaya', 'Semarang', 'Yogyakarta'], 'Kereta cepat Whoosh melayani Jakarta–Bandung.'),
      Q('Lokomotif zaman dulu digerakkan oleh…', 'Mesin uap', ['Baterai', 'Tenaga surya', 'Layar'], 'Batu bara dibakar untuk mendidihkan air, lalu uapnya menggerakkan roda.'),
      Q('Jarak 120 km ditempuh kereta dalam 2 jam. Kecepatannya…', '60 km/jam', ['120 km/jam', '40 km/jam', '240 km/jam'], 'Kecepatan = jarak : waktu = 120 : 2 = 60 km/jam.'),
    ],
  },
  // ---------- L6 Stasiun: peta & arah ----------
  peta: {
    mudah: [
      Q('Matahari terbenam di sebelah…', 'Barat', ['Timur', 'Utara', 'Selatan'], 'Matahari terbit di timur dan terbenam di barat.', '🌇'),
      Q('Ibu kota negara Indonesia yang baru bernama…', 'Nusantara', ['Bandung', 'Surabaya', 'Medan'], 'Ibu Kota Nusantara (IKN) dibangun di Kalimantan Timur.'),
      Q('Gambar permukaan bumi pada kertas disebut…', 'Peta', ['Poster', 'Foto', 'Lukisan'], 'Peta menunjukkan letak tempat, jalan, sungai dan lainnya.', '🗺️'),
      Q('Alat penunjuk arah mata angin adalah…', 'Kompas', ['Jam', 'Penggaris', 'Termometer'], 'Jarum kompas selalu menunjuk ke arah utara.', '🧭'),
      Q('Pulau tempat kota Jakarta berada adalah…', 'Jawa', ['Sumatra', 'Bali', 'Papua'], 'Jakarta berada di bagian barat laut Pulau Jawa.'),
      Q('Warna biru pada peta biasanya menunjukkan…', 'Laut atau perairan', ['Gunung', 'Hutan', 'Kota'], 'Biru = perairan, hijau = dataran rendah, cokelat = pegunungan.'),
    ],
    sedang: [
      Q('Arah di antara utara dan timur disebut…', 'Timur laut', ['Barat laut', 'Tenggara', 'Barat daya'], 'Utara + timur = timur laut.'),
      Q('Pulau terbesar di Indonesia adalah…', 'Papua (Nugini)', ['Jawa', 'Bali', 'Sulawesi'], 'Pulau Papua (Nugini) adalah pulau terbesar, dibagi dengan Papua Nugini.'),
      Q('Ibu kota Provinsi Jawa Barat adalah…', 'Bandung', ['Semarang', 'Surabaya', 'Serang'], 'Semarang = Jawa Tengah, Surabaya = Jawa Timur, Serang = Banten.'),
      Q('Keterangan simbol-simbol pada peta disebut…', 'Legenda', ['Skala', 'Judul', 'Garis lintang'], 'Legenda menjelaskan arti simbol pada peta.'),
      Q('Ibu kota Provinsi Sumatra Utara adalah…', 'Medan', ['Padang', 'Palembang', 'Pekanbaru'], 'Padang = Sumatra Barat, Palembang = Sumatra Selatan, Pekanbaru = Riau.'),
      Q('Garis khayal yang membagi bumi menjadi utara dan selatan disebut…', 'Khatulistiwa', ['Garis pantai', 'Garis bujur', 'Meridian'], 'Khatulistiwa melewati kota Pontianak di Kalimantan Barat.'),
    ],
    sulit: [
      Q('Skala peta 1 : 100.000 artinya 1 cm di peta sama dengan … di jarak sebenarnya.', '1 km', ['100 m', '10 km', '100 km'], '100.000 cm = 1.000 m = 1 km.'),
      Q('Jarak di peta 5 cm dengan skala 1 : 200.000. Jarak sebenarnya…', '10 km', ['5 km', '20 km', '1 km'], '5 × 200.000 = 1.000.000 cm = 10 km.'),
      Q('Kota yang dilewati garis khatulistiwa adalah…', 'Pontianak', ['Jakarta', 'Makassar', 'Denpasar'], 'Di Pontianak ada Tugu Khatulistiwa.'),
      Q('Jumlah provinsi di Indonesia saat ini adalah…', '38', ['34', '33', '40'], 'Sejak 2022 Indonesia memiliki 38 provinsi.'),
      Q('Ibu kota Provinsi Sulawesi Selatan adalah…', 'Makassar', ['Manado', 'Palu', 'Kendari'], 'Manado = Sulawesi Utara, Palu = Sulawesi Tengah, Kendari = Sulawesi Tenggara.'),
      Q('Arah yang berlawanan dengan barat laut adalah…', 'Tenggara', ['Timur laut', 'Barat daya', 'Selatan'], 'Barat laut berhadapan dengan tenggara.'),
    ],
  },
  // ---------- L7 Pasar: gizi & makanan sehat ----------
  gizi: {
    mudah: [
      Q('Buah berwarna kuning yang disukai monyet adalah…', 'Pisang', ['Tomat', 'Anggur', 'Semangka'], 'Pisang kaya energi dan mudah dibawa.', '🍌'),
      Q('Sebelum makan, kita harus…', 'Mencuci tangan', ['Tidur', 'Berlari', 'Main tanah'], 'Mencuci tangan dengan sabun membuang kuman.'),
      Q('Sayur berwarna oranye yang baik untuk mata adalah…', 'Wortel', ['Bayam', 'Kangkung', 'Kol'], 'Wortel mengandung vitamin A yang baik untuk mata.', '🥕'),
      Q('Makanan pokok sebagian besar orang Indonesia adalah…', 'Nasi', ['Roti', 'Pizza', 'Keju'], 'Nasi adalah makanan pokok sumber tenaga.', '🍚'),
      Q('Minuman yang paling sehat adalah…', 'Air putih', ['Minuman bersoda', 'Sirup', 'Teh manis sekali'], 'Air putih tidak mengandung gula berlebihan.', '💧'),
      Q('Buah dan sayur harus … sebelum dimakan.', 'Dicuci', ['Dijemur', 'Dibuang', 'Diinjak'], 'Mencuci buah dan sayur membersihkan kotoran dan kuman.'),
    ],
    sedang: [
      Q('Nasi, jagung, dan ubi mengandung banyak…', 'Karbohidrat', ['Protein', 'Vitamin C', 'Lemak'], 'Karbohidrat memberi tenaga untuk beraktivitas.'),
      Q('Ikan, telur, dan tempe mengandung banyak…', 'Protein', ['Karbohidrat', 'Gula', 'Garam'], 'Protein membantu pertumbuhan dan memperbaiki sel tubuh.'),
      Q('Jeruk banyak mengandung vitamin…', 'C', ['A', 'D', 'K'], 'Vitamin C menjaga daya tahan tubuh.', '🍊'),
      Q('Tempe dibuat dari…', 'Kedelai', ['Jagung', 'Beras', 'Singkong'], 'Kedelai difermentasi dengan ragi tempe.'),
      Q('Kekurangan vitamin A bisa menyebabkan…', 'Rabun senja', ['Sariawan', 'Gigi berlubang', 'Patah tulang'], 'Vitamin A penting untuk kesehatan mata.'),
      Q('Susu baik untuk kesehatan…', 'Tulang dan gigi', ['Rambut saja', 'Kuku saja', 'Kulit saja'], 'Susu mengandung kalsium untuk tulang dan gigi.', '🥛'),
    ],
    sulit: [
      Q('Kekurangan vitamin C dapat menyebabkan penyakit…', 'Sariawan', ['Rabun senja', 'Rakitis', 'Beri-beri'], 'Vitamin C banyak di jeruk, jambu, dan pepaya.'),
      Q('Kekurangan zat besi dapat menyebabkan…', 'Anemia (kurang darah)', ['Gondok', 'Rabun', 'Sariawan'], 'Zat besi dibutuhkan untuk membentuk sel darah merah.'),
      Q('Kekurangan yodium dapat menyebabkan penyakit…', 'Gondok', ['Anemia', 'Rakitis', 'Diare'], 'Gunakan garam beryodium untuk mencegah gondok.'),
      Q('Pedoman makan sehat di Indonesia sekarang disebut…', 'Isi Piringku', ['4 Sehat 5 Sempurna', 'Gizi Kilat', 'Piring Penuh'], 'Isi Piringku: setengah piring sayur dan buah, setengah lagi makanan pokok dan lauk.'),
      Q('Vitamin yang dibentuk kulit dengan bantuan sinar matahari pagi adalah vitamin…', 'D', ['A', 'B', 'C'], 'Vitamin D membantu penyerapan kalsium untuk tulang.'),
      Q('Zat makanan yang berfungsi sebagai cadangan energi adalah…', 'Lemak', ['Vitamin', 'Mineral', 'Air'], 'Lemak menyimpan energi dan menjaga suhu tubuh.'),
    ],
  },
  // ---------- L7 Pasar: berat & ukuran ----------
  timbang: {
    mudah: [
      Q('Alat untuk menimbang beras di pasar adalah…', 'Timbangan', ['Penggaris', 'Jam', 'Termometer'], 'Timbangan mengukur berat benda.', '⚖️'),
      Q('Mana yang lebih berat?', 'Semangka', ['Jeruk', 'Anggur', 'Cabai'], 'Semangka besar dan berisi banyak air, jadi paling berat.', '🍉'),
      Q('2 kg beras + 3 kg beras = … kg', '5', ['4', '6', '23'], '2 + 3 = 5 kilogram.'),
      Q('Satuan berat yang sering dipakai di pasar adalah…', 'Kilogram', ['Meter', 'Liter', 'Jam'], 'Kilogram (kg) adalah satuan berat. Meter untuk panjang, liter untuk isi.'),
      Q('Ibu membeli 4 kg gula, dipakai 1 kg. Sisanya … kg', '3', ['5', '2', '4'], '4 - 1 = 3 kilogram.'),
      Q('Satuan untuk mengukur minyak goreng adalah…', 'Liter', ['Meter', 'Kilometer', 'Detik'], 'Benda cair biasanya diukur dengan liter.'),
    ],
    sedang: [
      Q('1 kg sama dengan … gram', '1.000', ['100', '10', '10.000'], 'Kilo artinya seribu, jadi 1 kg = 1.000 gram.'),
      Q('1 kg sama dengan … ons', '10', ['100', '1.000', '5'], '1 ons = 100 gram, jadi 1 kg = 10 ons.'),
      Q('Setengah kilogram sama dengan … gram', '500', ['50', '250', '5.000'], '1.000 : 2 = 500 gram.'),
      Q('3 karung beras masing-masing 5 kg. Beratnya … kg', '15', ['8', '35', '53'], '3 × 5 = 15 kg.'),
      Q('2 liter sama dengan … mililiter', '2.000', ['200', '20', '20.000'], '1 liter = 1.000 mililiter.'),
      Q('Ibu membeli 2 kg cabai dan 5 ons bawang. Totalnya … gram', '2.500', ['7.000', '2.005', '700'], '2 kg = 2.000 g, 5 ons = 500 g. Jumlah 2.500 gram.'),
    ],
    sulit: [
      Q('1 kuintal sama dengan … kg', '100', ['10', '1.000', '50'], '1 kuintal = 100 kg, 1 ton = 1.000 kg.'),
      Q('2,5 kg + 750 gram = … gram', '3.250', ['3.000', '2.575', '10.000'], '2.500 + 750 = 3.250 gram.'),
      Q('1 ton beras dibagi rata ke 4 toko. Tiap toko mendapat … kg', '250', ['400', '25', '2.500'], '1.000 : 4 = 250 kg.'),
      Q('Harga 1 kg telur Rp28.000. Harga 1/2 kg adalah…', 'Rp14.000', ['Rp56.000', 'Rp7.000', 'Rp24.000'], '28.000 : 2 = 14.000 rupiah.'),
      Q('Berat bersih disebut…', 'Neto', ['Bruto', 'Tara', 'Kuintal'], 'Bruto = berat kotor, tara = berat wadah, neto = bruto − tara.'),
      Q('Bruto sekarung gula 52 kg, taranya 2 kg. Netonya … kg', '50', ['54', '26', '104'], 'Neto = bruto − tara = 52 − 2 = 50 kg.'),
    ],
  },
  // ---------- L8 Kebun binatang: hewan ----------
  hewan: {
    mudah: [
      Q('Hewan berbelalai panjang adalah…', 'Gajah', ['Jerapah', 'Zebra', 'Kuda'], 'Gajah memakai belalainya untuk mengambil makanan dan minum.', '🐘'),
      Q('Hewan berleher paling panjang adalah…', 'Jerapah', ['Unta', 'Kuda', 'Rusa'], 'Leher panjang membantu jerapah memakan daun di pohon tinggi.', '🦒'),
      Q('Harimau termasuk hewan pemakan…', 'Daging', ['Rumput', 'Buah saja', 'Biji-bijian'], 'Harimau adalah karnivora atau pemakan daging.', '🐯'),
      Q('Hewan yang tidur menggantung terbalik adalah…', 'Kelelawar', ['Burung beo', 'Kucing', 'Ayam'], 'Kelelawar tidur sambil bergantung terbalik di gua atau pohon.', '🦇'),
      Q('Kura-kura berjalan dengan…', 'Lambat', ['Sangat cepat', 'Melompat', 'Terbang'], 'Kura-kura membawa tempurung yang berat, jadi berjalan lambat.', '🐢'),
      Q('Burung yang bisa menirukan suara manusia adalah…', 'Burung beo', ['Burung hantu', 'Burung elang', 'Burung bangau'], 'Burung beo pandai menirukan kata-kata.', '🦜'),
    ],
    sedang: [
      Q('Zebra memiliki kulit bercorak…', 'Belang hitam putih', ['Totol cokelat', 'Polos abu-abu', 'Sisik hijau'], 'Corak belang membingungkan pemangsa saat zebra berlari berkelompok.', '🦓'),
      Q('Hewan yang menyimpan cadangan lemak di punuknya adalah…', 'Unta', ['Gajah', 'Badak', 'Kuda nil'], 'Lemak di punuk membantu unta bertahan lama di gurun.', '🐪'),
      Q('Hewan yang bisa mengubah warna kulitnya adalah…', 'Bunglon', ['Katak', 'Kadal biasa', 'Ular'], 'Bunglon berubah warna untuk menyamar.', '🦎'),
      Q('Kelinci, kambing, dan rusa termasuk hewan…', 'Herbivora', ['Karnivora', 'Omnivora', 'Insektivora'], 'Herbivora adalah hewan pemakan tumbuhan.'),
      Q('Hewan yang aktif mencari makan di malam hari disebut hewan…', 'Nokturnal', ['Diurnal', 'Herbivora', 'Amfibi'], 'Burung hantu dan kelelawar adalah hewan nokturnal.', '🦉'),
      Q('Katak termasuk hewan…', 'Amfibi', ['Reptil', 'Mamalia', 'Burung'], 'Amfibi bisa hidup di air dan di darat.', '🐸'),
    ],
    sulit: [
      Q('Hewan yang melindungi diri dengan mengeluarkan bau busuk adalah…', 'Sigung', ['Landak', 'Trenggiling', 'Cicak'], 'Sigung menyemprotkan cairan berbau untuk mengusir musuh.'),
      Q('Cicak memutuskan ekornya untuk melindungi diri. Ini disebut…', 'Autotomi', ['Mimikri', 'Kamuflase', 'Metamorfosis'], 'Autotomi = memutuskan bagian tubuh. Mimikri = mengubah warna kulit.'),
      Q('Trenggiling melindungi diri dengan cara…', 'Menggulung tubuhnya', ['Menyemprot tinta', 'Berubah warna', 'Memutus ekor'], 'Sisik keras trenggiling melindunginya saat tubuhnya menggulung.'),
      Q('Hewan berdarah dingin yang bersisik, contohnya buaya, termasuk kelompok…', 'Reptil', ['Amfibi', 'Mamalia', 'Unggas'], 'Reptil bersisik dan bertelur: buaya, ular, kadal, kura-kura.'),
      Q('Gajah Sumatra termasuk satwa yang…', 'Terancam punah', ['Sudah punah', 'Sangat banyak', 'Hanya ada di Afrika'], 'Habitat gajah Sumatra semakin sempit, sehingga terancam punah.'),
      Q('Hewan yang dapat hidup di dua alam (air dan darat) disebut…', 'Amfibi', ['Reptil', 'Mamalia', 'Pisces'], 'Contoh amfibi adalah katak dan salamander.'),
    ],
  },
  // ---------- L8 Kebun binatang: satwa khas Indonesia ----------
  langka: {
    mudah: [
      Q('Kadal raksasa yang hanya ada di Indonesia adalah…', 'Komodo', ['Buaya', 'Iguana', 'Bunglon'], 'Komodo hidup di Pulau Komodo dan Rinca, Nusa Tenggara Timur.', '🦎'),
      Q('Kera besar berbulu jingga dari Kalimantan adalah…', 'Orangutan', ['Gorila', 'Monyet ekor panjang', 'Simpanse'], 'Orangutan hidup di hutan Kalimantan dan Sumatra.', '🦧'),
      Q('Burung cendrawasih berasal dari…', 'Papua', ['Jawa', 'Bali', 'Sumatra'], 'Cendrawasih disebut burung surga karena bulunya sangat indah.'),
      Q('Badak bercula satu hidup di Taman Nasional…', 'Ujung Kulon', ['Komodo', 'Bunaken', 'Lorentz'], 'Badak Jawa bercula satu hanya ada di Ujung Kulon, Banten.', '🦏'),
      Q('Hewan langka harus kita…', 'Lindungi', ['Buru', 'Pelihara di rumah', 'Jual'], 'Hewan langka dilindungi undang-undang agar tidak punah.'),
      Q('Harimau yang masih ada di Indonesia adalah harimau…', 'Sumatra', ['Bali', 'Jawa', 'Afrika'], 'Harimau Bali dan Jawa sudah punah, tinggal harimau Sumatra.', '🐅'),
    ],
    sedang: [
      Q('Anoa adalah hewan khas dari pulau…', 'Sulawesi', ['Kalimantan', 'Jawa', 'Papua'], 'Anoa mirip kerbau kecil dan hanya ada di Sulawesi.'),
      Q('Burung maleo bertelur di…', 'Pasir panas', ['Sarang di pohon', 'Air', 'Gua'], 'Maleo dari Sulawesi menimbun telurnya di pasir yang hangat.'),
      Q('Jalak Bali berwarna…', 'Putih dengan kulit biru di sekitar mata', ['Hitam pekat', 'Hijau', 'Merah'], 'Jalak Bali berbulu putih bersih dengan "topeng" biru.'),
      Q('Tarsius adalah primata kecil bermata besar dari…', 'Sulawesi', ['Jawa', 'Bali', 'Madura'], 'Tarsius aktif di malam hari dan sangat kecil.'),
      Q('Babirusa adalah hewan khas dari…', 'Sulawesi', ['Papua', 'Sumatra', 'Bali'], 'Babirusa jantan punya taring yang melengkung ke atas.'),
      Q('Komodo termasuk hewan…', 'Reptil', ['Mamalia', 'Amfibi', 'Burung'], 'Komodo bersisik dan bertelur, jadi termasuk reptil.'),
    ],
    sulit: [
      Q('Garis khayal yang memisahkan fauna Asia dan peralihan di Indonesia disebut garis…', 'Wallace', ['Khatulistiwa', 'Weber', 'Bujur'], 'Garis Wallace melewati Selat Lombok dan Selat Makassar.'),
      Q('Fauna di Papua mirip dengan fauna di…', 'Australia', ['Asia', 'Afrika', 'Eropa'], 'Papua punya kanguru pohon dan kasuari, seperti di Australia.'),
      Q('Hewan khas Papua yang tidak bisa terbang adalah…', 'Kasuari', ['Cendrawasih', 'Kakatua', 'Elang'], 'Kasuari adalah burung besar yang tidak bisa terbang tetapi larinya cepat.'),
      Q('Cara melestarikan hewan di luar habitat aslinya, misalnya di kebun binatang, disebut…', 'Ex situ', ['In situ', 'Reboisasi', 'Domestikasi'], 'Ex situ = di luar habitat. In situ = di habitat aslinya, seperti taman nasional.'),
      Q('Pesut Mahakam adalah lumba-lumba air tawar dari…', 'Kalimantan Timur', ['Sumatra Utara', 'Jawa Barat', 'Bali'], 'Pesut hidup di Sungai Mahakam, Kalimantan Timur.'),
      Q('Elang Jawa menjadi lambang…', 'Satwa langka nasional', ['Provinsi Bali', 'Kota Jakarta', 'Pramuka'], 'Elang Jawa dianggap mirip burung Garuda dan menjadi satwa langka nasional.'),
    ],
  },
  // ---------- L9 Perkemahan: pramuka ----------
  pramuka: {
    mudah: [
      Q('Pramuka untuk anak usia 7–10 tahun disebut…', 'Siaga', ['Penggalang', 'Penegak', 'Pandega'], 'Siaga (7–10 tahun), Penggalang (11–15), Penegak (16–20).'),
      Q('Rumah kain untuk berkemah disebut…', 'Tenda', ['Gubuk', 'Pondok', 'Gazebo'], 'Tenda mudah dibongkar pasang dan dibawa.', '⛺'),
      Q('Api besar di malam perkemahan disebut…', 'Api unggun', ['Api kompor', 'Lilin', 'Obor kecil'], 'Api unggun menghangatkan dan menerangi kegiatan malam.', '🔥'),
      Q('Warna seragam pramuka adalah…', 'Cokelat', ['Biru', 'Merah', 'Putih'], 'Seragam pramuka berwarna cokelat muda dan cokelat tua.'),
      Q('Salam pramuka diucapkan…', 'Salam Pramuka!', ['Merdeka!', 'Selamat pagi!', 'Hore!'], 'Salam Pramuka diucapkan sambil memberi hormat.'),
      Q('Sebelum tidur di tenda, api unggun harus…', 'Dipadamkan', ['Dibesarkan', 'Ditinggal', 'Ditambah kayu'], 'Api yang ditinggal bisa menyebabkan kebakaran.'),
    ],
    sedang: [
      Q('Bapak Pramuka Indonesia adalah…', 'Sri Sultan Hamengku Buwono IX', ['Ir. Soekarno', 'Ki Hajar Dewantara', 'Jenderal Sudirman'], 'Sri Sultan HB IX adalah Ketua Kwartir Nasional pertama.'),
      Q('Hari Pramuka diperingati setiap tanggal…', '14 Agustus', ['17 Agustus', '2 Mei', '10 November'], 'Gerakan Pramuka diresmikan pada 14 Agustus 1961.'),
      Q('Janji pramuka penggalang disebut…', 'Trisatya', ['Dasa Dharma', 'Dwi Satya', 'Pancasila'], 'Trisatya = janji penggalang. Dwisatya = janji siaga.'),
      Q('Kode Kehormatan pramuka penggalang yang berisi 10 butir disebut…', 'Dasa Dharma', ['Trisatya', 'Dwi Dharma', 'Catur Darma'], 'Dasa artinya sepuluh.'),
      Q('Simpul untuk mengikat tali ke tiang tenda adalah…', 'Simpul pangkal', ['Simpul mati', 'Simpul pita', 'Simpul jangkar'], 'Simpul pangkal kuat untuk mengikat tali pada tiang.'),
      Q('Lambang gerakan pramuka adalah…', 'Tunas kelapa', ['Bunga melati', 'Pohon beringin', 'Padi kapas'], 'Tunas kelapa berarti pramuka harus berguna dalam segala hal, seperti pohon kelapa.'),
    ],
    sulit: [
      Q('Bapak Pandu Sedunia adalah…', 'Lord Baden-Powell', ['Thomas Edison', 'Isaac Newton', 'Charles Darwin'], 'Robert Baden-Powell mendirikan gerakan kepanduan di Inggris.'),
      Q('Isyarat yang memakai kode titik dan garis disebut…', 'Sandi Morse', ['Semaphore', 'Sandi Kotak', 'Rumput'], 'Morse memakai titik (pendek) dan garis (panjang). Semaphore memakai bendera.'),
      Q('Isyarat yang menggunakan dua bendera disebut…', 'Semaphore', ['Morse', 'Sandi angka', 'Sandi Napoleon'], 'Semaphore memakai posisi dua bendera untuk menyusun huruf.'),
      Q('Huruf "SOS" dalam sandi Morse berarti…', 'Minta tolong', ['Selamat pagi', 'Berkumpul', 'Istirahat'], 'SOS (· · · – – – · · ·) adalah isyarat darurat.'),
      Q('Tingkatan pramuka usia 21–25 tahun disebut…', 'Pandega', ['Penegak', 'Penggalang', 'Siaga'], 'Pandega adalah golongan paling dewasa di pramuka.'),
      Q('Dasa Dharma butir pertama: Takwa kepada…', 'Tuhan Yang Maha Esa', ['Orang tua', 'Guru', 'Negara'], 'Dasa Dharma pertama: Takwa kepada Tuhan Yang Maha Esa.'),
    ],
  },
  // ---------- L9 Perkemahan: bumi & cuaca ----------
  bumi: {
    mudah: [
      Q('Hujan turun dari…', 'Awan', ['Matahari', 'Bulan', 'Bintang'], 'Uap air berkumpul menjadi awan, lalu turun sebagai hujan.', '🌧️'),
      Q('Busur warna-warni di langit setelah hujan disebut…', 'Pelangi', ['Petir', 'Kabut', 'Embun'], 'Pelangi muncul saat cahaya matahari terurai oleh titik air hujan.', '🌈'),
      Q('Gunung yang masih bisa meletus disebut gunung…', 'Berapi aktif', ['Mati', 'Es', 'Pasir'], 'Gunung berapi aktif bisa mengeluarkan lava dan abu.', '🌋'),
      Q('Di puncak gunung, udaranya terasa…', 'Dingin', ['Panas sekali', 'Sama seperti pantai', 'Berasap'], 'Makin tinggi tempat, makin dingin udaranya.'),
      Q('Indonesia punya dua musim, yaitu musim hujan dan musim…', 'Kemarau', ['Salju', 'Gugur', 'Semi'], 'Indonesia beriklim tropis dengan musim hujan dan kemarau.'),
      Q('Tetes air di daun pada pagi hari disebut…', 'Embun', ['Salju', 'Es', 'Uap'], 'Embun terbentuk saat udara malam yang dingin mengembunkan uap air.'),
    ],
    sedang: [
      Q('Perubahan uap air menjadi titik-titik air disebut…', 'Pengembunan (kondensasi)', ['Penguapan', 'Pembekuan', 'Pencairan'], 'Kondensasi terjadi saat uap air mendingin dan membentuk awan.'),
      Q('Gunung tertinggi di Pulau Jawa adalah…', 'Semeru', ['Merapi', 'Bromo', 'Gede'], 'Gunung Semeru di Jawa Timur tingginya sekitar 3.676 meter.'),
      Q('Lapisan udara yang menyelimuti bumi disebut…', 'Atmosfer', ['Litosfer', 'Hidrosfer', 'Biosfer'], 'Atmosfer melindungi bumi dan berisi udara yang kita hirup.'),
      Q('Alat untuk mengukur suhu udara adalah…', 'Termometer', ['Barometer', 'Kompas', 'Anemometer'], 'Termometer mengukur suhu. Anemometer mengukur kecepatan angin.'),
      Q('Kebun teh banyak ditemukan di daerah…', 'Pegunungan', ['Pantai', 'Gurun', 'Rawa'], 'Teh tumbuh baik di udara sejuk pegunungan.', '🍃'),
      Q('Batuan cair yang keluar dari gunung berapi disebut…', 'Lava', ['Lumpur', 'Pasir', 'Es'], 'Di dalam gunung disebut magma, setelah keluar disebut lava.'),
    ],
    sulit: [
      Q('Gunung tertinggi di Indonesia adalah…', 'Puncak Jaya (Carstensz)', ['Semeru', 'Kerinci', 'Rinjani'], 'Puncak Jaya di Papua tingginya sekitar 4.884 meter.'),
      Q('Indonesia banyak gunung berapi karena berada di…', 'Cincin Api Pasifik', ['Garis Wallace', 'Kutub Utara', 'Gurun Sahara'], 'Cincin Api Pasifik adalah jalur gunung berapi di sekitar Samudra Pasifik.'),
      Q('Alat untuk mengukur kekuatan gempa adalah…', 'Seismograf', ['Barometer', 'Higrometer', 'Termometer'], 'Seismograf mencatat getaran gempa bumi.'),
      Q('Letusan gunung yang pada tahun 1815 mengubah cuaca dunia adalah Gunung…', 'Tambora', ['Krakatau', 'Merapi', 'Agung'], 'Letusan Tambora di Sumbawa menyebabkan "tahun tanpa musim panas" di Eropa.'),
      Q('Alat untuk mengukur tekanan udara adalah…', 'Barometer', ['Termometer', 'Anemometer', 'Seismograf'], 'Barometer mengukur tekanan udara.'),
      Q('Angin yang bertiup dari gunung ke lembah pada malam hari disebut angin…', 'Gunung', ['Lembah', 'Darat', 'Laut'], 'Malam hari udara di gunung lebih dingin, sehingga angin turun ke lembah.'),
    ],
  },
  // ---------- L10 Candi: sejarah & budaya ----------
  candi: {
    mudah: [
      Q('Candi Buddha terbesar di dunia yang ada di Indonesia adalah…', 'Borobudur', ['Prambanan', 'Mendut', 'Penataran'], 'Candi Borobudur ada di Magelang, Jawa Tengah.'),
      Q('Candi Prambanan adalah candi…', 'Hindu', ['Buddha', 'Kristen', 'Islam'], 'Prambanan adalah candi Hindu terbesar di Indonesia.'),
      Q('Candi dibuat dari…', 'Batu', ['Plastik', 'Kaca', 'Kertas'], 'Candi disusun dari batu andesit atau bata merah.'),
      Q('Kain bermotif khas Indonesia yang diakui dunia adalah…', 'Batik', ['Jeans', 'Sutra Cina', 'Wol'], 'Batik diakui UNESCO sebagai warisan budaya Indonesia.'),
      Q('Alat musik dari bambu yang digoyang adalah…', 'Angklung', ['Gamelan', 'Sasando', 'Tifa'], 'Angklung dari Jawa Barat dimainkan dengan digoyangkan.'),
      Q('Peninggalan sejarah harus kita…', 'Jaga dan rawat', ['Coret-coret', 'Panjat', 'Ambil batunya'], 'Peninggalan sejarah adalah milik bersama yang harus dilestarikan.'),
    ],
    sedang: [
      Q('Candi Borobudur dibangun pada masa Dinasti…', 'Syailendra', ['Majapahit', 'Singasari', 'Mataram Islam'], 'Borobudur dibangun abad ke-8–9 oleh Dinasti Syailendra.'),
      Q('Legenda Roro Jonggrang berkaitan dengan Candi…', 'Prambanan', ['Borobudur', 'Mendut', 'Muara Takus'], 'Konon Bandung Bondowoso membangun 1.000 candi untuk Roro Jonggrang.'),
      Q('Kerajaan Hindu tertua di Indonesia adalah…', 'Kutai', ['Majapahit', 'Sriwijaya', 'Demak'], 'Kerajaan Kutai di Kalimantan Timur meninggalkan prasasti Yupa.'),
      Q('Patih Majapahit yang terkenal dengan Sumpah Palapa adalah…', 'Gajah Mada', ['Hayam Wuruk', 'Ken Arok', 'Raden Wijaya'], 'Gajah Mada bersumpah menyatukan nusantara.'),
      Q('Alat musik Gamelan berasal dari…', 'Jawa dan Bali', ['Papua', 'Maluku', 'Aceh'], 'Gamelan terdiri dari gong, saron, bonang, kendang dan lainnya.'),
      Q('Relief pada dinding candi berisi…', 'Cerita bergambar yang dipahat', ['Tulisan latin', 'Lukisan cat', 'Foto'], 'Relief Borobudur menceritakan kehidupan dan ajaran Buddha.'),
    ],
    sulit: [
      Q('Kerajaan maritim besar yang berpusat di Palembang adalah…', 'Sriwijaya', ['Majapahit', 'Mataram Kuno', 'Tarumanegara'], 'Sriwijaya menguasai jalur perdagangan Selat Malaka.'),
      Q('Prasasti peninggalan Kerajaan Tarumanegara yang ada telapak kakinya adalah…', 'Ciaruteun', ['Yupa', 'Kedukan Bukit', 'Canggal'], 'Prasasti Ciaruteun di Bogor memuat jejak kaki Raja Purnawarman.'),
      Q('Raja Majapahit yang membawa kerajaan ke masa kejayaan adalah…', 'Hayam Wuruk', ['Ken Arok', 'Airlangga', 'Purnawarman'], 'Hayam Wuruk memerintah bersama Mahapatih Gajah Mada.'),
      Q('Jumlah stupa berlubang di tingkat atas Borobudur adalah…', '72', ['100', '1.000', '17'], 'Ada 72 stupa berterawang mengelilingi stupa induk.'),
      Q('Kitab Negarakertagama ditulis oleh…', 'Mpu Prapanca', ['Mpu Tantular', 'Mpu Sedah', 'Mpu Kanwa'], 'Negarakertagama menceritakan Majapahit. Mpu Tantular menulis Sutasoma.'),
      Q('Candi Borobudur ditetapkan sebagai Warisan Dunia UNESCO pada tahun…', '1991', ['1945', '1970', '2010'], 'Borobudur dan Prambanan sama-sama ditetapkan pada tahun 1991.'),
    ],
  },
};

// ---------- pasangan (mini game "pasang" / memori) ----------
// [kiri, kanan] — kiri biasanya bergambar
export const PAIRS = {
  rambu: [
    ['#stop', 'Berhenti'], ['#sekolah', 'Hati-hati, banyak anak sekolah'], ['#masuk', 'Dilarang masuk'], ['#parkir', 'Tempat parkir'],
    ['#merah', 'Kendaraan berhenti'], ['#hijau', 'Kendaraan boleh jalan'], ['#sepeda', 'Jalur khusus sepeda'], ['#rs', 'Ada rumah sakit'],
  ],
  hutan: [
    ['🐒 Monyet', 'Pisang'], ['🐼 Panda', 'Bambu'], ['🐝 Lebah', 'Nektar bunga'], ['🐿️ Tupai', 'Kacang dan biji'],
    ['🦌 Rusa', 'Rumput'], ['🐯 Harimau', 'Daging'], ['🐸 Katak', 'Serangga'], ['🦉 Burung hantu', 'Tikus'],
  ],
  daerah: [
    ['🍲 Rendang', 'Sumatra Barat'], ['🥘 Gudeg', 'Yogyakarta'], ['🍢 Sate Lilit', 'Bali'], ['🐟 Pempek', 'Sumatra Selatan'],
    ['🥣 Papeda', 'Papua'], ['🍜 Coto', 'Makassar'], ['🥗 Gado-gado', 'Jakarta'], ['🍛 Rawon', 'Jawa Timur'],
  ],
  makanan: [
    ['🐘 Gajah', 'Rumput, tebu, pisang'], ['🦒 Jerapah', 'Daun pohon tinggi'], ['🐯 Harimau', 'Daging'], ['🐧 Penguin', 'Ikan'],
    ['🐨 Koala', 'Daun kayu putih'], ['🦜 Burung beo', 'Biji-bijian dan buah'], ['🐊 Buaya', 'Ikan dan daging'], ['🐇 Kelinci', 'Wortel dan sayur'],
  ],
  habitat: [
    ['🐫 Unta', 'Gurun'], ['🐻‍❄️ Beruang kutub', 'Kutub es'], ['🐠 Ikan badut', 'Terumbu karang'], ['🦧 Orangutan', 'Hutan hujan'],
    ['🦓 Zebra', 'Padang rumput'], ['🐸 Katak', 'Rawa'], ['🦇 Kelelawar', 'Gua'], ['🐐 Kambing gunung', 'Pegunungan'],
  ],
  tari: [
    ['💃 Tari Saman', 'Aceh'], ['🎭 Tari Kecak', 'Bali'], ['🪭 Tari Jaipong', 'Jawa Barat'], ['🕯️ Tari Piring', 'Sumatra Barat'],
    ['🪶 Tari Yospan', 'Papua'], ['🪭 Tari Serimpi', 'Yogyakarta'], ['🥁 Tari Reog', 'Ponorogo, Jawa Timur'], ['🪭 Tari Pakarena', 'Sulawesi Selatan'],
  ],
};

// ---------- urutan (mini game "urut") ----------
export const URUT = {
  tanam: [
    { t: 'Urutan menanam padi', s: ['Membajak sawah', 'Menyemai benih', 'Menanam bibit', 'Memberi pupuk', 'Memanen padi'] },
    { t: 'Dari padi menjadi nasi', s: ['Memanen padi', 'Menjemur gabah', 'Menggiling menjadi beras', 'Mencuci beras', 'Memasak nasi'] },
    { t: 'Pertumbuhan biji kacang', s: ['Biji ditanam', 'Biji berkecambah', 'Tumbuh daun', 'Berbunga', 'Berbuah'] },
  ],
  seberang: [
    { t: 'Cara menyeberang jalan', s: ['Cari zebra cross', 'Tunggu lampu pejalan hijau', 'Lihat ke kanan dan kiri', 'Menyeberang dengan tertib'] },
    { t: 'Bersepeda dengan aman', s: ['Pakai helm', 'Periksa rem sepeda', 'Bersepeda di sisi kiri jalan', 'Beri tanda saat berbelok'] },
    { t: 'Mengirim surat lewat pos', s: ['Tulis surat', 'Masukkan ke amplop', 'Tulis alamat dan tempel perangko', 'Masukkan ke kotak pos'] },
  ],
  kereta: [
    { t: 'Naik kereta api', s: ['Beli tiket', 'Tunjukkan tiket ke petugas', 'Tunggu di belakang garis kuning', 'Masuk setelah penumpang turun', 'Duduk di kursi sesuai tiket'] },
    { t: 'Perjalanan kereta', s: ['Kereta berangkat', 'Kereta melaju di rel', 'Masinis mengurangi kecepatan', 'Kereta berhenti di stasiun', 'Penumpang turun'] },
  ],
  daur: [
    { t: 'Daur hidup kupu-kupu', s: ['Telur', 'Ulat', 'Kepompong', 'Kupu-kupu'] },
    { t: 'Daur hidup katak', s: ['Telur', 'Berudu', 'Berudu berkaki', 'Katak muda', 'Katak dewasa'] },
    { t: 'Daur hidup ayam', s: ['Telur', 'Dierami induk', 'Menetas jadi anak ayam', 'Ayam remaja', 'Ayam dewasa'] },
  ],
  kemah: [
    { t: 'Mendirikan tenda', s: ['Pilih tanah yang datar', 'Bentangkan alas tenda', 'Pasang tiang tenda', 'Ikat tali ke pasak', 'Gali parit kecil di sekeliling'] },
    { t: 'Daur air', s: ['Air laut menguap', 'Uap air naik ke langit', 'Uap mengembun menjadi awan', 'Hujan turun', 'Air mengalir ke sungai dan laut'] },
  ],
  batik: [
    { t: 'Membuat batik tulis', s: ['Menggambar pola di kain', 'Menutup pola dengan malam memakai canting', 'Mencelup kain ke pewarna', 'Merebus kain untuk meluruhkan malam', 'Menjemur kain batik'] },
    { t: 'Urutan kerajaan dari yang tertua', s: ['Kutai', 'Tarumanegara', 'Sriwijaya', 'Majapahit', 'Demak'] },
  ],
};

// ---------- kata sandi per tema ----------
export const WORDS = {
  stasiun: { mudah: ['REL', 'TIKET', 'PERON', 'KERETA'], sedang: ['STASIUN', 'GERBONG', 'MASINIS', 'LOKOMOTIF'], sulit: ['STASIUN', 'GERBONG', 'MASINIS', 'LOKOMOTIF', 'KONDEKTUR', 'PENUMPANG'] },
  kemah: { mudah: ['TENDA', 'API', 'TALI', 'PETA'], sedang: ['KOMPAS', 'PRAMUKA', 'UNGGUN', 'REGU'], sulit: ['PRAMUKA', 'PERKEMAHAN', 'KOMPAS', 'PENGGALANG', 'SEMAPHORE'] },
};

// Rambu digambar dengan SVG supaya tampil sama di semua HP
const kid = (x, s = 1) => `<g transform="translate(${x} 0) scale(${s})" fill="#111"><circle cx="0" cy="-14" r="5"/><path d="M-5 -8h10l3 14h-4l-2 12h-4l-2-12h-4z"/></g>`;
export const SIGNS = {
  stop: { say: 'rambu segi delapan merah bertulisan STOP', svg: '<polygon points="-17,-41 17,-41 41,-17 41,17 17,41 -17,41 -41,17 -41,-17" fill="#d62828" stroke="#fff" stroke-width="4"/><text y="9" font-size="24" font-weight="800" fill="#fff" text-anchor="middle" font-family="sans-serif">STOP</text>' },
  sekolah: { say: 'rambu segitiga bergambar anak berjalan', svg: '<polygon points="0,-42 42,36 -42,36" fill="#ffd60a" stroke="#d62828" stroke-width="6" stroke-linejoin="round"/><g transform="translate(0 14)">' + kid(-9, 1) + kid(10, 0.85) + '</g>' },
  masuk: { say: 'rambu bulat merah dengan garis putih mendatar', svg: '<circle r="40" fill="#d62828" stroke="#fff" stroke-width="3"/><rect x="-28" y="-8" width="56" height="16" rx="2" fill="#fff"/>' },
  parkir: { say: 'rambu biru bertulisan huruf P', svg: '<rect x="-38" y="-38" width="76" height="76" rx="10" fill="#1d4ed8" stroke="#fff" stroke-width="3"/><text y="22" font-size="60" font-weight="800" fill="#fff" text-anchor="middle" font-family="sans-serif">P</text>' },
  merah: { say: 'lampu lalu lintas menyala merah', svg: '<rect x="-17" y="-44" width="34" height="88" rx="8" fill="#222"/><circle cy="-26" r="10" fill="#ff2d2d"/><circle r="10" fill="#4a3d10"/><circle cy="26" r="10" fill="#0f3a1c"/>' },
  hijau: { say: 'lampu lalu lintas menyala hijau', svg: '<rect x="-17" y="-44" width="34" height="88" rx="8" fill="#222"/><circle cy="-26" r="10" fill="#4a1010"/><circle r="10" fill="#4a3d10"/><circle cy="26" r="10" fill="#22e05a"/>' },
  sepeda: { say: 'rambu bulat biru bergambar sepeda', svg: '<circle r="40" fill="#1d4ed8" stroke="#fff" stroke-width="3"/><g fill="none" stroke="#fff" stroke-width="4"><circle cx="-17" cy="10" r="11"/><circle cx="17" cy="10" r="11"/><path d="M-17 10l10-18h16l8 18M-7-8l7 18 9-18M-10-14h8"/></g>' },
  rs: { say: 'rambu biru bertulisan huruf H', svg: '<rect x="-38" y="-38" width="76" height="76" rx="10" fill="#1d4ed8" stroke="#fff" stroke-width="3"/><text y="22" font-size="60" font-weight="800" fill="#fff" text-anchor="middle" font-family="sans-serif">H</text>' },
};
export const signSvg = (k, size = 62) => `<svg viewBox="-46 -46 92 92" width="${size}" height="${size}" role="img" aria-label="${SIGNS[k].say}">${SIGNS[k].svg}</svg>`;
