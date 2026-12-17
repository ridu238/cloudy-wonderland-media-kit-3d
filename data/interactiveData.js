/**
 * Data Kurikulum & Permainan Interaktif (Fotografi Digital T4 — m.s. 136–141)
 * Digunakan oleh: Camera3DGame, ResolutionExplorerGame, FormatExplorerGame,
 * CaseStudyGame, KeperluanGame, dan ExitTicketAnalyzer.
 */

export const CAMERA_PARTS = [
  {
    id: "dial_mode",
    num: 1,
    name: "Dial Mode",
    shortDesc: "Memilih mod rakaman seperti AUTO, M, P, S, A dan Scene.",
    side: "top",
    pos: [-0.88, 0.98, 0.08],
    normal: [0, 0.85, 0.52],
    focusCam: [-2.4, 2.2, 3.0],
    tip: "Terletak di bahagian atas kanan jurufoto (kiri apabila dipandang dari depan) untuk menukar mod rakaman.",
  },
  {
    id: "shutter_button",
    num: 2,
    name: "Shutter Button",
    shortDesc: "Merakam foto. Tekanan separuh mengunci fokus dan mengukur pencahayaan.",
    side: "front",
    pos: [-1.18, 0.78, 0.56],
    normal: [-0.3, 0.55, 0.78],
    focusCam: [-2.2, 1.5, 3.5],
    tip: "Butang bulat pada genggaman hadapan untuk mengambil gambar.",
  },
  {
    id: "lens",
    num: 3,
    name: "Lens",
    shortDesc: "Menentukan ketajaman dan kedalaman foto. Boleh ditukar pada DSLR.",
    side: "front",
    pos: [0.1, 0.06, 1.88],
    normal: [0, 0, 1],
    focusCam: [1.4, 0.5, 4.2],
    tip: "Silinder optik kaca utama di bahagian hadapan tengah kamera.",
  },
  {
    id: "lens_focus",
    num: 4,
    name: "Lens Focus",
    shortDesc: "Memfokuskan kawasan atau objek yang ingin dilihat dengan jelas.",
    side: "front",
    pos: [-0.62, -0.22, 1.38],
    normal: [-0.35, -0.1, 0.93],
    focusCam: [-1.4, -0.1, 4.1],
    tip: "Gelang bertekstur di sekeliling laras lensa untuk melaras fokus manual.",
  },
  {
    id: "lens_release",
    num: 5,
    name: "Lens Release Button",
    shortDesc: "Membuka atau menanggalkan lensa daripada badan kamera.",
    side: "front",
    pos: [0.98, -0.18, 0.72],
    normal: [0.35, 0, 0.94],
    focusCam: [2.6, 0.2, 3.4],
    tip: "Butang kecil bersebelahan pangkal lensa untuk membuka kunci lensa.",
  },
  {
    id: "flash",
    num: 6,
    name: "Flash",
    shortDesc: "Memberikan pencahayaan tambahan mengikut keadaan persekitaran.",
    side: "front",
    pos: [0.1, 1.38, 0.34],
    normal: [0, 0.48, 0.88],
    focusCam: [0.4, 1.9, 3.8],
    tip: "Unit lampu kilat boleh-angkat di bahagian paling atas prisma tengah.",
  },
  {
    id: "memory_card",
    num: 7,
    name: "Memory Card",
    shortDesc: "Menyimpan gambar dan rakaman foto.",
    side: "back",
    pos: [-1.52, -0.05, -0.18],
    normal: [-0.98, 0, -0.18],
    focusCam: [-3.8, 0.4, -1.6],
    tip: "Slot sisi badan kamera tempat memasukkan kad memori SD.",
  },
  {
    id: "viewfinder",
    num: 8,
    name: "Viewfinder",
    shortDesc: "Membantu pengguna melihat dan memfokuskan sasaran.",
    side: "back",
    pos: [0.1, 0.72, -0.78],
    normal: [0, 0.12, -0.99],
    focusCam: [0.2, 1.2, -3.8],
    tip: "Tingkap optik kecil di belakang atas kamera untuk membidik subjek.",
  },
  {
    id: "monitor",
    num: 9,
    name: "Monitor",
    shortDesc: "Memaparkan foto, live preview dan menu kamera.",
    side: "back",
    pos: [0.12, -0.18, -0.74],
    normal: [0, 0, -1],
    focusCam: [0.3, 0.1, -4.0],
    tip: "Skrin LCD besar di bahagian belakang badan kamera.",
  },
];

export const DIAL_MODES = [
  { code: "AUTO", title: "AUTO", desc: "Kamera menentukan semua tetapan secara automatik.", ev: "Auto" },
  { code: "M", title: "M (Manual)", desc: "Jurufoto menentukan sendiri ISO, Shutter Speed & Aperture.", ev: "Manual" },
  { code: "P", title: "P (Program)", desc: "Dedahan automatik dengan beberapa tetapan masih boleh diubah.", ev: "Semi-Auto" },
  { code: "S", title: "S (Shutter Priority)", desc: "Pengguna menetapkan kelajuan shutter untuk merakam aksi pantas.", ev: "1/1000s" },
  { code: "A", title: "A (Aperture Priority)", desc: "Pengguna menetapkan bukaan aperture untuk mengawal kabur latar.", ev: "f/1.8" },
  { code: "Scene", title: "Scene", desc: "Memilih mod automatik mengikut jenis subjek atau situasi (Potret, Malam, Sukan).", ev: "Preset" },
];

export const RESOLUTION_ZONES = [
  { id: "3r", title: "Cetakan 3R", spec: "3.5 × 5 inci · 1051 × 1500 (1.5 MP)", acceptId: "card_3r" },
  { id: "4r", title: "Cetakan 4R", spec: "4 × 6 inci · 1205 × 1795 (2.1 MP)", acceptId: "card_4r" },
  { id: "8r", title: "Cetakan 8R", spec: "8 × 10 inci · 2398 × 3000 (7.1 MP)", acceptId: "card_8r" },
  { id: "print_dpi", title: "Cetakan Profesional", spec: "300 – 4800 DPI", acceptId: "card_print" },
  { id: "screen_dpi", title: "Paparan Skrin / Web", spec: "72 – 300 DPI / PPI", acceptId: "card_screen" },
];

export const RESOLUTION_CARDS = [
  { id: "card_3r", label: "Foto Kenangan Mini (1.5 MP)", hint: "Sesuai untuk saiz cetakan paling kecil 3.5 × 5 inci." },
  { id: "card_4r", label: "Bingkai Foto Meja (2.1 MP)", hint: "Saiz piawai album gambar 4 × 6 inci." },
  { id: "card_8r", label: "Potret Bingkai Dinding (7.1 MP)", hint: "Memerlukan piksel lebih tinggi 2398 × 3000 untuk saiz 8 × 10 inci." },
  { id: "card_print", label: "Majalah & Poster Bercetak", hint: "Memerlukan ketumpatan titik dakwat pencetak tinggi (300–4800 DPI)." },
  { id: "card_screen", label: "Imej Laman Web & Slaid", hint: "Paparan monitor hanya perlukan 72–300 PPI supaya ringan dimuat." },
];

export const FORMAT_CHESTS = [
  {
    id: "RAW",
    name: "RAW",
    tagline: "Data Mentah Tanpa Proses",
    quality: 100,
    size: 95,
    desc: "Merakam gambar tanpa proses tambahan. Menyimpan maklumat cahaya penuh untuk suntingan profesional.",
  },
  {
    id: "JPEG",
    name: "JPEG",
    tagline: "Kecil & Meluas (Fine/Normal/Basic)",
    quality: 75,
    size: 25,
    desc: "Saiz fail kecil dan diterima secara meluas di web, telefon dan media sosial.",
  },
  {
    id: "TIFF",
    name: "TIFF",
    tagline: "Percetakan & Penerbitan",
    quality: 96,
    size: 85,
    desc: "Saiz fail besar dengan kualiti imej sangat baik, pilihan utama industri cetak dan majalah.",
  },
  {
    id: "BMP",
    name: "BMP",
    tagline: "Raster Tanpa Mampatan",
    quality: 88,
    size: 92,
    desc: "Format grafik raster untuk imej berwarna dan monokrom yang tidak boleh dimampatkan.",
  },
];

export const FORMAT_MISSIONS = [
  {
    id: "m1",
    client: "Kelab Media Sekolah",
    mission: "Muat naik 50 keping gambar hari sukan ke laman web sekolah supaya halaman pantas dibuka.",
    answer: "JPEG",
    reason: "JPEG mempunyai saiz fail paling kecil dengan pilihan Fine/Normal/Basic dan disokong semua pelayar web.",
  },
  {
    id: "m2",
    client: "Jurufoto Potret Diraja",
    mission: "Mahu merakam potret majlis tanpa sebarang proses mampatan kamera supaya bebas sunting warna nanti.",
    answer: "RAW",
    reason: "RAW menyimpan data mentah terus daripada sensor tanpa proses tambahan kamera.",
  },
  {
    id: "m3",
    client: "Sidang Redaksi Majalah",
    mission: "Hantar fail gambar kulit hadapan majalah sekolah ke kilang percetakan dengan kualiti tertinggi.",
    answer: "TIFF",
    reason: "TIFF mengekalkan kualiti imej yang sangat tinggi dan memang direka khusus untuk percetakan serta penerbitan.",
  },
  {
    id: "m4",
    client: "Makmal Sistem Grafik Asas",
    mission: "Simpan imej grafik raster berwarna dan monokrom dalam format asas yang tidak boleh dimampatkan.",
    answer: "BMP",
    reason: "BMP ialah format grafik raster bagi imej berwarna/monokrom yang tidak mengalami mampatan.",
  },
  {
    id: "m5",
    client: "Usahawan Katalog Digital",
    mission: "Hantar gambar produk melalui WhatsApp dan e-mel kepada pelanggan dengan saiz fail ringan.",
    answer: "JPEG",
    reason: "JPEG diterima secara meluas pada semua peranti dan sangat ringan untuk dihantar secara digital.",
  },
  {
    id: "m6",
    client: "Studio Suntingan Iklan",
    mission: "Perlukan fail cetakan poster pameran besar tanpa kehilangan butiran piksel selepas suntingan akhir.",
    answer: "TIFF",
    reason: "TIFF mengekalkan perincian tinggi tanpa artifak mampatan untuk hasil cetakan profesional.",
  },
];

export const CASE_STUDIES = [
  {
    id: "cs1",
    badge: "Kad Situasi 1 · Cetakan Majalah",
    title: "Kulit Hadapan Majalah Sekolah",
    scenario:
      "Kumpulan anda ditugaskan menyediakan gambar potret guru besar untuk dicetak pada kulit hadapan majalah sekolah bersaiz 8R di kilang percetakan.",
    correctRes: "300–4800 DPI (8R · 7.1 MP)",
    correctFormat: "TIFF",
    explanation:
      "Cetakan penerbitan bersaiz 8R memerlukan resolusi tinggi (300–4800 DPI / 7.1 MP) dan format TIFF bagi menjamin ketajaman dakwat cetakan.",
  },
  {
    id: "cs2",
    badge: "Kad Situasi 2 · Laman Web & Sosial",
    title: "Poster Hebahan Karnival di Portal Sekolah",
    scenario:
      "Guru penasihat mahu gambar poster karnival dimuat naik ke laman web sekolah dan disebarkan di media sosial supaya cepat dimuat oleh ibu bapa.",
    correctRes: "72–300 DPI (Paparan Skrin)",
    correctFormat: "JPEG",
    explanation:
      "Paparan skrin hanya memerlukan 72–300 DPI/PPI dan format JPEG menjadikan saiz fail kecil serta pantas dimuat turun.",
  },
  {
    id: "cs3",
    badge: "Kad Situasi 3 · Suntingan Profesional",
    title: "Rakaman Fotografi Pertandingan Peringkat Negeri",
    scenario:
      "Anda mengambil gambar pemandangan senja yang gelap dan bercadang menyunting kecerahan, warna serta kontras secara mendalam di makmal komputer nanti.",
    correctRes: "300–4800 DPI (Resolusi Tinggi)",
    correctFormat: "RAW",
    explanation:
      "Format RAW merakam data imej tanpa proses tambahan supaya pelarasan warna dan cahaya mengekalkan butiran asal pada resolusi tinggi.",
  },
  {
    id: "cs4",
    badge: "Kad Situasi 4 · Grafik Raster Asas",
    title: "Arkib Imej Raster Monokrom Sistem Lama",
    scenario:
      "Sebuah perisian papan tanda lama di makmal hanya membaca imej grafik raster monokrom/berwarna yang tidak dimampatkan bagi paparan skrin tempatan.",
    correctRes: "72–300 DPI (Paparan Skrin)",
    correctFormat: "BMP",
    explanation:
      "BMP ialah format grafik raster tanpa mampatan yang serasi untuk imej berwarna dan monokrom pada paparan skrin asas.",
  },
];

export const CASE_RES_OPTIONS = [
  "300–4800 DPI (8R · 7.1 MP)",
  "72–300 DPI (Paparan Skrin)",
  "300–4800 DPI (Resolusi Tinggi)",
];

export const CASE_FORMAT_OPTIONS = ["RAW", "JPEG", "TIFF", "BMP"];

export const KEPERLUAN_PAIRS = [
  { id: "k1", fn: "Memberikan gambaran tentang karya yang hendak disampaikan", cue: "Poster pameran seni memaparkan foto utama karya supaya pelawat terus faham temanya." },
  { id: "k2", fn: "Memberikan bayangan tentang langkah kerja jurufoto", cue: "Foto sudut rendah dan pencahayaan studio menunjukkan teknik rakaman jurufoto." },
  { id: "k3", fn: "Menghubungkan teks karya dengan kreativiti dan individual manusia", cue: "Artikel majalah digandingkan foto kreatif agar penulisan kelihatan hidup." },
  { id: "k4", fn: "Menerangkan konsep karya", cue: "Infografik kitar semula menggunakan foto sebenar untuk menjelaskan idea utama." },
  { id: "k5", fn: "Mencipta suasana dalam berkarya", cue: "Foto senja keemasan mewujudkan rasa tenang pada muka depan buku puisi." },
  { id: "k6", fn: "Merangsang minat pembaca terhadap keseluruhan pesanan", cue: "Foto makanan segar pada risalah membuatkan pembaca ingin membaca hingga habis." },
  { id: "k7", fn: "Menarik perhatian pembaca", cue: "Foto berimpak tinggi pada papan iklan menghentikan pandangan orang ramai." },
];

export const EXIT_TOPICS = [
  { id: "4.1.1", label: "4.1.1 Keperluan Fotografi" },
  { id: "4.1.2", label: "4.1.2 Fitur & Fungsi Kamera" },
  { id: "4.1.3-res", label: "4.1.3 Asas Resolusi (PPI/DPI)" },
  { id: "4.1.3-fmt", label: "4.1.3 Format Imej (RAW/JPEG/TIFF/BMP)" },
];

export const INITIAL_EXIT_TICKETS = [
  { id: "s1", name: "Aina Sofea", group: "Kump. 1", level: "faham", topic: "4.1.1", note: "Saya sudah faham 7 fungsi khusus fotografi melalui aktiviti Kotak Beracun!" },
  { id: "s2", name: "Danial Hakim", group: "Kump. 2", level: "bimbingan", topic: "4.1.3-res", note: "Masih sedikit keliru beza kegunaan PPI dengan DPI bila nak cetak poster." },
  { id: "s3", name: "Nurul Izzati", group: "Kump. 1", level: "faham", topic: "4.1.2", note: "Kamera 3D sangat membantu saya ingat kedudukan Dial Mode dan Shutter Button." },
  { id: "s4", name: "Haziq Irfan", group: "Kump. 3", level: "keliru", topic: "4.1.3-fmt", note: "Kenapa perlu guna TIFF kalau RAW pun kualiti tinggi untuk cetakan?" },
  { id: "s5", name: "Siti Balqis", group: "Kump. 2", level: "faham", topic: "4.1.2", note: "Sudah boleh bezakan mod S (Shutter Priority) dan A (Aperture Priority)." },
  { id: "s6", name: "Amirul Aiman", group: "Kump. 4", level: "bimbingan", topic: "4.1.3-res", note: "Perlukan lebih contoh kiraan saiz cetakan 3R, 4R dan 8R." },
  { id: "s7", name: "Farah Nabila", group: "Kump. 3", level: "faham", topic: "4.1.1", note: "Aktiviti banding dua gambar masa Set Induksi sangat jelas bezanya." },
  { id: "s8", name: "Syafiq Azman", group: "Kump. 4", level: "bimbingan", topic: "4.1.3-fmt", note: "Boleh ulang perbezaan BMP dengan JPEG kelas akan datang?" },
  { id: "s9", name: "Puteri Nadia", group: "Kump. 1", level: "faham", topic: "4.1.3-fmt", note: "Permainan Peti Format bantu saya ingat JPEG untuk web dan TIFF untuk cetak." },
  { id: "s10", name: "Adam Firdaus", group: "Kump. 2", level: "keliru", topic: "4.1.3-res", note: "Masih kurang pasti bila patut pilih 300 DPI berbanding 72 DPI." },
];

export const SET_INDUKSI_IMAGES = {
  a: {
    id: "a",
    label: "Gambar A",
    badge: "Menggunakan Konsep Imej Fotografi",
    src: "/activities/set-induksi-dengan-fotografi.jpg",
    alt: "Barista menuang latte art dengan komposisi dan pencahayaan fotografi profesional",
  },
  b: {
    id: "b",
    label: "Gambar B",
    badge: "Tidak Menggunakan Konsep Imej Fotografi",
    src: "/activities/set-induksi-tanpa-fotografi.jpg",
    alt: "Barista menuang susu secara rawak dengan kilat flash keras dan latar dapur berserabut",
  },
};

export const SET_INDUKSI_ZONES = [
  { id: "a_pro", imageId: "a", kind: "pro", title: "Kelebihan Gambar A", capacity: 2 },
  { id: "a_con", imageId: "a", kind: "con", title: "Kekurangan Gambar A", capacity: 2 },
  { id: "b_pro", imageId: "b", kind: "pro", title: "Kelebihan Gambar B", capacity: 2 },
  { id: "b_con", imageId: "b", kind: "con", title: "Kekurangan Gambar B", capacity: 2 },
];

export const SET_INDUKSI_CARDS = [
  {
    id: "si1",
    text: "Komposisi & fokus subjek kemas — latar belakang kabur menonjolkan barista dan cawan kopi.",
    targetZone: "a_pro",
    groupLabel: "Kump. 1",
    colorTheme: "yellow",
  },
  {
    id: "si2",
    text: "Pencahayaan lembut & tona hangat menjadikan imej lebih profesional dan sesuai untuk promosi grafik.",
    targetZone: "a_pro",
    groupLabel: "Kump. 2",
    colorTheme: "blue",
  },
  {
    id: "si3",
    text: "Memerlukan masa perancangan, susunan ruang yang kemas serta sudut rakaman yang teliti.",
    targetZone: "a_con",
    groupLabel: "Kump. 3",
    colorTheme: "green",
  },
  {
    id: "si4",
    text: "Perlu kemahiran kawalan kamera dan pencahayaan yang sesuai untuk menghasilkan kualiti konsisten.",
    targetZone: "a_con",
    groupLabel: "Kump. 4",
    colorTheme: "pink",
  },
  {
    id: "si5",
    text: "Cepat dan mudah dirakam secara spontan tanpa memerlukan persediaan atau peralatan khas.",
    targetZone: "b_pro",
    groupLabel: "Kump. 1",
    colorTheme: "yellow",
  },
  {
    id: "si6",
    text: "Memaparkan situasi kerja sebenar secara langsung tanpa susunan atau pengarahan subjek.",
    targetZone: "b_pro",
    groupLabel: "Kump. 2",
    colorTheme: "blue",
  },
  {
    id: "si7",
    text: "Latar belakang dapur berserabut (tong sampah, wayar, kain lap) mengganggu tumpuan penonton.",
    targetZone: "b_con",
    groupLabel: "Kump. 3",
    colorTheme: "green",
  },
  {
    id: "si8",
    text: "Cahaya flash terus terlalu keras dan bingkai memotong kepala subjek sehingga kelihatan kurang kemas.",
    targetZone: "b_con",
    groupLabel: "Kump. 4",
    colorTheme: "pink",
  },
];

export const SET_INDUKSI_SUMMARY = {
  praise:
    "Syabas kepada semua kumpulan atas sumbang saran dan kerjasama aktif mengenal pasti perbezaan kedua-dua imej!",
  points: [
    {
      label: "Gambar A (Konsep Imej Fotografi)",
      detail:
        "Mengaplikasikan pencahayaan lembut, komposisi terancang, sudut paras mata serta kedalaman medan (bokeh) — terus membina suasana profesional, menyokong konsep reka bentuk grafik, dan menarik perhatian pembaca.",
    },
    {
      label: "Gambar B (Tanpa Konsep Imej Fotografi)",
      detail:
        "Dirakam secara spontan menggunakan flash terus dari sudut atas tanpa mengawal latar belakang, menyebabkan gangguan visual (tong sampah, wayar) dan pembingkaian kepala subjek terpotong.",
    },
  ],
};
