const supabase = require('./supabase');

const problems = [
  // ==========================================================
  // LEVEL 1: KELAS 4 SD (10 Soal — Operasi Dasar)
  // ==========================================================
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 14 + 9 = ?',
    cards: [
      'Di keranjang hijau ada 9 apel.',
      'Sebanyak 9 apel dimakan oleh adik.',
      'Berapa jumlah seluruh apel di kedua keranjang?',
      'Di keranjang merah ada 14 apel.',
      'Ada 9 keranjang yang masing-masing berisi 14 apel.',
    ],
    valid_answers: [[0, 3, 2], [3, 0, 2]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 25 - 8 = ?',
    cards: [
      'Sebanyak 8 kelereng diberikan kepada adik.',
      'Berapa sisa kelereng Dito sekarang?',
      'Dito semula mempunyai 25 kelereng.',
      'Dito membeli 8 kelereng lagi.',
      'Ada 8 kantong yang masing-masing berisi 25 kelereng.',
    ],
    valid_answers: [[2, 0, 1]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 6 × 8 = ?',
    cards: [
      'Setiap kotak berisi 8 buah pensil.',
      'Budi membeli 6 kotak pensil.',
      'Berapa jumlah pensil seluruhnya?',
      'Pensil Budi hilang 8 buah.',
      'Budi sudah punya 8 pensil di meja.',
    ],
    valid_answers: [[1, 0, 2], [0, 1, 2]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 36 ÷ 4 = ?',
    cards: [
      'Permen tersebut dibagikan sama rata kepada 4 teman.',
      'Rara membeli 4 bungkus permen baru.',
      'Rara memiliki 36 buah permen.',
      'Berapa permen yang diterima setiap teman?',
      'Sebanyak 4 permen dimakan Rara.',
    ],
    valid_answers: [[2, 0, 3]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 18 + 7 = ?',
    cards: [
      'Pita milik Sari lebih panjang 7 cm dari pita milik Ani.',
      'Pita milik Ani panjangnya 18 cm.',
      'Pita milik Ani dipotong sepanjang 7 cm.',
      'Berapa panjang pita milik Sari?',
      'Berapa sisa pita milik Ani?',
    ],
    valid_answers: [[1, 0, 3], [0, 1, 3]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 40 - 15 = ?',
    cards: [
      'Buku cerita di rak ada 40 buah.',
      'Buku komik lebih banyak 15 buah dari buku cerita.',
      'Berapa banyak buku komik di rak?',
      'Buku komik ada 15 buah lebih sedikit dari buku cerita.',
      'Berapa jumlah buku cerita dan buku komik?',
    ],
    valid_answers: [[0, 3, 2], [3, 0, 2]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 4 × 5.000 = ?',
    cards: [
      'Harga 1 buku tulis adalah Rp5.000.',
      'Doni membayar dengan uang Rp5.000.',
      'Berapa total harga yang harus dibayar Doni?',
      'Doni membeli 4 buku tulis.',
      'Doni mengembalikan 4 buku tulis.',
    ],
    valid_answers: [[3, 0, 2], [0, 3, 2]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 48 ÷ 6 = ?',
    cards: [
      'Kue tersebut dimasukkan ke dalam kotak, tiap kotak berisi 6 kue.',
      'Ibu membuat 48 buah kue.',
      'Ibu memberikan 6 kue kepada tetangga.',
      'Berapa banyak kotak yang dibutuhkan Ibu?',
      'Ada 48 kotak dan masing-masing berisi 6 kue.',
    ],
    valid_answers: [[1, 0, 3]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 12 + 16 = ?',
    cards: [
      'Beni memberikan 12 stiker kepada adiknya.',
      'Beni membeli lagi 12 stiker dari toko.',
      'Sekarang stiker Beni tersisa 16 buah.',
      'Berapa jumlah stiker Beni mula-mula?',
      'Berapa sisa stiker Beni sekarang?',
    ],
    valid_answers: [[0, 2, 3]],
  },
  {
    level_id: 1,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 50 - 32 = ?',
    cards: [
      'Siti mula-mula mempunyai 50 buah manik-manik.',
      'Siti membeli 32 manik-manik tambahan.',
      'Sekarang manik-manik Siti tersisa 32 buah.',
      'Berapa manik-manik yang sudah dipakai Siti?',
      'Berapa jumlah semua manik-manik Siti?',
    ],
    valid_answers: [[0, 2, 3]],
  },

  // ==========================================================
  // LEVEL 2: KELAS 5 SD (10 Soal — Campuran, Pecahan, Kecepatan)
  // ==========================================================
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 20 + (6 × 4) = ?',
    cards: [
      'Di meja sudah ada 20 lembar kertas.',
      'Bagas membawa lagi 6 bungkus kertas, tiap bungkus berisi 4 lembar.',
      'Bagas mengambil 6 lembar dari 4 bungkus kertas.',
      'Berapa lembar jumlah seluruh kertas sekarang?',
      'Sebanyak 20 lembar kertas dibagikan kepada 4 teman.',
    ],
    valid_answers: [[0, 1, 3]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 50 - (4 × 7) = ?',
    cards: [
      'Tono menaruh 50 kg beras ke dalam gudang.',
      'Tono membeli lagi 4 karung beras seberat 7 kg per karung.',
      'Tono menjual 4 karung beras, tiap karung berisi 7 kg.',
      'Berapa kg sisa beras di gudang?',
      'Berapa kg berat 4 karung beras tersebut?',
    ],
    valid_answers: [[0, 2, 3]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 1/4 + 2/4 = ?',
    cards: [
      'Pagi hari, ayah mengecat 1/4 bagian tembok.',
      'Siang hari, ayah mengecat lagi 2/4 bagian tembok.',
      'Ayah menghapus 1/4 bagian cat tembok.',
      'Berapa bagian tembok yang sudah dicat seluruhnya?',
      'Berapa bagian tembok yang belum dicat?',
    ],
    valid_answers: [[0, 1, 3]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 5/6 - 2/6 = ?',
    cards: [
      'Lani memotong 2/6 bagian kue tersebut untuk adiknya.',
      'Lani memiliki 5/6 bagian kue bolu.',
      'Lani mendapat tambahan 2/6 bagian kue dari ibu.',
      'Berapa bagian kue bolu milik Lani yang tersisa?',
      'Berapa bagian kue bolu seluruhnya?',
    ],
    valid_answers: [[1, 0, 3]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 1/2 × 24 = ?',
    cards: [
      'Di dalam kotak ada 24 buah jeruk.',
      'Berapa buah jeruk yang sudah matang?',
      'Sebanyak 1/2 bagian dari jeruk tersebut sudah matang.',
      'Sebanyak 1/2 jeruk ditambahkan ke dalam kotak.',
      'Kotak tersebut dibagi menjadi 24 bagian.',
    ],
    valid_answers: [[0, 2, 1]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 3 ÷ 1/2 = ?',
    cards: [
      'Ibu mempunyai 3 liter minyak goreng.',
      'Minyak tersebut dituangkan ke botol kecil berkapasitas 1/2 liter.',
      'Ibu membeli 1/2 liter minyak goreng lagi.',
      'Berapa banyak botol kecil yang dibutuhkan Ibu?',
      'Berapa liter sisa minyak goreng di panci?',
    ],
    valid_answers: [[0, 1, 3]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 1/2 + 1/3 = ?',
    cards: [
      'Dalam wadah merah ada 1/2 kg tepung.',
      'Sebanyak 1/3 kg tepung diambil untuk membuat kue.',
      'Dalam wadah biru ada 1/3 kg tepung.',
      'Berapa kg jumlah tepung di kedua wadah?',
      'Berapa kg selisih tepung di kedua wadah?',
    ],
    valid_answers: [[0, 2, 3], [2, 0, 3]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 60 × 2 = ?',
    cards: [
      'Mobil melaju selama 2 jam tanpa berhenti.',
      'Mobil melaju dengan kecepatan tetap 60 km/jam.',
      'Berapa km jarak yang ditempuh mobil tersebut?',
      'Mobil menempuh jarak sejauh 60 km.',
      'Berapa jam waktu tempuh mobil tersebut?',
    ],
    valid_answers: [[1, 0, 2], [0, 1, 2]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 15 × 4 = ?',
    cards: [
      'Air mengalir dari keran dengan debit 15 liter/menit.',
      'Keran dibuka selama 4 menit penuh.',
      'Bak mandi sudah berisi 15 liter air.',
      'Berapa liter volume air yang mengalir keluar?',
      'Berapa menit waktu untuk mengisi 15 liter?',
    ],
    valid_answers: [[0, 1, 3], [1, 0, 3]],
  },
  {
    level_id: 2,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 12 × 5 = ?',
    cards: [
      'Keliling taman berbentuk persegi panjang adalah 12 m.',
      'Taman berbentuk persegi panjang memiliki lebar 5 m.',
      'Taman berbentuk persegi panjang memiliki panjang 12 m.',
      'Berapa m² luas taman tersebut?',
      'Berapa m keliling taman tersebut?',
    ],
    valid_answers: [[2, 1, 3], [1, 2, 3]],
  },

  // ==========================================================
  // LEVEL 3: KELAS 6 SD (10 Soal — Persen, Rasio, Rata-rata, Ruang)
  // ==========================================================
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 20% × 150.000 = ?',
    cards: [
      'Harga normal sebuah tas adalah Rp150.000.',
      'Toko memberikan diskon sebesar 20%.',
      'Pembeli mendapat potongan harga sebesar Rp20.000.',
      'Berapa rupiah besar potongan harga tas tersebut?',
      'Berapa harga tas setelah ditambah pajak 20%?',
    ],
    valid_answers: [[0, 1, 3], [1, 0, 3]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 200.000 - (10% × 200.000) = ?',
    cards: [
      'Sepatu mendapat diskon 10% dari harga awal.',
      'Berapa harga sepatu yang harus dibayar setelah diskon?',
      'Harga awal sepasang sepatu adalah Rp200.000.',
      'Harga sepatu naik sebesar 10%.',
      'Berapa besar potongan harga sepatu itu?',
    ],
    valid_answers: [[2, 0, 1], [0, 2, 1]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: (12 ÷ 40) × 100% = ?',
    cards: [
      'Di kelas 6 terdapat 40 siswa seluruhnya.',
      'Sebanyak 12 siswa mengikuti ekskul pramuka.',
      'Sebanyak 12 siswa pindah ke sekolah lain.',
      'Berapa persen siswa yang mengikuti ekskul pramuka?',
      'Berapa banyak siswa yang tidak ikut pramuka?',
    ],
    valid_answers: [[0, 1, 3], [1, 0, 3]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: (3 ÷ 5) × 25 = ?',
    cards: [
      'Jumlah kelereng merah dan biru seluruhnya 25 butir.',
      'Perbandingan kelereng merah dan biru adalah 3 : 2.',
      'Selisih kelereng merah dan biru adalah 25 butir.',
      'Berapa banyak kelereng merah?',
      'Berapa banyak kelereng biru?',
    ],
    valid_answers: [[1, 0, 3], [0, 1, 3]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 5 × 200.000 = ?',
    cards: [
      'Peta tersebut memiliki skala 1 : 200.000.',
      'Jarak kota A ke kota B pada peta adalah 5 cm.',
      'Jarak kota A ke kota B sebenarnya adalah 5 km.',
      'Berapa cm jarak sebenarnya antara kota A dan kota B?',
      'Berapa cm jarak kota A dan B pada peta?',
    ],
    valid_answers: [[0, 1, 3], [1, 0, 3]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: (70 + 80 + 90) ÷ 3 = ?',
    cards: [
      'Nilai ulangan Matematika Rani adalah 70, 80, dan 90.',
      'Nilai tertinggi ulangan Rani adalah 90.',
      'Rani mengikuti 3 kali ulangan Matematika.',
      'Berapa nilai rata-rata ulangan Matematika Rani?',
      'Berapa jumlah seluruh nilai ulangan Rani?',
    ],
    valid_answers: [[0, 2, 3], [2, 0, 3]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 10 × 6 × 4 = ?',
    cards: [
      'Sebuah akuarium berbentuk balok berukuran panjang 10 dm dan lebar 6 dm.',
      'Tinggi akuarium tersebut adalah 4 dm.',
      'Luas alas akuarium tersebut adalah 4 dm².',
      'Berapa dm³ volume akuarium jika diisi penuh?',
      'Berapa dm keliling alas akuarium tersebut?',
    ],
    valid_answers: [[0, 1, 3], [1, 0, 3]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 2 × (5 × 5 × 5) = ?',
    cards: [
      'Doni mempunyai 2 kotak kado berbentuk kubus yang sama besar.',
      'Panjang rusuk setiap kotak kado adalah 5 cm.',
      'Setiap kotak kado dihias dengan pita sepanjang 5 cm.',
      'Berapa cm³ jumlah volume kedua kotak kado tersebut?',
      'Berapa cm² luas permukaan satu kotak kado?',
    ],
    valid_answers: [[0, 1, 3], [1, 0, 3]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: 22/7 × 7 × 7 = ?',
    cards: [
      'Sebuah taman berbentuk lingkaran memiliki jari-jari 7 m.',
      'Nilai pi (π) yang digunakan adalah 22/7.',
      'Jari-jari taman diperpanjang menjadi 14 m.',
      'Berapa m² luas taman lingkaran tersebut?',
      'Berapa m keliling taman lingkaran tersebut?',
    ],
    valid_answers: [[0, 1, 3], [1, 0, 3]],
  },
  {
    level_id: 3,
    story: 'Susun 3 kartu untuk membuat soal cerita yang sesuai dengan: -4 + 9 = ?',
    cards: [
      'Suhu di dalam freezer mula-mula -4°C.',
      'Suhu di dalam freezer turun sebesar 9°C.',
      'Ketika listrik padam, suhu naik sebesar 9°C.',
      'Berapa suhu di dalam freezer sekarang?',
      'Berapa selisih suhu sebelum dan sesudah?',
    ],
    valid_answers: [[0, 2, 3]],
  },
];

async function runSeed() {
  console.log('Menghapus data lama di tabel problems...');
  const { error: deleteError } = await supabase
    .from('problems')
    .delete()
    .neq('id', 0);

  if (deleteError) {
    console.error('Gagal menghapus data lama:', deleteError.message);
    process.exit(1);
  }

  console.log(`Memasukkan ${problems.length} soal Monsakun ke Supabase...`);
  const { data, error } = await supabase
    .from('problems')
    .insert(problems)
    .select('id, level_id');

  if (error) {
    console.error('Gagal memasukkan soal:', error.message);
    process.exit(1);
  }

  const perLevel = { 1: 0, 2: 0, 3: 0 };
  data.forEach((row) => {
    perLevel[row.level_id] = (perLevel[row.level_id] || 0) + 1;
  });

  console.log('Berhasil! Ringkasan soal yang masuk:');
  console.log(`- Level 1 (Kelas 4 SD): ${perLevel[1]} soal`);
  console.log(`- Level 2 (Kelas 5 SD): ${perLevel[2]} soal`);
  console.log(`- Level 3 (Kelas 6 SD): ${perLevel[3]} soal`);
  console.log(`Total: ${data.length} soal.`);
}

runSeed();