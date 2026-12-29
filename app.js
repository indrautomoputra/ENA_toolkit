'use strict';

const STORAGE_KEY = 'ena-toolkit-v1';

const JENIS_KRISIS = ['Banjir', 'Gempa bumi', 'Tanah longsor', 'Letusan gunung api', 'Tsunami',
  'Badai / angin kencang', 'Kekeringan', 'Wabah penyakit', 'Konflik / kekerasan', 'Lainnya'];
const TIPE_KOORDINASI = ['Tidak terkoordinasi', 'Terharmonisasi', 'Bersama'];
const KELOMPOK = ['Seluruh penduduk terdampak', 'Tidak mengungsi', 'Pengungsi internal',
  'Pengungsi lintas negara', 'Masyarakat tuan rumah', 'Perempuan', 'Anak-anak', 'Lansia',
  'Penyandang disabilitas', 'Kelompok rentan lain'];
const OBJEK = ['Crisis Profile', 'Crisis Impacts', 'Severity of Conditions', 'Gaps in the Response'];
const SEKTOR = ['Umum / Lintas sektor', 'Kesehatan', 'Pangan & Gizi', 'Air, Sanitasi & Higiene (WASH)',
  'Hunian & Non-pangan', 'Mata Pencaharian', 'Perlindungan (PGI)', 'Pendidikan', 'Lainnya'];
const JENIS_SUMBER = ['Pemerintah', 'PMI/IFRC', 'Organisasi lain', 'Media', 'Media sosial']; // urutan = urutan acuan
const STATUS_VERIFIKASI = ['Belum dicek', 'Sedang dicek', 'Terkonfirmasi', 'Dibantah'];
const UKURAN_DAMPAK = [
  ['Korban (orang)', [['meninggal', 'Meninggal'], ['hilang', 'Hilang'], ['lukaBerat', 'Luka berat'], ['lukaRingan', 'Luka ringan']]],
  ['Penduduk (orang)', [['terdampak', 'Terdampak'], ['mengungsi', 'Mengungsi']]],
  ['Rumah (unit)', [['rumahBerat', 'Rumah rusak berat'], ['rumahSedang', 'Rumah rusak sedang'], ['rumahRingan', 'Rumah rusak ringan']]],
  ['Fasilitas umum rusak (unit)', [['sekolah', 'Sekolah rusak'], ['faskes', 'Fasilitas kesehatan rusak'],
    ['ibadah', 'Tempat ibadah rusak'], ['jembatan', 'Jembatan rusak']]],
];
const STATUS_KEGIATAN = ['Direncanakan', 'Berjalan', 'Selesai'];
const METODE = ['Telaah dokumen', 'Penginderaan jauh', 'Observasi langsung', 'Wawancara informan kunci (KII)', 'Diskusi kelompok (FGD)',
  'Survei rumah tangga', 'Survei perorangan', 'Lainnya'];
/* Standar minimum Sphere 2018; jumlah terpal mengikuti isi Shelter Kit IFRC. */
const BARANG = [
  { key: 'air', label: 'Air minum dan kebutuhan dasar', satuan: 'liter', dasar: 'hari', standar: '15', ukuran: 'liter per orang per hari' },
  { key: 'wadah', label: 'Wadah air 10-20 liter', satuan: 'buah', dasar: 'kk', standar: '2', ukuran: 'buah per KK' },
  { key: 'jamban', label: 'Jamban darurat', satuan: 'unit', dasar: 'per', standar: '20', ukuran: 'orang per unit', help: 'Hari-hari pertama boleh 50, lalu segera ditambah.' },
  { key: 'sabun', label: 'Sabun mandi', satuan: 'kg', dasar: 'bulan', standar: '250', ukuran: 'gram per orang per bulan' },
  { key: 'sabunCuci', label: 'Sabun cuci', satuan: 'kg', dasar: 'bulan', standar: '200', ukuran: 'gram per orang per bulan' },
  { key: 'selimut', label: 'Selimut', satuan: 'lembar', dasar: 'orang', standar: '1', ukuran: 'lembar per orang' },
  { key: 'terpal', label: 'Terpal', satuan: 'lembar', dasar: 'kk', standar: '2', ukuran: 'lembar per KK' },
];
/* Sphere Handbook 2018 edisi Inggris, terjemahan ringkas. Tiap sektor: angka [ukuran, angka, keterangan, halaman cetak],
   lalu standar [nomor, judul, halaman cetak, isi standar, tindakan kunci]. */
const SPHERE = [
  ['Air, sanitasi, dan higiene (WASH)', [
    ['Jumlah air', 'Minimum 15 liter per orang per hari', 'Untuk minum dan kebersihan rumah tangga. Sesuaikan dengan konteks dan fase.', '106'],
    ['Jarak ke titik air', 'Kurang dari 500 meter', 'Dari rumah tangga ke titik air terdekat.', '106'],
    ['Waktu antre air', 'Kurang dari 30 menit', 'Di sumber air.', '106'],
    ['Pengguna per keran', 'Maksimum 250 orang', 'Pompa tangan 500 orang; sumur gali terbuka 400 orang.', '106'],
    ['Sisa klor bebas', '0,2-0,5 mg per liter', 'Untuk air berklorin di titik pembagian. Kekeruhan kurang dari 5 NTU.', '110'],
    ['Toilet bersama', 'Minimum 1 toilet per 20 orang', 'Pada fase awal krisis mendadak minimum 1 per 50 orang, lalu segera ditambah (catatan panduan, hlm. 118).', '116'],
    ['Toilet perempuan dan laki-laki', '3 banding 1', 'Catatan panduan.', '118'],
    ['Jarak hunian ke toilet', 'Maksimum 50 meter', 'Untuk toilet bersama.', '116'],
    ['Sabun mandi', '250 gram per orang per bulan', 'Ditambah sabun cuci 200 gram per orang per bulan.', '100'],
    ['Wadah air', '2 buah per rumah tangga', 'Ukuran 10-20 liter: satu untuk mengambil, satu untuk menyimpan.', '100'],
  ], [
    ['1.1', 'Promosi higiene', '96', 'Warga memahami risiko kesehatan utama terkait air, sanitasi, dan higiene, serta bisa menguranginya.', [
      'Kenali risiko kesehatan utama dan kebiasaan higiene yang memperbesar risiko itu.',
      'Rancang dan kelola promosi higiene serta respons WASH bersama warga.',
      'Pakai masukan warga dan data surveilans kesehatan untuk memperbaiki promosi higiene.',
    ]],
    ['1.2', 'Barang kebersihan', '99', 'Barang yang sesuai untuk kebersihan, kesehatan, dan martabat tersedia dan dipakai warga.', [
      'Tentukan barang kebersihan pokok bagi perorangan, rumah tangga, dan komunitas.',
      'Sediakan akses ke barang pokok tepat waktu.',
      'Rencanakan cara warga mengambil atau membeli barang bersama warga dan pemerintah setempat.',
      'Minta masukan warga tentang kesesuaian barang dan cara mendapatkannya.',
    ]],
    ['1.3', 'Kebersihan menstruasi dan inkontinensia', '102', 'Perempuan usia menstruasi dan orang dengan inkontinensia memperoleh perlengkapan dan fasilitas WASH yang menjaga martabatnya.', [
      'Pahami kebiasaan, norma, dan mitos setempat, lalu sesuaikan perlengkapan dan fasilitas.',
      'Libatkan perempuan, anak perempuan, dan orang dengan inkontinensia dalam rancangan, lokasi, dan pengelolaan fasilitas.',
      'Sediakan pembalut atau bahan lain yang sesuai, sabun, dan barang kebersihan lain.',
    ]],
    ['2.1', 'Akses dan jumlah air', '105', 'Warga memperoleh air aman yang cukup, terjangkau, dan merata untuk minum dan kebutuhan rumah tangga.', [
      'Pilih sumber air tanah atau permukaan yang paling sesuai, dengan memperhatikan dampak lingkungan.',
      'Hitung kebutuhan air dan sistem untuk menyalurkannya.',
      'Pastikan ada saluran pembuangan di titik air, tempat cuci, mandi, masak, dan cuci tangan.',
    ]],
    ['2.2', 'Mutu air', '109', 'Air layak dan cukup baik untuk minum, memasak, dan kebersihan tanpa membahayakan kesehatan.', [
      'Kenali risiko kesehatan dari air yang tersedia dan cara menguranginya.',
      'Tentukan cara paling sesuai agar air minum aman saat dipakai.',
      'Cegah pencemaran air setelah dibagikan.',
    ]],
    ['3.1', 'Lingkungan bebas tinja', '113', 'Tinja ditampung dengan aman di tempat supaya tidak mencemari lingkungan hidup, belajar, dan bekerja.', [
      'Segera bangun fasilitas penampung tinja di permukiman baru atau yang prasarananya rusak berat.',
      'Segera bersihkan ruang dan sumber air permukaan yang tercemar tinja.',
      'Rancang fasilitas berdasarkan penilaian risiko pencemaran air permukaan dan air tanah.',
      'Tampung dan buang tinja anak dan bayi dengan aman.',
      'Rancang fasilitas supaya vektor sulit menjangkau tinja.',
    ]],
    ['3.2', 'Akses dan pemakaian toilet', '115', 'Warga memiliki toilet yang cukup, sesuai, dan diterima, serta dapat dipakai dengan aman setiap saat.', [
      'Tentukan jenis toilet yang paling sesuai.',
      'Hitung kebutuhan toilet menurut risiko kesehatan, kebiasaan, serta cara mengambil dan menyimpan air.',
      'Libatkan perwakilan warga dalam lokasi, rancangan, dan pelaksanaan toilet bersama.',
      'Sediakan sarana mencuci, mengeringkan, atau membuang bahan menstruasi dan inkontinensia di dalam toilet.',
      'Pastikan kebutuhan air untuk jenis toilet itu bisa dipenuhi.',
    ]],
    ['3.3', 'Pengelolaan dan perawatan sarana tinja', '119', 'Sarana dan sistem pengelolaan tinja dirawat dengan aman supaya layanan berjalan dan dampak lingkungan kecil.', [
      'Bangun sistem pengumpulan, pengangkutan, pengolahan, dan pembuangan bersama pemerintah setempat.',
      'Tentukan pengelolaan toilet jangka pendek dan panjang, terutama lubang dan tangki.',
      'Kuras penampungan dengan aman bagi petugas dan warga sekitar.',
      'Pastikan warga punya informasi, alat, dan bahan untuk membangun, membersihkan, dan merawat toilet.',
      'Pastikan air untuk pengangkutan tinja tersedia tanpa membebani sumber air.',
    ]],
    ['4.1', 'Pengendalian vektor di permukiman', '121', 'Tempat berkembang biak dan mencari makan vektor dikendalikan untuk mengurangi risiko.', [
      'Nilai risiko penyakit tular vektor di wilayah tertentu.',
      'Selaraskan tindakan dengan rencana setempat dan pedoman nasional.',
      'Tentukan perlunya pengendalian kimia atau nonkimia di luar rumah menurut siklus hidup vektor.',
    ]],
    ['4.2', 'Pengendalian vektor oleh rumah tangga', '124', 'Warga tahu cara dan memiliki sarana untuk melindungi diri dan keluarga dari vektor.', [
      'Kaji cara rumah tangga menghindari vektor saat ini.',
      'Sampaikan jenis vektor, waktu dan tempat berisiko, serta pencegahannya lewat kampanye yang melibatkan warga.',
      'Kaji ketersediaan alat pencegahan yang efektif di pasar setempat.',
      'Latih warga memantau, melaporkan, dan memberi masukan tentang vektor.',
    ]],
    ['5.1', 'Lingkungan bebas limbah padat', '126', 'Limbah padat ditampung dengan aman supaya tidak mencemari lingkungan.', [
      'Rancang pembuangan menurut risiko kesehatan, jumlah limbah, dan kebiasaan yang ada.',
      'Bekerja dengan pemerintah dan penyedia layanan supaya sistem setempat tidak kelebihan beban.',
      'Adakan pembersihan limbah berkala atau terarah dengan sarana yang memadai.',
      'Beri pakaian pelindung dan imunisasi kepada petugas limbah dan pemulung.',
      'Pastikan tempat pengolahan dikelola dengan layak dan aman.',
      'Kurangi kemasan bersama organisasi pembagi pangan dan barang.',
    ]],
    ['5.2', 'Limbah padat rumah tangga', '128', 'Warga dapat mengumpulkan dan, bila mungkin, mengolah limbah rumah tangga dengan aman.', [
      'Sediakan tempat sampah tertutup dengan ukuran cukup bagi rumah tangga atau kelompok kecil.',
      'Sediakan titik pengumpulan lingkungan yang bertanda dan berpagar.',
      'Atur pengangkutan rutin dari titik pengumpulan.',
      'Pastikan lubang kubur atau bakar sampah dikelola dengan aman.',
    ]],
    ['5.3', 'Limbah padat tingkat komunitas', '129', 'Titik pengumpulan tidak meluap, dan pengolahan atau pembuangan akhir berlangsung aman.', [
      'Pastikan sekolah, ruang ramah anak, dan kantor punya tempat sampah tertutup yang bertanda dan memadai.',
      'Sediakan penampungan bertanda dan berpagar di pasar, tempat transit, dan pusat pendaftaran.',
    ]],
    ['6', 'WASH di fasilitas kesehatan', '133', 'Semua fasilitas kesehatan memenuhi standar minimum WASH untuk mencegah dan mengendalikan infeksi, termasuk saat wabah.', [
      'Sediakan air yang andal, cukup, dan bermutu.',
      'Sediakan pembuangan tinja yang cukup untuk membatasi penularan.',
      'Sediakan bahan dan alat kebersihan bagi petugas, pasien, dan pengunjung.',
      'Jaga lingkungan tetap bersih.',
      'Tangani, olah, dan buang limbah dengan benar.',
      'Pastikan petugas, pasien, dan pendamping memakai alat pelindung diri yang sesuai.',
      'Kelola dan makamkan jenazah secara bermartabat, sesuai budaya, dan aman.',
    ]],
  ]],
  ['Hunian dan permukiman', [
    ['Ruang hidup', 'Minimum 3,5 m² per orang', 'Di luar dapur, kamar mandi, dan toilet. Di iklim dingin, atau di perkotaan bila fasilitas itu ada di dalam: 4,5-5,5 m².', '254'],
    ['Luas permukiman tipe kamp', '45 m² per orang', 'Termasuk kavling rumah tangga. 30 m² bila layanan bersama tersedia di luar lokasi.', '250'],
    ['Selimut dan alas tidur', 'Minimum 1 per orang', 'Di iklim dingin perlu tambahan.', '259'],
  ], [
    ['1', 'Perencanaan', '246', 'Bantuan hunian dan permukiman direncanakan dan dikoordinasikan untuk keselamatan, kesejahteraan, dan pemulihan warga.', [
      'Kaji kebutuhan dan kapasitas bersama warga serta pemerintah nasional dan daerah.',
      'Tentukan pilihan bantuan yang paling efektif dan cara memberikannya bersama pihak terkait.',
      'Susun rencana hunian dan permukiman bersama pemerintah dan warga.',
    ]],
    ['2', 'Lokasi dan perencanaan permukiman', '249', 'Hunian dan permukiman berada di tempat aman, cukup luas, serta dekat layanan pokok dan penghidupan.', [
      'Ikuti proses dan aturan perencanaan yang ada, dan buat kesepakatan dengan warga setempat serta pemerintah.',
      'Libatkan beragam pihak, termasuk kelompok warga, dalam memilih lokasi.',
      'Pastikan ada akses ke layanan pokok dan peluang penghidupan.',
      'Rencanakan lahan supaya cukup untuk semua fungsi, mudah diakses, dan aman.',
      'Masukkan drainase hujan dan banjir dalam perencanaan lokasi.',
    ]],
    ['3', 'Ruang hidup', '254', 'Warga memiliki ruang hidup yang aman dan cukup untuk kegiatan rumah tangga dan penghidupan secara bermartabat.', [
      'Pastikan setiap keluarga punya ruang cukup untuk kegiatan dasar.',
      'Pastikan lingkungan sekitar hunian mendukung akses aman ke kegiatan pokok.',
      'Dorong bentuk hunian, teknik, dan bahan yang diterima budaya dan ramah lingkungan.',
    ]],
    ['4', 'Barang rumah tangga', '258', 'Bantuan barang membantu memulihkan kesehatan, martabat, keselamatan, dan kegiatan sehari-hari di rumah.', [
      'Kaji dan pastikan akses ke barang untuk kegiatan pokok rumah tangga.',
      'Tentukan cara penyaluran yang efektif dan sesuai.',
      'Pantau ketersediaan, mutu, dan pemakaian barang, lalu sesuaikan.',
    ]],
    ['5', 'Bantuan teknis', '262', 'Warga memperoleh bantuan teknis yang sesuai dan tepat waktu.', [
      'Pahami cara membangun, bahan, keahlian, dan kapasitas sebelum krisis.',
      'Libatkan dan dukung warga, pemerintah, serta tenaga ahli setempat dalam pembangunan.',
      'Dorong cara membangun yang lebih aman untuk mengurangi risiko di masa depan.',
      'Pastikan warga memperoleh bantuan teknis yang memadai.',
      'Kelola bahan, dana, tenaga kerja, bantuan teknis, dan perizinan dengan baik supaya hasilnya bermutu.',
    ]],
    ['6', 'Kepastian bermukim', '266', 'Warga memiliki kepastian hak bermukim dalam pilihan huniannya.', [
      'Lakukan uji tuntas dalam rancangan dan pelaksanaan program.',
      'Pahami kerangka hukum dan kenyataan di lapangan.',
      'Pahami pengaruh sistem kepemilikan dan penguasaan lahan terhadap kelompok berisiko.',
      'Jalankan program yang memperkuat kepastian bermukim.',
      'Dukung perlindungan dari penggusuran paksa.',
    ]],
    ['7', 'Kelestarian lingkungan', '270', 'Bantuan hunian dan permukiman menekan dampak buruk terhadap lingkungan alam.', [
      'Masukkan kajian dan pengelolaan dampak lingkungan dalam semua perencanaan.',
      'Pilih bahan dan teknik yang paling berkelanjutan di antara pilihan yang layak.',
      'Kelola limbah padat dengan aman, tepat waktu, dan peka budaya.',
      'Sediakan atau pulihkan pasokan energi yang aman, terjangkau, dan ramah lingkungan.',
      'Lindungi dan pulihkan nilai ekologis lokasi selama dan setelah dipakai.',
    ]],
  ]],
  ['Pangan dan gizi', [
    ['Energi', '2.100 kkal per orang per hari', 'Catatan panduan: perkiraan untuk merencanakan ransum, disesuaikan dengan konteks. Protein 10-12% dan lemak 17% dari energi.', '199'],
  ], [
    ['1.1', 'Asesmen ketahanan pangan', '166', 'Di wilayah berisiko rawan pangan, asesmen menentukan tingkat kerawanan, siapa yang paling terdampak, dan respons yang tepat.', [
      'Kumpulkan dan analisis informasi ketahanan pangan sejak awal dan selama krisis.',
      'Analisis dampaknya terhadap status gizi warga.',
      'Tentukan respons yang dapat menyelamatkan jiwa dan melindungi penghidupan.',
      'Kaji cara memasak, termasuk tungku, bahan bakar, dan alat masak.',
    ]],
    ['1.2', 'Asesmen gizi', '169', 'Asesmen gizi memakai metode yang diakui untuk mengetahui jenis dan luas kekurangan gizi, kelompok berisiko, dan respons yang tepat.', [
      'Kumpulkan informasi sebelum krisis dan lakukan asesmen awal.',
      'Lakukan penapisan cepat lingkar lengan atas (LiLA) dan asesmen makanan bayi dan anak pada awal krisis.',
      'Kenali kelompok yang paling membutuhkan dukungan gizi.',
      'Tentukan respons berdasarkan pemahaman konteks dan keadaan darurat.',
    ]],
    ['2.1', 'Malnutrisi akut sedang', '173', 'Malnutrisi akut sedang dicegah dan ditangani.', [
      'Sepakati strategi, tujuan, serta kriteria mulai dan berakhirnya program sejak awal.',
      'Perluas jangkauan dengan melibatkan warga sejak awal.',
      'Tetapkan protokol masuk dan keluar menurut kriteria antropometri yang diakui.',
      'Hubungkan dengan penanganan malnutrisi akut berat dan layanan kesehatan yang ada.',
      'Beri makanan tambahan untuk dibawa pulang, kecuali ada alasan jelas untuk makan di tempat.',
      'Lindungi dan dukung pemberian ASI, makanan pendamping, dan higiene.',
    ]],
    ['2.2', 'Malnutrisi akut berat', '177', 'Malnutrisi akut berat diobati.', [
      'Sepakati strategi, tujuan, serta kriteria mulai dan berakhirnya program sejak awal.',
      'Sediakan rawat inap, rawat jalan, rujukan, dan penggerakan warga.',
      'Beri layanan gizi dan kesehatan sesuai pedoman nasional dan internasional.',
      'Tetapkan kriteria keluar yang mencakup antropometri dan ukuran lain.',
      'Selidiki dan atasi penyebab putus berobat, tidak membaik, atau kematian yang meningkat.',
      'Dukung pemberian ASI, makanan pendamping, higiene, serta interaksi ibu dan anak.',
    ]],
    ['3', 'Kekurangan zat gizi mikro', '182', 'Kekurangan zat gizi mikro diperbaiki.', [
      'Kumpulkan informasi sebelum krisis tentang kekurangan yang paling umum.',
      'Latih petugas kesehatan mengenali dan menanganinya.',
      'Tetapkan prosedur untuk menanggapi risiko kekurangan zat gizi mikro.',
      'Hubungkan dengan respons kesehatan, misalnya vitamin A untuk campak dan zinc untuk diare.',
    ]],
    ['4.1', 'Kebijakan makanan bayi dan anak', '186', 'Panduan kebijakan dan koordinasi menjamin pemberian makan bayi dan anak yang aman, tepat waktu, dan sesuai.', [
      'Tetapkan koordinator pemberian makan bayi dan anak dalam mekanisme koordinasi krisis.',
      'Masukkan Operational Guidance ke kebijakan kesiapsiagaan nasional dan organisasi.',
      'Dukung komunikasi yang kuat, selaras, dan tepat waktu.',
      'Jangan meminta atau menerima sumbangan pengganti ASI, susu cair lain, botol, dan dot.',
    ]],
    ['4.2', 'Dukungan makanan bayi dan anak', '187', 'Ibu dan pengasuh memperoleh dukungan pemberian makan yang tepat waktu, sesuai budaya, dan mengurangi risiko.', [
      'Utamakan ibu hamil dan menyusui untuk pangan, uang tunai atau voucer, dan dukungan lain.',
      'Sediakan konseling menyusui oleh tenaga terlatih.',
      'Dukung ibu bayi baru lahir memulai ASI eksklusif sejak dini.',
      'Sediakan pengganti ASI, alat, dan pendampingan bagi bayi yang memang memerlukannya.',
      'Dukung makanan pendamping yang aman, cukup, dan tepat waktu.',
      'Beri dukungan makan kepada bayi dan anak yang sangat rentan.',
      'Beri suplemen zat gizi mikro bila perlu.',
    ]],
    ['5', 'Ketahanan pangan umum', '194', 'Bantuan pangan menjamin kelangsungan hidup, menjaga martabat, mencegah habisnya aset, dan membangun ketangguhan.', [
      'Rancang respons dari data asesmen untuk kebutuhan segera dan pemulihan ketahanan pangan.',
      'Siapkan strategi peralihan dan akhir program sedini mungkin.',
      'Pastikan penerima memperoleh pengetahuan, keterampilan, dan layanan untuk mendukung penghidupannya.',
      'Lindungi dan pulihkan lingkungan alam.',
      'Pantau penerimaan dan akses tiap kelompok terhadap bantuan.',
      'Libatkan penerima dalam rancangan respons dan perlakukan mereka dengan hormat.',
    ]],
    ['6.1', 'Kebutuhan gizi umum', '198', 'Kebutuhan gizi dasar warga, termasuk yang paling rentan, terpenuhi.', [
      'Ukur akses warga terhadap pangan yang cukup dan bermutu.',
      'Rancang bantuan pangan dan tunai sesuai kebutuhan energi, protein, lemak, dan zat gizi mikro.',
      'Lindungi dan dukung akses ke pangan bergizi dan dukungan gizi.',
    ]],
    ['6.2', 'Mutu dan kesesuaian pangan', '201', 'Pangan yang diberikan bermutu, dapat diterima, dan mudah dipakai.', [
      'Pilih pangan yang memenuhi standar mutu nasional dan internasional.',
      'Pilih kemasan yang sesuai.',
      'Kaji akses air, bahan bakar, kompor, dan tempat penyimpanan.',
      'Sediakan penggilingan bila yang dibagikan biji-bijian utuh.',
      'Angkut dan simpan pangan dalam kondisi yang layak.',
    ]],
    ['6.3', 'Sasaran dan pembagian pangan', '204', 'Penetapan sasaran dan pembagian pangan berlangsung tanggap, tepat waktu, terbuka, dan aman.', [
      'Tetapkan penerima berdasarkan kebutuhan dan musyawarah dengan pihak terkait.',
      'Rancang cara pembagian atau penyaluran tunai yang adil, aman, mudah dijangkau, dan efektif.',
      'Pilih titik pembagian yang aman dan paling mudah bagi penerima.',
      'Beri tahu lebih awal jadwal, mutu, jumlah, atau nilai bantuan, dan kegunaannya.',
    ]],
    ['6.4', 'Pemanfaatan pangan', '208', 'Penyimpanan, pengolahan, dan konsumsi pangan aman dan layak di rumah tangga dan komunitas.', [
      'Lindungi penerima dari penanganan dan pengolahan pangan yang salah.',
      'Beri saran dan dengarkan warga tentang cara menyimpan, memasak, dan mengonsumsi pangan.',
      'Pastikan rumah tangga punya alat masak, bahan bakar, kompor hemat energi, air bersih, dan bahan kebersihan.',
      'Pastikan orang yang tidak bisa memasak atau makan sendiri punya pendamping.',
      'Pantau pemakaian pangan di dalam rumah tangga.',
    ]],
    ['7.1', 'Produksi primer', '211', 'Pertanian, peternakan, perikanan, dan produksi primer lain dilindungi dan didukung.', [
      'Sediakan sarana produksi atau aset bagi petani.',
      'Kirim sarana yang diterima warga, bermutu, dan tepat musim.',
      'Pastikan bantuan tidak menambah kerentanan atau memicu konflik.',
      'Libatkan perempuan dan laki-laki secara setara dari perencanaan sampai pemantauan.',
      'Latih produsen dalam cara produksi yang berkelanjutan.',
      'Kaji pasar dan dorong permintaan atas hasil setempat.',
    ]],
    ['7.2', 'Pendapatan dan pekerjaan', '215', 'Perempuan dan laki-laki memperoleh akses setara ke peluang pendapatan bila memungkinkan.', [
      'Dasarkan kegiatan pada kajian pasar yang peka gender.',
      'Pilih bentuk upah melalui analisis bersama warga.',
      'Tentukan besar upah menurut jenis kerja, aturan setempat, tujuan pemulihan, dan tarif yang berlaku.',
      'Jaga lingkungan kerja yang inklusif dan aman.',
      'Bangun kemitraan dengan swasta dan pihak lain untuk pekerjaan yang berkelanjutan.',
      'Pilih kegiatan yang ramah lingkungan bila memungkinkan.',
    ]],
  ]],
  ['Kesehatan', [
    ['Ambang darurat kematian kasar (CMR)', 'Lebih dari 1 per 10.000 orang per hari', 'Dipakai bila data dasar tidak ada. Bila ada, kenaikan dua kali lipat atau lebih menandakan darurat.', '292'],
    ['Ambang darurat kematian balita (U5CMR)', 'Lebih dari 2 per 10.000 balita per hari', 'Cara pakai sama dengan CMR.', '292'],
    ['Akses layanan kesehatan dasar', 'Minimum 80% penduduk', 'Dapat dicapai dalam satu jam berjalan kaki dari tempat tinggal.', '299'],
    ['Tempat tidur rawat inap', 'Minimum 18 per 10.000 orang', 'Tidak termasuk tempat tidur bersalin.', '299'],
  ], [
    ['1.1', 'Pelayanan kesehatan', '298', 'Warga memperoleh layanan kesehatan terpadu yang aman, efektif, dan berpusat pada pasien.', [
      'Sediakan layanan yang cukup di tiap tingkat sistem kesehatan.',
      'Bangun atau perkuat triase dan rujukan.',
      'Pakai protokol baku untuk layanan, penanganan kasus, dan pemakaian obat yang rasional.',
      'Jamin martabat, privasi, kerahasiaan, keamanan, dan persetujuan pasien.',
      'Cegah bahaya, kejadian medis yang merugikan, dan penyalahgunaan.',
      'Terapkan pencegahan infeksi, standar minimum WASH, dan pembuangan limbah medis.',
      'Kelola atau makamkan jenazah secara aman, bermartabat, dan sesuai budaya.',
    ]],
    ['1.2', 'Tenaga kesehatan', '302', 'Warga dilayani tenaga kesehatan yang terampil di semua tingkat layanan.', [
      'Bandingkan jumlah dan sebaran tenaga dengan acuan nasional untuk menemukan kekurangan.',
      'Latih petugas sesuai perannya menurut standar nasional atau pedoman internasional.',
      'Dukung lingkungan kerja yang aman bagi tenaga kesehatan.',
      'Susun insentif dan gaji yang mengurangi ketimpangan antara kementerian kesehatan dan penyedia lain.',
      'Bagikan data tenaga dan kesiapan kepada kementerian kesehatan dan lembaga terkait.',
    ]],
    ['1.3', 'Obat dan alat kesehatan pokok', '304', 'Warga memperoleh obat dan alat kesehatan pokok yang aman, efektif, dan terjamin mutunya.', [
      'Tetapkan daftar baku obat dan alat kesehatan untuk layanan prioritas.',
      'Bangun sistem pengelolaan supaya obat dan alat tersedia.',
      'Terima sumbangan obat dan alat hanya bila mengikuti pedoman internasional.',
    ]],
    ['1.4', 'Pembiayaan kesehatan', '307', 'Warga memperoleh layanan kesehatan prioritas secara gratis selama krisis.', [
      'Rencanakan penghapusan atau penghentian sementara biaya layanan pemerintah.',
      'Kurangi biaya tidak langsung dan hambatan keuangan lain.',
    ]],
    ['1.5', 'Informasi kesehatan', '308', 'Layanan kesehatan berpedoman pada data kesehatan masyarakat yang dikumpulkan, dianalisis, dan dipakai.', [
      'Perkuat sistem informasi supaya datanya cukup, tepat, dan mutakhir.',
      'Perkuat sistem kewaspadaan dini dan respons penyakit (EWAR).',
      'Sepakati data dasar dan definisi yang sama.',
      'Sepakati prosedur baku pemakaian informasi kesehatan.',
      'Lindungi data untuk menjaga hak dan keselamatan orang.',
      'Bantu lembaga pemimpin mengolah dan menyebarkan informasi secara rutin untuk pengambilan keputusan.',
    ]],
    ['2.1.1', 'Pencegahan penyakit menular', '312', 'Warga memperoleh layanan dan informasi untuk mencegah penyakit menular.', [
      'Tentukan risiko penyakit menular pada warga terdampak.',
      'Susun pencegahan umum dan promosi kesehatan terpadu bersama sektor lain.',
      'Lakukan vaksinasi untuk mencegah penyakit.',
      'Lakukan pencegahan khusus penyakit sesuai kebutuhan.',
      'Terapkan pencegahan infeksi di semua tingkat layanan (lihat WASH standar 6).',
    ]],
    ['2.1.2', 'Surveilans dan deteksi wabah', '314', 'Surveilans dan pelaporan memungkinkan wabah ditemukan dan ditanggapi sejak dini.', [
      'Bangun atau perkuat sistem kewaspadaan dini dan respons penyakit (EWAR) sesuai konteks.',
      'Bentuk tim penyelidikan wabah.',
      'Pastikan sampel dapat diperiksa dengan tes cepat atau laboratorium.',
    ]],
    ['2.1.3', 'Diagnosis dan penanganan kasus', '317', 'Warga memperoleh diagnosis dan pengobatan efektif untuk penyakit infeksi penyebab utama kesakitan dan kematian.', [
      'Sampaikan pesan jelas supaya warga berobat bila demam, batuk, atau diare.',
      'Pakai protokol baku yang disetujui untuk menangani kasus.',
      'Sediakan laboratorium, alat diagnosis, pasokan, dan jaminan mutu.',
      'Pastikan pengobatan jangka panjang seperti TB dan HIV tidak terputus.',
    ]],
    ['2.1.4', 'Kesiapan dan respons wabah', '319', 'Wabah diantisipasi dan dikendalikan secara tepat waktu dan efektif.', [
      'Susun dan sebarkan rencana terpadu bersama semua pihak dan sektor.',
      'Jalankan pengendalian khusus penyakit begitu wabah ditemukan.',
      'Siapkan dan koordinasikan logistik serta kapasitas respons wabah.',
      'Berkoordinasi dengan sektor lain, termasuk perlindungan anak.',
    ]],
    ['2.2.1', 'Vaksinasi anak', '322', 'Anak usia 6 bulan sampai 15 tahun kebal terhadap penyakit dan memperoleh imunisasi rutin selama krisis.', [
      'Tentukan perlunya vaksinasi dan cara yang sesuai.',
      'Adakan vaksinasi campak massal bagi anak 6 bulan sampai 15 tahun bila cakupan di bawah 90% atau tidak diketahui.',
      'Pulihkan imunisasi rutin secepatnya.',
      'Periksa status vaksinasi anak yang datang ke layanan kesehatan dan lengkapi bila perlu.',
    ]],
    ['2.2.2', 'Penyakit bayi baru lahir dan anak', '324', 'Anak memperoleh layanan prioritas untuk penyebab utama kesakitan dan kematian bayi baru lahir dan anak.', [
      'Sediakan layanan di fasilitas, klinik keliling, atau program komunitas.',
      'Bakukan pemeriksaan dan triase bayi baru lahir dan anak sakit.',
      'Sediakan obat pokok dengan dosis dan bentuk yang sesuai untuk anak.',
      'Pantau pertumbuhan dan status gizi anak.',
      'Tetapkan protokol penyakit anak seperti difteri dan pertusis bila risiko wabah tinggi.',
      'Sampaikan pesan untuk mendorong perilaku sehat dan pencegahan penyakit.',
      'Sampaikan pesan supaya keluarga segera berobat bila anak demam, batuk, atau diare.',
      'Kenali anak dengan disabilitas atau keterlambatan perkembangan.',
    ]],
    ['2.3.1', 'Kesehatan reproduksi, ibu, dan bayi baru lahir', '328', 'Warga memperoleh layanan kesehatan dan keluarga berencana yang mencegah kesakitan dan kematian ibu serta bayi baru lahir.', [
      'Pastikan persalinan aman, perawatan bayi baru lahir, dan layanan gawat darurat kebidanan tersedia setiap saat.',
      'Beri paket persalinan bersih kepada ibu yang tampak hamil bila akses ke tenaga dan fasilitas tidak terjamin.',
      'Dengarkan pilihan, kebiasaan, dan pandangan warga tentang kontrasepsi.',
      'Sediakan beragam kontrasepsi jangka panjang dan pendek secara pribadi dan rahasia.',
    ]],
    ['2.3.2', 'Kekerasan seksual dan penanganan klinis perkosaan', '330', 'Penyintas kekerasan seksual memperoleh layanan kesehatan yang aman dan sesuai kebutuhannya.', [
      'Tetapkan organisasi pemimpin untuk koordinasi pencegahan, rujukan, dan dukungan menyeluruh.',
      'Beri tahu warga layanan yang ada dan pentingnya segera mencari perawatan medis.',
      'Sediakan ruang aman di fasilitas kesehatan untuk menerima penyintas.',
      'Sediakan perawatan klinis dan rujukan ke layanan pendukung lain.',
    ]],
    ['2.3.3', 'HIV', '332', 'Warga memperoleh layanan yang mencegah penularan serta mengurangi kesakitan dan kematian akibat HIV.', [
      'Ikuti kewaspadaan baku untuk transfusi darah yang aman dan rasional.',
      'Lanjutkan terapi antiretroviral (ART) bagi semua orang yang sudah menjalaninya, termasuk ibu dalam program pencegahan penularan ke anak.',
      'Sediakan kondom laki-laki berpelumas, dan kondom perempuan bila sudah biasa dipakai.',
      'Tawarkan tes kepada semua ibu hamil bila prevalensi HIV di atas 1%.',
      'Mulai profilaksis pascapajanan (PEP) secepatnya, paling lambat 72 jam, bagi penyintas kekerasan seksual dan petugas yang terpajan.',
      'Beri profilaksis kotrimoksazol kepada pasien HIV dan bayi dari ibu dengan HIV sejak usia 4-6 minggu sampai infeksi dipastikan tidak ada.',
      'Pastikan layanan primer punya antimikroba dan menangani gejala infeksi menular seksual.',
    ]],
    ['2.4', 'Cedera dan trauma', '335', 'Warga memperoleh perawatan trauma yang aman dan efektif untuk mencegah kematian, kesakitan, dan disabilitas.', [
      'Sediakan perawatan trauma di semua tingkat bagi semua pasien.',
      'Pastikan petugas terampil menangani cedera.',
      'Bakukan protokol triase dan perawatan cedera.',
      'Beri pencegahan tetanus kepada orang berisiko, korban luka terbuka, serta petugas penyelamat dan pembersihan.',
      'Pastikan standar keselamatan dan tata kelola minimum, termasuk di rumah sakit lapangan.',
      'Pastikan akses tepat waktu ke rehabilitasi, alat bantu, dan alat gerak.',
      'Pastikan akses tepat waktu ke layanan kesehatan jiwa dan dukungan psikososial.',
      'Masukkan data cedera dan trauma ke sistem informasi kesehatan.',
    ]],
    ['2.5', 'Kesehatan jiwa', '339', 'Semua usia memperoleh layanan untuk masalah kesehatan jiwa dan gangguan fungsi yang menyertainya.', [
      'Koordinasikan dukungan kesehatan jiwa dan psikososial lintas sektor.',
      'Susun program menurut kebutuhan dan sumber daya yang ditemukan.',
      'Perkuat saling bantu dan dukungan sosial bersama warga, termasuk yang terpinggirkan.',
      'Bekali staf dan relawan dengan pertolongan pertama psikologis.',
      'Sediakan layanan klinis dasar kesehatan jiwa di setiap fasilitas kesehatan.',
      'Sediakan intervensi psikologis bagi orang yang terganggu oleh tekanan berkepanjangan bila memungkinkan.',
      'Lindungi hak orang dengan gangguan jiwa berat di komunitas, rumah sakit, dan lembaga.',
      'Kurangi bahaya akibat alkohol dan narkoba.',
      'Mulai membangun sistem kesehatan jiwa yang berkelanjutan pada pemulihan awal dan krisis berkepanjangan.',
    ]],
    ['2.6', 'Penyakit tidak menular', '343', 'Warga memperoleh pencegahan, diagnosis, dan terapi pokok untuk komplikasi akut dan perawatan jangka panjang.', [
      'Kenali kebutuhan dan layanan yang tersedia sebelum krisis.',
      'Jalankan program bertahap, mulai dari penyelamatan jiwa dan pengurangan penderitaan.',
      'Padukan perawatan ke semua tingkat sistem kesehatan.',
      'Susun program kesiapsiagaan nasional untuk penyakit tidak menular.',
    ]],
    ['2.7', 'Perawatan paliatif', '346', 'Warga memperoleh perawatan paliatif dan akhir hayat yang meredakan nyeri, menjaga martabat, dan mendukung keluarga.', [
      'Tetapkan pedoman dan kebijakan perawatan paliatif.',
      'Susun rencana dan beri perawatan paliatif kepada pasien menjelang ajal.',
      'Padukan perawatan paliatif ke semua tingkat sistem kesehatan.',
      'Latih petugas dalam perawatan paliatif, pengendalian nyeri dan gejala, serta dukungan psikososial.',
      'Sediakan pasokan dan alat medis pokok.',
      'Dukung pasien, pendamping, dan keluarga di rumah lewat jejaring setempat.',
    ]],
  ]],
];
/* Bekal lapangan: [tahap, [[bagian, [[butir, kode sumber], ...]], ...]]. Kode sumber dijelaskan di SUMBER_BEKAL. */
const BEKAL = [
  ['Sebelum berangkat', [
    ['Rencana dan informasi', [
      ['Tujuan, jenis asesmen, wilayah, dan kelompok sasaran sudah ditentukan.', 'Asesmen'],
      ['Data yang sudah ada dan asesmen pihak lain sudah dicari, supaya warga tidak ditanya berulang.', 'CEA'],
      ['Daftar informasi yang masih dibutuhkan sudah dibuat. Jangan mengumpulkan data yang tidak akan dipakai.', 'Asesmen, CEA'],
      ['Waktu, cara, dan tempat asesmen sudah dibicarakan dengan tokoh dan beragam perwakilan warga.', 'CEA'],
      ['Jadwal menyesuaikan kegiatan harian tiap kelompok warga.', 'PGI'],
      ['Organisasi penyandang disabilitas dan kelompok rentan sudah dihubungi. Tempat pertemuan mudah diakses.', 'Disabilitas'],
    ]],
    ['Tim', [
      ['Tim berimbang antara perempuan dan laki-laki, menguasai bahasa setempat, dan dipercaya warga.', 'CEA, PGI'],
      ['Peran koordinator, pengumpul data, analis, dan pelapor sudah dibagi.', 'Tugas'],
      ['Tim sudah mendapat arahan: situasi, keamanan, adat setempat, dan rencana bila keadaan memburuk.', 'Keamanan'],
      ['Tim memahami tujuan asesmen, pemakaian data, dan langkah berikutnya, sehingga bisa menjawab warga.', 'CEA'],
      ['Tim sudah diingatkan tentang kode perilaku dan pencegahan eksploitasi serta pelecehan seksual.', 'CEA'],
      ['Petugas yang akan membahas hal sensitif sudah dilatih.', 'CEA'],
      ['Cara berkomunikasi dan melapor bila terjadi hal di luar rencana sudah disepakati.', 'Keamanan'],
    ]],
    ['Dokumen dan perlengkapan', [
      ['Surat tugas, kartu anggota atau staf PMI, dan identitas diri.', 'Keamanan, Juknis'],
      ['Izin keluarga dan atasan, serta asuransi selama penugasan.', 'Keamanan, Juknis'],
      ['Rompi atau seragam PMI.', 'Keamanan'],
      ['Perlengkapan pertolongan pertama tim dan obat pribadi.', 'Keamanan'],
      ['Telepon atau radio komunikasi.', 'Keamanan'],
      ['Kendaraan layak jalan, dokumen lengkap, dan lambang PMI sesuai aturan.', 'Keamanan'],
      ['Formulir asesmen dan formulir izin wawancara atau foto.', 'Tugas, Keamanan'],
    ]],
  ]],
  ['Saat di lapangan', [
    ['Bertemu warga', [
      ['Perkenalkan PMI sebagai organisasi yang netral, tidak berpihak, dan mandiri.', 'Keamanan'],
      ['Jelaskan tujuan, langkah berikutnya, dan keterbatasan. Jangan menjanjikan bantuan.', 'CEA'],
      ['Sampaikan bahwa ikut serta bersifat sukarela dan tidak memengaruhi bantuan yang diterima.', 'CEA'],
      ['Beri tahu cara bertanya, memberi masukan, atau mengadu.', 'CEA'],
      ['Minta izin sebelum memotret atau merekam. Untuk anak, minta izin orang tua atau pengasuh.', 'Keamanan'],
      ['Bila foto, nama, cerita, atau lokasi akan dipublikasikan, minta izin tersendiri secara tertulis.', 'Keamanan'],
    ]],
    ['Mengumpulkan data', [
      ['Bicaralah juga dengan warga yang jarang terdengar, bukan hanya tokohnya.', 'CEA'],
      ['Temui kelompok yang tidak nyaman berbicara di depan orang lain secara terpisah.', 'CEA'],
      ['Jangkau lansia yang tidak bisa keluar rumah dan penyandang disabilitas dengan hambatan yang berbeda.', 'Lintas sektor, Disabilitas'],
      ['Pilah data menurut jenis kelamin, usia, dan disabilitas.', 'CEA, PGI'],
      ['Perhatikan siapa yang ikut mendengar. Hentikan pertanyaan yang bisa membahayakan atau mempermalukan orang.', 'CEA'],
      ['Tanyakan sumber informasi yang dipercaya warga dan cara mengadu yang mereka pilih.', 'CEA'],
      ['Gabungkan wawancara dengan pengamatan langsung.', 'Asesmen'],
      ['Hubungi koordinator secara rutin dan kirim data ke tim analisis.', 'Tugas'],
    ]],
    ['Tunda atau hentikan kegiatan bila', [
      ['Terjadi kekacauan atau situasi tidak aman.', 'Keamanan'],
      ['Risikonya lebih besar daripada manfaat kegiatan. Bicarakan dengan koordinator.', 'Keamanan'],
      ['Belum ada persetujuan pihak terkait untuk masuk ke wilayah itu. Jangan memaksa masuk.', 'Keamanan'],
    ]],
    ['Jangan', [
      ['Membawa senjata atau memakai pengawalan bersenjata.', 'Keamanan'],
      ['Berbicara kepada media atau memberi pendapat pribadi. Arahkan ke juru bicara.', 'Keamanan'],
      ['Memotret atau merekam bila ada larangan.', 'Keamanan'],
      ['Meminjamkan kendaraan PMI atau memakainya di luar tugas.', 'Keamanan, Kode perilaku'],
      ['Mengambil keuntungan dari warga dalam bentuk apa pun, termasuk transaksi seksual.', 'Keamanan, Kode perilaku'],
      ['Melibatkan PMI dalam politik, pertentangan suku, agama, atau ideologi.', 'Kode perilaku'],
    ]],
  ]],
  ['Setelah kembali', [
    ['Laporan dan data', [
      ['Laporkan kegiatan, hambatan, dan situasi keamanan hari itu kepada koordinator.', 'Keamanan'],
      ['Bandingkan data primer, data sekunder, dan data sebelum bencana.', 'Tugas'],
      ['Periksa kelompok yang belum terwakili dan jawaban yang saling bertentangan. Kunjungi lagi bila perlu.', 'CEA'],
      ['Catat hambatan asesmen: waktu, akses, dan keamanan.', 'Asesmen'],
      ['Jaga kerahasiaan data pribadi, data kesehatan, situasi keamanan, dan foto korban.', 'Keamanan'],
      ['Jangan mempublikasikan foto, video, atau rekaman tanpa persetujuan pengurus.', 'Kode perilaku'],
    ]],
    ['Warga dan tim', [
      ['Periksa kembali temuan bersama warga, lalu bahas dengan pemerintah setempat dan organisasi lain.', 'CEA'],
      ['Ikuti pertemuan evaluasi dan dukungan kelompok setelah tugas (debriefing).', 'Keamanan'],
      ['Kembalikan rompi, radio, dan perlengkapan ke posko atau markas.', 'Keamanan'],
      ['Selesaikan laporan akhir dan tanggung jawab administrasi.', 'Keamanan, Juknis'],
    ]],
  ]],
];
const TUGAS_TIM = [
  ['Koordinator asesmen', 'Menyusun rencana asesmen, mengatur tim dan sumber daya, mengawasi, menjaga hubungan dengan semua pihak, serta memastikan tim mengikuti aturan. Bertanggung jawab kepada koordinator lapangan.'],
  ['Pengumpul data', 'Menentukan narasumber, mengumpulkan data kerusakan dan kebutuhan dasar sesuai formulir, menghubungi koordinator secara rutin, mengirim data ke tim analisis, dan menyiapkan perlengkapan.'],
  ['Analis', 'Mengolah data menjadi tabel dan gambar, membandingkan sumber serta keadaan sebelum dan sesudah bencana, menghitung kebutuhan mendesak, dan menyediakan data terpilah.'],
  ['Pelapor', 'Mengolah hasil analisis dan menyajikannya sesuai formulir laporan.'],
];
const SUMBER_BEKAL = [
  ['Keamanan', 'Daftar Tilik Pedoman Keamanan untuk Penugasan Komponen PMI, 2016'],
  ['Tugas', 'Bahan pelatihan PMI: Tugas Tim Assessment'],
  ['Asesmen', 'Bahan pelatihan PMI: Dasar-Dasar Assessment'],
  ['Lintas sektor', 'Bahan pelatihan PMI: Isu Lintas Sektor'],
  ['Kode perilaku', 'Peraturan Organisasi PMI tentang Kode Perilaku, 2017'],
  ['Juknis', 'Petunjuk Teknis Tanggap Darurat Bencana PMI'],
  ['CEA', 'A Red Cross Red Crescent Guide to Community Engagement and Accountability'],
  ['PGI', 'IFRC Minimum Standards for Protection, Gender and Inclusion in Emergencies'],
  ['Disabilitas', 'IFRC Building Blocks for Disability-Inclusive Programmes, 2024 (versi uji coba)'],
];
/* Mengikuti empat faktor templat IFRC: akses, ketersediaan, mutu, dan pemanfaatan. */
const PERTANYAAN = {
  'Kesehatan': ['Keluhan kesehatan apa yang paling sering muncul sejak bencana?', 'Layanan kesehatan mana yang masih buka, dan berapa jauh?', 'Obat atau layanan apa yang sulit didapat?',
    'Bagaimana ibu hamil, bayi, dan orang dengan penyakit menahun mendapat perawatan?', 'Apakah warga tampak tertekan atau sulit tidur? Dukungan apa yang ada?'],
  'Pangan & Gizi': ['Dari mana keluarga mendapat makanan sekarang?', 'Berapa kali sehari keluarga makan, dan apa yang berubah?', 'Apakah pasar atau warung buka? Bagaimana harganya?',
    'Apakah keluarga punya alat masak, bahan bakar, dan air?', 'Bagaimana makanan untuk bayi, ibu menyusui, dan lansia?'],
  'Air, Sanitasi & Higiene (WASH)': ['Dari mana warga mengambil air minum? Bisa tunjukkan tempatnya?', 'Berapa lama mengambil air, dan apakah cukup untuk sehari?', 'Apakah airnya jernih dan berbau? Bagaimana warga mengolahnya?',
    'Di mana warga buang air? Apakah aman dipakai perempuan dan anak pada malam hari?', 'Apakah sabun, pembalut, dan wadah air tersedia?'],
  'Hunian & Non-pangan': ['Di mana warga tinggal sekarang, dan berapa keluarga di tiap tempat?', 'Seberapa rusak rumah warga? Bisa kami lihat?', 'Apa yang membuat warga belum bisa pulang?',
    'Barang rumah tangga apa yang paling dibutuhkan?', 'Apakah ada masalah izin tinggal, sewa, atau kepemilikan tanah?'],
  'Mata Pencaharian': ['Pekerjaan apa yang paling banyak dijalani warga sebelum bencana?', 'Pekerjaan mana yang terhenti, dan mengapa?', 'Aset kerja apa yang hilang atau rusak?',
    'Bagaimana keluarga mendapat uang sekarang? Apakah ada yang berutang atau menjual aset?', 'Apa yang diperlukan supaya bisa bekerja lagi?'],
  'Perlindungan (PGI)': ['Tempat atau waktu mana yang dirasa tidak aman, dan bagi siapa?', 'Kelompok mana yang sulit mendapat informasi atau bantuan? Apa hambatannya?', 'Apakah ada anak yang terpisah dari keluarganya? Ke mana dilaporkan?',
    'Apakah penyandang disabilitas dan lansia bisa mencapai layanan?', 'Ke mana warga melapor bila ada masalah keamanan atau keluhan tentang bantuan?'],
  'Pendidikan': ['Sekolah mana yang masih berjalan?', 'Berapa banyak anak yang berhenti belajar, dan mengapa?', 'Apakah gedung sekolah rusak atau dipakai mengungsi?',
    'Perlengkapan apa yang hilang atau kurang?', 'Apakah jalan ke sekolah aman?'],
};
const JENIS_DATA = ['Sekunder', 'Primer'];
const KEYAKINAN = ['Rendah', 'Sedang', 'Tinggi'];
const STATUS_ASUMSI = ['Didukung', 'Didukung dengan catatan', 'Tidak didukung'];
const TIPE_FAKTOR = ['Risiko', 'Peluang'];
const SKENARIO = ['Best case', 'Most likely', 'Worst case', 'Baseline', 'Alternatif'];
const STATUS_OPSI = ['Direkomendasikan', 'Dipertimbangkan', 'Tidak direkomendasikan'];
const PRIORITAS = ['Tinggi', 'Sedang', 'Rendah'];
const KRITERIA = [
  'Sejalan rencana PMI',
  'Sesuai kapasitas & mandat',
  'Sejalan prioritas pemerintah',
  'Tepat waktu',
  'Dampak sepadan biaya',
  'Risiko efek buruk rendah',
  'Layak & risiko terkelola',
  'Sumber daya tersedia',
];
// Dua kriteria dari Response Options Matrix IFRC yang tidak ada di Modul 13; dipakai hanya bila dipilih.
const KRITERIA_IFRC = ['Sejalan prioritas masyarakat', 'Peluang keberlanjutan'];
const SCORE = ['1', '2', '3', '4', '5'];
const JUMLAH_SUMBER = ['1', '2', '3 atau lebih'];
const AUDIENS = ['Masyarakat yang dikaji', 'Penduduk terdampak', 'Internal PMI', 'Pemerintah pusat dan daerah',
  'Lembaga kemanusiaan dan internasional', 'Donor', 'Media', 'Lainnya'];

const LAPORAN = [
  { title: 'Pesan kunci', fields: [
    { key: 'pesanKunci', label: 'Pesan kunci asesmen', type: 'textarea', full: true,
      help: 'Maksimal 3 kalimat: kebutuhan paling mendesak, siapa dan berapa orang, apa yang diusulkan.' },
  ]},
  { title: '1. Judul dan identitas', fields: [
    { key: 'judul', label: 'Judul asesmen', type: 'textarea', full: true,
      help: 'Singkat & spesifik, mis. "Kaji Cepat Kebutuhan Banjir Cisanggarung".' },
    { key: 'lokasiTanggal', label: 'Lokasi & tanggal' },
    { key: 'tim', label: 'Tim penyusun' },
    { key: 'jenisKoordinasi', label: 'Jenis krisis & tipe koordinasi', full: true },
  ]},
  { title: '2. Pendahuluan', fields: [
    { key: 'konteks', label: 'Konteks', type: 'textarea', full: true,
      help: 'Apa yang terjadi, siapa terdampak, seberapa luas.' },
    { key: 'alasan', label: 'Alasan asesmen', type: 'textarea',
      help: 'Mengapa asesmen perlu dilakukan sekarang.' },
    { key: 'tujuan', label: 'Tujuan asesmen', type: 'textarea',
      help: 'Apa yang ingin diketahui dan keputusan apa yang didukung.' },
    { key: 'kerangkaWaktu', label: 'Kerangka waktu', full: true,
      help: 'Kapan data dikumpulkan dan dilaporkan.' },
  ]},
  { title: '3. Metodologi', fields: [
    { key: 'metode', label: 'Metode pengumpulan data', type: 'textarea', full: true,
      help: 'Data sekunder apa & sumbernya; metode primer (KII/FGD/observasi/survei).' },
    { key: 'pemilihanLokasi', label: 'Pemilihan lokasi & alasan', type: 'textarea',
      help: 'Mengapa lokasi/desa ini dipilih.' },
    { key: 'kendala', label: 'Kendala pengumpulan data', type: 'textarea',
      help: 'Lokasi yang tidak terjangkau, waktu terbatas, data belum lengkap.' },
    { key: 'lampiran', label: 'Lampiran alat & daftar periksa', type: 'textarea', full: true,
      help: 'Daftar alat yang dipakai; checklist mutu & observasi.' },
  ]},
  { title: '4. Analisis', fields: [
    { key: 'kondisi', label: 'Kondisi & dampak (ringkasan)', type: 'textarea', full: true,
      help: 'Ringkasan dari langkah Analisis.' },
    { key: 'perbandingan', label: 'Perbandingan dengan pra-krisis', type: 'textarea', full: true,
      help: 'Apa yang berubah dibanding sebelum krisis.' },
    { key: 'prioritas1', label: 'Kebutuhan prioritas #1', type: 'textarea', full: true,
      help: 'Kebutuhan teratas dari langkah Analisis.' },
    { key: 'prioritas2', label: 'Kebutuhan prioritas #2', type: 'textarea' },
    { key: 'prioritas3', label: 'Kebutuhan prioritas #3', type: 'textarea' },
    { key: 'faktorPerubahan', label: 'Faktor perubahan (pendorong)', type: 'textarea', full: true,
      help: 'Faktor dari langkah Skenario, urut dari skor tertinggi.' },
    { key: 'asumsiInti', label: 'Asumsi kunci dan asumsi inti', type: 'textarea', full: true,
      help: 'Asumsi yang mendasari skenario dan akibatnya bila keliru.' },
    { key: 'skenarioUtama', label: 'Skenario paling mungkin', type: 'textarea', full: true,
      help: 'Skenario "Most likely" dari langkah Skenario.' },
    { key: 'skenarioTerburuk', label: 'Skenario terburuk', type: 'textarea', full: true,
      help: 'Skenario "Worst case" dari langkah Skenario.' },
    { key: 'kendalaOperasional', label: 'Kendala operasional', type: 'textarea', full: true,
      help: 'Yang bisa menghambat bantuan: akses, keamanan, logistik, izin.' },
    { key: 'opsiUtama', label: 'Opsi respons untuk kebutuhan #1', type: 'textarea', full: true,
      help: 'Opsi yang diusulkan untuk kebutuhan prioritas teratas.' },
  ]},
  { title: '5. Diseminasi', fields: [
    { key: 'rencanaOperasi', label: 'Rencana operasi', type: 'textarea', full: true,
      help: 'Apa yang diusulkan kepada operasi PMI.' },
    { key: 'dref', label: 'Pengajuan DREF', help: 'Dana darurat IFRC. Perlu diajukan? Sebutkan kebutuhan dananya.' },
    { key: 'appeal', label: 'Emergency appeal / penggalangan dana',
      help: 'Bila skala besar; sebutkan target.' },
    { key: 'permintaanDukungan', label: 'Permintaan dukungan sumber daya', type: 'textarea', full: true,
      help: 'Orang, perlengkapan, dana, mitra.' },
  ]},
];

const STEP_TITLES = ['Tujuan', 'Data', 'Analisis', 'Skenario', 'Opsi respons', 'Laporan'];
/* Halaman alat bantu, bukan langkah asesmen. Nomornya tersimpan di data pengguna, jadi jangan diubah; urutan baris = urutan menu. */
const ALAT = [
  [8, 'Impact tracker', renderTracker],
  [7, 'Kalkulator PIN', renderKalkulator],
  [9, 'Peta respons', renderRespons],
  [10, 'Kalkulator bantuan', renderBantuan],
  [12, 'Daftar asesmen lain', renderAsesmenLain],
  [13, 'Kalkulator sampel', renderSampel],
  [11, 'Panduan KII dan FGD', renderPanduan],
  [14, 'Jadwal tim lapangan', renderJadwal],
  [16, 'Bekal lapangan', renderBekal],
  [15, 'Standar Sphere', renderSphere],
];
const HALAMAN = [1, 2, 3, 4, 5, 6, ...ALAT.map(a => a[0])];
const STEP_HEADINGS = [
  ['Tujuan asesmen (ToR ringkas)',
    'Mulai dari sini. Tujuan yang jelas menentukan data apa yang perlu dicari dan keputusan apa yang didukung. Isi kolom bertanda *.'],
  ['Data sekunder & data primer',
    'Satu kartu = satu temuan. Sekunder = sudah dikumpulkan pihak lain; Primer = dikumpulkan langsung oleh tim Anda. Cukup 3-5 temuan untuk mulai.'],
  ['Analisis: apa yang paling mendesak?',
    'Angka ringkasan dihitung otomatis dari data. Lalu pilih 1-3 kebutuhan prioritas dan tulis asumsi kuncinya.'],
  ['Skenario: apa yang mungkin terjadi?',
    'Isi faktor yang bisa berubah, asumsi inti, lalu minimal skenario "Most likely" dan "Worst case".'],
  ['Opsi respons: mana yang paling layak?',
    'Beri skor 1-5 untuk tiap kriteria (5 = paling baik). Skor total dan peringkat dihitung otomatis. Cukup 2-3 opsi dulu.'],
  ['Laporan & diseminasi',
    'Ikuti urutan Modul 14: Judul → Pendahuluan → Metodologi → Analisis → Diseminasi. Setelah laporan selesai, ulangi asesmen untuk mengisi informasi yang masih kurang.'],
];

const COLLS = ['data', 'prioritas', 'asumsi', 'faktor', 'asumsiInti', 'skenario', 'opsi', 'diseminasi', 'laporanDampak', 'respons', 'asesmenLain', 'jadwal'];
const KOLOM_ALAT = {
  respons: ['organisasi', 'sektor', 'wilayah', 'kegiatan', 'status', 'orang', 'tanggal', 'sumber', 'catatan'],
  asesmenLain: ['judul', 'organisasi', 'wilayah', 'status', 'sektor', 'metode', 'akses', 'mulai', 'selesai', 'tautan', 'catatan'],
  jadwal: ['tanggal', 'jam', 'tim', 'wilayah', 'metode', 'izin', 'transportasi', 'keamanan', 'catatan'],
};

function defaultTujuan() {
  return {
    nama: '', wilayah: '', jenisKrisis: '', tipeKoordinasi: '', alasan: '', tujuan: '',
    kelompok: '', sektor: '', keputusan: '', tenggat: '', tim: '', keamanan: '',
  };
}

function defaultKalkulator() {
  return { terdampak: '', satuan: 'Orang', jiwaKK: '', persenBerat: '', persenSedang: '', terjangkau: '', target: '' };
}

function defaultBantuan() {
  return { orang: '', jiwaKK: '', hari: '', target: '', standar: Object.fromEntries(BARANG.map(x => [x.key, x.standar])),
    harga: Object.fromEntries(BARANG.map(x => [x.key, ''])) };
}

function defaultLaporan() {
  const o = {};
  LAPORAN.forEach(sec => sec.fields.forEach(f => { o[f.key] = ''; }));
  return o;
}

function defaultState() {
  return {
    tujuan: defaultTujuan(),
    data: [],
    prioritas: [],
    asumsi: [],
    faktor: [],
    asumsiInti: [],
    skenario: [],
    opsi: [],
    kriteriaSet: '8',
    diseminasi: [],
    laporanDampak: [],
    respons: [],
    asesmenLain: [],
    jadwal: [],
    laporan: defaultLaporan(),
    laporanAuto: {},
    kalkulator: defaultKalkulator(),
    bantuan: defaultBantuan(),
    sampel: { populasi: '', kepercayaan: '95', margin: '10', desain: '1', cadangan: '10' },
    panduan: { jenis: 'KII', sektor: SEKTOR[0] },
    ui: { step: 1 },
  };
}

/* File impor bisa berisi angka atau null; semua kode lain mengandalkan teks. */
function teksSemua(o) {
  const teks = v => (v == null || typeof v === 'object' ? '' : String(v));
  return Object.fromEntries(Object.entries(o && typeof o === 'object' ? o : {}).map(([k, v]) => [k, Array.isArray(v) ? v.map(teks) : teks(v)]));
}

function mergeState(obj) {
  const base = defaultState();
  if (!obj || typeof obj !== 'object') return base;
  const out = { ...base, ...obj };
  out.tujuan = { ...base.tujuan, ...teksSemua(obj.tujuan) };
  out.laporan = { ...base.laporan, ...teksSemua(obj.laporan) };
  out.laporanAuto = teksSemua(obj.laporanAuto);
  out.kriteriaSet = String(out.kriteriaSet);
  ['kalkulator', 'bantuan', 'sampel', 'panduan'].forEach(k => { out[k] = { ...base[k], ...teksSemua(obj[k]) }; });
  ['standar', 'harga'].forEach(k => { out.bantuan[k] = { ...base.bantuan[k], ...teksSemua(obj.bantuan && obj.bantuan[k]) }; });
  COLLS.forEach(k => {
    out[k] = Array.isArray(obj[k]) ? obj[k].filter(it => it && typeof it === 'object').map(teksSemua).map(it => ({ ...it, id: it.id || uid() })) : [];
  });
  out.ui = { step: HALAMAN.includes(Number(obj.ui && obj.ui.step)) ? Number(obj.ui.step) : 1 };
  return out;
}

let dataRusak = false;
function loadState() {
  let raw = null;
  try {
    raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState();
    return mergeState(JSON.parse(raw));
  } catch (err) {
    // Simpan salinannya, karena penyimpanan berikutnya menimpa data asli.
    dataRusak = !!raw;
    try { if (raw) localStorage.setItem(STORAGE_KEY + '-rusak', raw); } catch (e) { /* ignore */ }
    return defaultState();
  }
}

let state = loadState();
if (!HALAMAN.includes(Number(state.ui.step))) state.ui.step = 1;
let currentStep = Number(state.ui.step);
const openCards = {};
COLLS.forEach(c => { openCards[c] = new Set(); });
openCards.tutorial = new Set();
openCards.sphere = new Set();

const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
const app = $('#app');
const nav = $('#stepNav');

function uid() {
  return 'id-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}

// sv-SE menghasilkan YYYY-MM-DD menurut jam perangkat; toISOString memakai UTC dan bisa mundur sehari.
function today() {
  return new Date().toLocaleDateString('sv-SE');
}

function esc(v) {
  return String(v == null ? '' : v)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

function getPath(obj, path) {
  return path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj);
}

function setPath(obj, path, value) {
  const keys = path.split('.');
  let cur = obj;
  for (let i = 0; i < keys.length - 1; i++) {
    const k = keys[i];
    if (cur[k] == null) cur[k] = /^\d+$/.test(keys[i + 1]) ? [] : {};
    cur = cur[k];
  }
  cur[keys[keys.length - 1]] = value;
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    const el = $('#saveStatus');
    if (el) { el.textContent = 'Tersimpan'; el.classList.remove('is-error'); }
  } catch (err) {
    const el = $('#saveStatus');
    if (el) { el.textContent = 'Gagal menyimpan di browser'; el.classList.add('is-error'); }
  }
}

let toastTimer = null;
const toastEl = $('#toast');
function jadwalTutupToast() {
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastEl.hidden = true; }, 5000);
}
toastEl.addEventListener('mouseenter', () => clearTimeout(toastTimer));
toastEl.addEventListener('mouseleave', jadwalTutupToast);
function toast(msg, berhasil = true) {
  toastEl.lastElementChild.textContent = msg;
  toastEl.classList.toggle('tanpa-centang', !berhasil);
  toastEl.hidden = false;
  jadwalTutupToast();
}

function konfirmasi(judul, teks, tombol, lanjut) {
  const d = $('#dialog');
  $('#dialogJudul').textContent = judul;
  $('#dialogTeks').textContent = teks;
  $('#dialogLanjut').textContent = tombol;
  d.returnValue = ''; // Esc tidak mengisi nilai baru, jadi jawaban sebelumnya harus dikosongkan
  d.addEventListener('close', () => { if (d.returnValue === 'lanjut') lanjut(); }, { once: true });
  d.showModal();
}

function numFmt(n) {
  return new Intl.NumberFormat('id-ID').format(n);
}

/* 12500 menjadi "12.500"; nilai lama yang bukan bilangan bulat dibiarkan supaya terlihat dan bisa diperbaiki. */
function ribuan(v) {
  return /^\d+$/.test(v) ? numFmt(Number(v)) : String(v ?? '');
}

/* Bilangan bulat: titik dan koma hanya pemisah ribuan. Desimal: koma dan titik sama-sama tanda desimal. */
function bacaAngka(teks, jenis) {
  return jenis === 'desimal' ? teks.trim().replace(',', '.') : teks.replace(/\D/g, '').replace(/^0+(?=\d)/, '');
}

/* "Teks." yang digabung dengan ". " menjadi "Teks.. "; titik tiga dibiarkan. */
function satuTitik(teks) {
  return String(teks || '').replace(/(?<!\.)\.\.(?!\.)/g, '.');
}

function fmtRp(n) {
  if (n === '' || n == null || !Number.isFinite(Number(n))) return '-';
  return 'Rp\u00a0' + numFmt(Number(n));
}

/* Kasus rekaan, sama dengan baris contoh di file Excel. Dipakai sebagai petunjuk di kolom kosong dan oleh tombol "Muat contoh". */
const CONTOH = {
  tujuan: {
    nama: 'CONTOH: Kaji Cepat Banjir Sukamulya, Januari 2026', wilayah: 'Kec. Sukamulya dan Kec. Mekarsari',
    jenisKrisis: 'Banjir', tipeKoordinasi: 'Bersama',
    alasan: 'Banjir 3 hari merendam permukiman; data kebutuhan warga belum ada',
    tujuan: 'Mengetahui kebutuhan mendesak warga untuk menentukan bantuan 2 minggu pertama',
    kelompok: 'Seluruh penduduk terdampak', sektor: 'WASH, kesehatan, hunian',
    keputusan: 'Rencana operasi dan pengajuan DREF', tenggat: 'Laporan awal 48 jam; diperbarui tiap 3 hari',
    tim: 'Koordinator asesmen, 2 pengumpul data, 1 analis', keamanan: 'Jembatan ke Mekarsari putus; pakai perahu',
  },
  data: [
    { tanggal: '2026-01-09', jenis: 'Sekunder', objek: 'Crisis Profile', sumber: 'Laporan situasi BPBD Kabupaten', lokasi: 'Kec. Sukamulya',
      sektor: 'Umum / Lintas sektor', temuan: 'Penduduk terdampak 12.500 jiwa (3.100 KK)', angka: '12.500 jiwa', jumlahSumber: '1',
      bukti: 'Baru satu laporan; kelompok rentan belum dipilah', keyakinan: 'Sedang', catatan: 'Cek ulang di lapangan' },
    { tanggal: '2026-01-11', jenis: 'Primer', objek: 'Severity of Conditions', sumber: 'KII kepala desa, FGD warga, observasi', lokasi: 'Kec. Sukamulya',
      sektor: 'Air, Sanitasi & Higiene (WASH)', temuan: 'Sumur terendam, warga bergantung pada bantuan air', angka: '3 dari 5 sumur rusak', jumlahSumber: '3 atau lebih',
      bukti: 'Keterangan kepala desa, warga, dan hasil pengamatan cocok', keyakinan: 'Tinggi', catatan: 'Mutu air belum diuji' },
    { tanggal: '2026-01-11', jenis: 'Primer', objek: 'Crisis Impacts', sumber: 'Observasi posko', lokasi: 'Kec. Mekarsari',
      sektor: 'Hunian & Non-pangan', temuan: 'Rumah rusak dan warga tidur di balai desa', angka: '140 rumah rusak', jumlahSumber: '2',
      bukti: 'Catatan posko dan pengamatan tim', keyakinan: 'Sedang', catatan: 'Jumlah bisa bertambah' },
    { tanggal: '2026-01-12', jenis: 'Sekunder', objek: 'Gaps in the Response', sumber: 'Laporan harian BPBD', lokasi: 'Kec. Mekarsari',
      sektor: 'Kesehatan', temuan: 'Layanan puskesmas keliling belum menjangkau dua desa', angka: '2 desa', jumlahSumber: '1',
      bukti: 'Baru satu laporan', keyakinan: 'Rendah', catatan: 'Tanyakan ke dinas kesehatan' },
  ],
  prioritas: [
    { id: 'contoh-air', sektor: 'Air, Sanitasi & Higiene (WASH)', wilayah: 'Kec. Sukamulya', kelompok: 'Seluruh penduduk terdampak', prioritas: 'Tinggi', skor: '5',
      kebutuhan: 'Air minum aman dan sanitasi darurat', bukti: '3 dari 5 sumur rusak menurut KII, FGD, dan observasi',
      pinSedang: '8000', pinBerat: '4500', terjangkau: '2000' },
    { id: 'contoh-hunian', sektor: 'Hunian & Non-pangan', wilayah: 'Kec. Mekarsari', kelompok: 'Pengungsi internal', prioritas: 'Sedang', skor: '4',
      kebutuhan: 'Terpal dan perlengkapan tidur', bukti: '140 rumah rusak menurut catatan posko',
      pinSedang: '400', pinBerat: '160', terjangkau: '200' },
  ],
  asumsi: [{ asumsi: 'Sumur bisa dipakai lagi setelah dibersihkan', dasar: 'Pengalaman banjir sebelumnya',
    dampak: 'Distribusi air perlu diperpanjang', status: 'Didukung dengan catatan' }],
  faktor: [
    { faktor: 'Curah hujan tinggi berlanjut 2 minggu', tipe: 'Risiko', kemungkinan: '4', dampak: '4', catatan: 'Prakiraan BMKG' },
    { faktor: 'Jembatan darurat selesai dibangun', tipe: 'Peluang', kemungkinan: '3', dampak: '3', catatan: 'Informasi dinas PU' },
  ],
  asumsiInti: [{ asumsi: 'Jalan ke Sukamulya tetap terbuka 2 minggu ke depan', dasar: 'Tinggi air di bawah 50 cm; ada jalur lain',
    implikasi: 'Distribusi darat terputus, perlu perahu' }],
  skenario: [
    { skenario: 'Most likely', pemicu: 'Hujan berlanjut, air bertahan lebih dari 1 minggu', asumsi: 'Jalan tetap terbuka',
      dampak: '12.500 jiwa butuh air bersih', kebutuhan: 'Air bersih dan sanitasi darurat', respons: 'Distribusi air dan pembersihan sumur' },
    { skenario: 'Worst case', pemicu: 'Tanggul jebol', asumsi: 'Jalan terputus, tiga desa terisolasi',
      dampak: 'Pengungsi bertambah, risiko penyakit naik', kebutuhan: 'Air bersih, hunian darurat, kesehatan', respons: 'Siapkan perahu, terpal, dan tim medis' },
  ],
  opsi: [
    { opsi: 'Distribusi air bersih dan sanitasi darurat', kebutuhanId: 'contoh-air', sektor: 'Air, Sanitasi & Higiene (WASH)', waktu: 'Mulai minggu ini, selama 2 minggu',
      sasaran: '10.500 orang yang belum terjangkau', hasil: 'Kebutuhan air minum harian terpenuhi', skala: '10500', biaya: '437500000',
      status: 'Direkomendasikan', catatan: 'Pakai armada PMI dan mitra', kriteria: ['4', '4', '5', '5', '4', '4', '4', '3', '5', '3'] },
    { opsi: 'Pembersihan sumur warga', kebutuhanId: 'contoh-air', sektor: 'Air, Sanitasi & Higiene (WASH)', waktu: 'Setelah air surut, selama 3 minggu',
      sasaran: 'Warga di sekitar 3 sumur rusak', hasil: 'Sumur bisa dipakai lagi', skala: '6000', biaya: '90000000',
      status: 'Dipertimbangkan', catatan: 'Menunggu air surut', kriteria: ['4', '4', '4', '2', '5', '4', '3', '4', '4', '5'] },
    { opsi: 'Pembagian terpal dan perlengkapan tidur', kebutuhanId: 'contoh-hunian', sektor: 'Hunian & Non-pangan', waktu: 'Mulai minggu ini, selama 1 minggu',
      sasaran: '360 pengungsi yang belum terjangkau', hasil: 'Pengungsi punya alas dan pelindung untuk tidur', skala: '360', biaya: '54000000',
      status: 'Direkomendasikan', catatan: 'Dikirim dengan perahu', kriteria: ['4', '5', '4', '4', '4', '4', '3', '4', '4', '2'] },
  ],
  kalkulator: { terdampak: '12500', satuan: 'Orang', jiwaKK: '4', persenBerat: '36', persenSedang: '64', terjangkau: '2000' },
  laporanDampak: [
    { waktu: '2026-01-10T08:00', wilayah: 'Kec. Mekarsari', jenis: 'Pemerintah', sumber: 'BPBD Kabupaten', tautan: 'Laporan situasi no. 1',
      mengungsi: '420', rumahBerat: '35', jembatan: '1', akses: 'Jembatan utama putus', respons: 'Dapur umum oleh Dinas Sosial',
      status: 'Terkonfirmasi', catatan: 'Pendataan belum selesai' },
    { waktu: '2026-01-11T14:00', wilayah: 'Kec. Mekarsari', jenis: 'Pemerintah', sumber: 'BPBD Kabupaten', tautan: 'Laporan situasi no. 2',
      meninggal: '0', mengungsi: '560', rumahBerat: '60', rumahRingan: '80', jembatan: '1', akses: 'Listrik padam di dua desa',
      status: 'Terkonfirmasi' },
    { waktu: '2026-01-11T16:00', wilayah: 'Kec. Mekarsari', jenis: 'Media', sumber: 'Radio Sukamulya', tautan: 'Siaran sore',
      mengungsi: '900', status: 'Belum dicek', catatan: 'Tanyakan asal angkanya ke redaksi' },
  ],
  respons: [
    { organisasi: 'PMI Kabupaten', sektor: 'Air, Sanitasi & Higiene (WASH)', wilayah: 'Kec. Sukamulya', kegiatan: 'Distribusi air dengan truk tangki',
      status: 'Berjalan', orang: '2000', tanggal: '2026-01-12', sumber: 'Laporan harian posko', catatan: 'Dua kali sehari' },
    { organisasi: 'Dinas Sosial', sektor: 'Pangan & Gizi', wilayah: 'Kec. Mekarsari', kegiatan: 'Dapur umum', status: 'Berjalan', orang: '560', tanggal: '2026-01-12' },
    { organisasi: 'Yayasan Contoh', sektor: 'Hunian & Non-pangan', wilayah: 'Kec. Mekarsari', kegiatan: 'Pembagian terpal', status: 'Direncanakan', tanggal: '2026-01-12' },
  ],
  asesmenLain: [{ judul: 'Kaji cepat kesehatan', organisasi: 'Dinas Kesehatan', wilayah: 'Kec. Mekarsari', status: 'Selesai', sektor: 'Kesehatan',
    metode: 'Observasi langsung', akses: 'Atas permintaan', mulai: '2026-01-10', selesai: '2026-01-11', catatan: 'Dua desa belum terjangkau puskesmas keliling' }],
  jadwal: [
    { tanggal: '2026-01-11', jam: '08:00', tim: 'Tim A', wilayah: 'Kec. Sukamulya', metode: 'Wawancara informan kunci (KII)', izin: 'Sudah', transportasi: 'Mobil posko', keamanan: 'Hindari jalan yang tergenang' },
    { tanggal: '2026-01-11', jam: '08:00', tim: 'Tim B', wilayah: 'Kec. Mekarsari', metode: 'Observasi langsung', izin: 'Belum', transportasi: 'Perahu BPBD', keamanan: 'Pakai pelampung' },
  ],
  bantuan: { orang: '360', jiwaKK: '4', hari: '14', harga: { terpal: '150000', selimut: '75000' } },
  sampel: { populasi: '3100' },
  diseminasi: [{ audiens: 'Pemerintah pusat dan daerah', waktu: '24 jam setelah laporan selesai', pesan: '10.500 orang belum mendapat air minum aman',
    kanal: 'Ringkasan 2 halaman di rapat koordinasi', pic: 'Koordinator asesmen', risiko: 'Hapus data pribadi sebelum dibagikan' }],
  laporan: {
    pesanKunci: '10.500 orang di Kec. Sukamulya belum mendapat air minum aman. PMI mengusulkan distribusi air bersih selama 2 minggu.',
    judul: 'CONTOH: Kaji Cepat Banjir Sukamulya, Januari 2026', lokasiTanggal: 'Kec. Sukamulya dan Kec. Mekarsari, 13 Januari 2026',
    tim: 'Koordinator asesmen, 2 pengumpul data, 1 analis', jenisKoordinasi: 'Banjir / Bersama',
    konteks: 'Banjir 3 hari merendam dua kecamatan. 12.500 jiwa terdampak di Sukamulya.',
    alasan: 'Data kebutuhan warga belum ada', tujuan: 'Mengetahui kebutuhan mendesak untuk 2 minggu pertama',
    kerangkaWaktu: 'Data dikumpulkan 9-12 Januari; laporan awal 48 jam',
    metode: '2 data sekunder (laporan BPBD) dan 2 data primer (KII, FGD, observasi)',
    pemilihanLokasi: 'Dua kecamatan dengan genangan paling luas', kendala: 'Jembatan ke Mekarsari putus; data kelompok rentan belum lengkap',
    lampiran: 'Panduan KII, panduan FGD, lembar observasi', kondisi: '3 dari 5 sumur rusak dan 140 rumah rusak',
    perbandingan: 'Sebelum banjir 5 sumur berfungsi, sekarang tinggal 2',
    prioritas1: 'Air minum aman di Kec. Sukamulya; 10.500 orang belum terjangkau',
    prioritas2: 'Terpal dan perlengkapan tidur di Kec. Mekarsari; 360 orang belum terjangkau',
    faktorPerubahan: 'Hujan tinggi berlanjut 2 minggu, skor 16/25', asumsiInti: 'Jalan ke Sukamulya tetap terbuka',
    skenarioUtama: 'Air bertahan lebih dari 1 minggu; 12.500 jiwa butuh air bersih',
    skenarioTerburuk: 'Tanggul jebol; tiga desa terisolasi dan pengungsi bertambah',
    opsiUtama: 'Distribusi air bersih dan sanitasi darurat, skor 33/40',
    rencanaOperasi: 'Distribusi air untuk 10.500 orang selama 2 minggu, perkiraan Rp 437.500.000',
    kendalaOperasional: 'Akses ke Mekarsari hanya dengan perahu; listrik padam di dua desa',
    dref: 'Ya, untuk distribusi air 2 minggu', appeal: 'Tidak perlu saat ini', permintaanDukungan: '2 truk tangki, 4 relawan WASH, 1 perahu',
  },
};

function contohUntuk(path) {
  if (path.endsWith('.kebutuhanId')) return '';
  if (path.endsWith('.kutip')) return 'BPBD Kabupaten';
  const v = getPath(CONTOH, path) ?? getPath(CONTOH, path.replace(/\.\d+\./, '.0.'));
  return v ? String(v).replace(/^CONTOH: /, '') : '';
}

/* ---------------------------------------------------------------- fields */

function optsOf(list) {
  return list.map(v => ({ value: v, label: v }));
}

function field(cfg) {
  const { label, path, type = 'text', options = null, rows = 2, req = false, full = false,
    help = '', rerender = false, list = '', blank = true, desimal = false } = cfg;
  const val = getPath(state, path);
  const id = 'f_' + path.replace(/[^a-zA-Z0-9]/g, '_');
  const contoh = contohUntuk(path);
  let control = '';
  const attrs = `id="${id}" data-path="${esc(path)}"${rerender ? ' data-rerender="1"' : ''}` +
    (contoh ? ` placeholder="${esc('Contoh: ' + (type === 'number' ? (desimal ? contoh.replace('.', ',') : ribuan(contoh)) : contoh))}"` : '') + (list ? ` list="${list}"` : '');
  if (type === 'select') {
    const list = (options || []).map(o => (typeof o === 'object' ? o : { value: o, label: o }));
    let html = `<select ${attrs}>`;
    if (blank) html += `<option value="">Pilih…${contoh ? esc(` (contoh: ${contoh})`) : ''}</option>`;
    list.forEach(o => {
      const selected = String(val == null ? '' : val) === String(o.value) ? ' selected' : '';
      html += `<option value="${esc(o.value)}"${selected}>${esc(o.label)}</option>`;
    });
    html += '</select>';
    control = html;
  } else if (type === 'textarea') {
    control = `<textarea ${attrs} rows="${rows}"${req ? ' required' : ''}>${esc(val)}</textarea>`;
  } else if (type === 'number') {
    control = `<input ${attrs} type="text" autocomplete="off" data-angka="${desimal ? 'desimal' : 'bulat'}" inputmode="${desimal ? 'decimal' : 'numeric'}" value="${
      esc(desimal ? String(val ?? '').replace('.', ',') : ribuan(val))}">`;
  } else {
    control = `<input ${attrs} type="${type}" value="${esc(val)}"${req ? ' required' : ''}>`;
  }
  return `<div class="field${full ? ' span-full' : ''}${req ? ' is-required' : ''}">` +
    `<label for="${id}">${esc(label)}${req ? ' <span class="req">*</span>' : ''}</label>` +
    control +
    (help ? `<span class="help">${esc(help)}</span>` : '') +
    '</div>';
}

function itemsWrap(coll, body) {
  if (!body.length) return kotakKosong(...emptyText(coll));
  return `<div class="items">${body.join('')}</div>`;
}

function emptyText(coll) {
  return {
    data: ['Belum ada temuan', 'Klik "Tambah temuan" untuk mulai; 3-5 temuan sudah cukup.'],
    prioritas: ['Belum ada kebutuhan prioritas', 'Klik "Tambah kebutuhan prioritas" dan isi 1-3 baris.'],
    asumsi: ['Belum ada asumsi kunci', 'Klik "Tambah asumsi" bila sudah ada hal yang perlu diverifikasi.'],
    faktor: ['Belum ada faktor perubahan', 'Klik "Tambah faktor" (mis. prakiraan hujan, akses jalan).'],
    asumsiInti: ['Belum ada asumsi inti', 'Klik "Tambah asumsi inti".'],
    skenario: ['Belum ada skenario', 'Klik "Tambah skenario". Minimal Most likely dan Worst case.'],
    opsi: ['Belum ada opsi respons', 'Klik "Tambah opsi". Cukup 2-3 opsi untuk dibandingkan.'],
    laporanDampak: ['Belum ada laporan', 'Klik "Tambah laporan", lalu salin angka dari satu sumber untuk satu wilayah.'],
    respons: ['Belum ada kegiatan', 'Klik "Tambah kegiatan" untuk mencatat bantuan yang berjalan atau direncanakan.'],
    asesmenLain: ['Belum ada asesmen', 'Klik "Tambah asesmen" untuk mencatat kajian pihak lain.'],
    jadwal: ['Belum ada kunjungan', 'Klik "Tambah kunjungan" untuk menyusun jadwal.'],
    diseminasi: ['Belum ada rencana diseminasi', 'Klik "Tambah audiens" untuk tiap pihak yang perlu menerima hasil.'],
  }[coll];
}

function kotakKosong(judul, teks) {
  return '<div class="kosong"><svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M4 3h11l5 5v13H4V3ZM14 3v6h6M8 13h8M8 17h8"/></g></svg>' +
    `<h3 class="kosong-judul">${judul}</h3><p class="kosong-teks">${teks}</p></div>`;
}

function itemShell(coll, item, i, summary, meta, bodyHtml, aksi = '') {
  const open = openCards[coll].has(item.id) ? ' open' : '';
  // summary berisi HTML dengan teks yang sudah di-escape, jadi cukup buang tag-nya.
  const title = summary.replace(/<[^>]*>/g, '');
  return `<details class="item" data-coll="${coll}" data-id="${esc(item.id)}"${open}>` +
    `<summary><span class="summary-text" title="${title}">${summary}</span>` +
    (meta ? `<span class="summary-meta">${meta}</span>` : '') + '</summary>' +
    `<div class="item-body">${bodyHtml}` +
    `<div class="item-foot">${aksi}<button type="button" class="btn btn-danger btn-sm" data-del="${coll}" data-id="${esc(item.id)}">Hapus</button></div>` +
    '</div></details>';
}

function badge(text, cls) {
  if (!text) return '';
  return `<span class="badge ${cls || ''}">${esc(text)}</span>`;
}

/* ---------------------------------------------------------------- steps */

/* Contoh rekaan; satu kasus yang sama diikuti dari langkah 1 sampai 6. */
const TUTORIAL = [
  { cara: ['Isi dulu kolom bertanda *.', 'Lihat checklist di bawah: yang belum bercentang masih perlu dijawab.'],
    contoh: [['Nama kasus', 'Kaji Cepat Banjir Sukamulya, Januari 2026'], ['Wilayah terdampak', 'Kec. Sukamulya dan Kec. Mekarsari'],
      ['Tujuan asesmen', 'Mengetahui kebutuhan mendesak warga untuk menentukan bantuan 2 minggu pertama'],
      ['Sektor yang dikaji', 'WASH, kesehatan, hunian'], ['Keputusan yang didukung', 'Rencana operasi dan pengajuan DREF'],
      ['Tenggat', 'Laporan awal 48 jam']] },
  { cara: ['Klik "Tambah temuan". Tulis satu fakta per kartu, bukan kesimpulan.',
      'Pilih Objek ENA. Crisis Profile: latar wilayah, kejadian, jumlah orang terdampak, dan kendala akses. Crisis Impacts: kerusakan, kerugian, dan layanan yang terganggu. Severity of Conditions: seberapa parah kondisi warga dan siapa yang paling rentan. Gaps in the Response: siapa sudah membantu apa, dan apa yang masih kurang.',
      'Tulis nama lokasi dengan ejaan yang sama. "Sukamulya" dan "Kec. Sukamulya" dihitung sebagai dua wilayah.',
      'Data yang belum diketahui dibiarkan kosong, jangan ditebak.'],
    contoh: [['Jenis data', 'Primer'], ['Objek ENA', 'Severity of Conditions'], ['Sumber / metode', 'Observasi, KII kepala desa, FGD warga'],
      ['Lokasi', 'Kec. Sukamulya'], ['Sektor', 'Air, Sanitasi & Higiene (WASH)'], ['Temuan', 'Sumur terendam, warga bergantung pada bantuan air'],
      ['Angka', '3 dari 5 sumur rusak'], ['Jumlah sumber berbeda', '3 atau lebih'], ['Keyakinan', 'Tinggi']] },
  { cara: ['Baca matriks: sel "Kosong" berarti datanya belum ada, bukan tidak ada kebutuhan.',
      'Klik "Tambah kebutuhan prioritas". Taruh yang paling mendesak di kartu pertama; laporan mengambil tiga kartu teratas.',
      'Isi jumlah orang bila diketahui. Yang belum terjangkau dihitung otomatis.', 'Catat asumsi yang masih perlu dicek.'],
    contoh: [['Kebutuhan prioritas', 'Air minum aman'], ['Skor keparahan', '5'], ['Kebutuhan sedang', '8.000 orang'], ['Kebutuhan berat', '4.500 orang'],
      ['Sudah terjangkau', '2.000 orang (hasil: 10.500 belum terjangkau)'], ['Asumsi kunci', 'Sumur bisa dipakai lagi setelah dibersihkan'],
      ['Status asumsi', 'Didukung dengan catatan']] },
  { cara: ['Tulis hal yang bisa mengubah keadaan, lalu beri nilai kemungkinan dan dampaknya.',
      'Tulis asumsi inti yang mendasari rencana.', 'Buat minimal dua skenario: Most likely dan Worst case.'],
    contoh: [['Faktor perubahan', 'Hujan deras berlanjut; kemungkinan 4, dampak 4 (skor otomatis 16)'], ['Asumsi inti', 'Jalan ke Sukamulya tetap terbuka 2 minggu ke depan'],
      ['Most likely', 'Hujan berlanjut, air bertahan lebih dari 1 minggu'], ['Worst case', 'Tanggul jebol, pengungsi bertambah']] },
  { cara: ['Buat minimal 2 opsi supaya ada pembanding.', 'Kaitkan tiap opsi dengan kebutuhan yang dijawabnya.', 'Beri skor di semua kriteria. Peringkat baru muncul bila skornya lengkap.',
      'Angka 5 selalu berarti paling baik. Jadi "Risiko efek buruk rendah" = 5 artinya risikonya kecil.'],
    contoh: [['Opsi 1', 'Distribusi air bersih'], ['Menjawab kebutuhan', '1. Air minum aman'], ['Opsi 2', 'Pembersihan sumur'], ['Waktu & durasi', 'Mulai minggu ini, selama 2 minggu'],
      ['Sasaran', '10.500 orang yang belum terjangkau']] },
  { cara: ['Periksa Ringkasan keputusan. Isinya dihitung otomatis dari langkah 1-5 dan dicetak di halaman pertama.',
      'Klik "Isi otomatis dari langkah sebelumnya" untuk laporan lengkapnya.', 'Tulis ulang pesan kunci dengan bahasa Anda sendiri.',
      'Lengkapi yang tidak terisi otomatis: perbandingan pra-krisis, pemilihan lokasi, lampiran, kendala operasional, DREF, emergency appeal, dan permintaan dukungan.',
      'Tambahkan audiens di Rencana diseminasi.', 'Klik "Cetak / simpan PDF", lalu "Ekspor JSON" sebagai cadangan.'],
    contoh: [['Pesan kunci', '10.500 orang di Kec. Sukamulya belum mendapat air minum aman. PMI mengusulkan distribusi air bersih selama 2 minggu.'],
      ['Audiens', 'Pemerintah pusat dan daerah'], ['Bentuk & saluran', 'Ringkasan 2 halaman di rapat koordinasi']] },
];

function tutorialHtml(step) {
  const t = TUTORIAL[step - 1];
  return `<details class="item tutorial" data-print-hide="1" data-coll="tutorial" data-id="${step}"${openCards.tutorial.has(String(step)) ? ' open' : ''}>
    <summary><span class="summary-text">Cara mengisi langkah ini, dengan contoh</span></summary>
    <div class="item-body">
      <ol class="steps">${t.cara.map(c => `<li>${esc(c)}</li>`).join('')}</ol>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Contoh isian"><table class="summary"><caption>Contoh isian (kasus rekaan)</caption>
        <thead><tr><th scope="col">Kolom</th><th scope="col">Contoh</th></tr></thead>
        <tbody>${t.contoh.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`).join('')}</tbody></table></div>
    </div></details>`;
}

function renderGuide() {
  return `<section class="guide" aria-label="Panduan singkat">
    <h2>Mulai dari mana?</h2>
    <ol class="steps">
      <li><strong>Tujuan</strong>: isi kolom wajib di langkah ini dulu (sekitar 10 menit).</li>
      <li><strong>Data</strong>: tulis 3-5 temuan (sekunder dan/atau primer).</li>
      <li><strong>Analisis</strong>: pilih 1-3 kebutuhan prioritas dan tulis asumsi kuncinya.</li>
      <li><strong>Skenario &amp; Opsi respons</strong>: cukup 1-2 baris bila waktu terbatas.</li>
      <li><strong>Laporan</strong>: isi otomatis dari langkah sebelumnya, lalu cetak/simpan PDF.</li>
    </ol>
    <p>Data tersimpan otomatis di browser ini; gunakan tombol ekspor di atas sebagai cadangan. Tanda * = wajib. Tulisan abu-abu di kolom hanya petunjuk, belum terisi. Ingin melihat kasus yang sudah lengkap? Klik "Muat contoh" di atas. Bingung mengisi? Buka "Cara mengisi langkah ini" di bagian atas tiap langkah.</p>
  </section>`;
}

function renderStep1() {
  const t = state.tujuan;
  return renderGuide() +
    `<section class="panel">
      <div class="panel-head"><div><h2>Tujuan asesmen</h2>
      <p>Ringkasan ToR (terms of reference): apa, di mana, siapa, sektor apa, untuk keputusan apa.</p></div></div>
      <div class="grid grid-2">
        ${field({ label: 'Nama kasus / asesmen', path: 'tujuan.nama', req: true })}
        ${field({ label: 'Wilayah terdampak', path: 'tujuan.wilayah', req: true })}
        ${field({ label: 'Jenis krisis', path: 'tujuan.jenisKrisis', type: 'select', options: JENIS_KRISIS })}
        ${field({ label: 'Tipe koordinasi asesmen', path: 'tujuan.tipeKoordinasi', type: 'select', options: TIPE_KOORDINASI,
          help: 'Tidak terkoordinasi / terharmonisasi / bersama.' })}
        ${field({ label: 'Alasan / justifikasi ENA', path: 'tujuan.alasan', type: 'textarea',
          help: 'Mengapa asesmen kebutuhan perlu dilakukan sekarang?' })}
        ${field({ label: 'Tujuan asesmen', path: 'tujuan.tujuan', type: 'textarea', req: true,
          help: 'Apa yang ingin dicapai dan keputusan apa yang didukung?' })}
        ${field({ label: 'Kelompok sasaran', path: 'tujuan.kelompok', type: 'select', options: KELOMPOK,
          help: 'Kelompok utama yang dikaji; detail kelompok rentan bisa di catatan.' })}
        ${field({ label: 'Sektor yang dikaji', path: 'tujuan.sektor', req: true })}
        ${field({ label: 'Keputusan yang didukung', path: 'tujuan.keputusan', req: true })}
        ${field({ label: 'Tenggat & frekuensi pelaporan', path: 'tujuan.tenggat' })}
        ${field({ label: 'Tim & PIC', path: 'tujuan.tim' })}
        ${field({ label: 'Keamanan / akses', path: 'tujuan.keamanan' })}
      </div>
    </section>
    <section class="panel">
      <h2>Checklist minimum ToR (Modul 9)</h2>
      <p class="hint">Semua pertanyaan berikut harus terjawab agar asesmen terarah.</p>
      <ul class="checklist" id="torCheck"></ul>
    </section>
    ${stepActions(1)}`;
}

function torCheckHtml() {
  const t = state.tujuan;
  const rows = [
    ['Untuk apa asesmen ini?', 'tujuan'],
    ['Di mana asesmen dilakukan?', 'wilayah'],
    ['Siapa yang dikaji?', 'kelompok'],
    ['Sektor apa yang dikaji?', 'sektor'],
    ['Keputusan apa yang didukung?', 'keputusan'],
    ['Kapan tenggat pelaporannya?', 'tenggat'],
  ];
  return rows.map(([q, k]) => {
    const ok = String(t[k] || '').trim().length > 0;
    return `<li class="${ok ? 'ok' : 'miss'}"><span class="mark" aria-hidden="true">${ok ? '✓' : '·'}</span>` +
      `<span>${esc(q)} ${ok ? '' : '<em>(belum diisi)</em>'}</span></li>`;
  }).join('');
}

function dataSummary() {
  const perObjek = OBJEK.map(() => ({ total: 0, sek: 0, pri: 0, tinggi: 0 }));
  const perSektor = SEKTOR.map(() => 0);
  let total = 0, sek = 0, pri = 0, tinggi = 0, tri = 0;
  state.data.forEach(d => {
    total++;
    if (d.jenis === 'Sekunder') sek++;
    if (d.jenis === 'Primer') pri++;
    if (d.keyakinan === 'Tinggi') tinggi++;
    if (d.jumlahSumber === '3 atau lebih') tri++;
    const oi = OBJEK.indexOf(d.objek);
    if (oi >= 0) {
      perObjek[oi].total++;
      if (d.jenis === 'Sekunder') perObjek[oi].sek++;
      if (d.jenis === 'Primer') perObjek[oi].pri++;
      if (d.keyakinan === 'Tinggi') perObjek[oi].tinggi++;
    }
    const si = SEKTOR.indexOf(d.sektor);
    if (si >= 0) perSektor[si]++;
  });
  return { total, sek, pri, tinggi, tri, perObjek, perSektor };
}

function objekTable(s) {
  const sisa = n => (s.total > n ? `<tr><td colspan="5">${s.total - n} data belum dipilih objeknya</td></tr>` : '');
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Ringkasan per objek ENA"><table class="summary"><caption>Ringkasan per objek ENA (otomatis)</caption>
    <thead><tr><th>Objek ENA</th><th class="num">Data</th><th class="num">Sekunder</th><th class="num">Primer</th><th class="num">Keyakinan tinggi</th></tr></thead>
    <tbody>${OBJEK.map((o, i) => `<tr><td>${esc(o)}</td><td class="num">${s.perObjek[i].total}</td>` +
      `<td class="num">${s.perObjek[i].sek}</td><td class="num">${s.perObjek[i].pri}</td><td class="num">${s.perObjek[i].tinggi}</td></tr>`).join('')}</tbody>
    <tfoot>${sisa(s.perObjek.reduce((a, o) => a + o.total, 0))}<tr><td>Total</td><td class="num">${s.total}</td><td class="num">${s.sek}</td><td class="num">${s.pri}</td><td class="num">${s.tinggi}</td></tr></tfoot>
  </table></div>`;
}

function sektorTable(s) {
  const tanpa = s.total - s.perSektor.reduce((a, b) => a + b, 0);
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Ringkasan per sektor"><table class="summary"><caption>Ringkasan per sektor (otomatis)</caption>
    <thead><tr><th>Sektor</th><th class="num">Jumlah data</th></tr></thead>
    <tbody>${SEKTOR.map((sec, i) => `<tr><td>${esc(sec)}</td><td class="num">${s.perSektor[i]}</td></tr>`).join('')}</tbody>
    <tfoot>${tanpa ? `<tr><td>Sektor belum dipilih</td><td class="num">${tanpa}</td></tr>` : ''}<tr><td>Total</td><td class="num">${s.total}</td></tr></tfoot>
  </table></div>`;
}

function matriks(data, prioritas) {
  const wilayah = new Map();
  const sel = {};
  const ambil = (sektor, lokasi) => {
    const nama = String(lokasi || '').trim().replace(/\s+/g, ' ');
    if (!sektor || !nama) return null;
    const kunci = nama.toLowerCase();
    if (!wilayah.has(kunci)) wilayah.set(kunci, nama);
    const id = sektor + '|' + kunci;
    if (!sel[id]) sel[id] = { temuan: 0, skor: 0 };
    return sel[id];
  };
  let lepas = 0;
  data.forEach(d => {
    const c = ambil(d.sektor, d.lokasi);
    if (c) c.temuan++; else lepas++;
  });
  prioritas.forEach(p => {
    const c = ambil(p.sektor, p.wilayah);
    if (c) c.skor = Math.max(c.skor, Number(p.skor) || 0);
  });
  return { wilayah: [...wilayah], sel, lepas };
}

function matriksHtml() {
  const m = matriks(state.data, state.prioritas);
  const lepas = m.lepas ? `<p class="hint">${m.lepas} temuan belum masuk matriks karena sektor atau lokasinya kosong.</p>` : '';
  if (!m.wilayah.length) return kotakKosong('Matriks belum terisi', 'Isi sektor dan lokasi pada temuan untuk melihat matriks.') + lepas;
  const cell = (sektor, kunci) => {
    const c = m.sel[sektor + '|' + kunci];
    if (!c) return '<td class="is-empty">Kosong</td>';
    return `<td${c.skor ? ` data-seq="${c.skor}"` : ''}>${c.temuan} temuan${c.skor ? `<br>Skor ${c.skor}` : ''}</td>`;
  };
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Matriks sektor dan wilayah"><table class="heat">
    <thead><tr><th scope="col">Sektor</th>${m.wilayah.map(([, nama]) => `<th scope="col">${esc(nama)}</th>`).join('')}</tr></thead>
    <tbody>${SEKTOR.map(s => `<tr><th scope="row">${esc(s)}</th>${m.wilayah.map(([k]) => cell(s, k)).join('')}</tr>`).join('')}</tbody>
  </table></div>` + lepas;
}

function lokasiList() {
  const nama = [...state.data.map(d => d.lokasi), ...state.prioritas.map(p => p.wilayah), ...[...state.laporanDampak, ...state.respons, ...state.asesmenLain, ...state.jadwal].map(l => l.wilayah)]
    .map(v => String(v || '').trim()).filter(Boolean);
  return `<datalist id="lokasiList">${[...new Set(nama)].map(n => `<option value="${esc(n)}"></option>`).join('')}</datalist>`;
}

function renderStep2() {
  const s = dataSummary();
  const body = state.data.map((d, i) => {
    const summary = badge(d.jenis || 'Jenis?', d.jenis === 'Sekunder' ? 'sec' : 'pri') + ' ' +
      esc(d.objek || 'Objek belum dipilih') + ': ' + esc(d.temuan || 'belum ada temuan') +
      (d.jumlahSumber === '3 atau lebih' ? ' ' + badge('Tertriangulasi', 'rendah') : '');
    const meta = esc(tanggalTeks(d.tanggal));
    const inner = `<div class="grid grid-3">
      ${field({ label: 'Tanggal', path: `data.${i}.tanggal`, type: 'date' })}
      ${field({ label: 'Jenis data', path: `data.${i}.jenis`, type: 'select', options: JENIS_DATA, rerender: true })}
      ${field({ label: 'Objek ENA', path: `data.${i}.objek`, type: 'select', options: OBJEK, rerender: true })}
      ${field({ label: 'Sumber / metode', path: `data.${i}.sumber` })}
      ${field({ label: 'Lokasi / wilayah', path: `data.${i}.lokasi`, list: 'lokasiList' })}
      ${field({ label: 'Sektor', path: `data.${i}.sektor`, type: 'select', options: SEKTOR, rerender: true })}
      ${field({ label: 'Informasi / temuan', path: `data.${i}.temuan`, type: 'textarea', rows: 2, full: true })}
      ${field({ label: 'Angka / ukuran', path: `data.${i}.angka` })}
      ${field({ label: 'Jumlah sumber berbeda', path: `data.${i}.jumlahSumber`, type: 'select', options: JUMLAH_SUMBER, rerender: true,
        help: 'Sumber yang saling mendukung, termasuk yang ini. 3 atau lebih = tertriangulasi.' })}
      ${field({ label: 'Bukti / triangulasi / mutu', path: `data.${i}.bukti`, type: 'textarea' })}
      ${field({ label: 'Keyakinan', path: `data.${i}.keyakinan`, type: 'select', options: KEYAKINAN, rerender: true })}
      ${field({ label: 'Catatan', path: `data.${i}.catatan`, type: 'textarea', full: true })}
    </div>`;
    return itemShell('data', d, i, summary, meta, inner);
  });
  return `<section class="panel">
      <div class="panel-head">
        <div><h2>Data terkumpul</h2><p>Data sekunder dan primer digabung di satu daftar; jenisnya dibedakan di kartu.</p></div>
        <button type="button" class="btn btn-primary" data-add="data">+ Tambah temuan</button>
      </div>
      <div class="tiles">
        <div class="tile"><p class="tile-label">Total data</p><p class="tile-value">${s.total}</p></div>
        <div class="tile"><p class="tile-label">Sekunder / primer</p><p class="tile-value">${s.sek} / ${s.pri}</p></div>
        <div class="tile"><p class="tile-label">Tertriangulasi</p><p class="tile-value">${s.tri}</p></div>
        <div class="tile"><p class="tile-label">Keyakinan tinggi</p><p class="tile-value">${s.tinggi}</p></div>
      </div>
      <div class="summary-grid">${objekTable(s)}${sektorTable(s)}</div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>Temuan</h2>
        <p>Klik judul kartu untuk membuka/menutup. Data yang sudah dimasukkan tetap tersimpan.</p></div></div>
      ${lokasiList()}${itemsWrap('data', body)}
    </section>
    ${stepActions(2)}`;
}

function pin(p) {
  const angka = v => (v === '' || v == null || !Number.isFinite(Number(v)) ? null : Math.max(0, Number(v)));
  const sedang = angka(p.pinSedang), berat = angka(p.pinBerat), terjangkau = angka(p.terjangkau);
  const butuh = sedang == null && berat == null ? null : (sedang || 0) + (berat || 0);
  // Terjangkau yang kosong berarti belum diketahui, bukan nol.
  return { sedang, berat, terjangkau, butuh,
    belum: butuh == null || terjangkau == null ? null : Math.max(0, butuh - terjangkau) };
}

function pinText(p) {
  const n = pin(p);
  if (n.butuh == null) return '';
  const rinci = [n.sedang != null ? `sedang ${numFmt(n.sedang)}` : '', n.berat != null ? `berat ${numFmt(n.berat)}` : '']
    .filter(Boolean).join(', ');
  return `${numFmt(n.butuh)} orang membutuhkan bantuan (${rinci}); ` + (n.belum == null ? 'jumlah terjangkau belum diketahui' :
    `${numFmt(n.terjangkau)} terjangkau, ${numFmt(n.belum)} belum terjangkau`);
}

function pinHtml(p) {
  const n = pin(p);
  return esc(pinText(p) || 'Isi jumlah orang untuk melihat kesenjangan.') +
    (n.butuh != null && n.terjangkau > n.butuh ? '. Periksa lagi: yang terjangkau melebihi yang membutuhkan.' : '');
}

/* Kebutuhan terparah yang berada di bawah kebutuhan dengan skor lebih rendah; skor kosong dilewati. */
function urutanTerbalik(prioritas) {
  let hasil = null;
  prioritas.forEach((p, bawah) => {
    const atas = prioritas.findIndex((q, i) => i < bawah && q.skor && Number(q.skor) < Number(p.skor));
    if (atas >= 0 && (!hasil || Number(p.skor) > Number(prioritas[hasil.bawah].skor))) hasil = { atas, bawah };
  });
  return hasil;
}

function urutanHtml() {
  const u = urutanTerbalik(state.prioritas);
  if (!u) return '';
  const sebut = i => `No. ${i + 1} "${esc(state.prioritas[i].kebutuhan || '(belum diisi)')}" (${esc(state.prioritas[i].skor)}/5)`;
  return `<p class="note note-bad"><strong>Periksa urutan.</strong> ${sebut(u.bawah)} lebih parah daripada ${sebut(u.atas)}. ` +
    'Nomor urut menentukan usulan dan pesan kunci. Ubah dengan tombol Naik atau Turun, atau biarkan bila memang disengaja.</p>';
}

function geserKebutuhan(id, arah) {
  const arr = state.prioritas;
  const i = arr.findIndex(p => p.id === id);
  if (i < 0 || !arr[i + arah]) return;
  [arr[i], arr[i + arah]] = [arr[i + arah], arr[i]];
  saveState();
  renderStep();
  const kartu = app.querySelector(`details.item[data-id="${id}"]`);
  (kartu.querySelector(`[data-geser="${arah}"]:not(:disabled)`) || kartu.querySelector('[data-geser]:not(:disabled)')).focus({ preventScroll: true });
  kartu.scrollIntoView({ behavior: 'auto', block: 'nearest' });
}

/* ---------------------------------------------------------------- kalkulator PIN */

/* Kategori mengikuti lembar interpretasi IFRC: tidak membutuhkan, kebutuhan sedang, dan kebutuhan berat. */
function hitungPin(k) {
  const isi = v => String(v ?? '').trim() !== '';
  const kk = k.satuan === 'KK';
  if (![k.terdampak, k.persenBerat, k.persenSedang, ...(kk ? [k.jiwaKK] : [])].every(isi)) return null;
  const berat = Number(k.persenBerat), sedang = Number(k.persenSedang);
  const semua = [k.terdampak, berat, sedang, k.terjangkau || 0, kk ? k.jiwaKK : 1].map(Number);
  if (semua.some(n => !Number.isFinite(n) || n < 0) || semua[4] === 0) return { salah: 'Periksa angka: tidak boleh kurang dari 0, dan jiwa per KK harus lebih dari 0.' };
  if (berat + sedang > 100 + 1e-9) return { salah: `Kebutuhan berat dan sedang berjumlah ${+(berat + sedang).toFixed(2)}%. Jumlahnya paling banyak 100%.` };
  const orang = Math.round(semua[0] * semua[4]);
  const pinBerat = Math.round(orang * berat / 100);
  const pinSedang = Math.min(Math.round(orang * sedang / 100), orang - pinBerat);
  return { orang, pinBerat, pinSedang, tidak: orang - pinBerat - pinSedang, terjangkau: k.terjangkau };
}

function hasilPinHtml() {
  const h = hitungPin(state.kalkulator);
  if (!h) return '<p class="hint">Isi jumlah terdampak dan kedua persentase untuk melihat hasil. Tulis 0 bila memang tidak ada.</p>';
  if (h.salah) return `<p class="salah">${esc(h.salah)}</p>`;
  const n = pin(h);
  const kotak = (label, nilai) => `<div class="tile"><p class="tile-label">${label}</p><p class="tile-value">${nilai}</p></div>`;
  return `<div class="tiles">${kotak('Membutuhkan bantuan (PIN)', numFmt(n.butuh))}${kotak('Kebutuhan berat', numFmt(n.berat))}${
    kotak('Kebutuhan sedang', numFmt(n.sedang))}${kotak('Belum terjangkau', n.belum == null ? 'Belum diketahui' : numFmt(n.belum))}</div>
    <p>${pinHtml(h)}</p>
    <p class="hint">Dari ${numFmt(h.orang)} orang terdampak, ${numFmt(h.tidak)} tidak membutuhkan bantuan ini.</p>`;
}

function renderKalkulator() {
  const k = state.kalkulator;
  return `<header class="page-head"><p class="eyebrow">Alat bantu</p><h1 tabindex="-1">Kalkulator PIN</h1>
      <p class="page-lead">Perkirakan jumlah orang yang membutuhkan bantuan (people in need) dari jumlah terdampak dan hasil kajian Anda.</p></header>
    <section class="panel">
      <h2>Data hitungan</h2>
      <p class="hint">Hitung satu sektor di satu wilayah setiap kali. Jangan jumlahkan hasil antar-sektor: orang yang sama bisa punya beberapa kebutuhan.</p>
      <div class="grid grid-2">
        ${field({ label: 'Jumlah terdampak', path: 'kalkulator.terdampak', type: 'number' })}
        ${field({ label: 'Satuan', path: 'kalkulator.satuan', type: 'select', options: ['Orang', 'KK'], blank: false, rerender: true })}
        ${k.satuan === 'KK' ? field({ label: 'Rata-rata jiwa per KK', path: 'kalkulator.jiwaKK', type: 'number', desimal: true, full: true }) : ''}
        ${field({ label: 'Kebutuhan berat (%)', path: 'kalkulator.persenBerat', type: 'number', desimal: true,
          help: 'Belum terpenuhi dan mengancam nyawa. Misalnya 18 dari 50 keluarga yang dikaji = 36%.' })}
        ${field({ label: 'Kebutuhan sedang (%)', path: 'kalkulator.persenSedang', type: 'number', desimal: true,
          help: 'Belum terpenuhi, tidak mengancam nyawa.' })}
        ${field({ label: 'Sudah terjangkau (orang)', path: 'kalkulator.terjangkau', type: 'number', full: true,
          help: 'Sudah menerima bantuan; kosongkan bila belum diketahui.' })}
      </div>
    </section>
    <section class="panel">
      <h2>Hasil</h2>
      <div id="hasilPin" aria-live="polite">${hasilPinHtml()}</div>
      <p class="hint">Hasilnya perkiraan. Persentase dari sampel kecil atau lokasi yang tidak mewakili bisa jauh dari keadaan sebenarnya; catat sumbernya di Bukti.</p>
    </section>
    <section class="panel" data-print-hide="1">
      <h2>Pakai di langkah Analisis</h2>
      <div class="grid">${field({ label: 'Simpan ke', path: 'kalkulator.target', type: 'select', blank: false,
        options: [{ value: '', label: 'Kebutuhan prioritas baru' }, ...state.prioritas.map((p, i) => ({ value: p.id,
          label: `${i + 1}. ${p.kebutuhan || '(belum diisi)'}${p.wilayah ? ', ' + p.wilayah : ''}` }))] })}</div>
      <div class="step-actions"><button type="button" class="btn btn-primary" id="pakaiPin" data-action="pakai-pin">Pakai angka ini</button></div>
    </section>`;
}

function pakaiPin() {
  const h = hitungPin(state.kalkulator);
  if (!h || h.salah) return;
  const lama = state.prioritas.find(p => p.id === state.kalkulator.target);
  const simpan = () => {
    if (!lama) addItem('prioritas');
    const p = lama || state.prioritas[state.prioritas.length - 1];
    Object.assign(p, { pinBerat: String(h.pinBerat), pinSedang: String(h.pinSedang), terjangkau: h.terjangkau });
    openCards.prioritas.add(p.id);
    goStep(3);
    app.querySelector(`details.item[data-id="${p.id}"]`).scrollIntoView({ behavior: 'auto', block: 'start' });
    toast('Angka PIN tersimpan di kebutuhan prioritas.');
  };
  if (lama && [lama.pinBerat, lama.pinSedang, lama.terjangkau].some(v => String(v ?? '') !== '')) {
    konfirmasi('Ganti angka PIN?', `Angka lama pada "${lama.kebutuhan || 'kebutuhan ini'}" akan diganti dengan hasil hitungan ini.`, 'Ganti angka', simpan);
  } else simpan();
}

/* ---------------------------------------------------------------- impact tracker */

/* Angka per wilayah dan ukuran. Laporan yang mengutip pihak lain dihitung sebagai sumber yang dikutip, bukan sumber baru. */
function ringkasDampak(laporan, ukuran, urutanJenis) {
  const rapi = v => String(v || '').trim().replace(/\s+/g, ' ').toLowerCase();
  const isi = v => String(v ?? '').trim() !== '' && Number(v) >= 0;
  const tingkat = l => (urutanJenis.indexOf(l.jenis) + 1) || urutanJenis.length + 1;
  const wilayah = new Map();
  laporan.filter(l => rapi(l.wilayah) && rapi(l.sumber) && l.status !== 'Dibantah').forEach(l => {
    const w = rapi(l.wilayah);
    if (!wilayah.has(w)) wilayah.set(w, []);
    wilayah.get(w).push(l);
  });
  const hasil = [];
  wilayah.forEach(daftar => ukuran.forEach(([key, label]) => {
    const asal = new Map();
    daftar.filter(l => isi(l[key])).forEach(l => {
      const a = rapi(l.kutip) || rapi(l.sumber);
      if (!asal.has(a)) asal.set(a, []);
      asal.get(a).push(l);
    });
    if (!asal.size) return;
    const sumber = [...asal.values()].map(seri => {
      seri.sort((a, b) => String(b.waktu || '').localeCompare(String(a.waktu || '')) || !!rapi(a.kutip) - !!rapi(b.kutip));
      const lama = seri.find(l => String(l.waktu || '') < String(seri[0].waktu || ''));
      return { laporan: seri[0], angka: Number(seri[0][key]), tingkat: Math.min(...seri.map(tingkat)),
        ubah: lama && lama.waktu ? Number(seri[0][key]) - Number(lama[key]) : null };
    }).sort((a, b) => a.tingkat - b.tingkat || String(b.laporan.waktu || '').localeCompare(String(a.laporan.waktu || '')));
    hasil.push({ wilayah: daftar[0].wilayah.trim(), key, label, acuan: sumber[0], lain: sumber.slice(1),
      beda: sumber.some(s => s.angka !== sumber[0].angka) });
  }));
  return hasil;
}

function waktuTeks(v) {
  const d = new Date(v);
  return !v || Number.isNaN(d.getTime()) ? 'waktu belum diisi' :
    d.toLocaleString('id-ID', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

function tanggalTeks(v) {
  return v ? new Date(v + 'T00:00').toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short' }) : '';
}

function sumberTeks(l) {
  return `${l.sumber}${String(l.kutip || '').trim() ? ` (mengutip ${l.kutip})` : ''}, ${waktuTeks(l.waktu)}`;
}

function dampakHtml() {
  const baris = ringkasDampak(state.laporanDampak, UKURAN_DAMPAK.flatMap(u => u[1]), JENIS_SUMBER);
  if (!baris.length) return '<p class="hint">Angka muncul di sini setelah laporan memuat wilayah, nama sumber, dan minimal satu angka.</p>';
  const beda = baris.filter(b => b.beda).length;
  const lepas = belumTerhitung(state.laporanDampak.filter(l => l.status !== 'Dibantah' && !(String(l.wilayah || '').trim() && String(l.sumber || '').trim())).length, 'laporan');
  const ubah = n => (n == null ? '-' : n === 0 ? 'Tetap' : `${n > 0 ? '+' : '−'}${numFmt(Math.abs(n))}`);
  return (beda ? `<p class="note note-bad"><strong>${beda} angka berbeda antar-sumber.</strong> Cek waktu data, batas wilayah, dan definisinya sebelum memilih angka yang dipakai.</p>` : '') +
    `<div class="table-wrap" tabindex="0" role="region" aria-label="Ringkasan angka dampak"><table class="summary">
    <thead><tr><th>Wilayah</th><th>Dampak</th><th class="num">Angka acuan</th><th class="num">Perubahan</th><th>Sumber acuan</th><th>Sumber lain</th></tr></thead>
    <tbody>${baris.map(b => `<tr><td>${esc(b.wilayah)}</td><td>${esc(b.label)}</td><td class="num">${numFmt(b.acuan.angka)}</td>` +
      `<td class="num">${ubah(b.acuan.ubah)}</td><td>${esc(sumberTeks(b.acuan.laporan))}</td><td>${b.beda ? badge('Berbeda', 'tinggi') + ' ' : ''}${
        b.lain.map(s => `<strong>${numFmt(s.angka)}</strong>: ${esc(sumberTeks(s.laporan))}`).join('<br>') || '-'}</td></tr>`).join('')}</tbody></table></div>` + lepas;
}

function dampakLengkap(l) {
  return ['waktu', 'wilayah', 'jenis', 'sumber', 'status'].every(k => String(l[k] || '').trim());
}

function renderTracker() {
  const body = state.laporanDampak.map((l, i) => {
    const p = `laporanDampak.${i}.`;
    const terkirim = l.dataId && state.data.some(d => d.id === l.dataId);
    const summary = esc(l.sumber || 'Sumber belum diisi') + ': ' + esc(l.wilayah || 'wilayah belum diisi') +
      (l.status ? ' ' + badge(l.status, { Terkonfirmasi: 'rendah', Dibantah: 'tinggi' }[l.status] || 'sec') : '');
    const inner = `<div class="grid grid-3">
      ${field({ label: 'Waktu data', path: p + 'waktu', type: 'datetime-local', req: true, help: 'Waktu angka ini berlaku, bukan waktu Anda mengetik.' })}
      ${field({ label: 'Wilayah', path: p + 'wilayah', req: true, list: 'lokasiList' })}
      ${field({ label: 'Status verifikasi', path: p + 'status', type: 'select', options: STATUS_VERIFIKASI, req: true, rerender: true })}
      ${field({ label: 'Jenis sumber', path: p + 'jenis', type: 'select', options: JENIS_SUMBER, req: true })}
      ${field({ label: 'Nama sumber', path: p + 'sumber', req: true, list: 'sumberList', help: 'Tulis sama persis untuk sumber yang sama.' })}
      ${field({ label: 'Mengutip dari', path: p + 'kutip', list: 'sumberList', help: 'Isi bila angkanya berasal dari pihak lain.' })}
      ${field({ label: 'Tautan atau nomor dokumen', path: p + 'tautan', full: true })}
    </div>
    <p class="hint">Kosongkan angka yang tidak disebutkan. Tulis 0 hanya bila sumber menyatakan tidak ada.</p>
    ${UKURAN_DAMPAK.map(([judul, isi]) => `<h3>${judul}</h3><div class="grid grid-dampak">${
      isi.map(([key, label]) => field({ label, path: p + key, type: 'number' })).join('')}</div>`).join('')}
    <h3>Keterangan</h3>
    <div class="grid grid-2">
      ${field({ label: 'Akses dan layanan', path: p + 'akses', type: 'textarea', help: 'Jalan, listrik, air, komunikasi.' })}
      ${field({ label: 'Respons yang berjalan', path: p + 'respons', type: 'textarea', help: 'Siapa melakukan apa.' })}
      ${field({ label: 'Catatan', path: p + 'catatan', type: 'textarea', full: true, help: 'Jangan tulis nama korban atau nomor telepon.' })}
    </div>`;
    return itemShell('laporanDampak', l, i, summary, esc(l.waktu ? waktuTeks(l.waktu) : ''), inner,
      `<button type="button" class="btn btn-ghost btn-sm" data-kirim="${esc(l.id)}"${terkirim || l.status === 'Dibantah' ? ' disabled' : ''}>${
        terkirim ? 'Sudah ada di Data' : 'Kirim ke langkah Data'}</button>`);
  });
  const sumber = [...new Set(state.laporanDampak.flatMap(l => [l.sumber, l.kutip]).map(v => String(v || '').trim()).filter(Boolean))];
  return `<header class="page-head"><p class="eyebrow">Alat bantu</p><h1 tabindex="-1">Impact tracker</h1>
      <p class="page-lead">Catat angka dampak dari pemerintah, organisasi, dan media, lalu bandingkan sebelum dipakai di asesmen.</p></header>
    <section class="panel">
      <h2>Angka per wilayah</h2>
      <p class="hint">Acuan dipilih menurut jenis sumber: pemerintah, PMI/IFRC, organisasi lain, media, lalu media sosial. Laporan yang dibantah tidak dihitung. Angka tidak dijumlahkan antar-sumber atau antar-wilayah.</p>
      <div id="dampakRingkas">${dampakHtml()}</div>
    </section>
    <section class="panel">
      <div class="panel-head"><div><h2>Laporan masuk</h2><p>Satu kartu = satu laporan dari satu sumber untuk satu wilayah. Buat kartu baru untuk setiap pembaruan.</p></div>
        <button type="button" class="btn btn-primary" data-add="laporanDampak">+ Tambah laporan</button></div>
      ${lokasiList()}<datalist id="sumberList">${sumber.map(n => `<option value="${esc(n)}"></option>`).join('')}</datalist>
      ${itemsWrap('laporanDampak', body)}
    </section>`;
}

function kirimDampak(id) {
  const l = state.laporanDampak.find(x => x.id === id);
  if (!l) return;
  const angka = UKURAN_DAMPAK.flatMap(u => u[1]).filter(([k]) => String(l[k] ?? '').trim() !== '')
    .map(([k, label]) => `${label} ${numFmt(Number(l[k]))}`).join('; ');
  if (!dampakLengkap(l)) { toast('Lengkapi dulu kolom bertanda * di laporan ini.', false); return; }
  if (!angka && !String(l.akses || '').trim()) { toast('Isi minimal satu angka atau keterangan akses dulu.', false); return; }
  // Tabel 2 IFRC: jumlah orang dan kendala akses = Crisis Profile; kerusakan = Crisis Impacts.
  const rusak = UKURAN_DAMPAK.slice(2).flatMap(u => u[1]).some(([k]) => Number(l[k]) > 0);
  l.dataId = uid();
  state.data.push({ id: l.dataId, tanggal: l.waktu.slice(0, 10), jenis: 'Sekunder', sumber: l.sumber, lokasi: l.wilayah,
    sektor: 'Umum / Lintas sektor', objek: rusak ? 'Crisis Impacts' : 'Crisis Profile', temuan: [angka, l.akses].filter(Boolean).join('. '), angka, jumlahSumber: '1',
    bukti: [l.kutip && `Mengutip ${l.kutip}`, l.tautan, `Status: ${l.status}`].filter(Boolean).join('; '), keyakinan: '',
    catatan: [l.respons && `Respons berjalan: ${l.respons}`, l.catatan].filter(Boolean).join('. ') });
  openCards.data.add(l.dataId);
  saveState();
  renderStep();
  toast('Temuan ditambahkan di langkah Data. Isi keyakinannya di sana.');
}

/* ---------------------------------------------------------------- alat bantu lapangan */

function kepalaAlat(judul, lead) {
  return `<header class="page-head"><p class="eyebrow">Alat bantu</p><h1 tabindex="-1">${judul}</h1>
      <p class="page-lead">${lead}</p></header>`;
}

function tabel(label, kepala, baris) {
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="${label}"><table class="summary">
    <thead><tr>${kepala.map(k => `<th${k[0] === '#' ? ' class="num"' : ''}>${k.replace('#', '')}</th>`).join('')}</tr></thead>
    <tbody>${baris.map(b => `<tr>${b.map((sel, i) => `<td${kepala[i][0] === '#' ? ' class="num"' : ''}>${sel}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}

function belumTerhitung(n, apa) {
  return n ? `<p class="hint">${n} ${apa} belum masuk tabel karena kolom bertanda * belum lengkap.</p>` : '';
}

function orgList() {
  const nama = [...state.respons, ...state.asesmenLain].map(x => String(x.organisasi || '').trim()).filter(Boolean);
  return `<datalist id="orgList">${[...new Set(nama)].map(n => `<option value="${esc(n)}"></option>`).join('')}</datalist>`;
}

/* Peta respons: satu sel = satu sektor di satu wilayah. Orang ditulis sebagai rentang karena penerima bisa sama. */
function petaRespons(respons, prioritas) {
  const rapi = v => String(v || '').trim().replace(/\s+/g, ' ');
  const wilayah = new Map(), sel = {};
  const ambil = (sektor, lokasi) => {
    const nama = rapi(lokasi), k = nama.toLowerCase();
    if (!sektor || !nama) return null;
    if (!wilayah.has(k)) wilayah.set(k, nama);
    return sel[sektor + '|' + k] ||= { org: [], angka: [], tanpaAngka: 0, rencana: 0, butuh: false, min: null, maks: null };
  };
  prioritas.forEach(p => { const c = ambil(p.sektor, p.wilayah); if (c) c.butuh = true; });
  respons.forEach(r => {
    const org = rapi(r.organisasi).toLowerCase();
    const c = org && r.status ? ambil(r.sektor, r.wilayah) : null;
    if (!c) return;
    if (r.status === 'Direncanakan') { c.rencana++; return; }
    if (!c.org.includes(org)) c.org.push(org);
    if (String(r.orang ?? '').trim() !== '' && Number(r.orang) >= 0) c.angka.push(Number(r.orang));
    else c.tanpaAngka++;
  });
  Object.values(sel).forEach(c => {
    if (!c.angka.length) return;
    c.min = Math.max(...c.angka);
    c.maks = c.angka.reduce((a, b) => a + b, 0);
  });
  return { wilayah: [...wilayah], sel };
}

function rentangTeks(c) {
  if (c.min == null) return 'jumlah belum diketahui';
  return `${numFmt(c.min)}${c.maks > c.min ? `-${numFmt(c.maks)}` : ''} orang${c.tanpaAngka ? ', sebagian tanpa angka' : ''}`;
}

function petaHtml() {
  const m = petaRespons(state.respons, state.prioritas);
  const lepas = belumTerhitung(state.respons.filter(r => !['organisasi', 'sektor', 'wilayah', 'status'].every(k => String(r[k] || '').trim())).length, 'kegiatan');
  if (!m.wilayah.length) return kotakKosong('Peta belum terisi', 'Isi kebutuhan prioritas di langkah Analisis atau tambahkan kegiatan di bawah.') + lepas;
  const isi = c => {
    if (!c) return '<td class="is-empty">-</td>';
    if (c.org.length) return `<td>${c.org.length} organisasi<br>${rentangTeks(c)}</td>`;
    const teks = c.rencana ? 'Baru rencana' : 'Belum tercatat';
    return c.butuh ? `<td class="celah">${teks}</td>` : `<td>${teks}</td>`;
  };
  const sektor = SEKTOR.filter(s => m.wilayah.some(([k]) => m.sel[s + '|' + k]));
  const butuh = state.prioritas.filter(p => p.sektor && String(p.wilayah || '').trim()).map(p => {
    const c = m.sel[p.sektor + '|' + p.wilayah.trim().replace(/\s+/g, ' ').toLowerCase()];
    const n = pin(p);
    const beda = c.org.length ? n.terjangkau != null && c.min != null && !c.tanpaAngka && (n.terjangkau < c.min || n.terjangkau > c.maks) : n.terjangkau > 0;
    return [esc(p.kebutuhan || '(belum diisi)'), esc(p.wilayah), n.butuh == null ? '-' : numFmt(n.butuh), n.terjangkau == null ? '-' : numFmt(n.terjangkau),
      c.org.length ? rentangTeks(c) : badge(c.rencana ? 'Baru rencana' : 'Belum tercatat', 'tinggi'), beda ? badge('Angka berbeda', 'tinggi') : '-'];
  });
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Peta respons"><table class="heat">
    <thead><tr><th scope="col">Sektor</th>${m.wilayah.map(([, n]) => `<th scope="col">${esc(n)}</th>`).join('')}</tr></thead>
    <tbody>${sektor.map(s => `<tr><th scope="row">${esc(s)}</th>${m.wilayah.map(([k]) => isi(m.sel[s + '|' + k])).join('')}</tr>`).join('')}</tbody></table></div>` +
    (butuh.length ? `<h3>Dibandingkan dengan kebutuhan prioritas</h3>${tabel('Kebutuhan dan respons',
      ['Kebutuhan', 'Wilayah', '#PIN', '#Terjangkau di Analisis', 'Tercatat di peta', 'Periksa'], butuh)}` : '') + lepas;
}

function renderRespons() {
  const body = state.respons.map((r, i) => {
    const p = `respons.${i}.`;
    return itemShell('respons', r, i, esc(r.organisasi || 'Organisasi belum diisi') + ': ' + esc(r.kegiatan || 'kegiatan belum diisi') +
      (r.status ? ' ' + badge(r.status, r.status === 'Direncanakan' ? 'sec' : 'rendah') : ''), esc(r.wilayah), `<div class="grid grid-3">
      ${field({ label: 'Organisasi', path: p + 'organisasi', req: true, list: 'orgList' })}
      ${field({ label: 'Sektor', path: p + 'sektor', type: 'select', options: SEKTOR, req: true })}
      ${field({ label: 'Wilayah', path: p + 'wilayah', req: true, list: 'lokasiList' })}
      ${field({ label: 'Kegiatan', path: p + 'kegiatan' })}
      ${field({ label: 'Status', path: p + 'status', type: 'select', options: STATUS_KEGIATAN, req: true, rerender: true })}
      ${field({ label: 'Orang terjangkau', path: p + 'orang', type: 'number', help: 'Kosongkan bila belum diketahui.' })}
      ${field({ label: 'Tanggal data', path: p + 'tanggal', type: 'date' })}
      ${field({ label: 'Sumber', path: p + 'sumber' })}
      ${field({ label: 'Catatan', path: p + 'catatan', type: 'textarea', full: true })}</div>`);
  });
  return kepalaAlat('Peta respons', 'Catat siapa melakukan apa dan di mana, lalu lihat kebutuhan yang belum tercatat mendapat bantuan.') + `
    <section class="panel"><h2>Siapa membantu di mana</h2>
      <p class="hint">"Belum tercatat" berarti belum ada di catatan Anda, bukan pasti belum dibantu. Jumlah orang ditulis sebagai rentang karena satu orang bisa dibantu beberapa organisasi.</p>
      <div id="petaRingkas">${petaHtml()}</div></section>
    <section class="panel"><div class="panel-head"><div><h2>Kegiatan</h2><p>Satu kartu = satu kegiatan satu organisasi di satu wilayah.</p></div>
      <button type="button" class="btn btn-primary" data-add="respons">+ Tambah kegiatan</button></div>
      ${lokasiList()}${orgList()}${itemsWrap('respons', body)}</section>`;
}

/* Kalkulator bantuan. Dasar: hari = per orang per hari, bulan = gram per orang per bulan, per = orang per unit. */
function hitungBantuan(b, barang) {
  const angka = v => (String(v ?? '').trim() === '' ? null : Number(v));
  const orang = angka(b.orang), jiwa = angka(b.jiwaKK), hari = angka(b.hari);
  if (orang == null) return null;
  if ([orang, jiwa, hari].some(n => n != null && !(n >= 0)) || jiwa === 0) return { salah: 'Jumlah orang dan hari tidak boleh kurang dari 0, dan jiwa per KK harus lebih dari 0.' };
  const baris = [];
  for (const x of barang) {
    const std = angka(b.standar[x.key]), harga = angka(b.harga[x.key]);
    if (std == null) continue;
    if (!(std >= 0) || (x.dasar === 'per' && std === 0) || (harga != null && !(harga >= 0))) return { salah: `Periksa standar atau harga ${x.label.toLowerCase()}.` };
    const kurang = x.dasar === 'kk' && jiwa == null ? 'Isi jiwa per KK' : ['hari', 'bulan'].includes(x.dasar) && hari == null ? 'Isi lama bantuan' : '';
    const mentah = { orang: orang * std, hari: orang * std * hari, bulan: orang * std * hari / 30000, kk: Math.ceil(orang / jiwa - 1e-9) * std, per: orang / std }[x.dasar];
    const jumlah = kurang ? null : Math.ceil(mentah - 1e-9);
    baris.push({ ...x, jumlah, kurang, biaya: jumlah == null || harga == null ? null : jumlah * harga });
  }
  return { baris, total: baris.reduce((a, x) => a + (x.biaya || 0), 0), tanpaHarga: baris.filter(x => x.biaya == null).length };
}

function bantuanHtml() {
  const h = hitungBantuan(state.bantuan, BARANG);
  if (!h) return '<p class="hint">Isi jumlah orang untuk melihat hasil.</p>';
  if (h.salah) return `<p class="salah">${esc(h.salah)}</p>`;
  if (!h.baris.length) return '<p class="hint">Isi minimal satu standar.</p>';
  return tabel('Kebutuhan barang', ['Barang', '#Jumlah', 'Satuan', '#Biaya'], h.baris.map(x =>
    [esc(x.label), x.jumlah == null ? x.kurang : numFmt(x.jumlah), x.satuan, x.biaya == null ? '-' : fmtRp(x.biaya)])) +
    `<p><strong>Perkiraan biaya: ${fmtRp(h.total)}</strong>${h.tanpaHarga ? `, belum termasuk ${h.tanpaHarga} barang tanpa harga` : ''}</p>`;
}

function renderBantuan() {
  return kepalaAlat('Kalkulator bantuan', 'Ubah jumlah orang yang membutuhkan menjadi perkiraan barang dan biaya.') + `
    <section class="panel"><h2>Penerima</h2><div class="grid grid-3">
      ${field({ label: 'Jumlah orang', path: 'bantuan.orang', type: 'number' })}
      ${field({ label: 'Rata-rata jiwa per KK', path: 'bantuan.jiwaKK', type: 'number', desimal: true })}
      ${field({ label: 'Lama bantuan (hari)', path: 'bantuan.hari', type: 'number' })}</div>
      ${state.prioritas.length ? `<div data-print-hide="1"><div class="grid field-atas">${field({ label: 'Ambil jumlah orang dari kebutuhan prioritas', path: 'bantuan.target', type: 'select',
        options: state.prioritas.map((p, i) => ({ value: p.id, label: `${i + 1}. ${p.kebutuhan || '(belum diisi)'}` })) })}</div>
      <div class="step-actions"><button type="button" class="btn btn-ghost" data-action="ambil-pin">Ambil angka</button></div></div>` : ''}</section>
    <section class="panel"><h2>Hasil</h2><div id="bantuanHasil" aria-live="polite">${bantuanHtml()}</div>
      <p class="hint">Perkiraan kebutuhan kotor. Kurangi dengan stok dan bantuan pihak lain, lalu tambah cadangan untuk kerusakan atau kehilangan.</p></section>
    <section class="panel"><h2>Standar dan harga</h2>
      <p class="hint">Standar awal dari Sphere 2018; terpal dari isi Shelter Kit IFRC. Sesuaikan dengan kesepakatan klaster atau PMI. Kosongkan standar barang yang tidak diperlukan.</p>
      ${BARANG.map(x => `<h3>${x.label}</h3><div class="grid grid-2">
        ${field({ label: `Standar (${x.ukuran})`, path: `bantuan.standar.${x.key}`, type: 'number', desimal: true, help: x.help || '' })}
        ${field({ label: `Harga per ${x.satuan} (Rp)`, path: `bantuan.harga.${x.key}`, type: 'number' })}</div>`).join('')}</section>`;
}

function ambilPin() {
  const p = state.prioritas.find(x => x.id === state.bantuan.target);
  const n = p && pin(p);
  if (!n || n.butuh == null) { toast(p ? 'Kebutuhan ini belum punya angka PIN.' : 'Pilih kebutuhan dulu.', false); return; }
  state.bantuan.orang = String(n.belum ?? n.butuh);
  saveState();
  renderStep();
  toast(n.belum == null ? 'Memakai seluruh PIN karena jumlah terjangkau belum diketahui.' : 'Memakai jumlah orang yang belum terjangkau.');
}

/* Kalkulator sampel: rumus proporsi (p = 50%) dengan koreksi populasi terbatas. */
function hitungSampel(s) {
  if (['populasi', 'margin', 'desain', 'cadangan'].some(k => String(s[k] ?? '').trim() === '')) return null;
  const N = Number(s.populasi), e = Number(s.margin) / 100, desain = Number(s.desain), cadangan = Number(s.cadangan);
  if (!(N >= 1) || !(e > 0 && e < 1) || !(desain >= 1) || !(cadangan >= 0 && cadangan < 100)) return { salah: 'Periksa isian: populasi minimal 1, batas kesalahan 1-99%, efek desain minimal 1, dan cadangan 0 sampai kurang dari 100%.' };
  const z = s.kepercayaan === '90' ? 1.645 : 1.96;
  const n0 = z * z * 0.25 / (e * e);
  const minimum = Math.min(N, Math.ceil(n0 / (1 + (n0 - 1) / N) * desain - 1e-9));
  return { minimum, target: Math.min(N, Math.ceil(minimum / (1 - cadangan / 100) - 1e-9)) };
}

function sampelHtml() {
  const h = hitungSampel(state.sampel);
  if (!h) return '<p class="hint">Isi semua kolom untuk melihat hasil.</p>';
  if (h.salah) return `<p class="salah">${esc(h.salah)}</p>`;
  return `<div class="tiles"><div class="tile"><p class="tile-label">Minimal terdata</p><p class="tile-value">${numFmt(h.minimum)}</p></div>
    <div class="tile"><p class="tile-label">Target didatangi</p><p class="tile-value">${numFmt(h.target)}</p></div></div>
    <p>Datangi ${numFmt(h.target)} keluarga supaya minimal ${numFmt(h.minimum)} keluarga terdata lengkap.</p>`;
}

function renderSampel() {
  return kepalaAlat('Kalkulator sampel', 'Perkirakan berapa keluarga yang perlu didata dalam survei rumah tangga.') + `
    <section class="panel"><h2>Data hitungan</h2><div class="grid grid-2">
      ${field({ label: 'Jumlah keluarga di wilayah', path: 'sampel.populasi', type: 'number' })}
      ${field({ label: 'Tingkat kepercayaan', path: 'sampel.kepercayaan', type: 'select', blank: false, options: [{ value: '95', label: '95%' }, { value: '90', label: '90%' }] })}
      ${field({ label: 'Batas kesalahan (%)', path: 'sampel.margin', type: 'number', desimal: true, help: 'Makin kecil, makin banyak keluarga yang didata.' })}
      ${field({ label: 'Efek desain', path: 'sampel.desain', type: 'number', desimal: true, help: '1 untuk acak sederhana; sering dipakai 2 bila memilih desa atau klaster dulu.' })}
      ${field({ label: 'Cadangan tidak terdata (%)', path: 'sampel.cadangan', type: 'number', full: true, help: 'Untuk keluarga yang tidak ada di rumah atau menolak.' })}</div></section>
    <section class="panel"><h2>Hasil</h2><div id="sampelHasil" aria-live="polite">${sampelHtml()}</div>
      <p class="hint">Pada dua minggu pertama, lokasi biasanya dipilih menurut kebutuhan informasi dan akses, bukan secara acak (Modul 11). Pakai hitungan ini untuk survei lanjutan yang keluarganya dipilih acak. Untuk membandingkan beberapa wilayah, hitung tiap wilayah sendiri. KII dan FGD tidak memakai hitungan ini.</p></section>`;
}

function renderSphere() {
  const daftar = (isi, tag = 'ul') => `<${tag}>${isi.map(x => `<li>${x}</li>`).join('')}</${tag}>`;
  return kepalaAlat('Standar Sphere', 'Angka kunci, standar, dan tindakan kunci Sphere sebagai pembanding kondisi di lapangan.') + `
    <section class="panel panduan"><h2>Cara membaca angka</h2>
      ${daftar(['Angka ini batas terendah yang dapat diterima, bukan target akhir.', 'Periksa tiap kelompok, bukan hanya rata-rata: perempuan, anak, lansia, dan penyandang disabilitas bisa mengalami kondisi berbeda.',
        'Angka yang terpenuhi belum tentu berarti aman dan bermartabat. Tanyakan juga kepada warga.', 'Sesuaikan dengan konteks, fase, dan kesepakatan klaster atau PMI. Tidak semua tindakan kunci cocok di setiap tempat.'])}
      <div class="step-actions" data-print-hide="1"><button type="button" class="btn btn-primary" data-action="print">Cetak / simpan PDF</button></div></section>
    ${SPHERE.map(([judul, baris, standar], s) => `<section class="panel"><h2>${judul}</h2>
      ${tabel(judul, ['Ukuran', 'Angka', 'Keterangan', '#Hlm.'], baris.map(([ukuran, nilai, ...sisa]) => [ukuran, `<strong>${nilai}</strong>`, ...sisa]))}
      <h3>Standar dan tindakan kunci</h3>
      <div class="items">${standar.map(([nomor, nama, hlm, isi, aksi]) => `<details class="item" data-coll="sphere" data-id="${s}-${nomor}"${openCards.sphere.has(`${s}-${nomor}`) ? ' open' : ''}>
        <summary><span class="summary-text">${nomor} ${nama}</span><span class="summary-meta">Hlm. ${hlm}</span></summary>
        <div class="item-body panduan"><p><strong>Standar:</strong> ${isi}</p><h4>Tindakan kunci</h4>${daftar(aksi, 'ol')}</div></details>`).join('')}</div></section>`).join('')}
    <section class="panel panduan"><h2>Piagam dan prinsip</h2>
      <h3>Piagam Kemanusiaan: tiga hak (hlm. 29)</h3>
      ${daftar(['Hidup bermartabat', 'Menerima bantuan kemanusiaan', 'Perlindungan dan keamanan'])}
      <h3>Empat Prinsip Perlindungan</h3>
      ${daftar(['Tingkatkan keselamatan, martabat, dan hak warga, serta hindarkan dari bahaya lebih lanjut.', 'Pastikan bantuan dapat diakses tanpa memihak, sesuai kebutuhan, dan tanpa diskriminasi.',
        'Bantu pemulihan dari dampak fisik dan psikologis akibat kekerasan, paksaan, atau perampasan yang disengaja.', 'Bantu warga menuntut haknya.'], 'ol')}
      <h3>Sembilan komitmen Standar Kemanusiaan Inti (CHS)</h3>
      <p>Masyarakat terdampak:</p>
      ${daftar(['Menerima bantuan yang sesuai kebutuhan.', 'Mendapat bantuan pada waktu yang tepat.', 'Tidak dirugikan, dan menjadi lebih siap serta tangguh.',
        'Mengetahui haknya, mendapat informasi, dan ikut mengambil keputusan.', 'Memiliki mekanisme pengaduan yang aman dan responsif.', 'Menerima bantuan yang terkoordinasi dan saling melengkapi.',
        'Mendapat bantuan yang terus membaik karena organisasi belajar.', 'Dibantu staf dan relawan yang kompeten dan dikelola dengan baik.', 'Dibantu organisasi yang mengelola sumber daya secara efektif, efisien, dan etis.'], 'ol')}
      <p class="hint">Sumber: Sphere Handbook 2018, edisi bahasa Inggris. Terjemahan ringkas, bukan terjemahan resmi. Nomor halaman mengikuti buku cetak.</p></section>`;
}

function renderBekal() {
  return kepalaAlat('Bekal lapangan', 'Daftar periksa sebelum, saat, dan sesudah asesmen. Cetak, lalu centang di kertas.') + `
    <section class="panel" data-print-hide="1"><h2>Cara pakai</h2>
      <p>Cetak satu rangkap untuk tiap tim dan periksa bersama koordinator. Kode dalam kurung menunjukkan sumbernya. Bila aturan PMI terbaru berbeda, ikuti aturan itu.</p>
      <div class="step-actions"><button type="button" class="btn btn-primary" data-action="print">Cetak / simpan PDF</button></div></section>
    ${BEKAL.map(([tahap, bagian]) => `<section class="panel panduan"><h2>${tahap}</h2>
      ${bagian.map(([judul, butir]) => `<h3>${judul}</h3>
      <ul${['Jangan', 'Tunda atau hentikan kegiatan bila'].includes(judul) ? '' : ' class="periksa"'}>${butir.map(([teks, sumber]) => `<li>${teks} <span class="hint">(${sumber})</span></li>`).join('')}</ul>`).join('')}</section>`).join('')}
    <section class="panel"><h2>Tugas tiap peran</h2>${tabel('Tugas tiap peran', ['Peran', 'Tugas'], TUGAS_TIM)}</section>
    <section class="panel"><h2>Sumber</h2>${tabel('Sumber', ['Kode', 'Dokumen'], SUMBER_BEKAL)}
      <p class="hint">Ringkasan untuk pelatihan, bukan pengganti dokumen aslinya.</p></section>`;
}

function renderPanduan() {
  const { jenis, sektor } = state.panduan;
  const fgd = jenis === 'FGD';
  const daftar = isi => `<ul>${isi.map(x => `<li>${x}</li>`).join('')}</ul>`;
  const tanya = isi => `<ol class="tanya">${isi.map(x => `<li>${x}<span class="garis" aria-hidden="true"></span></li>`).join('')}</ol>`;
  return kepalaAlat('Panduan KII dan FGD', 'Pilih jenis dan sektor, lalu cetak untuk dibawa ke lapangan.') + `
    <section class="panel" data-print-hide="1"><h2>Pilih panduan</h2><div class="grid grid-2">
      ${field({ label: 'Jenis', path: 'panduan.jenis', type: 'select', blank: false, rerender: true,
        options: [{ value: 'KII', label: 'KII: wawancara informan kunci' }, { value: 'FGD', label: 'FGD: diskusi kelompok terarah' }] })}
      ${field({ label: 'Sektor', path: 'panduan.sektor', type: 'select', blank: false, rerender: true, options: SEKTOR.slice(0, -1) })}</div>
      <div class="step-actions"><button type="button" class="btn btn-primary" data-action="print">Cetak / simpan PDF</button></div></section>
    <section class="panel panduan"><h2>${fgd ? 'FGD' : 'KII'}: ${esc(sektor)}</h2>
      <h3>Catatan pertemuan</h3>
      ${tanya([ 'Tanggal dan lokasi', fgd ? 'Jumlah peserta: perempuan, laki-laki, kelompok usia' : 'Peran informan di masyarakat (tanpa nama)', fgd ? 'Pemandu dan pencatat' : 'Pewawancara' ])}
      <h3>Sebelum mulai</h3>
      ${daftar(['Perkenalkan diri dan jelaskan tujuan asesmen.', 'Jelaskan bahwa ikut serta tidak menjamin bantuan.', 'Minta izin untuk bertanya dan mencatat. Minta izin terpisah untuk merekam atau memotret.',
        'Sampaikan bahwa peserta boleh tidak menjawab atau berhenti kapan saja.', ...(fgd ? ['Batasi sekitar 10 orang; pisahkan kelompok perempuan dan laki-laki bila perlu.', 'Sepakati bahwa satu orang bicara bergantian dan tidak ada jawaban salah.'] : ['Pilih tempat yang aman dan nyaman bagi informan.'])])}
      <h3>Pertanyaan umum</h3>
      ${tanya(['Apa yang berubah di sini sejak bencana?', 'Masalah apa yang paling berat sekarang? Mengapa?', 'Siapa yang paling kesulitan, dan apa penyebabnya?',
        'Bagaimana warga mengatasinya sejauh ini?', 'Bantuan apa yang sudah datang? Siapa yang belum menerimanya?'])}
      ${PERTANYAAN[sektor] ? `<h3>Pertanyaan ${esc(sektor)}</h3>${tanya(PERTANYAAN[sektor])}` : ''}
      <h3>Penutup</h3>
      ${tanya([fgd ? 'Sepakati bersama: tiga masalah terbesar, diurutkan dari yang paling berat' : 'Dari semua tadi, tiga hal apa yang paling mendesak?', 'Bentuk bantuan apa yang paling sesuai, dan mengapa?', 'Siapa atau apa lagi yang perlu kami temui atau lihat?', 'Hasil pengamatan langsung tim'])}
      <h3>Yang harus dijaga</h3>
      ${daftar(['Jangan menulis nama atau nomor telepon peserta.', 'Jangan mengarahkan jawaban.', 'Jangan menanyakan pengalaman kekerasan pribadi. Bila ada laporan, rujuk secara rahasia ke petugas perlindungan.', 'Jangan menjanjikan bantuan.'])}
    </section>`;
}

function ringkasAsesmen(daftar) {
  const wilayah = new Map();
  daftar.forEach(a => {
    const nama = String(a.wilayah || '').trim().replace(/\s+/g, ' ');
    if (!nama || !a.status) return;
    const k = nama.toLowerCase();
    if (!wilayah.has(k)) wilayah.set(k, { nama, isi: [] });
    wilayah.get(k).isi.push(a);
  });
  return wilayah;
}

function asesmenHtml() {
  const w = [...ringkasAsesmen(state.asesmenLain).values()];
  if (!w.length) return '<p class="hint">Ringkasan muncul setelah asesmen memuat wilayah dan status.</p>';
  const isi = (x, status) => x.isi.filter(a => a.status === status).map(a => esc(`${a.organisasi || 'Organisasi belum diisi'}${a.sektor ? `, ${a.sektor}` : ''}${a.selesai ? ` (${tanggalTeks(a.selesai)})` : ''}`)).join('<br>') || '-';
  return tabel('Asesmen per wilayah', ['Wilayah', 'Selesai', 'Berjalan', 'Direncanakan'], w.map(x => [esc(x.nama), isi(x, 'Selesai'), isi(x, 'Berjalan'), isi(x, 'Direncanakan')]));
}

function renderAsesmenLain() {
  const body = state.asesmenLain.map((a, i) => {
    const p = `asesmenLain.${i}.`;
    return itemShell('asesmenLain', a, i, esc(a.judul || 'Judul belum diisi') + (a.status ? ' ' + badge(a.status, a.status === 'Selesai' ? 'rendah' : 'sec') : ''),
      esc(a.wilayah), `<div class="grid grid-3">
      ${field({ label: 'Judul asesmen', path: p + 'judul', req: true, full: true })}
      ${field({ label: 'Organisasi', path: p + 'organisasi', req: true, list: 'orgList' })}
      ${field({ label: 'Wilayah', path: p + 'wilayah', req: true, list: 'lokasiList' })}
      ${field({ label: 'Status', path: p + 'status', type: 'select', options: STATUS_KEGIATAN, req: true, rerender: true })}
      ${field({ label: 'Sektor', path: p + 'sektor', type: 'select', options: SEKTOR })}
      ${field({ label: 'Metode', path: p + 'metode', type: 'select', options: METODE })}
      ${field({ label: 'Hasil tersedia', path: p + 'akses', type: 'select', options: ['Publik', 'Atas permintaan', 'Tidak tersedia'] })}
      ${field({ label: 'Mulai', path: p + 'mulai', type: 'date' })}
      ${field({ label: 'Selesai', path: p + 'selesai', type: 'date' })}
      ${field({ label: 'Tautan laporan', path: p + 'tautan' })}
      ${field({ label: 'Temuan penting', path: p + 'catatan', type: 'textarea', full: true })}</div>`);
  });
  return kepalaAlat('Daftar asesmen lain', 'Catat siapa yang sudah mengkaji wilayah mana, supaya warga tidak ditanya berulang.') + `
    <section class="panel"><h2>Asesmen per wilayah</h2><div id="asesmenRingkas">${asesmenHtml()}</div></section>
    <section class="panel"><div class="panel-head"><div><h2>Asesmen tercatat</h2><p>Kolomnya diringkas dari templat Assessment Registry IFRC.</p></div>
      <button type="button" class="btn btn-primary" data-add="asesmenLain">+ Tambah asesmen</button></div>
      ${lokasiList()}${orgList()}${itemsWrap('asesmenLain', body)}</section>`;
}

/* Tim yang sama tidak bisa berada di dua kegiatan pada tanggal dan jam yang sama. */
function bentrokJadwal(jadwal) {
  const rapi = v => String(v || '').trim().replace(/\s+/g, ' ').toLowerCase();
  const kunci = j => (rapi(j.tim) && j.tanggal && j.jam ? `${rapi(j.tim)}|${j.tanggal}|${j.jam}` : '');
  return jadwal.map(j => !!kunci(j) && jadwal.filter(x => kunci(x) === kunci(j)).length > 1);
}

function jadwalHtml() {
  const bentrok = bentrokJadwal(state.jadwal);
  const dikaji = ringkasAsesmen(state.asesmenLain);
  const baris = state.jadwal.map((j, i) => ({ j, bentrok: bentrok[i] })).filter(({ j }) => j.tanggal && (j.tim || j.wilayah))
    .sort((a, b) => (a.j.tanggal + (a.j.jam || '')).localeCompare(b.j.tanggal + (b.j.jam || '')));
  if (!baris.length) return '<p class="hint">Jadwal muncul setelah kegiatan memuat tanggal dan tim atau wilayah.</p>';
  return tabel('Jadwal tim', ['Tanggal', 'Jam', 'Tim', 'Wilayah', 'Metode', 'Transportasi', 'Keamanan', 'Perlu dicek'], baris.map(({ j, bentrok: b }) => {
    const lain = dikaji.get(String(j.wilayah || '').trim().replace(/\s+/g, ' ').toLowerCase());
    const cek = [b && badge('Jadwal bentrok', 'tinggi'), j.izin !== 'Sudah' && badge('Izin belum ada', 'tinggi'),
      ...(lain ? lain.isi.filter(a => a.status !== 'Direncanakan').map(a => `Sudah dikaji ${esc(a.organisasi || 'pihak lain')}`) : [])].filter(Boolean);
    return [esc(tanggalTeks(j.tanggal)), esc(j.jam || '-'), esc(j.tim || '-'), esc(j.wilayah || '-'), esc(j.metode || '-'), esc(j.transportasi || '-'), esc(j.keamanan || '-'), cek.join('<br>') || '-'];
  })) + belumTerhitung(state.jadwal.length - baris.length, 'kunjungan');
}

function renderJadwal() {
  const body = state.jadwal.map((j, i) => {
    const p = `jadwal.${i}.`;
    return itemShell('jadwal', j, i, esc(j.tim || 'Tim belum diisi') + ': ' + esc(j.wilayah || 'wilayah belum diisi'), esc([tanggalTeks(j.tanggal), j.jam].filter(Boolean).join(', ')), `<div class="grid grid-3">
      ${field({ label: 'Tanggal', path: p + 'tanggal', type: 'date', req: true })}
      ${field({ label: 'Jam', path: p + 'jam', type: 'time' })}
      ${field({ label: 'Nama tim', path: p + 'tim', req: true, help: 'Nama tim saja, bukan nama lengkap anggota.' })}
      ${field({ label: 'Wilayah', path: p + 'wilayah', req: true, list: 'lokasiList' })}
      ${field({ label: 'Metode', path: p + 'metode', type: 'select', options: METODE })}
      ${field({ label: 'Izin setempat', path: p + 'izin', type: 'select', options: ['Belum', 'Sudah'] })}
      ${field({ label: 'Transportasi', path: p + 'transportasi' })}
      ${field({ label: 'Keamanan', path: p + 'keamanan', help: 'Risiko dan langkah pencegahannya.' })}
      ${field({ label: 'Catatan', path: p + 'catatan' })}</div>`);
  });
  return kepalaAlat('Jadwal tim lapangan', 'Atur siapa ke mana dan kapan, lalu cetak untuk tim.') + `
    <section class="panel"><h2>Jadwal</h2><div id="jadwalRingkas">${jadwalHtml()}</div>
      <div class="step-actions"><button type="button" class="btn btn-ghost" data-action="print">Cetak / simpan PDF</button></div></section>
    <section class="panel" data-print-hide="1"><div class="panel-head"><div><h2>Kegiatan tim</h2><p>Satu kartu = satu kunjungan satu tim.</p></div>
      <button type="button" class="btn btn-primary" data-add="jadwal">+ Tambah kunjungan</button></div>
      ${lokasiList()}${itemsWrap('jadwal', body)}</section>`;
}

function renderStep3() {
  const s = dataSummary();
  const body = state.prioritas.map((p, i) => {
    const summary = `${i + 1}. ` + esc(p.kebutuhan || '(kebutuhan prioritas belum diisi)') +
      (p.prioritas ? ' ' + badge(p.prioritas, p.prioritas.toLowerCase()) : '');
    const meta = esc(p.sektor || '');
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Sektor', path: `prioritas.${i}.sektor`, type: 'select', options: SEKTOR })}
      ${field({ label: 'Wilayah', path: `prioritas.${i}.wilayah`, list: 'lokasiList' })}
      ${field({ label: 'Kelompok sasaran', path: `prioritas.${i}.kelompok`, type: 'select', options: KELOMPOK })}
      ${field({ label: 'Prioritas', path: `prioritas.${i}.prioritas`, type: 'select', options: PRIORITAS })}
      ${field({ label: 'Skor keparahan (1-5)', path: `prioritas.${i}.skor`, type: 'select', options: SCORE,
        help: '1 = ringan, 5 = sangat berat.' })}
      ${field({ label: 'Kebutuhan prioritas', path: `prioritas.${i}.kebutuhan`, type: 'textarea', full: true })}
      ${field({ label: 'Bukti / temuan kunci', path: `prioritas.${i}.bukti`, type: 'textarea', full: true })}
    </div>
    <h3>Orang yang membutuhkan bantuan (PIN)</h3>
    <div class="grid grid-3">
      ${field({ label: 'Kebutuhan sedang (orang)', path: `prioritas.${i}.pinSedang`, type: 'number',
        help: 'Belum terpenuhi, tidak mengancam nyawa.' })}
      ${field({ label: 'Kebutuhan berat (orang)', path: `prioritas.${i}.pinBerat`, type: 'number',
        help: 'Belum terpenuhi dan mengancam nyawa.' })}
      ${field({ label: 'Sudah terjangkau (orang)', path: `prioritas.${i}.terjangkau`, type: 'number',
        help: 'Sudah menerima bantuan; kosongkan bila belum diketahui.' })}
    </div>
    <div class="score-bar" data-pin="${i}">${pinHtml(p)}</div>
    <p class="hint">Jangan jumlahkan angka antar-kartu: orang yang sama bisa punya beberapa kebutuhan.</p>`;
    const geser = (arah, teks, mati) => `<button type="button" class="btn btn-ghost btn-sm" data-geser="${arah}" data-id="${esc(p.id)}"${mati ? ' disabled' : ''}>${teks}</button>`;
    return itemShell('prioritas', p, i, summary, meta, inner,
      geser(-1, '↑ Naik', i === 0) + geser(1, '↓ Turun', i === state.prioritas.length - 1));
  });
  const asumsiBody = state.asumsi.map((a, i) => {
    const summary = esc(a.asumsi || '(asumsi kunci belum diisi)') +
      (a.status ? ' ' + badge(a.status === 'Tidak didukung' ? 'Tidak didukung' : a.status,
        a.status === 'Didukung' ? 'rendah' : a.status === 'Didukung dengan catatan' ? 'sedang' : 'tinggi') : '');
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Asumsi kunci / kesenjangan informasi', path: `asumsi.${i}.asumsi`, type: 'textarea', full: true })}
      ${field({ label: 'Dasar / bukti', path: `asumsi.${i}.dasar`, type: 'textarea' })}
      ${field({ label: 'Jika salah → dampak', path: `asumsi.${i}.dampak`, type: 'textarea' })}
      ${field({ label: 'Status asumsi', path: `asumsi.${i}.status`, type: 'select', options: STATUS_ASUMSI, full: true })}
    </div>`;
    return itemShell('asumsi', a, i, summary, '', inner);
  });
  return `<section class="panel">
      <h2>Ringkasan otomatis dari data</h2>
      <p class="hint">Angka di bawah dihitung dari langkah Data. Bila masih kosong, kembali ke langkah Data.</p>
      <div class="summary-grid">${objekTable(s)}${sektorTable(s)}</div>
    </section>
    <section class="panel">
      <h2>Matriks sektor dan wilayah</h2>
      <p class="hint">Angka = jumlah temuan. Warna dan skor = keparahan tertinggi dari Kebutuhan prioritas di bawah. "Kosong" berarti belum ada data, bukan berarti tidak ada kebutuhan.</p>
      <div id="matriks">${matriksHtml()}</div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>Kebutuhan prioritas</h2><p>Urutkan dari yang paling mendesak dengan tombol Naik dan Turun di dalam kartu. Tiga teratas masuk ke Ringkasan keputusan.</p></div>
        <button type="button" class="btn btn-primary" data-add="prioritas">+ Tambah kebutuhan prioritas</button>
      </div>
      <div id="urutan" role="status">${urutanHtml()}</div>
      ${lokasiList()}${itemsWrap('prioritas', body)}
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>Asumsi kunci &amp; kesenjangan informasi</h2><p>Hal yang dianggap benar tetapi perlu dicek; catat dampaknya bila keliru.</p></div>
        <button type="button" class="btn btn-secondary" data-add="asumsi">+ Tambah asumsi</button>
      </div>
      ${itemsWrap('asumsi', asumsiBody)}
    </section>
    ${stepActions(3)}`;
}

function factorScore(f) {
  const k = Number(f.kemungkinan), d = Number(f.dampak);
  if (!k || !d) return null;
  return k * d;
}

function renderStep4() {
  const factorBody = state.faktor.map((f, i) => {
    const summary = esc(f.faktor || '(faktor belum diisi)') +
      (f.tipe ? ' ' + badge(f.tipe, f.tipe === 'Risiko' ? 'tinggi' : 'rendah') : '');
    const meta = 'Skor ' + esc(factorScore(f) == null ? '-' : factorScore(f));
    const inner = `<div class="grid grid-3">
      ${field({ label: 'Faktor perubahan', path: `faktor.${i}.faktor`, full: true })}
      ${field({ label: 'Tipe', path: `faktor.${i}.tipe`, type: 'select', options: TIPE_FAKTOR })}
      ${field({ label: 'Kemungkinan (1-5)', path: `faktor.${i}.kemungkinan`, type: 'select', options: SCORE })}
      ${field({ label: 'Dampak (1-5)', path: `faktor.${i}.dampak`, type: 'select', options: SCORE })}
      ${field({ label: 'Catatan / sumber', path: `faktor.${i}.catatan`, full: true })}
    </div>
    <div class="score-bar"><span>Skor (Kemungkinan × Dampak):</span>
      <strong class="score-value" data-factor-score="${i}">${factorScore(f) == null ? '-' : factorScore(f)}</strong></div>`;
    return itemShell('faktor', f, i, summary, meta, inner);
  });
  const intiBody = state.asumsiInti.map((a, i) => {
    const summary = esc(a.asumsi || '(asumsi inti belum diisi)');
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Asumsi inti', path: `asumsiInti.${i}.asumsi`, type: 'textarea', full: true })}
      ${field({ label: 'Dasar / bukti', path: `asumsiInti.${i}.dasar`, type: 'textarea' })}
      ${field({ label: 'Jika salah → implikasi', path: `asumsiInti.${i}.implikasi`, type: 'textarea' })}
    </div>`;
    return itemShell('asumsiInti', a, i, summary, '', inner);
  });
  const skenarioBody = state.skenario.map((sk, i) => {
    const summary = esc(sk.skenario || '(skenario belum dipilih)') + ': ' + esc(sk.pemicu || 'pemicu belum diisi');
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Skenario', path: `skenario.${i}.skenario`, type: 'select', options: SKENARIO })}
      ${field({ label: 'Pemicu / indikator', path: `skenario.${i}.pemicu`, type: 'textarea' })}
      ${field({ label: 'Asumsi kunci', path: `skenario.${i}.asumsi`, type: 'textarea' })}
      ${field({ label: 'Dampak kemanusiaan', path: `skenario.${i}.dampak`, type: 'textarea' })}
      ${field({ label: 'Kebutuhan prioritas', path: `skenario.${i}.kebutuhan`, type: 'textarea' })}
      ${field({ label: 'Respons / antisipasi', path: `skenario.${i}.respons`, type: 'textarea' })}
    </div>`;
    return itemShell('skenario', sk, i, summary, esc(sk.skenario || ''), inner);
  });
  return `<section class="panel">
      <div class="panel-head">
        <div><h2>A. Faktor perubahan</h2><p>Apa yang bisa berubah dan seberapa besar pengaruhnya? Skor dihitung otomatis.</p></div>
        <button type="button" class="btn btn-primary" data-add="faktor">+ Tambah faktor</button>
      </div>
      ${itemsWrap('faktor', factorBody)}
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>B. Asumsi inti</h2><p>Bila asumsi ini salah, rencana perlu berubah. Catat implikasinya.</p></div>
        <button type="button" class="btn btn-secondary" data-add="asumsiInti">+ Tambah asumsi inti</button>
      </div>
      ${itemsWrap('asumsiInti', intiBody)}
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>C. Skenario</h2><p>Minimal isi <strong>Most likely</strong> dan <strong>Worst case</strong>.</p></div>
        <button type="button" class="btn btn-primary" data-add="skenario">+ Tambah skenario</button>
      </div>
      ${itemsWrap('skenario', skenarioBody)}
    </section>
    ${stepActions(4)}`;
}

function kriteriaAktif() {
  return state.kriteriaSet === '10' ? [...KRITERIA, ...KRITERIA_IFRC] : KRITERIA;
}

function computeOpsi() {
  const jumlah = kriteriaAktif().length;
  const totals = state.opsi.map(o => {
    const nums = Array.from({ length: jumlah }, (_, j) => Number((o.kriteria || [])[j]));
    if (nums.some(n => !Number.isFinite(n) || n < 1 || n > 5)) return null;
    return nums.reduce((a, b) => a + b, 0);
  });
  const ranks = totals.map(t => (t == null ? null : 1 + totals.filter(x => x != null && x > t).length));
  return { totals, ranks };
}

function opsiSummaryHtml() {
  const { totals, ranks } = computeOpsi();
  const rows = state.opsi.map((o, i) => ({ o, i, total: totals[i], rank: ranks[i] }))
    .filter(r => r.total != null)
    .sort((a, b) => a.rank - b.rank || b.total - a.total);
  const incomplete = state.opsi.length - rows.length;
  if (!state.opsi.length) return '<p class="hint">Belum ada opsi respons.</p>';
  if (!rows.length) {
    return `<p class="hint">${incomplete} opsi sudah ditambahkan, tetapi skor ${kriteriaAktif().length} kriteria belum lengkap semua. Lengkapi skor untuk melihat peringkat.</p>`;
  }
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Peringkat opsi respons"><table class="summary"><thead><tr><th class="num">Peringkat</th><th>Opsi</th><th>Sektor</th><th class="num">Skor (maks ${kriteriaAktif().length * 5})</th><th>Status</th></tr></thead><tbody>` +
    rows.map(r => `<tr><td class="num"><strong>${r.rank}</strong></td><td>${esc(r.o.opsi || '(tanpa nama)')}</td>` +
      `<td>${esc(r.o.sektor || '-')}</td><td class="num"><strong>${r.total}</strong></td>` +
      `<td>${esc(r.o.status || '-')}</td></tr>`).join('') +
    `</tbody></table></div>` +
    (incomplete ? `<p class="hint">${incomplete} opsi lain belum lengkap skornya.</p>` : '');
}

function renderStep5() {
  const { totals, ranks } = computeOpsi();
  const body = state.opsi.map((o, i) => {
    const scoreText = totals[i] == null ? 'skor belum lengkap' : 'skor ' + totals[i];
    const summary = esc(o.opsi || '(opsi respons belum diisi)') + ' <span class="badge">' + scoreText + '</span>';
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Nama opsi respons', path: `opsi.${i}.opsi`, full: true, req: true })}
      ${field({ label: 'Menjawab kebutuhan', path: `opsi.${i}.kebutuhanId`, type: 'select', full: true,
        options: state.prioritas.map((p, j) => ({ value: p.id, label: `${j + 1}. ${p.kebutuhan || '(belum diisi)'}${p.wilayah ? ', ' + p.wilayah : ''}` })),
        help: 'Dari langkah Analisis. Opsi yang belum dikaitkan tidak akan diusulkan di Ringkasan keputusan.' })}
      ${field({ label: 'Sektor', path: `opsi.${i}.sektor`, type: 'select', options: SEKTOR })}
      ${field({ label: 'Waktu & durasi', path: `opsi.${i}.waktu` })}
      ${field({ label: 'Sasaran', path: `opsi.${i}.sasaran` })}
      ${field({ label: 'Hasil yang diharapkan', path: `opsi.${i}.hasil` })}
      ${field({ label: 'Skala (jiwa/KK)', path: `opsi.${i}.skala`, type: 'number' })}
      ${field({ label: 'Biaya total (Rp)', path: `opsi.${i}.biaya`, type: 'number' })}
      ${field({ label: 'Status rekomendasi', path: `opsi.${i}.status`, type: 'select', options: STATUS_OPSI })}
      ${field({ label: 'Catatan', path: `opsi.${i}.catatan` })}
    </div>
    <h3>Skor kriteria (1-5; 5 = paling baik)</h3>
    <div class="score-grid">
      ${kriteriaAktif().map((k, j) => field({ label: (j + 1) + '. ' + k, path: `opsi.${i}.kriteria.${j}`,
        type: 'select', options: SCORE })).join('')}
    </div>
    <div class="score-bar">
      <span>Skor total:</span><strong class="score-value" data-opsi-total="${i}">${totals[i] == null ? '-' : totals[i]}</strong><span>/ ${kriteriaAktif().length * 5}</span>
      <span class="score-rank">Peringkat: <span data-opsi-rank="${i}">${ranks[i] == null ? '-' : ranks[i]}</span></span>
    </div>`;
    return itemShell('opsi', o, i, summary, fmtRp(o.biaya), inner);
  });
  return `<section class="panel">
      <h2>Peringkat opsi (otomatis)</h2>
      <p class="hint">Skor total = jumlah ${kriteriaAktif().length} kriteria. Peringkat diperbarui otomatis saat skor berubah.</p>
      <div class="grid grid-2">${field({ label: 'Kriteria yang dipakai', path: 'kriteriaSet', type: 'select', blank: false, rerender: true,
        options: [{ value: '8', label: '8 kriteria Modul 13 (maks 40)' }, { value: '10', label: '10 kriteria, dengan 2 dari IFRC (maks 50)' }],
        help: 'Tambahan IFRC: prioritas masyarakat dan keberlanjutan. Semua opsi perlu diberi skor untuk keduanya.' })}</div>
      <div id="opsiSummary">${opsiSummaryHtml()}</div>
    </section>
    <section class="panel">
      <div class="panel-head">
        <div><h2>Daftar opsi respons</h2><p>Bandingkan minimal 2 opsi; skor kriteria menentukan peringkat.</p></div>
        <button type="button" class="btn btn-primary" data-add="opsi">+ Tambah opsi</button>
      </div>
      ${itemsWrap('opsi', body)}
    </section>
    ${stepActions(5)}`;
}

/* ---------------------------------------------------------------- ringkasan keputusan */

/* Opsi yang ditolak atau skornya belum lengkap tidak pernah diusulkan. Status Direkomendasikan mendahului skor. */
function pilihUsulan(opsi, totals, kebutuhanId) {
  const nilai = x => (x.o.status === 'Direkomendasikan' ? 1000 : 0) + x.total;
  const calon = opsi.map((o, i) => ({ o, total: totals[i] }))
    .filter(x => x.o.kebutuhanId === kebutuhanId && x.total != null && x.o.status !== 'Tidak direkomendasikan')
    .sort((a, b) => nilai(b) - nilai(a));
  if (!calon.length) return null;
  return { ...calon[0], seri: calon.slice(1).filter(x => nilai(x) === nilai(calon[0])).map(x => x.o) };
}

function buktiKebutuhan(data, p) {
  const samakan = v => String(v || '').trim().replace(/\s+/g, ' ').toLowerCase();
  const cocok = data.filter(d => p.sektor && d.sektor === p.sektor && samakan(p.wilayah) && samakan(d.lokasi) === samakan(p.wilayah));
  return { total: cocok.length, tri: cocok.filter(d => d.jumlahSumber === '3 atau lebih').length,
    keyakinan: ['Tinggi', 'Sedang', 'Rendah', ''].map(k => [k || 'Belum dinilai', cocok.filter(d => (d.keyakinan || '') === k).length])
      .filter(([, n]) => n) };
}

function usulanUntuk(p) {
  return pilihUsulan(state.opsi, computeOpsi().totals, p.id);
}

function ringkasanHtml() {
  const t = state.tujuan;
  const maks = kriteriaAktif().length * 5;
  const { totals } = computeOpsi();
  const teratas = state.prioritas.slice(0, 3);
  const usulan = teratas.map(usulanUntuk);
  const nomor = id => state.prioritas.findIndex(p => p.id === id);
  const kosong = teks => `<p class="hint">${teks}</p>`;
  const tabel = (label, kepala, baris) => `<div class="table-wrap" tabindex="0" role="region" aria-label="${label}"><table class="summary"><thead><tr>${
    kepala.map(k => `<th scope="col">${k}</th>`).join('')}</tr></thead><tbody>${baris.map(b => `<tr>${b.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  const lebih = (n, apa) => (n > 0 ? kosong(`${n} ${apa} lain ada di langkah sebelumnya.`) : '');

  const kebutuhan = teratas.map((p, i) => {
    const n = pin(p);
    const b = buktiKebutuhan(state.data, p);
    return [`${i + 1}. ${esc(p.kebutuhan || '(belum diisi)')}`,
      esc([p.kelompok, p.wilayah].filter(Boolean).join(', ') || '-'),
      n.butuh == null ? 'Belum diketahui' : numFmt(n.butuh),
      n.belum == null ? 'Belum diketahui' : numFmt(n.belum),
      p.skor ? esc(p.skor) + '/5' : '-',
      b.total ? b.keyakinan.map(([k, j]) => `${k}: ${j} temuan`).join('<br>') + (b.tri ? `<br>${b.tri} tertriangulasi` : '') : 'Belum ada temuan yang cocok'];
  });

  const urut = o => { const n = nomor(o.kebutuhanId); return n < 0 ? Infinity : n; };
  const opsi = state.opsi.map((o, i) => ({ o, total: totals[i] }))
    .sort((a, b) => (urut(a.o) === urut(b.o) ? (b.total || 0) - (a.total || 0) : urut(a.o) < urut(b.o) ? -1 : 1))
    .map(({ o, total }) => [esc(o.opsi || '(tanpa nama)') + (usulan.some(u => u && u.o === o) ? ' ' + badge('Diusulkan', 'rendah') : ''),
      nomor(o.kebutuhanId) < 0 ? 'Belum dikaitkan' : 'No. ' + (nomor(o.kebutuhanId) + 1),
      total == null ? 'Belum lengkap' : `${total}/${maks}`, esc(fmtRp(o.biaya)), esc(o.status || 'Belum ditentukan')]);

  const daftarUsulan = teratas.map((p, i) => {
    const u = usulan[i];
    if (!u) return '<li>Belum ada opsi yang layak diusulkan. Kaitkan opsi di langkah Opsi respons dan lengkapi skornya.</li>';
    const rinci = [u.o.sasaran, u.o.waktu, u.o.biaya !== '' && u.o.biaya != null ? fmtRp(u.o.biaya) : 'biaya belum diisi'].filter(Boolean).join('; ');
    return `<li><strong>${esc(u.o.opsi || '(tanpa nama)')}</strong>. ${esc(rinci)}.` +
      (u.o.status === 'Direkomendasikan' ? '' : ' Status belum "Direkomendasikan".') +
      (u.seri.length ? ` Nilainya sama dengan ${esc(u.seri.map(o => o.opsi || '(tanpa nama)').join(', '))}; perlu dipilih.` : '') + '</li>';
  });

  const risiko = state.faktor.filter(f => f.faktor && f.tipe === 'Risiko').sort((a, b) => (factorScore(b) || 0) - (factorScore(a) || 0));
  const bobot = ['Tidak didukung', 'Didukung dengan catatan', '', 'Didukung'];
  const asumsi = [...state.asumsi.map(a => ({ ...a, akibat: a.dampak })), ...state.asumsiInti.map(a => ({ ...a, akibat: a.implikasi }))]
    .filter(a => a.asumsi).sort((a, b) => bobot.indexOf(a.status || '') - bobot.indexOf(b.status || ''));
  const buruk = state.skenario.find(s => s.skenario === 'Worst case');
  const catatan = [
    ...risiko.slice(0, 3).map(f => `Risiko: ${f.faktor}` + (factorScore(f) ? ` (skor ${factorScore(f)}/25)` : '')),
    ...(buruk ? [`Skenario terburuk: ${[buruk.pemicu, buruk.dampak].filter(Boolean).join('; ') || 'belum dirinci'}`] : []),
    ...asumsi.slice(0, 3).map(a => `Asumsi: ${a.asumsi}` + (a.status ? ` (${a.status.toLowerCase()})` : '') + (a.akibat ? `. Jika salah: ${a.akibat}` : '')),
  ];

  return `<section class="panel ringkasan" id="ringkasan">
      <h2>Ringkasan keputusan</h2>
      <p class="hint" data-print-hide="1">Selalu dihitung dari data terbaru dan dicetak di halaman pertama. Untuk mengubahnya, ubah langkah 1-5.</p>
      <p><strong>${esc(t.nama || 'Nama asesmen belum diisi')}</strong>${t.wilayah ? '. ' + esc(t.wilayah) : ''}</p>
      <dl>
        <div><dt>Keputusan yang diminta</dt><dd>${esc(t.keputusan || 'Belum diisi di langkah Tujuan')}</dd></div>
        <div><dt>Tenggat</dt><dd>${esc(t.tenggat || 'Belum diisi di langkah Tujuan')}</dd></div>
      </dl>
      <div data-print-hide="1">${urutanHtml()}</div>
      <h3>Usulan, menurut nomor kebutuhan</h3>
      ${teratas.length ? `<ol>${satuTitik(daftarUsulan.join(''))}</ol>` : kosong('Belum ada kebutuhan prioritas.')}
      <h3>Kebutuhan paling mendesak</h3>
      ${kebutuhan.length ? tabel('Kebutuhan paling mendesak', ['Kebutuhan', 'Siapa dan di mana', 'Orang butuh', 'Belum terjangkau', 'Keparahan', 'Keyakinan data'], kebutuhan) +
        lebih(state.prioritas.length - 3, 'kebutuhan') : kosong('Belum ada kebutuhan prioritas.')}
      <h3>Perbandingan opsi</h3>
      ${opsi.length ? tabel('Perbandingan opsi respons', ['Opsi', 'Kebutuhan', 'Skor', 'Biaya', 'Status'], opsi) : kosong('Belum ada opsi respons.')}
      <h3>Risiko dan asumsi</h3>
      ${catatan.length ? `<ul>${catatan.map(c => `<li>${esc(satuTitik(c))}</li>`).join('')}</ul>` + lebih(Math.max(0, risiko.length - 3) + Math.max(0, asumsi.length - 3), 'risiko atau asumsi') :
        kosong('Belum ada risiko atau asumsi yang dicatat.')}
    </section>`;
}

function buildLaporanAuto() {
  const t = state.tujuan;
  const s = dataSummary();
  const maks = kriteriaAktif().length * 5;
  const pri = state.prioritas;
  const usulan = pri.slice(0, 3).map(usulanUntuk).filter(Boolean);
  const top = pri[0] ? usulanUntuk(pri[0]) : null;
  const secSources = [...new Set(state.data.filter(d => d.jenis === 'Sekunder').map(d => d.sumber).filter(Boolean))];
  const priSources = [...new Set(state.data.filter(d => d.jenis === 'Primer').map(d => d.sumber).filter(Boolean))];
  const formatPri = p => p ? [
    p.kebutuhan || '(kebutuhan belum diisi)',
    [p.sektor, p.wilayah].filter(Boolean).join(', '),
    p.kelompok ? 'kelompok: ' + p.kelompok : '',
    p.prioritas ? 'prioritas ' + p.prioritas : '',
    p.skor ? 'skor keparahan ' + p.skor + '/5' : '',
    pinText(p),
    p.bukti ? 'bukti: ' + p.bukti : '',
  ].filter(Boolean).join('. ') : '';
  const skenarioList = state.skenario;
  const cariSk = nama => skenarioList.find(x => x.skenario === nama);
  const faktor = state.faktor.filter(f => f.faktor).sort((a, b) => (factorScore(b) || 0) - (factorScore(a) || 0));
  const formatSk = sk => sk ? [
    sk.skenario || '',
    sk.pemicu ? 'Pemicu: ' + sk.pemicu : '',
    sk.asumsi ? 'Asumsi: ' + sk.asumsi : '',
    sk.dampak ? 'Dampak: ' + sk.dampak : '',
    sk.kebutuhan ? 'Kebutuhan: ' + sk.kebutuhan : '',
    sk.respons ? 'Respons: ' + sk.respons : '',
  ].filter(Boolean).join('. ') : '';
  const isi = {
    pesanKunci: [
      pri[0] && pri[0].kebutuhan ? 'Kebutuhan paling mendesak: ' + pri[0].kebutuhan + (pri[0].wilayah ? ' di ' + pri[0].wilayah : '') : '',
      pri[0] ? pinText(pri[0]) : '',
      top && top.o.opsi ? 'Respons yang diusulkan: ' + top.o.opsi : '',
    ].filter(Boolean).map(x => '- ' + x + '.').join('\n'),
    judul: t.nama,
    lokasiTanggal: [t.wilayah, new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })].filter(Boolean).join(' · '),
    tim: t.tim,
    jenisKoordinasi: [t.jenisKrisis, t.tipeKoordinasi].filter(Boolean).join(' / '),
    konteks: t.nama ? t.nama + (t.wilayah ? ', wilayah ' + t.wilayah : '') + '.' : '',
    alasan: t.alasan,
    tujuan: [t.tujuan, t.keputusan ? 'Keputusan yang didukung: ' + t.keputusan : ''].filter(Boolean).join('. '),
    kerangkaWaktu: t.tenggat,
    metode: (s.total ? `${s.total} temuan data (${s.sek} sekunder, ${s.pri} primer).` : '') +
      (secSources.length ? ` Data sekunder: ${secSources.join('; ')}.` : '') +
      (priSources.length ? ` Data primer: ${priSources.join('; ')}.` : ''),
    kondisi: (s.total ? `${s.total} temuan terkumpul (${s.sek} sekunder, ${s.pri} primer; ${s.tinggi} berkeyakinan tinggi, ${s.tri} didukung 3 sumber atau lebih). ` : '') +
      (pri[0] && pri[0].bukti ? `Temuan kunci: ${pri[0].bukti}` : (state.data[0] && state.data[0].temuan ? `Temuan kunci: ${state.data[0].temuan}` : '')),
    prioritas1: formatPri(pri[0]),
    prioritas2: formatPri(pri[1]),
    prioritas3: formatPri(pri[2]),
    kendala: t.keamanan,
    faktorPerubahan: faktor.map(f => '- ' + f.faktor + (f.tipe ? ` (${f.tipe})` : '') +
      (factorScore(f) ? `, skor ${factorScore(f)}/25` : '') + (f.catatan ? `. ${f.catatan}` : '')).join('\n'),
    asumsiInti: [...state.asumsi.map(a => ({ ...a, implikasi: a.dampak })), ...state.asumsiInti].filter(a => a.asumsi).map(a => '- ' + a.asumsi +
      (a.status ? ` (${a.status.toLowerCase()})` : '') + (a.dasar ? `. Dasar: ${a.dasar}` : '') + (a.implikasi ? `. Jika salah: ${a.implikasi}` : '')).join('\n'),
    skenarioUtama: formatSk(cariSk('Most likely')),
    skenarioTerburuk: formatSk(cariSk('Worst case')),
    opsiUtama: top ? `${top.o.opsi || '(tanpa nama)'} (skor ${top.total}/${maks}` +
      (top.o.status ? `, ${top.o.status}` : '') + ')' + (top.o.hasil ? `. Hasil: ${top.o.hasil}` : '') : '',
    rencanaOperasi: usulan.map(({ o }) => `- ${o.opsi || '(tanpa nama)'}: ${[o.hasil, o.waktu, o.sasaran,
      o.biaya !== '' && o.biaya != null ? `perkiraan biaya ${fmtRp(o.biaya)}` : ''].filter(Boolean).join('; ')}.`).join('\n'),
  };
  return Object.fromEntries(Object.entries(isi).map(([k, v]) => [k, satuTitik(v)]));
}

function laporanSummaryHtml() {
  const s = dataSummary();
  const { totals } = computeOpsi();
  return `<div class="table-wrap" tabindex="0" role="region" aria-label="Ringkasan otomatis laporan"><table class="summary"><tbody>
    <tr><td>Jumlah data terkumpul</td><td class="num"><strong>${s.total}</strong></td></tr>
    <tr><td>Data sekunder / primer</td><td class="num"><strong>${s.sek} / ${s.pri}</strong></td></tr>
    <tr><td>Temuan tertriangulasi (3 sumber atau lebih)</td><td class="num"><strong>${s.tri} dari ${s.total}</strong></td></tr>
    <tr><td>Kebutuhan prioritas terdaftar</td><td class="num"><strong>${state.prioritas.length}</strong></td></tr>
    <tr><td>Skenario &amp; faktor perubahan</td><td class="num"><strong>${state.skenario.length} / ${state.faktor.length}</strong></td></tr>
    <tr><td>Opsi respons (lengkap skornya)</td><td class="num"><strong>${totals.filter(t => t != null).length} dari ${state.opsi.length}</strong></td></tr>
  </tbody></table></div>`;
}

function renderStep6() {
  const sections = LAPORAN.map(sec => `<section class="panel">
      <h2>${esc(sec.title)}</h2>
      <div class="grid grid-2">
        ${sec.fields.map(f => field({
          label: f.label, path: `laporan.${f.key}`, type: f.type || 'text',
          full: !!f.full, rows: 2, help: f.help || '', rerender: false,
        })).join('')}
      </div>
    </section>`).join('');
  const body = state.diseminasi.map((d, i) => {
    const inner = `<div class="grid grid-2">
      ${field({ label: 'Audiens', path: `diseminasi.${i}.audiens`, type: 'select', options: AUDIENS, rerender: true })}
      ${field({ label: 'Waktu', path: `diseminasi.${i}.waktu` })}
      ${field({ label: 'Yang perlu mereka ketahui', path: `diseminasi.${i}.pesan`, type: 'textarea', full: true })}
      ${field({ label: 'Bentuk & saluran', path: `diseminasi.${i}.kanal` })}
      ${field({ label: 'PIC', path: `diseminasi.${i}.pic` })}
      ${field({ label: 'Risiko / pertimbangan', path: `diseminasi.${i}.risiko`, full: true })}
    </div>`;
    return itemShell('diseminasi', d, i, esc(d.audiens || '(audiens belum dipilih)'), '', inner);
  });
  return ringkasanHtml() + `<section class="panel" data-print-hide="1">
      <div class="panel-head">
        <div><h2>Bantu isi laporan</h2>
          <p>Tombol ini mengisi kolom yang masih kosong dari langkah sebelumnya. Isian otomatis ikut diperbarui saat datanya berubah, kecuali tanggal. Kolom yang Anda tulis atau ubah sendiri tidak ditimpa.</p></div>
        <div class="actions">
          <button type="button" class="btn btn-secondary" data-action="auto">Isi otomatis dari langkah sebelumnya</button>
          <button type="button" class="btn btn-primary" data-action="print">Cetak / simpan PDF</button>
        </div>
      </div>
      <h3>Ringkasan otomatis</h3>
      <div id="laporanSummary">${laporanSummaryHtml()}</div>
    </section>
    ${sections}
    <section class="panel"${body.length ? '' : ' data-print-hide="1"'}>
      <div class="panel-head">
        <div><h2>Rencana diseminasi</h2><p>Satu kartu untuk satu audiens: siapa, pesan apa, lewat apa, kapan.</p></div>
        <button type="button" class="btn btn-secondary" data-add="diseminasi">+ Tambah audiens</button>
      </div>
      ${itemsWrap('diseminasi', body)}
    </section>
    ${stepActions(6)}`;
}

function stepActions(step) {
  return `<div class="step-actions">
      <div>${step > 1 ? `<button type="button" class="btn btn-ghost" data-nav="${step - 1}">← Langkah ${step - 1}: ${STEP_TITLES[step - 2]}</button>` : ''}</div>
      <div>${step < 6 ? `<button type="button" class="btn btn-primary" data-nav="${step + 1}">Langkah ${step + 1}: ${STEP_TITLES[step]} →</button>` : ''}</div>
    </div>`;
}

/* ---------------------------------------------------------------- derived */

function stepDone() {
  const t = state.tujuan;
  const s1 = ['nama', 'wilayah', 'tujuan', 'sektor', 'keputusan'].every(k => String(t[k] || '').trim().length > 0);
  const s2 = state.data.length > 0;
  const s3 = state.prioritas.length > 0;
  const s4 = state.skenario.length > 0;
  const s5 = state.opsi.length > 0;
  const s6 = Object.values(state.laporan).some(v => String(v || '').trim().length > 0);
  return [s1, s2, s3, s4, s5, s6];
}

function renderNav() {
  const done = stepDone();
  nav.innerHTML = '<li class="sep">Langkah asesmen</li>' + STEP_TITLES.map((title, i) => {
    const n = i + 1;
    const isActive = n === currentStep;
    const isDone = done[i] && !isActive;
    const cls = isActive ? ' class="active"' : isDone ? ' class="done"' : '';
    const current = isActive ? ' aria-current="page"' : '';
    return `<li${cls}><a href="#main" data-step="${n}"${current}>` +
      `<span class="num" aria-hidden="true">${isDone ? '✓' : String(n).padStart(2, '0')}</span>${esc(title)}` +
      (isDone ? '<span class="visually-hidden"> (selesai)</span>' : '') + '</a></li>';
  }).join('') + '<li class="sep">Alat bantu</li>' +
    ALAT.map(([n, teks]) =>
      `<li${currentStep === n ? ' class="active"' : ''}><a href="#main" data-step="${n}"${currentStep === n ? ' aria-current="page"' : ''}>${teks}</a></li>`).join('');
}

function updateProgress() {
  const done = stepDone();
  const count = done.filter(Boolean).length;
  const bar = $('#progressBar');
  const text = $('#progressText');
  if (bar) bar.value = count;
  if (text) text.textContent = count + ' dari 6 langkah';
}

function updateDerived() {
  updateProgress();
  renderNav();
  const tor = $('#torCheck');
  if (tor) tor.innerHTML = torCheckHtml();
  $$('[data-factor-score]').forEach(el => {
    const i = Number(el.dataset.factorScore);
    const f = state.faktor[i];
    const sc = f ? factorScore(f) : null;
    el.textContent = sc == null ? '-' : String(sc);
    const summaryMeta = el.closest('details.item') && $('.summary-meta', el.closest('details.item'));
    if (summaryMeta) summaryMeta.textContent = 'Skor ' + (sc == null ? '-' : sc);
  });
  const { totals, ranks } = computeOpsi();
  $$('[data-opsi-total]').forEach(el => {
    const i = Number(el.dataset.opsiTotal);
    el.textContent = totals[i] == null ? '-' : String(totals[i]);
  });
  $$('[data-opsi-rank]').forEach(el => {
    const i = Number(el.dataset.opsiRank);
    el.textContent = ranks[i] == null ? '-' : String(ranks[i]);
  });
  const summary = $('#opsiSummary');
  if (summary) summary.innerHTML = opsiSummaryHtml();
  $$('[data-pin]').forEach(el => { el.innerHTML = pinHtml(state.prioritas[Number(el.dataset.pin)]); });
  const hasil = $('#hasilPin');
  if (hasil) {
    const h = hitungPin(state.kalkulator);
    hasil.innerHTML = hasilPinHtml();
    $('#pakaiPin').disabled = !h || !!h.salah;
  }
  const urutan = $('#urutan');
  if (urutan && urutan.innerHTML !== urutanHtml()) urutan.innerHTML = urutanHtml();
  Object.entries({ dampakRingkas: dampakHtml, petaRingkas: petaHtml, bantuanHasil: bantuanHtml, sampelHasil: sampelHtml,
    asesmenRingkas: asesmenHtml, jadwalRingkas: jadwalHtml }).forEach(([id, html]) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html();
  });
  const mat = $('#matriks');
  if (mat) mat.innerHTML = matriksHtml();
  const lap = $('#laporanSummary');
  if (lap) lap.innerHTML = laporanSummaryHtml();
}

/* ---------------------------------------------------------------- render */

function halamanHtml() {
  const alat = ALAT.find(a => a[0] === currentStep);
  if (alat) return alat[2]();
  return wrapHead(currentStep) + [renderStep1, renderStep2, renderStep3, renderStep4, renderStep5, renderStep6][currentStep - 1]();
}

function renderStep() {
  if (currentStep === 6) segarkanLaporan();
  app.innerHTML = halamanHtml();
  updateDerived();
}

/* Judul kartu ikut isian terbaru tanpa membangun ulang halaman, supaya fokus tidak hilang. */
function segarkanJudul() {
  const baru = document.createElement('template');
  baru.innerHTML = halamanHtml();
  $$('details.item > summary', baru.content).forEach((el, i) => { $$('details.item > summary', app)[i].innerHTML = el.innerHTML; });
}

function wrapHead(step) {
  const [h, p] = STEP_HEADINGS[step - 1];
  return `<header class="page-head"><p class="eyebrow">Langkah ${String(step).padStart(2, '0')} / 06</p>` +
    `<h1 tabindex="-1">${esc(h)}</h1><p class="page-lead">${esc(p)}</p></header>` + tutorialHtml(step);
}

function renderAll() {
  renderNav();
  renderStep();
}

function goStep(n) {
  n = Math.max(1, Math.min(HALAMAN.length, Number(n)));
  currentStep = n;
  state.ui.step = n;
  saveState();
  renderStep();
  setSidebarOpen(false);
  window.scrollTo({ top: 0, behavior: 'auto' });
  const heading = app.querySelector('h1');
  if (heading) heading.focus({ preventScroll: true });
}

/* ---------------------------------------------------------------- CRUD */

function addItem(coll) {
  let item;
  if (coll === 'data') {
    item = { id: uid(), tanggal: today(), jenis: '', sumber: '', lokasi: '',
      sektor: '', objek: '', temuan: '', angka: '', jumlahSumber: '', bukti: '', keyakinan: '', catatan: '' };
  } else if (coll === 'prioritas') {
    item = { id: uid(), sektor: '', wilayah: '', kelompok: '', bukti: '', skor: '', kebutuhan: '', prioritas: '',
      pinSedang: '', pinBerat: '', terjangkau: '' };
  } else if (coll === 'asumsi') {
    item = { id: uid(), asumsi: '', dasar: '', dampak: '', status: '' };
  } else if (coll === 'faktor') {
    item = { id: uid(), faktor: '', tipe: '', kemungkinan: '', dampak: '', catatan: '' };
  } else if (coll === 'asumsiInti') {
    item = { id: uid(), asumsi: '', dasar: '', implikasi: '' };
  } else if (coll === 'skenario') {
    item = { id: uid(), skenario: '', pemicu: '', asumsi: '', dampak: '', kebutuhan: '', respons: '' };
  } else if (coll === 'opsi') {
    item = { id: uid(), opsi: '', kebutuhanId: '', sektor: '', waktu: '', sasaran: '', hasil: '', skala: '', biaya: '',
      kriteria: ['', '', '', '', '', '', '', ''], status: '', catatan: '' };
  } else if (coll === 'diseminasi') {
    item = { id: uid(), audiens: '', pesan: '', kanal: '', waktu: '', pic: '', risiko: '' };
  }
  if (coll === 'laporanDampak') {
    item = { id: uid(), waktu: '', wilayah: '', jenis: '', sumber: '', kutip: '', tautan: '', akses: '', respons: '', status: '', catatan: '' };
    UKURAN_DAMPAK.forEach(u => u[1].forEach(([k]) => { item[k] = ''; }));
  }
  if (KOLOM_ALAT[coll]) item = { id: uid(), ...Object.fromEntries(KOLOM_ALAT[coll].map(k => [k, ''])) };
  state[coll].push(item);
  if (openCards[coll]) openCards[coll].add(item.id);
  saveState();
  renderStep();
  const el = app.querySelector(`details.item[data-id="${item.id}"]`);
  if (el) el.scrollIntoView({ behavior: 'auto', block: 'nearest' });
}

function delItem(coll, id) {
  const arr = state[coll] || [];
  const idx = arr.findIndex(x => x.id === id);
  if (idx < 0) return;
  const terkait = coll === 'prioritas' ? state.opsi.filter(o => o.kebutuhanId === id).length : 0;
  konfirmasi('Hapus kartu ini?', 'Data di dalamnya akan hilang dan tidak bisa dikembalikan.' +
    (terkait ? ` ${terkait} opsi respons yang menjawab kebutuhan ini akan menjadi "Belum dikaitkan".` : ''), 'Hapus', () => {
    arr.splice(idx, 1);
    if (openCards[coll]) openCards[coll].delete(id);
    saveState();
    renderStep();
  });
}

/* ---------------------------------------------------------------- auto report */

/* Isian otomatis yang belum diubah pengguna ikut data terbaru; lokasiTanggal tidak, supaya tanggal laporan tetap. */
function segarkanLaporan() {
  const auto = buildLaporanAuto();
  let berubah = false;
  Object.keys(state.laporanAuto).forEach(k => {
    const val = String(auto[k] || '').trim();
    if (k === 'lokasiTanggal' || state.laporan[k] !== state.laporanAuto[k] || state.laporan[k] === val) return;
    state.laporan[k] = state.laporanAuto[k] = val;
    berubah = true;
  });
  if (berubah) saveState();
}

function autoFillLaporan() {
  const auto = buildLaporanAuto();
  let filled = 0;
  Object.keys(auto).forEach(k => {
    if (!(k in state.laporan)) return;
    const val = String(auto[k] || '').trim();
    if (!String(state.laporan[k] || '').trim() && val) {
      state.laporan[k] = state.laporanAuto[k] = val;
      filled++;
    }
  });
  saveState();
  renderStep();
  toast(filled ? filled + ' kolom kosong diisi dari langkah sebelumnya. Periksa dan lengkapi.' :
    'Tidak ada kolom kosong yang bisa diisi otomatis.', filled > 0);
}

/* ---------------------------------------------------------------- events */

app.addEventListener('click', e => {
  const add = e.target.closest('[data-add]');
  if (add) { addItem(add.dataset.add); return; }
  const del = e.target.closest('[data-del]');
  if (del) { delItem(del.dataset.del, del.dataset.id); return; }
  const kirim = e.target.closest('[data-kirim]');
  if (kirim) { kirimDampak(kirim.dataset.kirim); return; }
  const geser = e.target.closest('[data-geser]');
  if (geser) { geserKebutuhan(geser.dataset.id, Number(geser.dataset.geser)); return; }
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) { goStep(navBtn.dataset.nav); return; }
  const action = e.target.closest('[data-action]');
  if (action) {
    if (action.dataset.action === 'auto') autoFillLaporan();
    if (action.dataset.action === 'print') window.print();
    if (action.dataset.action === 'pakai-pin') pakaiPin();
    if (action.dataset.action === 'ambil-pin') ambilPin();
  }
});

nav.addEventListener('click', e => {
  const link = e.target.closest('[data-step]');
  if (!link) return;
  e.preventDefault();
  goStep(link.dataset.step);
});

const navToggle = $('#nav-toggle');
const sidebar = $('#sidebar');
// Layar lebar: pilihan menutup sidebar diingat. Ponsel: menu geser yang selalu mulai tertutup.
const layarLebar = matchMedia('(min-width: 769px)');
const akar = document.documentElement;
function setSidebarOpen(open) {
  sidebar.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(layarLebar.matches ? !akar.classList.contains('sidebar-tutup') : open));
}
navToggle.addEventListener('click', () => {
  if (!layarLebar.matches) { setSidebarOpen(!sidebar.classList.contains('open')); return; }
  const tutup = akar.classList.toggle('sidebar-tutup');
  try { localStorage.setItem('sidebar', tutup ? 'tutup' : 'buka'); } catch (err) { /* ignore */ }
  setSidebarOpen(false);
});
layarLebar.addEventListener('change', () => setSidebarOpen(false));
document.addEventListener('click', e => {
  if (!sidebar.contains(e.target) && !navToggle.contains(e.target)) setSidebarOpen(false);
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && sidebar.classList.contains('open')) {
    setSidebarOpen(false);
    navToggle.focus();
  }
});
setSidebarOpen(false);

function handleFieldChange(target) {
  const path = target.dataset.path;
  if (!path) return false;
  const jenis = target.dataset.angka;
  const nilai = jenis ? bacaAngka(target.value, jenis) : target.value;
  setPath(state, path, nilai);
  // Kursor di tengah angka tidak diganggu; bentuknya dirapikan saat kolom ditinggalkan.
  if (jenis === 'bulat' && target.selectionStart === target.value.length) target.value = ribuan(nilai);
  saveState();
  if (target.dataset.rerender === '1') {
    renderStep();
    const el = document.getElementById(target.id);
    if (el) el.focus({ preventScroll: true });
  } else {
    updateDerived();
  }
  return true;
}

app.addEventListener('input', e => {
  if (e.target && e.target.dataset && e.target.dataset.path) handleFieldChange(e.target);
});

app.addEventListener('change', e => {
  const t = e.target;
  if (!t || !t.dataset || !t.dataset.path) return;
  if (t.dataset.rerender === '1') { handleFieldChange(t); return; }
  if (t.dataset.angka === 'bulat') t.value = ribuan(getPath(state, t.dataset.path));
  segarkanJudul();
});

document.addEventListener('toggle', e => {
  const d = e.target;
  if (!d || !d.matches || !d.matches('details.item')) return;
  const coll = d.dataset.coll;
  if (!openCards[coll]) openCards[coll] = new Set();
  if (d.open) openCards[coll].add(d.dataset.id);
  else openCards[coll].delete(d.dataset.id);
}, true);

/* ---------------------------------------------------------------- data file ops */

function exportJson() {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'ena-toolkit-' + today() + '.json';
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('File JSON diunduh. Simpan sebagai cadangan.');
}

function importJson(file) {
  const reader = new FileReader();
  const gagal = () => toast('File belum terbaca. Pilih file JSON hasil ekspor ENA Toolkit.', false);
  reader.onload = () => {
    let parsed;
    try {
      parsed = JSON.parse(String(reader.result || ''));
      if (!parsed || !parsed.tujuan || !Array.isArray(parsed.data)) throw new Error('format');
    } catch (err) { gagal(); return; }
    konfirmasi('Ganti data dengan isi file?', 'Seluruh data saat ini akan diganti. Ekspor JSON dulu bila masih diperlukan.', 'Ganti data', () => {
      const sebelum = state;
      try {
        state = mergeState(parsed);
        currentStep = Number(state.ui.step) || 1;
        COLLS.forEach(c => { openCards[c] = new Set(); });
        renderAll();
        saveState();
        toast('Data terimpor.');
      } catch (err) {
        state = sebelum;
        currentStep = Number(state.ui.step);
        renderAll();
        gagal();
      }
    });
  };
  reader.readAsText(file);
}

function muatContoh() {
  const terisi = COLLS.some(c => state[c].length) ||
    [...Object.values(state.tujuan), ...Object.values(state.laporan), state.kalkulator.terdampak, state.bantuan.orang, state.sampel.populasi].some(v => String(v || '').trim());
  if (terisi) konfirmasi('Ganti data dengan kasus contoh?', 'Seluruh data saat ini akan diganti. Ekspor JSON dulu bila masih diperlukan.', 'Ganti data', isiContoh);
  else isiContoh();
}

function isiContoh() {
  state = mergeState(JSON.parse(JSON.stringify({ ...CONTOH, ui: { step: currentStep } })));
  COLLS.forEach(c => { openCards[c] = new Set(state[c].slice(0, 1).map(x => x.id)); });
  saveState();
  renderAll();
  toast('Contoh dimuat di semua langkah. Klik "Mulai ulang" sebelum mengisi kasus nyata.');
}

function resetAll() {
  konfirmasi('Hapus semua data?', 'Semua isian di browser ini akan hilang dan tidak bisa dikembalikan. Ekspor JSON dulu bila masih diperlukan.', 'Hapus semua', kosongkan);
}

function kosongkan() {
  state = defaultState();
  currentStep = 1;
  COLLS.forEach(c => { openCards[c] = new Set(); });
  try { localStorage.removeItem(STORAGE_KEY); } catch (err) { /* ignore */ }
  saveState();
  renderAll();
  toast('Semua data dihapus. Mulai lagi dari langkah 1.');
}

$('#btnExport').addEventListener('click', exportJson);
$('#btnImport').addEventListener('click', () => $('#fileImport').click());
$('#fileImport').addEventListener('change', e => {
  const f = e.target.files && e.target.files[0];
  if (f) importJson(f);
  e.target.value = '';
});
$('#btnContoh').addEventListener('click', muatContoh);
$('#btnReset').addEventListener('click', resetAll);

const themeBtn = $('#theme-toggle');
function syncThemeButton() {
  if (!themeBtn) return;
  const dark = document.documentElement.getAttribute('data-theme') === 'dark';
  const label = dark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap';
  themeBtn.setAttribute('aria-label', label);
  themeBtn.title = label;
}
if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const root = document.documentElement;
    const apply = () => {
      const dark = root.getAttribute('data-theme') !== 'dark';
      root.classList.add('theme-switching');
      if (dark) root.setAttribute('data-theme', 'dark'); else root.removeAttribute('data-theme');
      root.offsetWidth; // paksa warna baru dihitung selagi transisi dimatikan
      root.classList.remove('theme-switching');
      try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (err) { /* ignore */ }
      syncThemeButton();
    };
    if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.startViewTransition(apply).ready.catch(() => {});
    } else apply();
  });
  syncThemeButton();
}

/* Pilihan dicetak menurut labelnya, dan tanggal dalam bentuk yang biasa dibaca. */
function nilaiCetak(el) {
  if (!el.value) return '';
  if (el.tagName === 'SELECT') return el.selectedOptions[0].textContent;
  if (el.type === 'date') return new Date(el.value + 'T00:00').toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  if (el.type === 'datetime-local') return new Date(el.value).toLocaleString('id-ID', { dateStyle: 'long', timeStyle: 'short' });
  return el.value;
}

let printThemeWasDark = false;
window.addEventListener('beforeprint', () => {
  printThemeWasDark = document.documentElement.getAttribute('data-theme') === 'dark';
  if (printThemeWasDark) document.documentElement.removeAttribute('data-theme');
  // Kotak isian memotong teks panjang di kertas, jadi nilainya dicetak sebagai teks biasa.
  $$('.print-value').forEach(el => el.remove());
  $$('.field :is(input, select, textarea)', app).forEach(el => {
    const div = document.createElement('div');
    div.className = 'print-value';
    div.textContent = nilaiCetak(el) || '-';
    el.after(div);
  });
});
window.addEventListener('afterprint', () => {
  if (printThemeWasDark) document.documentElement.setAttribute('data-theme', 'dark');
  printThemeWasDark = false;
  $$('.print-value').forEach(el => el.remove());
});

/* ---------------------------------------------------------------- init */

// Dua tab yang terbuka bersamaan akan saling menimpa bila tidak disamakan.
window.addEventListener('storage', e => {
  if (e.key !== STORAGE_KEY || !e.newValue) return;
  state = loadState();
  state.ui.step = currentStep;
  renderStep();
});

renderAll();
saveState();
if (dataRusak) toast(`Data tersimpan tidak terbaca. Salinannya ada di penyimpanan browser dengan nama ${STORAGE_KEY}-rusak.`, false);
