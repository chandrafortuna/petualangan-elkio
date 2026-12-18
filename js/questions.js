// Bank soal per mapel & tingkat. Format pilihan ganda: {q, a (jawaban benar), w: [pengecoh], vis?}
export const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = arr => arr[Math.floor(Math.random() * arr.length)];
export function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]]; } return a; }
export function take(arr, n) { return shuffle(arr).slice(0, n); }

function numWrong(ans, n = 3, spread = 3) {
  const s = new Set();
  let guard = 0;
  while (s.size < n && guard++ < 100) {
    const d = rnd(-spread, spread); const v = ans + (d === 0 ? spread + 1 : d);
    if (v >= 0 && v !== ans) s.add(v);
  }
  return [...s].map(String);
}

// ---------- MATEMATIKA (generator) ----------
// Setiap soal punya "why": penjelasan singkat yang ditampilkan & dibacakan saat jawaban salah.
const ITEMS = [['🥭', 'mangga'], ['🌽', 'jagung'], ['🍌', 'pisang'], ['🥚', 'telur'], ['🍅', 'tomat'], ['🥕', 'wortel']];
// buang pengecoh yang kembar / sama dengan jawaban, lalu isi ulang dengan angka terdekat
function clean(q) {
  const unit = q.a.replace(/^[\d.]+/, ''), n = parseFloat(q.a);
  const set = [...new Set(q.w.filter(x => x !== q.a))];
  for (let d = 1; set.length < 3 && d < 50; d++) for (const v of [n + d, n - d]) if (v >= 0 && set.length < 3 && !set.includes(v + unit)) set.push(v + unit);
  q.w = set.slice(0, 3); return q;
}
export const mathQ = d => clean(mathQ0(d));
export const quickMath = d => clean(quickMath0(d));
function mathQ0(diff) {
  const [ic, nm] = pick(ITEMS);
  if (diff === 'mudah') {
    const t = rnd(0, 2);
    if (t === 0) { const n = rnd(3, 9); return { q: `Ada berapa buah ${nm} di bawah ini?`, vis: ic.repeat(n), a: String(n), w: numWrong(n, 3, 2), why: `Hitung satu per satu sambil menunjuk: ada ${n} ${nm}.` }; }
    if (t === 1) { const a = rnd(2, 9), b = rnd(1, 9); return { q: `Pak Tani memetik ${a} ${nm}, lalu memetik ${b} lagi. Berapa semuanya?`, vis: `${ic.repeat(a)} + ${ic.repeat(b)}`, a: String(a + b), w: numWrong(a + b), why: `Mulai dari ${a}, lalu tambah ${b} lagi: ${a} + ${b} = ${a + b}.` }; }
    const a = rnd(5, 10), b = rnd(1, a - 1); return { q: `Ada ${a} ${nm}. Dimakan ${b}. Sisa berapa?`, vis: ic.repeat(a - b) + '❌'.repeat(b), a: String(a - b), w: numWrong(a - b), why: `${a} ${nm} dikurangi ${b} yang dimakan: ${a} − ${b} = ${a - b}.` };
  }
  if (diff === 'sedang') {
    const t = rnd(0, 3);
    if (t === 0) { const a = rnd(3, 9), b = rnd(3, 9); return { q: `Ada ${a} keranjang. Setiap keranjang berisi ${b} ${nm}. Berapa ${nm} semuanya?`, a: String(a * b), w: [a * b + a, a * b - b, a + b].map(String), why: `${a} keranjang masing-masing ${b} artinya perkalian: ${a} × ${b} = ${a * b}.` }; }
    if (t === 1) { const a = rnd(25, 79), b = rnd(11, 20); return { q: `${a} + ${b} = …`, a: String(a + b), w: numWrong(a + b, 3, 10), why: `Jumlahkan satuan dulu, lalu puluhan: ${a} + ${b} = ${a + b}.` }; }
    if (t === 2) { const a = rnd(50, 99), b = rnd(12, 40); return { q: `Panen ${nm} ada ${a}. Dijual ${b}. Sisa berapa?`, a: String(a - b), w: numWrong(a - b, 3, 10), why: `Yang dijual dikurangkan: ${a} − ${b} = ${a - b}.` }; }
    const b = rnd(2, 9), c = rnd(2, 9); return { q: `${b * c} ${nm} dibagi rata ke ${b} anak. Tiap anak dapat berapa?`, a: String(c), w: numWrong(c, 3, 3), why: `Dibagi rata artinya pembagian: ${b * c} ÷ ${b} = ${c}, karena ${b} × ${c} = ${b * c}.` };
  }
  const t = rnd(0, 4);
  if (t === 0) { const a = rnd(12, 30), b = rnd(3, 9); return { q: `Satu karung berisi ${a} kg beras. Berapa kg beras dalam ${b} karung?`, a: String(a * b), w: [a * b + 10, a * b - b, a * (b + 1)].map(String), why: `${b} karung × ${a} kg = ${a * b} kg.` }; }
  if (t === 1) { const d = pick([2, 3, 4]), x = rnd(3, 12) * d; return { q: `Berapakah 1/${d} dari ${x}?`, a: String(x / d), w: numWrong(x / d, 3, 4), why: `1/${d} dari ${x} artinya ${x} dibagi ${d}: ${x} ÷ ${d} = ${x / d}.` }; }
  if (t === 2) { const s = rnd(5, 15); return { q: `Sawah Pak Tani berbentuk persegi dengan sisi ${s} meter. Berapa kelilingnya?`, a: `${4 * s} m`, w: [`${s * s} m`, `${2 * s} m`, `${4 * s + 4} m`], why: `Keliling persegi = 4 × sisi = 4 × ${s} = ${4 * s} meter. (Luas itu sisi × sisi, bukan keliling.)` }; }
  if (t === 3) { const a = rnd(4, 9), b = rnd(3, 8), c = rnd(5, 20); return { q: `${a} × ${b} + ${c} = …`, a: String(a * b + c), w: [a * (b + c), a * b - c, a * b + c + 10].map(String), why: `Kerjakan perkalian dulu: ${a} × ${b} = ${a * b}, lalu tambah ${c}: ${a * b} + ${c} = ${a * b + c}.` }; }
  const p = rnd(4, 9), l = rnd(3, 8); return { q: `Kebun berbentuk persegi panjang, panjang ${p} m dan lebar ${l} m. Berapa luasnya?`, a: `${p * l} m²`, w: [`${2 * (p + l)} m²`, `${p * l + p} m²`, `${p + l} m²`], why: `Luas persegi panjang = panjang × lebar = ${p} × ${l} = ${p * l} m².` };
}
function quickMath0(diff) {
  if (diff === 'mudah') { const a = rnd(1, 9), b = rnd(1, 9); return Math.random() < 0.6 ? { q: `${a} + ${b} = …`, a: String(a + b), w: numWrong(a + b), why: `Mulai dari ${a}, hitung maju ${b} kali: ${a} + ${b} = ${a + b}.` } : { q: `${a + b} − ${b} = …`, a: String(a), w: numWrong(a), why: `Mulai dari ${a + b}, hitung mundur ${b} kali: hasilnya ${a}.` }; }
  if (diff === 'sedang') { const a = rnd(2, 10), b = rnd(2, 10); return Math.random() < 0.6 ? { q: `${a} × ${b} = …`, a: String(a * b), w: numWrong(a * b, 3, 6), why: `${a} × ${b} artinya ${b} dijumlahkan ${a} kali, hasilnya ${a * b}.` } : { q: `${a * b} ÷ ${a} = …`, a: String(b), w: numWrong(b), why: `Cari angka yang jika dikali ${a} hasilnya ${a * b}: ${a} × ${b} = ${a * b}, jadi jawabannya ${b}.` }; }
  const t = rnd(0, 2);
  if (t === 0) { const a = rnd(11, 19), b = rnd(3, 9); return { q: `${a} × ${b} = …`, a: String(a * b), w: numWrong(a * b, 3, 12), why: `Pecah ${a} menjadi 10 + ${a - 10}: 10 × ${b} = ${10 * b}, ${a - 10} × ${b} = ${(a - 10) * b}, jumlahnya ${a * b}.` }; }
  if (t === 1) { const b = rnd(6, 12), c = rnd(6, 15); return { q: `${b * c} ÷ ${b} = …`, a: String(c), w: numWrong(c), why: `${b} × ${c} = ${b * c}, jadi ${b * c} ÷ ${b} = ${c}.` }; }
  const a = rnd(100, 500), b = rnd(100, 400); return { q: `${a} + ${b} = …`, a: String(a + b), w: numWrong(a + b, 3, 20), why: `Jumlahkan ratusan, puluhan, lalu satuan: ${a} + ${b} = ${a + b}.` };
}

// ---------- IPA ----------
export const IPA = {
  mudah: [
    { q: 'Hewan yang hidup di air dan bernapas dengan insang adalah…', a: 'Ikan', w: ['Kucing', 'Ayam', 'Kambing'], why: 'Ikan hidup di air dan bernapas memakai insang. Kucing, ayam dan kambing bernapas dengan paru-paru.' },
    { q: 'Rusa di hutan makan…', a: 'Rumput dan daun', w: ['Daging', 'Ikan', 'Batu'], why: 'Rusa adalah hewan pemakan tumbuhan, jadi makanannya rumput dan daun.' },
    { q: 'Bagian tumbuhan yang ada di dalam tanah adalah…', a: 'Akar', w: ['Daun', 'Bunga', 'Buah'], why: 'Akar tumbuh di dalam tanah untuk menyerap air dan menguatkan tumbuhan.' },
    { q: 'Kita melihat menggunakan…', a: 'Mata', w: ['Telinga', 'Hidung', 'Lidah'], why: 'Mata untuk melihat, telinga untuk mendengar, hidung untuk mencium, lidah untuk merasa.' },
    { q: 'Matahari terbit dari sebelah…', a: 'Timur', w: ['Barat', 'Utara', 'Selatan'], why: 'Setiap pagi matahari terbit di timur dan sore hari terbenam di barat.' },
    { q: 'Air yang dibekukan akan menjadi…', a: 'Es', w: ['Uap', 'Pasir', 'Asap'], why: 'Air yang sangat dingin akan membeku dan berubah menjadi es batu.' },
    { q: 'Hewan yang dapat terbang adalah…', a: 'Burung', w: ['Kerbau', 'Ikan', 'Kambing'], why: 'Burung punya sayap dan bulu, jadi bisa terbang.' },
    { q: 'Ulat akan berubah menjadi…', a: 'Kupu-kupu', w: ['Capung', 'Lebah', 'Belalang'], why: 'Ulat membuat kepompong, lalu keluar menjadi kupu-kupu.' },
    { q: 'Bagian tumbuhan yang berwarna hijau dan biasanya lebar adalah…', a: 'Daun', w: ['Akar', 'Batang', 'Biji'], why: 'Daun berwarna hijau dan menjadi tempat tumbuhan membuat makanan.' },
    { q: 'Hewan yang berkokok di pagi hari adalah…', a: 'Ayam jantan', w: ['Bebek', 'Kucing', 'Kambing'], why: 'Ayam jantan berkokok "kukuruyuk" di pagi hari.' },
    { q: 'Monyet suka memanjat…', a: 'Pohon', w: ['Sungai', 'Awan', 'Batu besar di laut'], why: 'Monyet punya tangan dan ekor yang kuat untuk memanjat pohon.' },
    { q: 'Tumbuhan perlu disiram dengan…', a: 'Air', w: ['Minyak', 'Pasir', 'Sabun'], why: 'Tumbuhan membutuhkan air supaya bisa tumbuh dan tidak layu.' },
  ],
  sedang: [
    { q: 'Hewan pemakan tumbuhan disebut…', a: 'Herbivora', w: ['Karnivora', 'Omnivora', 'Insektivora'], why: 'Herbivora = pemakan tumbuhan. Karnivora = pemakan daging. Omnivora = pemakan segala.' },
    { q: 'Tumbuhan membuat makanannya sendiri melalui proses…', a: 'Fotosintesis', w: ['Penguapan', 'Pembekuan', 'Penyerbukan'], why: 'Fotosintesis: daun memakai cahaya matahari, air dan udara untuk membuat makanan.' },
    { q: 'Zat hijau daun disebut…', a: 'Klorofil', w: ['Oksigen', 'Klorin', 'Karbon'], why: 'Klorofil membuat daun berwarna hijau dan membantu fotosintesis.' },
    { q: 'Urutan metamorfosis kupu-kupu yang benar adalah…', a: 'Telur – ulat – kepompong – kupu-kupu', w: ['Ulat – telur – kupu-kupu – kepompong', 'Kepompong – telur – ulat – kupu-kupu', 'Telur – kepompong – ulat – kupu-kupu'], why: 'Kupu-kupu bertelur, telur menetas jadi ulat, ulat menjadi kepompong, lalu keluar kupu-kupu.' },
    { q: 'Hewan yang berkembang biak dengan bertelur disebut…', a: 'Ovipar', w: ['Vivipar', 'Herbivora', 'Karnivora'], why: 'Ovipar = bertelur (contoh: ayam). Vivipar = melahirkan (contoh: kucing).' },
    { q: 'Benda yang dapat ditarik magnet adalah…', a: 'Paku besi', w: ['Kayu', 'Plastik', 'Kertas'], why: 'Magnet menarik benda dari besi atau baja. Kayu, plastik dan kertas tidak tertarik.' },
    { q: 'Perubahan wujud dari cair menjadi gas disebut…', a: 'Menguap', w: ['Membeku', 'Mencair', 'Mengembun'], why: 'Air yang dipanaskan menguap menjadi uap air (gas).' },
    { q: 'Membuang sampah ke sungai dapat menyebabkan…', a: 'Banjir', w: ['Gempa bumi', 'Pelangi', 'Gerhana'], why: 'Sampah menyumbat aliran sungai, sehingga air meluap dan terjadi banjir.' },
    { q: 'Harimau termasuk hewan pemakan daging atau…', a: 'Karnivora', w: ['Herbivora', 'Omnivora', 'Ovipar'], why: 'Harimau memangsa hewan lain, jadi termasuk karnivora (pemakan daging).' },
    { q: 'Gas yang kita hirup saat bernapas adalah…', a: 'Oksigen', w: ['Karbon dioksida', 'Asap', 'Uap air'], why: 'Kita menghirup oksigen dan mengembuskan karbon dioksida.' },
    { q: 'Ayam memakan biji-bijian dan cacing, jadi ayam termasuk…', a: 'Omnivora', w: ['Herbivora', 'Karnivora', 'Vivipar'], why: 'Omnivora memakan tumbuhan dan hewan, seperti ayam yang makan biji dan cacing.' },
    { q: 'Bagian tumbuhan yang mengangkut air dari akar ke daun adalah…', a: 'Batang', w: ['Bunga', 'Buah', 'Biji'], why: 'Batang menjadi jalan air dan zat makanan dari akar ke daun.' },
  ],
  sulit: [
    { q: 'Organ utama pernapasan manusia adalah…', a: 'Paru-paru', w: ['Jantung', 'Lambung', 'Ginjal'], why: 'Di paru-paru oksigen masuk ke darah. Jantung memompa darah, lambung mencerna, ginjal menyaring.' },
    { q: 'Planet yang paling dekat dengan Matahari adalah…', a: 'Merkurius', w: ['Venus', 'Bumi', 'Mars'], why: 'Urutan dari Matahari: Merkurius, Venus, Bumi, Mars, dan seterusnya.' },
    { q: 'Sumber energi utama bagi kehidupan di Bumi adalah…', a: 'Matahari', w: ['Bulan', 'Angin', 'Minyak bumi'], why: 'Matahari memberi cahaya dan panas. Tumbuhan memakai cahayanya untuk membuat makanan bagi semua makhluk.' },
    { q: 'Rangkaian peristiwa makan dan dimakan dengan urutan tertentu disebut…', a: 'Rantai makanan', w: ['Jaring laba-laba', 'Fotosintesis', 'Metamorfosis'], why: 'Contoh rantai makanan: padi → tikus → ular → elang.' },
    { q: 'Bagian darah yang mengangkut oksigen ke seluruh tubuh adalah…', a: 'Sel darah merah', w: ['Sel darah putih', 'Keping darah', 'Plasma'], why: 'Sel darah merah membawa oksigen. Sel darah putih melawan kuman, keping darah membantu pembekuan.' },
    { q: 'Gaya yang membuat buah jatuh ke tanah disebut gaya…', a: 'Gravitasi', w: ['Magnet', 'Gesek', 'Pegas'], why: 'Gravitasi adalah gaya tarik Bumi yang membuat benda jatuh ke bawah.' },
    { q: 'Hubungan lebah dan bunga yang saling menguntungkan disebut simbiosis…', a: 'Mutualisme', w: ['Parasitisme', 'Komensalisme', 'Predasi'], why: 'Lebah mendapat nektar, bunga terbantu penyerbukannya. Keduanya untung: mutualisme.' },
    { q: 'Perpindahan panas melalui benda padat, misalnya sendok logam di air panas, disebut…', a: 'Konduksi', w: ['Konveksi', 'Radiasi', 'Evaporasi'], why: 'Konduksi lewat benda padat, konveksi lewat aliran zat cair/gas, radiasi tanpa perantara (seperti panas matahari).' },
    { q: 'Hewan yang telurnya menetas di dalam tubuh induk, lalu anaknya dilahirkan (misalnya ular boa), disebut…', a: 'Ovovivipar', w: ['Ovipar', 'Vivipar', 'Herbivora'], why: 'Ovovivipar: ada telur, tetapi menetas di dalam tubuh induk, lalu anaknya keluar.' },
    { q: 'Hutan bakau (mangrove) di pantai berguna untuk mencegah…', a: 'Abrasi', w: ['Kemarau', 'Gempa', 'Polusi udara'], why: 'Akar bakau menahan tanah pantai supaya tidak terkikis ombak (abrasi).' },
    { q: 'Proses penyerbukan pada bunga terjadi ketika serbuk sari menempel pada…', a: 'Kepala putik', w: ['Kelopak', 'Tangkai daun', 'Akar'], why: 'Penyerbukan terjadi saat serbuk sari jatuh ke kepala putik, lalu bisa terbentuk biji.' },
    { q: 'Perubahan wujud gas menjadi cair, seperti embun di pagi hari, disebut…', a: 'Mengembun', w: ['Menguap', 'Menyublim', 'Membeku'], why: 'Uap air yang mendingin berubah menjadi titik air (cair): mengembun.' },
  ],
};

// ---------- PKN, PANCASILA & PROVINSI ----------
export const PKN = {
  mudah: [
    { q: 'Dasar negara Indonesia adalah…', a: 'Pancasila', w: ['Garuda', 'Merah Putih', 'Indonesia Raya'], why: 'Pancasila adalah dasar negara. Garuda adalah lambang negara, Merah Putih benderanya.' },
    { q: 'Lambang negara Indonesia adalah…', a: 'Garuda Pancasila', w: ['Harimau', 'Komodo', 'Elang Jawa'], why: 'Burung Garuda yang membawa perisai Pancasila adalah lambang negara kita.' },
    { q: 'Warna bendera Indonesia adalah…', a: 'Merah dan putih', w: ['Merah dan biru', 'Putih dan hijau', 'Kuning dan merah'], why: 'Bendera kita Merah Putih: merah berarti berani, putih berarti suci.' },
    { q: 'Lagu kebangsaan Indonesia adalah…', a: 'Indonesia Raya', w: ['Garuda Pancasila', 'Hari Merdeka', 'Tanah Airku'], why: 'Indonesia Raya dinyanyikan saat upacara bendera.' },
    { q: 'Pancasila terdiri dari berapa sila?', a: '5', w: ['3', '4', '7'], why: '"Panca" artinya lima, "sila" artinya dasar. Jadi Pancasila punya 5 sila.' },
    { q: 'Sikap yang baik kepada teman yang berbeda agama adalah…', a: 'Saling menghormati', w: ['Mengejek', 'Menjauhi', 'Memaksa ikut'], why: 'Kita berbeda-beda tetapi tetap bersaudara, jadi harus saling menghormati.' },
    { q: 'Membersihkan kelas bersama-sama disebut…', a: 'Gotong royong', w: ['Bertengkar', 'Bermalas-malasan', 'Berebut'], why: 'Gotong royong artinya bekerja bersama-sama supaya pekerjaan cepat selesai.' },
    { q: 'Sebelum memutuskan sesuatu bersama, sebaiknya kita…', a: 'Bermusyawarah', w: ['Berkelahi', 'Diam saja', 'Pergi'], why: 'Musyawarah artinya berunding bersama untuk mencari keputusan yang baik.' },
  ],
  sedang: [
    { q: 'Lambang sila pertama Pancasila adalah…', a: 'Bintang', w: ['Rantai', 'Pohon beringin', 'Padi dan kapas'], why: 'Sila 1 bintang, sila 2 rantai, sila 3 pohon beringin, sila 4 kepala banteng, sila 5 padi dan kapas.' },
    { q: 'Lambang sila kedua Pancasila adalah…', a: 'Rantai', w: ['Bintang', 'Kepala banteng', 'Padi dan kapas'], why: 'Rantai yang saling terkait melambangkan kemanusiaan: manusia saling membutuhkan.' },
    { q: 'Lambang sila ketiga Pancasila adalah…', a: 'Pohon beringin', w: ['Bintang', 'Rantai', 'Kepala banteng'], why: 'Pohon beringin yang rindang dan berakar banyak melambangkan persatuan.' },
    { q: 'Lambang sila keempat Pancasila adalah…', a: 'Kepala banteng', w: ['Pohon beringin', 'Rantai', 'Bintang'], why: 'Banteng hewan yang suka berkumpul, melambangkan musyawarah.' },
    { q: 'Lambang sila kelima Pancasila adalah…', a: 'Padi dan kapas', w: ['Bintang', 'Kepala banteng', 'Rantai'], why: 'Padi (makanan) dan kapas (pakaian) melambangkan keadilan dan kesejahteraan.' },
    { q: 'Semboyan bangsa Indonesia adalah…', a: 'Bhinneka Tunggal Ika', w: ['Tut Wuri Handayani', 'Gotong Royong', 'Merdeka Belajar'], why: 'Bhinneka Tunggal Ika tertulis di pita yang dicengkeram burung Garuda.' },
    { q: 'Ibu kota Provinsi Jawa Timur adalah…', a: 'Surabaya', w: ['Malang', 'Semarang', 'Bandung'], why: 'Surabaya ibu kota Jawa Timur. Semarang ibu kota Jawa Tengah, Bandung ibu kota Jawa Barat.' },
    { q: 'Ibu kota Provinsi Bali adalah…', a: 'Denpasar', w: ['Mataram', 'Kupang', 'Singaraja'], why: 'Denpasar ibu kota Bali. Mataram ibu kota NTB, Kupang ibu kota NTT.' },
    { q: 'Ibu kota Provinsi Sumatera Utara adalah…', a: 'Medan', w: ['Padang', 'Pekanbaru', 'Banda Aceh'], why: 'Medan ibu kota Sumatera Utara. Padang ibu kota Sumatera Barat.' },
    { q: 'Ibu kota Provinsi Jawa Barat adalah…', a: 'Bandung', w: ['Bogor', 'Serang', 'Semarang'], why: 'Bandung ibu kota Jawa Barat. Serang ibu kota Banten.' },
    { q: 'Ibu kota Provinsi Sulawesi Selatan adalah…', a: 'Makassar', w: ['Manado', 'Palu', 'Kendari'], why: 'Makassar ibu kota Sulawesi Selatan. Manado ibu kota Sulawesi Utara.' },
    { q: 'Ibu kota Provinsi Jawa Tengah adalah…', a: 'Semarang', w: ['Solo', 'Yogyakarta', 'Surabaya'], why: 'Semarang ibu kota Jawa Tengah. Yogyakarta adalah daerah istimewa tersendiri.' },
  ],
  sulit: [
    { q: 'Arti semboyan "Bhinneka Tunggal Ika" adalah…', a: 'Berbeda-beda tetapi tetap satu', w: ['Bersatu kita teguh', 'Satu nusa satu bangsa', 'Bekerja sama membangun negeri'], why: 'Bhinneka = beraneka, tunggal = satu, ika = itu. Walau beragam suku dan agama, kita tetap satu bangsa.' },
    { q: 'Bunyi sila ketiga Pancasila adalah…', a: 'Persatuan Indonesia', w: ['Kemanusiaan yang adil dan beradab', 'Ketuhanan Yang Maha Esa', 'Keadilan sosial bagi seluruh rakyat Indonesia'], why: 'Sila 1 Ketuhanan, sila 2 Kemanusiaan, sila 3 Persatuan Indonesia, sila 4 Kerakyatan, sila 5 Keadilan sosial.' },
    { q: 'Musyawarah untuk mencapai mufakat sesuai dengan sila ke…', a: 'Empat', w: ['Satu', 'Dua', 'Lima'], why: 'Sila keempat: Kerakyatan yang dipimpin oleh hikmat kebijaksanaan dalam permusyawaratan/perwakilan.' },
    { q: 'Ibu kota Provinsi Kalimantan Timur adalah…', a: 'Samarinda', w: ['Balikpapan', 'Banjarmasin', 'Pontianak'], why: 'Samarinda ibu kota Kalimantan Timur. Pontianak ibu kota Kalimantan Barat.' },
    { q: 'Ibu kota Provinsi Papua adalah…', a: 'Jayapura', w: ['Manokwari', 'Merauke', 'Sorong'], why: 'Jayapura ibu kota Provinsi Papua. Manokwari ibu kota Papua Barat.' },
    { q: 'Ibu kota Provinsi Nusa Tenggara Timur adalah…', a: 'Kupang', w: ['Mataram', 'Ende', 'Maumere'], why: 'Kupang ibu kota NTT, berada di Pulau Timor.' },
    { q: 'Ibu kota Provinsi Sumatera Barat adalah…', a: 'Padang', w: ['Bukittinggi', 'Jambi', 'Bengkulu'], why: 'Padang ibu kota Sumatera Barat, daerah asal Rumah Gadang.' },
    { q: 'Ibu kota Provinsi Maluku adalah…', a: 'Ambon', w: ['Ternate', 'Sofifi', 'Tual'], why: 'Ambon ibu kota Maluku. Sofifi ibu kota Maluku Utara.' },
    { q: 'Ibu kota Provinsi Sulawesi Utara adalah…', a: 'Manado', w: ['Gorontalo', 'Palu', 'Makassar'], why: 'Manado ibu kota Sulawesi Utara, terkenal dengan Taman Laut Bunaken.' },
    { q: 'Sekarang Indonesia memiliki berapa provinsi?', a: '38', w: ['34', '33', '40'], why: 'Sejak 2022 ada provinsi baru di Papua, sehingga jumlahnya menjadi 38 provinsi.' },
    { q: 'Bunyi sila kedua Pancasila adalah…', a: 'Kemanusiaan yang adil dan beradab', w: ['Persatuan Indonesia', 'Ketuhanan Yang Maha Esa', 'Keadilan sosial bagi seluruh rakyat Indonesia'], why: 'Sila kedua mengajarkan kita memperlakukan semua orang dengan adil dan sopan.' },
  ],
};

// ---------- SEJARAH KEMERDEKAAN (panjat pinang) ----------
export const SEJARAH = {
  mudah: [
    { q: 'Indonesia merdeka pada tanggal…', a: '17 Agustus 1945', w: ['1 Juni 1945', '28 Oktober 1928', '10 November 1945'], why: 'Proklamasi kemerdekaan dibacakan pada 17 Agustus 1945.' },
    { q: 'Presiden pertama Indonesia adalah…', a: 'Ir. Soekarno', w: ['B.J. Habibie', 'Soeharto', 'Gus Dur'], why: 'Ir. Soekarno atau Bung Karno adalah presiden pertama Indonesia.' },
    { q: 'Siapa yang membacakan teks proklamasi kemerdekaan?', a: 'Ir. Soekarno', w: ['R.A. Kartini', 'Ki Hajar Dewantara', 'Cut Nyak Dhien'], why: 'Bung Karno membacakan proklamasi, didampingi Bung Hatta.' },
    { q: 'Lomba yang memakai karung saat 17 Agustus adalah…', a: 'Balap karung', w: ['Tarik tambang', 'Panjat pinang', 'Makan kerupuk'], why: 'Di balap karung, peserta masuk ke dalam karung lalu melompat menuju garis finis.' },
    { q: 'Bendera pusaka Indonesia disebut Sang…', a: 'Saka Merah Putih', w: ['Garuda', 'Pancasila', 'Merdeka'], why: 'Bendera pusaka disebut Sang Saka Merah Putih.' },
    { q: 'Pada 17 Agustus kita memperingati hari…', a: 'Kemerdekaan Indonesia', w: ['Pendidikan Nasional', 'Pahlawan', 'Kartini'], why: 'Setiap 17 Agustus kita merayakan ulang tahun kemerdekaan Indonesia.' },
    { q: 'Saat bendera Merah Putih dinaikkan, kita bersikap…', a: 'Hormat', w: ['Berlari', 'Tertawa', 'Duduk'], why: 'Kita berdiri tegak dan memberi hormat untuk menghargai bendera dan para pahlawan.' },
  ],
  sedang: [
    { q: 'Penjahit bendera pusaka Merah Putih adalah…', a: 'Ibu Fatmawati', w: ['R.A. Kartini', 'Dewi Sartika', 'Cut Nyak Dhien'], why: 'Ibu Fatmawati, istri Bung Karno, menjahit bendera pusaka.' },
    { q: 'Pencipta lagu Indonesia Raya adalah…', a: 'W.R. Supratman', w: ['Ismail Marzuki', 'C. Simanjuntak', 'Ibu Sud'], why: 'Wage Rudolf Supratman menciptakan Indonesia Raya, pertama dikumandangkan pada Sumpah Pemuda 1928.' },
    { q: 'Wakil Presiden pertama Indonesia adalah…', a: 'Mohammad Hatta', w: ['Adam Malik', 'Sutan Syahrir', 'Sri Sultan HB IX'], why: 'Bung Hatta adalah wakil presiden pertama dan ikut menandatangani proklamasi.' },
    { q: 'Teks proklamasi dibacakan di Jalan Pegangsaan Timur nomor 56, kota…', a: 'Jakarta', w: ['Bandung', 'Yogyakarta', 'Surabaya'], why: 'Proklamasi dibacakan di rumah Bung Karno di Jalan Pegangsaan Timur 56, Jakarta.' },
    { q: 'Siapa yang mengetik naskah proklamasi?', a: 'Sayuti Melik', w: ['Sukarni', 'Wikana', 'Ahmad Soebardjo'], why: 'Naskah ditulis tangan oleh Bung Karno, lalu diketik oleh Sayuti Melik.' },
    { q: 'Indonesia merdeka pada tahun…', a: '1945', w: ['1908', '1928', '1949'], why: 'Tahun 1945. Tahun 1928 adalah Sumpah Pemuda, 1908 Kebangkitan Nasional.' },
    { q: 'Proklamator kemerdekaan Indonesia adalah…', a: 'Soekarno dan Hatta', w: ['Kartini dan Dewi Sartika', 'Diponegoro dan Imam Bonjol', 'Sudirman dan Bung Tomo'], why: 'Soekarno dan Hatta menandatangani proklamasi atas nama bangsa Indonesia.' },
  ],
  sulit: [
    { q: 'Peristiwa "pengamanan" Soekarno–Hatta oleh para pemuda sebelum proklamasi disebut peristiwa…', a: 'Rengasdengklok', w: ['Bandung Lautan Api', 'Sumpah Pemuda', 'Serangan Umum'], why: 'Pada 16 Agustus 1945 para pemuda membawa Soekarno–Hatta ke Rengasdengklok agar segera memproklamasikan kemerdekaan.' },
    { q: 'Naskah proklamasi dirumuskan di rumah…', a: 'Laksamana Maeda', w: ['Ir. Soekarno', 'Mohammad Hatta', 'Sayuti Melik'], why: 'Malam 16 Agustus 1945 naskah dirumuskan di rumah Laksamana Maeda, perwira Jepang, di Jakarta.' },
    { q: 'Sumpah Pemuda diikrarkan pada tanggal…', a: '28 Oktober 1928', w: ['20 Mei 1908', '17 Agustus 1945', '1 Juni 1945'], why: 'Pada 28 Oktober 1928 para pemuda bersumpah: satu tanah air, satu bangsa, satu bahasa.' },
    { q: 'Hari Pahlawan diperingati setiap tanggal…', a: '10 November', w: ['20 Mei', '2 Mei', '1 Oktober'], why: '10 November memperingati pertempuran Surabaya tahun 1945.' },
    { q: 'Lembaga yang mengesahkan UUD 1945 pada 18 Agustus 1945 adalah…', a: 'PPKI', w: ['BPUPKI', 'MPR', 'DPR'], why: 'PPKI (Panitia Persiapan Kemerdekaan Indonesia) mengesahkan UUD 1945 serta memilih presiden dan wakil presiden.' },
    { q: 'Ketua BPUPKI adalah…', a: 'dr. Radjiman Wedyodiningrat', w: ['Ir. Soekarno', 'Mohammad Yamin', 'Mr. Soepomo'], why: 'BPUPKI diketuai dr. Radjiman Wedyodiningrat. Ketua PPKI adalah Ir. Soekarno.' },
    { q: 'Hari lahir Pancasila diperingati setiap tanggal…', a: '1 Juni', w: ['17 Agustus', '28 Oktober', '1 Oktober'], why: 'Pada 1 Juni 1945 Bung Karno menyampaikan pidato tentang Pancasila di sidang BPUPKI.' },
  ],
};

// ---------- BAHASA INDONESIA ----------
export const KATA = {
  mudah: [['BUKU', '📖', 'Kita membacanya di sekolah'], ['BOLA', '⚽', 'Ditendang saat main sepak…'], ['IKAN', '🐟', 'Berenang di kolam'], ['SAPI', '🐄', 'Hewan penghasil susu'], ['PADI', '🌾', 'Ditanam di sawah'], ['TOPI', '🧢', 'Dipakai di kepala'], ['KUDA', '🐴', 'Hewan yang bisa ditunggangi'], ['RUMAH', '🏠', 'Tempat kita tinggal']],
  sedang: [['SEKOLAH', '🏫', 'Tempat kita belajar bersama guru'], ['SEPEDA', '🚲', 'Kendaraan beroda dua yang dikayuh'], ['PELANGI', '🌈', 'Muncul di langit setelah hujan'], ['JENDELA', '🪟', 'Bagian rumah untuk melihat keluar'], ['KELINCI', '🐇', 'Hewan bertelinga panjang suka wortel'], ['BENDERA', '🇮🇩', 'Merah putih dikibarkan di tiang'], ['MERDEKA', '🎉', 'Bebas dari penjajahan'], ['PETANI', '👨‍🌾', 'Orang yang bekerja di sawah']],
  sulit: [
    ['Kio', 'pergi', 'ke', 'sekolah', 'naik', 'sepeda'],
    ['Kaka El', 'membantu', 'ayah', 'di', 'sawah'],
    ['Kami', 'mengibarkan', 'bendera', 'merah', 'putih'],
    ['Petani', 'menanam', 'padi', 'di', 'sawah'],
    ['Ibu', 'memasak', 'nasi', 'di', 'dapur'],
    ['Adik', 'membaca', 'buku', 'cerita', 'di', 'perpustakaan'],
    ['Warga', 'bergotong', 'royong', 'membersihkan', 'desa'],
  ],
};

// ---------- PAHLAWAN (memory) ----------
export const PAHLAWAN = [
  ['Ir. Soekarno', 'Presiden pertama RI'],
  ['Mohammad Hatta', 'Wakil Presiden pertama RI'],
  ['R.A. Kartini', 'Pejuang emansipasi wanita'],
  ['Ki Hajar Dewantara', 'Bapak Pendidikan Nasional'],
  ['Cut Nyak Dhien', 'Pahlawan wanita dari Aceh'],
  ['W.R. Supratman', 'Pencipta lagu Indonesia Raya'],
  ['Pangeran Diponegoro', 'Memimpin Perang Jawa'],
  ['Bung Tomo', 'Pertempuran 10 November Surabaya'],
];

// ---------- KODE SANDI ----------
export const SANDI = {
  mudah: ['IKAN', 'PERAHU', 'LAUT', 'PASIR', 'KAPAL', 'OMBAK'].filter(w => w.length <= 5),
  sedang: ['NELAYAN', 'PANTAI', 'KERANG', 'MERCUSUAR', 'TERUMBU'].filter(w => w.length <= 9),
  sulit: ['KAPAL', 'PANTAI', 'NELAYAN', 'OMBAK', 'KARANG', 'JANGKAR'],
};

// ---------- FAKTA LINGKUNGAN (labirin) ----------
export const FAKTA_SAMPAH = [
  ['Botol plastik', 'Sampah plastik butuh ratusan tahun untuk terurai. Ayo pakai botol minum sendiri!'],
  ['Kaleng', 'Kaleng bisa didaur ulang menjadi barang baru.'],
  ['Kantong plastik', 'Bawa tas belanja kain supaya sampah plastik berkurang.'],
  ['Kulit pisang', 'Sampah organik seperti kulit pisang bisa dijadikan kompos untuk tanaman.'],
  ['Kertas bekas', 'Kertas bekas bisa didaur ulang. Pakai kedua sisi kertas, ya!'],
  ['Sedotan', 'Sedotan plastik sering mencemari sungai dan laut.'],
];
