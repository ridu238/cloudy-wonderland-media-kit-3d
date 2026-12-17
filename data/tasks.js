/**
 * Senarai 12 Tugasan Rasmi untuk Bar Kemajuan (Task-Based Progress Bar)
 * Merangkumi 6 permainan/aktiviti interaktif + 1 Exit Ticket + 5 Kuiz Gimkit.
 */

export const TASK_PROGRESS_STORAGE_KEY = "cw_completed_tasks_v1";

export const TASKS = [
  // Set Induksi (Royal Projection Hall)
  {
    id: "set_induksi_banding",
    resourceKey: "set_induksi_banding",
    title: "Set Induksi: Banding 2 Gambar",
    subtitle: "Royal Projection Hall · Engage (10 Minit)",
    group: "Set Induksi (Engage)",
    sceneId: "royal-projection-hall",
    manualConfirm: false,
    hint: "Padankan 8 kad kelebihan & kekurangan 2 gambar",
  },

  // Aktiviti Interaktif (Royal Workshop)
  {
    id: "aktiviti_kotak_beracun",
    resourceKey: "aktiviti_kotak_beracun",
    title: "Aktiviti Kotak Beracun",
    subtitle: "Royal Workshop · Stesen 1",
    group: "Aktiviti Interaktif",
    sceneId: "royal-workshop",
    manualConfirm: true,
    hint: "Mainkan video lagu atau tekan Tanda Selesai",
  },
  {
    id: "aktiviti_padanan",
    resourceKey: "aktiviti_padanan",
    title: "Padanan Fitur Kamera 3D",
    subtitle: "Royal Workshop · Stesen 2 (9 Bahagian)",
    group: "Aktiviti Interaktif",
    sceneId: "royal-workshop",
    manualConfirm: false,
    hint: "Padankan kesemua 9 bahagian kamera 3D",
  },
  {
    id: "aktiviti_masalah",
    resourceKey: "aktiviti_masalah",
    title: "Penyelesaian Masalah (Kad Situasi)",
    subtitle: "Royal Workshop · Stesen 3",
    group: "Aktiviti Interaktif",
    sceneId: "royal-workshop",
    manualConfirm: false,
    hint: "Selesaikan semua kad situasi kumpulan",
  },

  // Makmal Eksplorasi (Royal Discovery Laboratory)
  {
    id: "lab_resolution",
    resourceKey: "lab_resolution",
    title: "Resolution Explorer (Drag & Drop)",
    subtitle: "Discovery Lab · Stesen 2 (5/5)",
    group: "Makmal Eksplorasi",
    sceneId: "royal-discovery-lab",
    stationId: "resolution-format-explorer",
    manualConfirm: false,
    hint: "Lengkapkan 5/5 padanan Drag & Drop resolusi",
  },
  {
    id: "lab_format",
    resourceKey: "lab_format",
    title: "Image Format Explorer (Peti Format)",
    subtitle: "Discovery Lab · Stesen 3",
    group: "Makmal Eksplorasi",
    sceneId: "royal-discovery-lab",
    stationId: "resolution-format-explorer",
    manualConfirm: false,
    hint: "Selesaikan semua misi peti format RAW/JPEG/TIFF/BMP",
  },
  {
    id: "lab_keperluan",
    resourceKey: "lab_keperluan",
    title: "Padanan 7 Fungsi Fotografi",
    subtitle: "Discovery Lab · Galeri Rujukan (7/7)",
    group: "Makmal Eksplorasi",
    sceneId: "royal-discovery-lab",
    stationId: "photography-gallery",
    manualConfirm: false,
    hint: "Padankan kesemua 7 fungsi khusus fotografi",
  },

  // Kuiz & Penilaian (Royal Challenge Arena)
  {
    id: "kuiz_keperluan",
    resourceKey: "kuiz_keperluan",
    title: "Kuiz 1: Keperluan Fotografi",
    subtitle: "Challenge Arena · Podium 1 (Gimkit)",
    group: "Kuiz & Penilaian",
    sceneId: "royal-challenge-arena",
    manualConfirm: true,
    hint: "Jawab kuiz Gimkit lalu tekan Tanda Selesai",
  },
  {
    id: "kuiz_penerangan",
    resourceKey: "kuiz_penerangan",
    title: "Kuiz 2: Penerangan Keperluan",
    subtitle: "Challenge Arena · Podium 2 (Gimkit)",
    group: "Kuiz & Penilaian",
    sceneId: "royal-challenge-arena",
    manualConfirm: true,
    hint: "Jawab kuiz Gimkit lalu tekan Tanda Selesai",
  },
  {
    id: "kuiz_fitur",
    resourceKey: "kuiz_fitur",
    title: "Kuiz 3: Fitur Kamera",
    subtitle: "Challenge Arena · Podium 3 (Gimkit)",
    group: "Kuiz & Penilaian",
    sceneId: "royal-challenge-arena",
    manualConfirm: true,
    hint: "Jawab kuiz Gimkit lalu tekan Tanda Selesai",
  },
  {
    id: "kuiz_resolusi",
    resourceKey: "kuiz_resolusi",
    title: "Kuiz 4: Resolusi Imej",
    subtitle: "Challenge Arena · Podium 4 (Gimkit)",
    group: "Kuiz & Penilaian",
    sceneId: "royal-challenge-arena",
    manualConfirm: true,
    hint: "Jawab kuiz Gimkit lalu tekan Tanda Selesai",
  },
  {
    id: "kuiz_format",
    resourceKey: "kuiz_format",
    title: "Kuiz 5: Format Imej",
    subtitle: "Challenge Arena · Podium 5 (Gimkit)",
    group: "Kuiz & Penilaian",
    sceneId: "royal-challenge-arena",
    manualConfirm: true,
    hint: "Jawab kuiz Gimkit lalu tekan Tanda Selesai",
  },
  {
    id: "exit_ticket",
    resourceKey: "exit_ticket",
    title: "Exit Ticket & Refleksi Kelas",
    subtitle: "Challenge Arena · Penutup RPH",
    group: "Kuiz & Penilaian",
    sceneId: "royal-challenge-arena",
    manualConfirm: false,
    hint: "Hantar satu kad Exit Ticket refleksi kelas",
  },
];

export const TASK_BY_RESOURCE = Object.fromEntries(
  TASKS.map((t) => [t.resourceKey, t])
);
// Juga petakan lab_camera ke tugasan padanan kamera 3D
TASK_BY_RESOURCE.lab_camera = TASK_BY_RESOURCE.aktiviti_padanan;
