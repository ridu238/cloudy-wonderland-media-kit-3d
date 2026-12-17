/**
 * Pusat Pautan Bahan Pengajaran — Cloudy Wonderland (Pixel Playground)
 *
 * Cara guna:
 * Tampal pautan biasa (YouTube, Google Slides, Google Drive PDF, Google Docs, Canva, Wordwall, Quizizz)
 * pada medan `url` di bawah. Aplikasi akan menukar pautan ke mod embed secara automatik
 * dan memaparkannya terus di dalam modal tanpa membuka tab browser baharu.
 */

export const RESOURCES = {
  // Babak 01 & 02 (Slaid Interaktif Dalam App — Tema Cloudy & Princess)
  dskp_standard: {
    title: "Standard Kandungan & Pembelajaran (4.1 – 4.3)",
    category: "4.0 Reka Bentuk Grafik Digital · Slaid Rasmi DSKP",
    type: "deck",
    deckKey: "dskp_standard",
    url: "",
    summary:
      "4.1 Fotografi Digital (MS 36–37), 4.2 Manipulasi Imej Digital (MS 38–40), dan 4.3 Ilustrasi Imej Digital (MS 41–42) lengkap dengan Standard Pembelajaran, Catatan, Nilai dan Standard Prestasi TP 1–6.",
  },
  panduan_pengguna: {
    title: "Royal Guidebook — Panduan Pengguna",
    category: "Panduan · Manual Interaktif",
    type: "deck",
    deckKey: "panduan_pengguna",
    url: "",
    summary:
      "Manual lengkap navigasi 9 dunia Cloudy Wonderland, kawalan Auto-Masuk, muzik latar, dan alur kelas RPH 1 (60 minit).",
  },

  // Babak 03: Castle of Five Pillars (Objektif Pembelajaran — Paparan Terus)
  obj_1: {
    title: "Menara 1: Menyenaraikan Keperluan Fotografi",
    category: "Objektif Pembelajaran · Castle of Five Pillars",
    type: "direct",
    pillarNum: "01",
    pillarGroup: ["obj_1", "obj_2", "obj_3", "obj_4", "obj_5"],
    url: "",
    summary:
      "Menyenaraikan sekurang-kurangnya 3 daripada 7 keperluan khusus imej fotografi.",
  },
  obj_2: {
    title: "Menara 2: Menjelaskan Keperluan Fotografi",
    category: "Objektif Pembelajaran · Castle of Five Pillars",
    type: "direct",
    pillarNum: "02",
    pillarGroup: ["obj_1", "obj_2", "obj_3", "obj_4", "obj_5"],
    url: "",
    summary:
      "Menjelaskan sekurang-kurangnya 3 daripada 7 keperluan khusus imej fotografi.",
  },
  obj_3: {
    title: "Menara 3: Menerangkan Fitur Kamera",
    category: "Objektif Pembelajaran · Castle of Five Pillars",
    type: "direct",
    pillarNum: "03",
    pillarGroup: ["obj_1", "obj_2", "obj_3", "obj_4", "obj_5"],
    url: "",
    summary:
      "Menerangkan sekurang-kurangnya 4 daripada 9 fitur dan fungsi kamera digital.",
  },
  obj_4: {
    title: "Menara 4: Menetapkan Asas Resolusi",
    category: "Objektif Pembelajaran · Castle of Five Pillars",
    type: "direct",
    pillarNum: "04",
    pillarGroup: ["obj_1", "obj_2", "obj_3", "obj_4", "obj_5"],
    url: "",
    summary:
      "Menetapkan 2 daripada 4 asas resolusi fotografi yang bersesuaian.",
  },
  obj_5: {
    title: "Menara 5: Menetapkan Format Imej",
    category: "Objektif Pembelajaran · Castle of Five Pillars",
    type: "direct",
    pillarNum: "05",
    pillarGroup: ["obj_1", "obj_2", "obj_3", "obj_4", "obj_5"],
    url: "",
    summary:
      "Menetapkan 1 daripada 4 format imej fotografi yang bersesuaian.",
  },

  // Babak 04: Royal Projection Hall (Set Induksi & Slaid Pengenalan Dunia Fotografi)
  set_induksi_banding: {
    title: "Set Induksi: Banding 2 Imej Fotografi (Drag & Drop)",
    category: "Set Induksi · Model 5E (Engage · 10 Minit)",
    type: "interactive",
    interactiveKey: "set_induksi",
    url: "",
    summary:
      "Perbincangan kumpulan & seret kad kertas warna kelebihan dan kekurangan bagi gambar menggunakan konsep imej fotografi vs tidak menggunakan konsep imej fotografi.",
  },
  proj_pengenalan: {
    title: "Skrin 1: 4.1.1 Pengenalan Fotografi Digital",
    category: "Slaid Pengenalan · 4.1.1 (m.s. 136)",
    type: "deck",
    deckKey: "proj_pengenalan",
    url: "",
    summary:
      "Maksud fotografi, media penggunaan, kepentingan serta empat peranan imej foto dalam karya grafik.",
  },
  proj_keperluan: {
    title: "Skrin 2: 4.1.1 Tujuh Fungsi Khusus Imej Fotografi",
    category: "Slaid Pengenalan · 4.1.1 (m.s. 136)",
    type: "deck",
    deckKey: "proj_keperluan",
    url: "",
    summary:
      "Tujuh fungsi khusus imej fotografi dalam menyampaikan konsep, suasana, dan menarik perhatian pembaca.",
  },
  proj_fitur: {
    title: "Skrin 3: 4.1.2 Fitur dan Fungsi Kamera Digital",
    category: "Slaid Pengenalan · 4.1.2 (m.s. 137–139)",
    type: "deck",
    deckKey: "proj_fitur",
    url: "",
    summary:
      "Empat jenis kamera digital, sembilan fitur dan fungsi kamera, serta enam contoh mod pada Dial Mode.",
  },
  proj_resolusi: {
    title: "Skrin 4: 4.1.3 Asas Resolusi & Saiz Imej",
    category: "Slaid Pengenalan · 4.1.3 (m.s. 140–141)",
    type: "deck",
    deckKey: "proj_resolusi",
    url: "",
    summary:
      "Empat asas resolusi (Pixel, Megapixel, PPI, DPI) serta contoh ukuran cetakan 3R, 4R dan 8R.",
  },
  proj_format: {
    title: "Skrin 5: 4.1.3 Format Fail & Pemilihan Resolusi",
    category: "Slaid Pengenalan · 4.1.3 (m.s. 140–141)",
    type: "deck",
    deckKey: "proj_format",
    url: "",
    summary:
      "Empat format imej utama (RAW, JPEG, TIFF, BMP) serta pemilihan resolusi untuk cetakan berbanding paparan skrin.",
  },

  // Babak 05: Royal Knowledge Library (Nota Infografik & Buku Teks)
  nota_keperluan: {
    title: "Rak 1: 4.1.1 Mengapa Fotografi Penting (7 Fungsi Khusus)",
    category: "Nota Pembelajaran · Buku Teks m.s. 136",
    type: "image",
    imageSrc: "/notes/nota-4-1-1-keperluan.jpg",
    noteGroup: ["nota_keperluan", "nota_fitur", "nota_resolusi", "nota_format"],
    url: "",
    summary:
      "Nota infografik 4.1.1: Maksud & penggunaan fotografi, peranan imej foto, serta tujuh fungsi khusus imej fotografi.",
  },
  nota_fitur: {
    title: "Rak 2: 4.1.2 Mengenali Kamera Digital & 9 Bahagiannya",
    category: "Nota Pembelajaran · Buku Teks m.s. 137–139",
    type: "image",
    imageSrc: "/notes/nota-4-1-2-kamera.jpg",
    noteGroup: ["nota_keperluan", "nota_fitur", "nota_resolusi", "nota_format"],
    url: "",
    summary:
      "Nota infografik 4.1.2: Empat jenis kamera digital, sembilan fitur & fungsi kamera digital, serta contoh mod pada Dial Mode.",
  },
  nota_resolusi: {
    title: "Rak 3: 4.1.3 Asas Resolusi & Saiz Cetakan",
    category: "Nota Pembelajaran · Buku Teks m.s. 140–141",
    type: "image",
    imageSrc: "/notes/nota-4-1-3-resolusi-format.jpg",
    noteGroup: ["nota_keperluan", "nota_fitur", "nota_resolusi", "nota_format"],
    url: "",
    summary:
      "Nota infografik 4.1.3: Asas resolusi imej (Pixel, MP, PPI, DPI), contoh saiz cetakan 3R/4R/8R, serta pemilihan resolusi cetakan vs skrin.",
  },
  nota_format: {
    title: "Rak 4: 4.1.3 Empat Format Fail Imej (RAW, JPEG, TIFF, BMP)",
    category: "Nota Pembelajaran · Buku Teks m.s. 140–141",
    type: "image",
    imageSrc: "/notes/nota-4-1-3-resolusi-format.jpg",
    noteGroup: ["nota_keperluan", "nota_fitur", "nota_resolusi", "nota_format"],
    url: "",
    summary:
      "Nota infografik 4.1.3: Perbandingan empat format fail imej utama — RAW, JPEG, TIFF, dan BMP mengikut tujuan kegunaan.",
  },
  buku_teks_pdf: {
    title: "Buku Teks Digital — Fotografi Digital",
    category: "Buku Teks · Scribd",
    type: "pdf",
    url: "https://www.scribd.com/embeds/570882715/content?start_page=1&view_mode=scroll",
    summary:
      "Paparan terus Buku Teks Digital (Reka Bentuk Grafik Digital Tingkatan 4 & 5) tanpa meninggalkan babak semasa.",
  },

  // Babak 06: Royal Workshop (Aktiviti Interaktif)
  aktiviti_kotak_beracun: {
    title: "Stesen 1: Aktiviti Kotak Beracun",
    category: "Aktiviti Interaktif · Langkah 1 RPH (Explore · 10 Minit)",
    type: "image-video",
    imageSrc: "/activities/kotak-beracun.jpg",
    videoUrl: "https://youtu.be/RO75uUZiAw0?si=4VdtWGNczyYqjJdK",
    videoBtnLabel: "▶ Mainkan Video Lagu Kotak Beracun",
    url: "",
    summary:
      "Langkah 1 (Explore — 10 minit): Murid mengedarkan squishy mengikut muzik. Murid yang memegangnya apabila muzik berhenti menyatakan keperluan fotografi dalam reka bentuk grafik.",
  },
  aktiviti_padanan: {
    title: "Stesen 2: Padanan Fitur Kamera 3D (Bebas 360°)",
    category: "Aktiviti Interaktif · Langkah 2 RPH (Explain)",
    type: "interactive",
    interactiveKey: "padanan3d",
    url: "",
    summary:
      "Langkah 2 (Explain — 20 minit): Pusing model kamera DSLR 3D 360° dan seret kesemua 9 nama fitur ke pin bahagian kamera yang betul.",
  },
  aktiviti_masalah: {
    title: "Stesen 3: Penyelesaian Masalah Fotografi (Kad Situasi)",
    category: "Aktiviti Interaktif · Langkah 3 RPH (Elaborate)",
    type: "interactive",
    interactiveKey: "casestudy",
    url: "",
    summary:
      "Langkah 3 (Elaborate — 15 minit): Seret pilihan asas resolusi dan format imej yang paling tepat bagi setiap kad situasi kumpulan.",
  },

  // Babak 07: Royal Cinema Garden (Video & Bahan Pengajaran)
  vid_keperluan: {
    title: "Skrin 1: Video Keperluan Fotografi",
    category: "Video Pengajaran · 3 Video Pilihan",
    type: "video",
    url: "https://www.youtube.com/watch?v=pIYUkaoF_WE",
    videos: [
      {
        title: "PSV Tingkatan 3 | Seni Foto (Kamera & Peranti Pengimejan)",
        channel: "Cikgu Maddi Channel",
        duration: "10:53",
        url: "https://www.youtube.com/watch?v=pIYUkaoF_WE",
      },
      {
        title: "ASAS FOTOGRAFI MPU24021",
        channel: "Salman Fitri",
        duration: "21:04",
        url: "https://www.youtube.com/watch?v=qlFuAPKQpuA",
      },
      {
        title: "Sukses SPM: Reka Bentuk Grafik Digital (Penghasilan Karya)",
        channel: "DidikTV / ntv7malaysia",
        duration: "49:53",
        url: "https://www.youtube.com/watch?v=p3RUjSHHERY",
      },
    ],
    summary: "Tayangan video ringkas mengenai kepentingan fotografi dalam komunikasi visual.",
  },
  vid_kamera_ai: {
    title: "Skrin 2: Demonstrasi Kamera Digital (Video AI 9 Fitur)",
    category: "Video Pengajaran · Langkah 2 RPH · 3 Video Pilihan",
    type: "video",
    url: "https://www.youtube.com/watch?v=Z5ahLkcFGk8",
    videos: [
      {
        title: "Tutorial Cara Mudah Guna DSLR & Teknik Fotografi Mudah",
        channel: "ALFA FOTO",
        duration: "16:30",
        url: "https://www.youtube.com/watch?v=Z5ahLkcFGk8",
      },
      {
        title: "ISO, Shutter Speed & Aperture",
        channel: "ML Studios",
        duration: "3:35",
        url: "https://www.youtube.com/watch?v=sCbwmygSx2w",
      },
      {
        title: "Seni Foto: Kamera dan Peranti Pengimejan KSSM",
        channel: "Cikgu Jue Channel",
        duration: "14:48",
        url: "https://www.youtube.com/watch?v=4Qm5lUAvEPY",
      },
    ],
    summary:
      "Video demonstrasi yang menerangkan fitur dan fungsi kamera digital sebelum aktiviti padanan berpasangan.",
  },
  vid_resolusi: {
    title: "Skrin 3: Penerangan Resolusi",
    category: "Video Pengajaran · 3 Video Pilihan",
    type: "video",
    url: "https://www.youtube.com/watch?v=c4jrmMQ6T-o",
    videos: [
      {
        title: "Imej Digital: Resolusi",
        channel: "Cikgu Deivany",
        duration: "1:07",
        url: "https://www.youtube.com/watch?v=c4jrmMQ6T-o",
      },
      {
        title: "Amali Banding Kualiti Imej Berdasarkan Perbezaan Resolusi (T4 KSSM)",
        channel: "Cikgu Saifulazizi",
        duration: "5:32",
        url: "https://www.youtube.com/watch?v=eqNsTH31K2w",
      },
      {
        title: "Banding Kualiti & Saiz Imej (Resolusi & Kedalaman Warna)",
        channel: "Penang Digital Movers",
        duration: "9:57",
        url: "https://www.youtube.com/watch?v=38VQwaZRe6E",
      },
    ],
    summary: "Video penerangan asas resolusi imej dan kesannya terhadap kualiti paparan serta cetakan.",
  },
  vid_format: {
    title: "Skrin 4: Penerangan Format Imej",
    category: "Video Pengajaran · 2 Video Pilihan",
    type: "video",
    url: "https://www.youtube.com/watch?v=tNC2AwA5n10",
    videos: [
      {
        title: "Format Fail Imej Digital (5 Jenis Fail)",
        channel: "Cikgu Teo",
        duration: "6:33",
        url: "https://www.youtube.com/watch?v=tNC2AwA5n10",
      },
      {
        title: "Perbezaan antara PNG dan JPEG",
        channel: "Fakhrusy Syakirin",
        duration: "2:48",
        url: "https://www.youtube.com/watch?v=D-vk-5ZEfJA",
      },
    ],
    summary: "Video penerangan perbezaan format fail imej RAW, JPEG, TIFF, dan BMP.",
  },
  vid_rumusan: {
    title: "Skrin 5: Video Rumusan Keseluruhan",
    category: "Video Pengajaran · 15 Babak (720p)",
    type: "video",
    url: "/videos/video-rangkuman-topik.mp4",
    summary: "Video rumusan keseluruhan topik Fotografi Digital Tingkatan 4.",
  },

  // Babak 08: Royal Challenge Arena (Kuiz & Exit Ticket)
  kuiz_keperluan: {
    title: "Podium 1: Kuiz Keperluan Fotografi",
    category: "Uji Kefahaman · Gimkit",
    type: "quiz",
    url: "https://www.gimkit.com/join/6b1ff7e521adb36deaa9a04e",
    summary: "Soalan uji kefahaman berkaitan tujuh keperluan fotografi dalam reka bentuk grafik.",
  },
  kuiz_penerangan: {
    title: "Podium 2: Penerangan Keperluan",
    category: "Uji Kefahaman · Gimkit",
    type: "quiz",
    url: "https://www.gimkit.com/join/6b1ff85ecd235700ddc13f56",
    summary: "Cabaran menerangkan situasi sebenar penggunaan fotografi dalam media visual.",
  },
  kuiz_fitur: {
    title: "Podium 3: Kuiz Fitur Kamera",
    category: "Uji Kefahaman · Gimkit",
    type: "quiz",
    url: "https://www.gimkit.com/join/6b1ff896a6abb8c91dce303e",
    summary: "Kuiz mengenal pasti 9 fitur dan fungsi utama kamera digital.",
  },
  kuiz_resolusi: {
    title: "Podium 4: Kuiz Resolusi",
    category: "Uji Kefahaman · Gimkit",
    type: "quiz",
    url: "https://www.gimkit.com/join/6b1ff8d62bfcd4de634d8e2d",
    summary: "Kuiz menguji pemilihan asas resolusi bagi kegunaan skrin dan percetakan.",
  },
  kuiz_format: {
    title: "Podium 5: Kuiz Format Imej",
    category: "Uji Kefahaman · Gimkit",
    type: "quiz",
    url: "https://www.gimkit.com/join/6b1ff90a0c06cf2e6f7d2d90",
    summary: "Kuiz perbandingan format fail imej RAW, JPEG, TIFF, dan BMP.",
  },
  exit_ticket: {
    title: "Penutup RPH: Exit Ticket & Analisis Kefahaman Kelas",
    category: "Penutup · Evaluate (5 Minit · Simulasi Tanpa Database)",
    type: "interactive",
    interactiveKey: "exit_ticket",
    url: "",
    summary:
      "Mengumpulkan respon kefahaman murid sepanjang kelas, menganalisis subtopik terlemah serta menjana cadangan penambahbaikan dan tindakan susulan.",
  },

  // Babak 09: Royal Discovery Laboratory (Permainan & Simulasi Interaktif)
  lab_camera: {
    title: "Stesen 1: Camera Explorer 3D (9 Bahagian Kamera)",
    category: "Eksplorasi & Praktikal · Model 3D 360°",
    type: "interactive",
    interactiveKey: "camera3d",
    url: "",
    summary:
      "Terokai kamera DSLR 3D 360°, uji Dial Mode & Flash secara langsung, atau mainkan mod padanan 9 bahagian kamera.",
  },
  lab_resolution: {
    title: "Stesen 2: Resolution Explorer (Simulator & Drag-Drop)",
    category: "Eksplorasi & Praktikal · Langkah 3 RPH",
    type: "interactive",
    interactiveKey: "resolution",
    url: "",
    summary:
      "Uji tahap piksel dan DPI secara langsung pada kanvas serta padankan saiz cetakan 3R, 4R, 8R dan DPI.",
  },
  lab_format: {
    title: "Stesen 3: Image Format Explorer (Peti RAW · JPEG · TIFF · BMP)",
    category: "Eksplorasi & Praktikal · Langkah 3 RPH",
    type: "interactive",
    interactiveKey: "format",
    url: "",
    summary:
      "Seret kad misi klien ke dalam peti format RAW, JPEG, TIFF atau BMP yang betul.",
  },
  lab_keperluan: {
    title: "Galeri Rujukan: Padanan 7 Fungsi Khusus Fotografi",
    category: "Eksplorasi & Praktikal · 4.1.1",
    type: "interactive",
    interactiveKey: "keperluan",
    url: "",
    summary:
      "Padankan kesemua 7 fungsi khusus imej fotografi dengan contoh karya grafik sebenar.",
  },
};

/**
 * Tukar URL biasa (YouTube, Google Slides, Google Drive, Google Docs, Canva)
 * kepada URL embed yang selamat dipaparkan di dalam <iframe> tanpa buka tab baru.
 */
export function toEmbedUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return "";
  const url = rawUrl.trim();
  if (!url) return "";

  try {
    // YouTube watch / youtu.be / shorts
    const ytWatch = url.match(/(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/shorts\/)([A-Za-z0-9_-]{6,})/);
    if (ytWatch) {
      return `https://www.youtube.com/embed/${ytWatch[1]}?rel=0`;
    }

    // Google Slides
    const gSlides = url.match(/docs\.google\.com\/presentation\/d\/([A-Za-z0-9_-]+)/);
    if (gSlides) {
      return `https://docs.google.com/presentation/d/${gSlides[1]}/embed?start=false&loop=false&delayms=3000`;
    }

    // Google Docs
    const gDocs = url.match(/docs\.google\.com\/document\/d\/([A-Za-z0-9_-]+)/);
    if (gDocs) {
      return `https://docs.google.com/document/d/${gDocs[1]}/preview`;
    }

    // Google Drive file / PDF
    const gDrive = url.match(/drive\.google\.com\/file\/d\/([A-Za-z0-9_-]+)/);
    if (gDrive) {
      return `https://drive.google.com/file/d/${gDrive[1]}/preview`;
    }

    // Canva design
    if (url.includes("canva.com/design/")) {
      const base = url.replace(/\/edit(\?.*)?$/, "/view");
      return base.includes("?") ? `${base}&embed` : `${base}?embed`;
    }

    return url;
  } catch {
    return url;
  }
}
