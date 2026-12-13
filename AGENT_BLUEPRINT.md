# AGENT_BLUEPRINT.md — Cloudy Wonderland: Pixel Playground (Media Kit 3D)

> **Dokumen Serahan & Spesifikasi Teknikal Lengkap untuk Next Agent.**  
> Baca keseluruhan dokumen ini sebelum mengubah sebarang kod atau aset. Semua laluan fail, bilangan frame, dimensi gambar, dan keputusan reka bentuk dalam dokumen ini adalah berdasarkan audit sebenar workspace `c:\Users\HP\OneDrive\Desktop\media kit 3d`.

---

## 1. Ringkasan Projek & Keputusan Terkunci (Locked Decisions)

- **Tajuk Projek:** **Cloudy Wonderland — Pixel Playground** *(Fotografi Digital, Tingkatan 4)*
- **Stack Teknologi:** Next.js 15 (`App Router`), React 19, Framer Motion 11 (`useScroll`, `useSpring`, `useMotionValueEvent`, `AnimatePresence`), HTML5 `<canvas>` 2D.
- **Konsep Navigasi — Bar-by-Bar / Scene-by-Scene:**
  - Setiap dunia (01–09) dan babak khas dimuatkan sebagai **babak berasingan** (bukan satu halaman scroll panjang yang memuatkan kesemua 700+ frame serentak) untuk mengelakkan penggunaan RAM berlebihan pada laptop/projektor kelas dan membolehkan guru melompat terus ke mana-mana bahagian semasa mengajar.
  - Dilengkapi **Royal Sidebar (Menu 1–12)**, **Bar Pengajaran Kelas RPH 1 (60 Minit / 5E)** di bahagian bawah, **Beg Bahan Guru** di penjuru skrin, dan **Butang Khusus Profil Pembangun** (`MC2` / Royal Throne Room).
- **Aset Dikeluarkan (LARANGAN KERAS):**
  - Folder `MC/` dan folder `public/frames/` (yang kini mengandungi salinan `MC/`) **DILARANG** digunakan di dalam web. Keluarkan daripada mana-mana laluan atau komponen apabila menyusun `public/`.
- **Paparan Pautan Dalam App (Zero New Tab):**
  - Semua slaid, video, nota, buku teks, kuiz, dan pautan luar akan ditambah kemudian oleh pengguna sebagai URL di `data/resources.js`.
  - **WAJIB** paparkan semua sumber tersebut terus di dalam **In-App Royal Modal (`<iframe>`)** — **JANGAN** gunakan `target="_blank"` atau `window.open()` untuk membuka tab browser baharu.

---

## 2. Inventori Aset, Struktur `public/` & Pitfall Kritikal

Next.js hanya boleh menyajikan fail statik dari folder `public/`. Pada masa ini, folder gambar berada di root projek (`kapal/`, `train/`, dll.). Fasa pertama pembangunan mesti memindahkan atau menyalin aset ke dalam `public/scenes/` dan `public/ui/` mengikut jadual berikut:

### 2.1 Jadual Pemetaan Aset

| Sumber Semasa (Root) | Destinasi Sasaran (`public/`) | Bilangan & Dimensi Sebenar | Kegunaan & Nota |
|---|---|---|---|
| `kapal/` | `public/scenes/kapal/` | 121 JPEG (`1280x720`) | **01. Royal Airship** (`ezgif-frame-001.jpg` … `121.jpg`) |
| `train/` | `public/scenes/train/` | 81 JPEG (`1280x720`) | **02. Royal Cloud Express** & **03. Castle of Five Pillars** *(rujuk pitfall di bawah!)* |
| `library/` | `public/scenes/library/` | 56 JPEG (`1280x720`) | **05. Royal Knowledge Library** (`001` … `056`) |
| `racun/` | `public/scenes/racun/` | 56 JPEG (`1280x720`) | **06. Royal Workshop** (`001` … `056`) |
| `cinema/` | `public/scenes/cinema/` | 60 JPEG (`1280x720`) | Dikongsi oleh **04. Royal Projection Hall** & **07. Royal Cinema Garden** (`001` … `060`) |
| `kuiz/` | `public/scenes/kuiz/` | 60 JPEG (`1280x720`) | **08. Royal Challenge Arena** (`001` … `060`) |
| `MC2/` | `public/scenes/mc2/` | 101 JPEG (`1280x720`) | **Babak Khas: Profil Pembangun / Royal Throne Room** (`001` … `101`) |
| `stesen/` | `public/scenes/stesen/` | 4 PNG (`2720x1530`) | **09. Royal Discovery Laboratory** (`mainstesen.png`, `stesen1.png`, `stesen2.png`, `stesen3.png`) |
| `button/button_tegak.png` | `public/ui/button-center.png` | PNG (`2048x2048`, alpha=0) | Butang permata menghadap depan/tengah |
| `button/button_hadap_kiri.png` | `public/ui/button-left.png` | PNG (`2048x2048`, alpha=0) | Butang perspektif menghadap ke kiri |
| `button/button_hadap_kanan.png` | `public/ui/button-right.png` | PNG (`2048x2048`, alpha=0) | Butang perspektif menghadap ke kanan |
| `papanpenerangan/papan_hadap _depan.png` | `public/ui/board-front.png` | PNG (`2720x1530`, alpha=0) | Papan penerangan menghadap depan *(nama asal ada ruang kosong)* |
| `papanpenerangan/papan_hadap_kiri.png` | `public/ui/board-left.png` | PNG (`2720x1530`, alpha=0) | Papan penerangan menghadap kiri |
| `papanpenerangan/papan_hadap_kanna.png` | `public/ui/board-right.png` | PNG (`2720x1530`, alpha=0) | Papan penerangan menghadap kanan *(ejaan asal `kanna`)* |
| `side_bar_navigation/Gemini_Generated_Image_sn8tnwsn8tnwsn8t.png` | `docs/ref-sidebar.png` *(rujukan sahaja)* | 1 PNG | Rujukan reka bentuk visual untuk `RoyalSidebar.js` |
| `MC/` & `public/frames/` | **DIKELUARKAN / JANGAN GUNA** | 121 JPEG | Dikeluarkan atas arahan pengguna |

### 2.2 Pitfall Kritikal (WAJIB Dipatuhi)

1. **CRITICAL PITFALL — Letterbox Hitam pada `train/` (`001`–`011`):**
   - Hasil pemeriksaan piksel sebenar menunjukkan `train/ezgif-frame-001.jpg` hingga `train/ezgif-frame-011.jpg` mempunyai **bar hitam (letterbox) di bahagian atas dan bawah**. Bermula dari `ezgif-frame-012.jpg`, bingkai hitam tersebut hilang dan langit biru-ungu penuh (`1280x720`) bermula.
   - **Peraturan:** Untuk kedua-dua babak **02. Royal Cloud Express** dan **03. Castle of Five Pillars**, konfigurasi frame **WAJIB** ditetapkan kepada `startFrame: 12` hingga `endFrame: 81` (jumlah 70 frame penuh tanpa bar hitam).
2. **PITFALL — Padding Lutsinar Besar pada PNG `button/` & `papanpenerangan/`:**
   - Semua aset dalam `button/` (`2048x2048`) dan `papanpenerangan/` (`2720x1530`) mempunyai margin lutsinar (`alpha = 0`) yang besar di sekeliling grafik sebenar.
   - **Peraturan:** Trim/crop margin lutsinar menggunakan skrip pemprosesan imej semasa menyalin ke `public/ui/` **ATAU** asingkan wrapper visual daripada `hitbox` klik (`<button>` bersaiz padat di dalam bekas imej). Jika tidak, butang yang diletakkan sebelah-menyebelah (seperti 5 gerbong, 5 menara, 5 skrin, atau 5 podium) akan mempunyai kotak lutsinar yang bertindih dan mencuri klik butang bersebelahan!
3. **PITFALL — Ejaan & Ruang Kosong Nama Fail Asal:**
   - Fail `papan_hadap _depan.png` mempunyai ruang kosong sebelum `_depan`, manakala `papan_hadap_kanna.png` dieja `kanna`. Namakan semula secara konsisten ke `public/ui/board-front.png`, `public/ui/board-left.png`, dan `public/ui/board-right.png`.

---

## 3. Enjin Teknikal: `WorldScene` + Lapisan Hotspot Terkunci `16:9`

### 3.1 Formula Kanvas `cover` & `HotspotStage`

Semua siri frame (`1280x720`) dan imej `stesen/` (`2720x1530`) mempunyai nisbah aspek tepat **`16:9`**. Untuk memastikan koordinat `(x%, y%)` butang sentiasa melekat tepat pada objek (podium, rak, menara, skrin, gerabak) di atas skrin laptop `16:9`, monitor `16:10`, mahupun projektor LCD sekolah, kanvas dan lapisan hotspot **MESTI** berkongsi kotak pengiraan `cover` yang sama:

```js
// Dimensi rujukan asal semua frame
const BASE_W = 1280;
const BASE_H = 720;

// Kira saiz & ofset kotak sebenar imej pada viewport (object-fit: cover)
const scale = Math.max(viewportW / BASE_W, viewportH / BASE_H);
const drawW = BASE_W * scale;
const drawH = BASE_H * scale;
const offsetX = (viewportW - drawW) / 2;
const offsetY = (viewportH - drawH) / 2;

// Lukis frame pada <canvas>
ctx.drawImage(img, offsetX * dpr, offsetY * dpr, drawW * dpr, drawH * dpr);

// Lapisan HotspotStage (DOM) MESTI menggunakan gaya tepat ini:
const stageStyle = {
  position: "absolute",
  left: `${offsetX}px`,
  top: `${offsetY}px`,
  width: `${drawW}px`,
  height: `${drawH}px`,
  pointerEvents: "none",
};
```

> **Kenapa ini kritikal:** Jika butang diletakkan mengikut `100vw x 100vh` tanpa mengikut `offsetX / offsetY / drawW / drawH`, butang `Podium 01` atau `Menara 3` akan lari dari kedudukan sebenar apabila tingkap browser diubah saiz atau dipaparkan pada projektor resolusi `4:3` / `16:10`.

### 3.2 Skema Data `Hotspot`

Setiap titik interaktif (butang permata atau papan penerangan) dalam `data/scenes.js` mesti mengikut skema berikut:

```js
{
  id: "arena-podium-1",
  label: "Podium 01",
  sublabel: "Kuiz Keperluan Fotografi",
  x: 19,                  // Peratusan mendatar di dalam HotspotStage 16:9 (0..100)
  y: 60,                  // Peratusan menegak di dalam HotspotStage 16:9 (0..100)
  kind: "button",         // "button" | "board"
  variant: "right",       // "center" | "left" | "right"
  enterAt: 0.72,          // Scroll progress (0..1) mula fade-in & scale-in
  fullAt: 0.80,           // Scroll progress mencapai opacity: 1 penuh
  exitAt: null,           // null = kekal sehingga akhir babak; atau nilai 0..1 jika perlu pudar keluar
  action: {
    type: "embed",        // "embed" | "navigate" | "local-modal" | "station-zoom"
    resourceKey: "kuiz_keperluan", // Rujuk data/resources.js (jika type === "embed")
    target: null,         // sceneId (jika "navigate"), modalKey (jika "local-modal"), stationId (jika "station-zoom")
  },
}
```

### 3.3 Panduan Sudut Visual Butang & Papan (`variant`)

Padankan `variant` dengan kedudukan elemen di skrin supaya perspektif 3D nampak semula jadi menghadap ke tengah skrin:
- **Bahagian Kiri Skrin (`x < 40%`):** Gunakan `button-right.png` (`variant: "right"`) dan `board-right.png` (seolah-olah menghadap ke kanan/tengah ke arah pengguna).
- **Bahagian Tengah Skrin (`40% <= x <= 60%`):** Gunakan `button-center.png` (`variant: "center"`) dan `board-front.png`.
- **Bahagian Kanan Skrin (`x > 60%`):** Gunakan `button-left.png` (`variant: "left"`) dan `board-left.png` (seolah-olah menghadap ke kiri/tengah ke arah pengguna).

### 3.4 Peraturan Interaksi Scroll, Hold Zone & Mod Guru

1. **Zon Animasi vs Zon Pegun (Hold Zone):**
   - Ketinggian pembalut scroll setiap babak ialah **`300vh` hingga `420vh`**.
   - `0.00` hingga `0.70–0.75`: Fasa pergerakan kamera (pintu terbuka, kapal berputar, kereta api meluncur). **Elakkan memaparkan butang destinasi sebelum objek berhenti**, kecuali babak khas seperti Dunia 03 yang butangnya muncul berperingkat sepanjang lintasan.
   - `0.75` hingga `1.00`: **Hold Zone** — frame dikunci pegun pada `endFrame` (atau 15–20% baki scroll terakhir), memberi ruang selesa kepada guru untuk berhenti dan klik mana-mana butang tanpa tergesa-gesa.
2. **Kebolehklikan Selamat (`pointer-events`):**
   - Selagi `progress < enterAt` (atau `exitAt !== null && progress > exitAt`), setkan `pointer-events: none` supaya guru tidak tersalah tekan butang halimunan.
   - Hanya aktifkan `pointer-events: auto` apabila `opacity >= 0.6`.
3. **Butang "Auto-Masuk / Terus Papar" (Wajib untuk Kegunaan Kelas):**
   - Pada HUD atas/bawah setiap babak, sediakan butang **Auto-Main** (atau **Terus ke Interaksi**). Apabila diklik, sistem menggerakkan `window.scrollTo` secara lancar ke penghujung babak (`progress = 1.0`, tempoh ~1.8s–2.5s) supaya guru tidak perlu pusing roda tetikus berulang kali di hadapan kelas.
   - Apabila pengguna melompat dari **Bar RPH 1** atau **Royal Sidebar**, sediakan opsyen automatik untuk terus memainkan animasi masuk (`autoPlayOnEnter: true`) sehingga ke Hold Zone.
4. **Peralihan Babak (`SceneSwitcher`):**
   - Apabila bertukar ke babak baharu, set semula `window.scrollTo(0, 0)`, bersihkan rujukan imej lama jika perlu untuk jimat memori, dan pra-muat frame `0` dahulu supaya skrin tidak berkelip hitam.

---

## 4. Koreografi Frame-demi-Frame & Koordinat Tepat (Semua 10 Babak)

Semua koordinat `(x%, y%)` di bawah telah ditentukur berdasarkan pemeriksaan visual terus ke atas frame sebenar dalam workspace.

---

### Babak 01 — Royal Airship (`kapal/`, Frame `001`–`121`)
- **Peranan:** Pembuka tirai **Pixel Playground**, Pengenalan Fotografi Digital, Standard Kandungan/Pembelajaran, Objektif, dan CTA **Mula Pembelajaran**.
- **Pergerakan Kamera Sebenar:**
  - `001`–`035` (`0.00–0.28`): Pandangan depan kapal terbang awan dengan puteri berdiri di anjung; istana terapung di kanan.
  - `036`–`085` (`0.29–0.70`): Kamera berpusing ke sisi kiri kapal sambil kipas berputar dan awan berarak.
  - `086`–`121` (`0.71–1.00`): Kapal berada megah di kiri-tengah menghala ke istana awan di kanan (`x: 74%–88%`).

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`, `exitAt`) | `x%` | `y%` | `kind` / `variant` | Tindakan Klik / Kandungan |
|---|---|---|---|---|---|
| **Hero Title:** *Pixel Playground — Pengenalan Fotografi Digital* | `0.00` → `0.15`, `exitAt: 0.28` | `50` | `14` | overlay teks | Tajuk pembuka + petunjuk scroll/butang Auto-Masuk |
| **Papan Info:** *Siap Mula Belajar & Pengenalan Kit* | `0.32` → `0.42`, `exitAt: 0.68` | `78` | `40` | `board` / `left` | Pengenalan ringkas Pixel Playground |
| **Butang 1:** *Standard Kandungan & Pembelajaran* | `0.72` → `0.80`, `exitAt: null` | `24` | `24` | `button` / `right` | Buka `InAppEmbedModal` (`dskp_standard`) / panel SK & SP |
| **Butang 2:** *Objektif Pembelajaran* | `0.77` → `0.85`, `exitAt: null` | `47` | `20` | `button` / `center` | Buka modal ringkas objektif atau lompat ke Dunia 03 |
| **Butang 3 (CTA):** *Mula Pembelajaran* | `0.82` → `0.90`, `exitAt: null` | `78` | `64` | `button` / `center` | Navigasi ke **02. Royal Cloud Express** |

---

### Babak 02 — Royal Cloud Express (`train/`, Frame `012`–`081`)
> **PERHATIAN:** Mula pada **`ezgif-frame-012.jpg`** hingga **`081.jpg`** (elak bar hitam frame `001`–`011`).
- **Peranan:** Navigasi utama 5 Gerbong ke seluruh segmen kit pembelajaran.
- **Pergerakan Kamera Sebenar:**
  - `012`–`055` (`0.00–0.62`): Kereta api wap masuk dari sudut bawah-kiri dan melintasi jambatan batu melengkung di hadapan 5 menara istana.
  - `056`–`081` (`0.63–1.00`): Kereta api penuh merentasi jambatan (gerabak belakang di bawah kiri `~16%, 84%` hingga kepala lokomotif di kanan `~74%, 69%`).

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`) | `x%` | `y%` | `kind` / `variant` | Tindakan Klik / Kandungan |
|---|---|---|---|---|---|
| **Gerbong 1:** *Pengenalan Kit* | `0.65` → `0.73` | `16` | `84` | `button` / `right` | Navigasi ke **01. Royal Airship** |
| **Gerbong 2:** *Dunia Fotografi* | `0.70` → `0.78` | `31` | `78` | `button` / `right` | Navigasi ke **04. Royal Projection Hall** |
| **Gerbong 3:** *Aktiviti Interaktif* | `0.75` → `0.83` | `46` | `74` | `button` / `center` | Navigasi ke **06. Royal Workshop** |
| **Gerbong 4:** *Uji Kefahaman* | `0.80` → `0.88` | `60` | `71` | `button` / `left` | Navigasi ke **08. Royal Challenge Arena** |
| **Gerbong 5:** *Panduan Pengguna* | `0.85` → `0.93` | `74` | `69` | `button` / `left` | Buka modal **Royal Guidebook** (`panduan_pengguna`) |

---

### Babak 03 — Castle of Five Pillars (`train/`, Frame `012`–`081`)
> **PERHATIAN:** Guna `startFrame: 12`, `endFrame: 81`. Mengikut keputusan pengguna, **kereta api sekadar penghidup visual di bahagian bawah**, manakala **fokus utama ialah 5 butang objektif pembelajaran yang muncul di atas setiap satu daripada 5 menara istana**.
- **Pergerakan Kamera & Kelakuan Visual:**
  - 5 menara istana berdiri tetap dari kiri ke kanan di latar belakang (`Menara 1` hingga `Menara 5`).
  - Kereta api bergerak di jambatan bawah sama ada ikut scroll (`0.00–1.00`) **atau** dengan *ambient loop* perlahan (`12–16 fps` ping-pong/loop antara frame `012`–`081` ketika guru berhenti menerangkan objektif) supaya dunia terasa hidup tanpa mengganggu klik pada menara.
  - Setiap menara dinyalakan butangnya secara berurutan sejajar perjalanan kereta api melepasi bawah menara tersebut:

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`) | `x%` | `y%` | `kind` / `variant` | Tindakan Klik / Kandungan |
|---|---|---|---|---|---|
| **Menara 1:** *Menyenaraikan keperluan fotografi* | `0.15` → `0.25` | `19` | `24` | `button` / `right` | Papar papan/modal Objektif 1 (+ pautan slaid/nota jika ada) |
| **Menara 2:** *Menjelaskan keperluan fotografi* | `0.30` → `0.40` | `34` | `22` | `button` / `right` | Papar papan/modal Objektif 2 |
| **Menara 3:** *Menerangkan fitur kamera* | `0.45` → `0.55` | `50` | `15` | `button` / `center` | Papar papan/modal Objektif 3 |
| **Menara 4:** *Menetapkan asas resolusi* | `0.60` → `0.70` | `65.5` | `24` | `button` / `left` | Papar papan/modal Objektif 4 |
| **Menara 5:** *Menetapkan format imej* | `0.75` → `0.85` | `81` | `23` | `button` / `left` | Papar papan/modal Objektif 5 |

---

### Babak 04 — Royal Projection Hall (`cinema/`, Frame `001`–`060`)
> **Keputusan pengguna:** Menggunakan folder aset `cinema/`. Babak ini memfokuskan **Pengenalan Dunia Fotografi** (slaid/ringkasan konsep + perbandingan gambar Set Induksi RPH).
- **Pergerakan Kamera Sebenar:**
  - `001`–`042` (`0.00–0.70`): Kamera bermula di dalam bilik batu berteleskop melihat keluar tingkap gerbang → meluncur keluar melepasi tingkap menuju ke taman terbuka. **Tiada butang skrin muncul dalam fasa ini.**
  - `043`–`060` (`0.71–1.00`): Kamera berhenti di hadapan 5 skrin besar melengkung (`Skrin 1` paling kiri hingga `Skrin 5` paling kanan).

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`) | `x%` | `y%` | `kind` / `variant` | Tindakan Klik / Kandungan |
|---|---|---|---|---|---|
| **Skrin 1:** *Pengenalan Fotografi Digital* | `0.72` → `0.80` | `14.5` | `50` | `button` / `right` | Buka `InAppEmbedModal` (`proj_pengenalan`) + **Perbandingan 2 Gambar (Set Induksi RPH)** |
| **Skrin 2:** *Keperluan Fotografi* | `0.76` → `0.84` | `31.5` | `47` | `button` / `right` | Buka `InAppEmbedModal` (`proj_keperluan`) |
| **Skrin 3:** *Fitur dan Fungsi Kamera* | `0.80` → `0.88` | `50` | `44` | `button` / `center` | Buka `InAppEmbedModal` (`proj_fitur`) |
| **Skrin 4:** *Resolusi Imej* | `0.84` → `0.92` | `68.5` | `47` | `button` / `left` | Buka `InAppEmbedModal` (`proj_resolusi`) |
| **Skrin 5:** *Format Imej* | `0.88` → `0.96` | `85.5` | `50` | `button` / `left` | Buka `InAppEmbedModal` (`proj_format`) |

---

### Babak 05 — Royal Knowledge Library (`library/`, Frame `001`–`056`)
- **Peranan:** Nota Pembelajaran (4 Rak Utama) + Akses Buku Teks Digital pada podium tengah.
- **Pergerakan Kamera Sebenar:**
  - `001`–`037` (`0.00–0.66`): Pintu kayu besar perpustakaan terbuka luas dan kamera melangkah masuk ke dewan utama.
  - `038`–`056` (`0.67–1.00`): Kesemua **4 rak buku** dan **1 podium kitab terbuka di tengah** terbentang pegun dengan pencahayaan penuh.

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`) | `x%` | `y%` | `kind` / `variant` | Tindakan Klik / Kandungan |
|---|---|---|---|---|---|
| **Rak 1:** *Tujuh Keperluan Fotografi* | `0.70` → `0.78` | `15` | `31` | `button` / `right` | Buka `InAppEmbedModal` (`nota_keperluan`) |
| **Rak 2:** *Sembilan Fitur Kamera* | `0.75` → `0.83` | `38.5` | `37` | `button` / `right` | Buka `InAppEmbedModal` (`nota_fitur`) |
| **Rak 3:** *Empat Asas Resolusi* | `0.80` → `0.88` | `61.5` | `37` | `button` / `left` | Buka `InAppEmbedModal` (`nota_resolusi`) |
| **Rak 4:** *Empat Format Imej* | `0.85` → `0.93` | `84` | `31` | `button` / `left` | Buka `InAppEmbedModal` (`nota_format`) |
| **Podium Tengah:** *Buku Teks Digital* | `0.88` → `0.96` | `47` | `69` | `button` / `center` | Buka `InAppEmbedModal` (`buku_teks_pdf`) |

---

### Babak 06 — Royal Workshop (`racun/`, Frame `001`–`056`)
- **Peranan:** Aktiviti Interaktif Kelas (berkaitan terus dengan Langkah 1, Langkah 2, dan Langkah 3 RPH).
- **Pergerakan Kamera Sebenar:**
  - `001`–`037` (`0.00–0.66`): Pintu istana biru-emas terbuka dan kamera melangkah masuk.
  - `038`–`056` (`0.67–1.00`): Dua meja kerja kelihatan penuh:
    - **Meja Kiri (`x: 20%–38%`):** Peti bercahaya ungu **Kotak Beracun** dikelilingi kad tanda soal (`?`) dan jam.
    - **Meja Kanan (`x: 62%–86%`):** Meja kerja moden dengan **dua monitor (`x: 67%` dan `x: 81%`)** dan kamera di atas meja.

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`) | `x%` | `y%` | `kind` / `variant` | Tindakan Klik / Kandungan |
|---|---|---|---|---|---|
| **Stesen 1 (Meja Kiri):** *Kotak Beracun* | `0.70` → `0.79` | `28` | `50` | `button` / `right` | Buka modul **Kotak Beracun** (muzik Play/Stop + kad soalan rawak *Keperluan Fotografi* untuk Langkah 1 RPH) |
| **Stesen 2 (Monitor Kiri):** *Padanan Fitur Kamera* | `0.77` → `0.86` | `67` | `54` | `button` / `left` | Buka aktiviti interaktif **Padanan 9 Fitur Kamera** (`local-modal` / `embed` `aktiviti_padanan`) |
| **Stesen 3 (Monitor Kanan):** *Penyelesaian Masalah Fotografi* | `0.84` → `0.93` | `81` | `57` | `button` / `left` | Buka **Kad Situasi Resolusi & Format Imej** (`aktiviti_masalah`) untuk Langkah 3 RPH |

---

### Babak 07 — Royal Cinema Garden (`cinema/`, Frame `001`–`060`)
> **Nota Perkongsian Aset:** Menggunakan folder `cinema/` yang sama dengan Babak 04 (`001`–`042` transisi keluar tingkap, `043`–`060` 5 skrin pegun), tetapi dibezakan dengan tema lencana *"Royal Cinema Garden • Video & Bahan Pengajaran"*, ikon `▶` Play, dan pautan video berasingan.

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`) | `x%` | `y%` | `kind` / `variant` | Tindakan Klik / Kandungan |
|---|---|---|---|---|---|
| **Skrin 1:** *Video Keperluan Fotografi* | `0.72` → `0.80` | `14.5` | `50` | `button` / `right` | Buka `InAppEmbedModal` (`vid_keperluan`) |
| **Skrin 2:** *Demonstrasi Kamera Digital (Video AI 9 Fitur)* | `0.76` → `0.84` | `31.5` | `47` | `button` / `right` | Buka `InAppEmbedModal` (`vid_kamera_ai`) — **Sasaran Langkah 2 RPH** |
| **Skrin 3:** *Penerangan Resolusi* | `0.80` → `0.88` | `50` | `44` | `button` / `center` | Buka `InAppEmbedModal` (`vid_resolusi`) |
| **Skrin 4:** *Penerangan Format Imej* | `0.84` → `0.92` | `68.5` | `47` | `button` / `left` | Buka `InAppEmbedModal` (`vid_format`) |
| **Skrin 5:** *Video Rumusan Keseluruhan* | `0.88` → `0.96` | `85.5` | `50` | `button` / `left` | Buka `InAppEmbedModal` (`vid_rumusan`) |

---

### Babak 08 — Royal Challenge Arena (`kuiz/`, Frame `001`–`060`)
- **Peranan:** Uji Kefahaman (5 Podium Kuiz) + Exit Ticket (Penutup RPH).
- **Pergerakan Kamera Sebenar:**
  - `001`–`045` (`0.00–0.75`): Kabus awan naik di sekeliling arena dan tiang cahaya keemasan memancar naik satu demi satu dari 5 podium bernombor `01`, `02`, `03`, `04`, `05`.
  - `046`–`060` (`0.76–1.00`): Kesemua 5 pancaran cahaya emas menyala penuh di atas podium.

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`) | `x%` | `y%` | `kind` / `variant` | Tindakan Klik / Kandungan |
|---|---|---|---|---|---|
| **Podium 1:** *Kuiz Keperluan Fotografi* | `0.72` → `0.80` | `19` | `60` | `button` / `right` | Buka `InAppEmbedModal` (`kuiz_keperluan`) |
| **Podium 2:** *Penerangan Keperluan* | `0.76` → `0.84` | `34.5` | `55` | `button` / `right` | Buka `InAppEmbedModal` (`kuiz_penerangan`) |
| **Podium 3:** *Kuiz Fitur Kamera* | `0.80` → `0.88` | `50` | `51` | `button` / `center` | Buka `InAppEmbedModal` (`kuiz_fitur`) |
| **Podium 4:** *Kuiz Resolusi* | `0.84` → `0.92` | `65.5` | `55` | `button` / `left` | Buka `InAppEmbedModal` (`kuiz_resolusi`) |
| **Podium 5:** *Kuiz Format Imej* | `0.88` → `0.96` | `81` | `60` | `button` / `left` | Buka `InAppEmbedModal` (`kuiz_format`) |
| **Penutup RPH:** *Exit Ticket (Refleksi Murid)* | `0.90` → `0.98` | `50` | `88` | `button` / `center` | Buka modal **Exit Ticket** (borang pantas / paparan arahan kotak khas) |

---

### Babak 09 — Royal Discovery Laboratory (`stesen/`, 4 PNG Statik `2720x1530`)
> **Mod Enjin:** Tidak menggunakan scroll-canvas; gunakan **Static HD Stage + Framer Motion Zoom/Crossfade** (`AnimatePresence`) antara `mainstesen.png` dan `stesen1.png` / `stesen2.png` / `stesen3.png` dengan `HotspotStage` terkunci `16:9` yang sama.
- **PITFALL LABEL GAMBAR SEBENAR dalam PNG `stesen/`:**
  - Papan tanda yang telah dilukis di dalam gambar `stesen/` adalah:
    - Meja Kiri (`stesen1.png`): bertulis **"STESEN 1: KEPERLUAN FOTOGRAFI"**
    - Meja Tengah (`stesen2.png`): bertulis **"STESEN 2: KOMPONEN KAMERA"**
    - Meja Kanan (`stesen3.png`): bertulis **"STESEN 3: RESOLUSI & FORMAT IMEJ"**
  - **Cadangan Pemetaan Bersih (supaya teks UI sejajar dengan kandungan topik dan lukisan meja):**
    - Pada `mainstesen.png`, letakkan butang di atas setiap meja:

| Kedudukan di `mainstesen.png` | `x%` | `y%` | `variant` | Paparan Close-up | Kandungan / Explorer yang Dibuka |
|---|---|---|---|---|---|
| **Meja Tengah** *(Komponen Kamera)* | `54` | `39` | `center` | Zoom → `stesen2.png` | **Stesen 1: Camera Explorer (9 Bahagian Kamera)** — hotspot boleh klik terus pada rajah/komponen kamera di atas meja |
| **Meja Kanan** *(Resolusi & Format)* | `85` | `48` | `left` | Zoom → `stesen3.png` | **Stesen 2: Resolution Explorer** & **Stesen 3: Image Format Explorer (RAW, JPEG, TIFF, BMP)** — sediakan **2 tab/butang bersebelahan** (Resolusi vs Format Imej) di dalam paparan close-up `stesen3.png` |
| **Meja Kiri** *(Keperluan Fotografi)* | `15` | `46` | `right` | Zoom → `stesen1.png` | **Galeri Rujukan: Keperluan Fotografi** (pelengkap visual supaya ketiga-tiga meja di dalam gambar boleh diteroka tanpa meja mati) |

  - Di dalam setiap paparan `stesen1/2/3.png`, wajib ada butang **"← Kembali ke Makmal Utama"** di penjuru kiri atas dan panel kandungan interaktif (untuk Stesen Camera Explorer 9 bahagian, Resolution Explorer perbandingan piksel/DPI, dan Image Format Explorer perbandingan RAW/JPEG/TIFF/BMP).

---

### Babak Khas — Profil Pembangun / Royal Throne Room (`mc2/`, Frame `001`–`101`)
> **Keputusan pengguna:** Diakses melalui **butang berbeza/khusus untuk perkenalkan developer** (contoh: butang ikon Mahkota **"Profil Pembangun"** pada HUD atas-kanan) serta **Menu 12** dalam Royal Sidebar.
- **Pergerakan Kamera Sebenar:**
  - `001`–`074` (`0.00–0.73`): Pembangun berjalan menaiki karpet diraja ke arah takhta, berpusing (`frame ~050`), dan melabuhkan duduk.
  - `075`–`101` (`0.74–1.00`): Pembangun duduk tenang **tepat di tengah takhta (`x: 38%–62%, y: 28%–82%`)**.
- **Peraturan Reka Letak:** **DILARANG** meletakkan kad teks atau papan di tengah skrin apabila `progress >= 0.74` supaya tidak menutup wajah dan tubuh pembangun. Gunakan ruang kosong di kiri dan kanan tiang istana:

| Elemen / Hotspot | Julat Progress (`enterAt` → `fullAt`) | `x%` | `y%` | `kind` / `variant` | Kandungan |
|---|---|---|---|---|---|
| **Papan Kiri:** *Biodata Pembangun* | `0.78` → `0.86` | `19` | `50` | `board` / `right` | Nama pembangun, institusi, bidang pengajian, subjek (*Fotografi Digital Tingkatan 4*) |
| **Papan Kanan:** *Tentang Pixel Playground* | `0.84` → `0.92` | `81` | `50` | `board` / `left` | Objektif media kit 3D, teknologi digunakan, penghargaan & maklumat hubungi |
| **Butang Bawah:** *Kembali ke Dunia* | `0.90` → `0.96` | `50` | `90` | `button` / `center` | Menutup Profil Pembangun & kembali ke babak sebelumnya |

---

## 5. Sistem Paparan Pautan Dalam App (`InAppEmbedModal.js` + `data/resources.js`)

Pengguna akan memasukkan pautan slaid, video, nota, dan buku teks kemudian. Semua pautan mesti diuruskan berpusat dalam satu fail `data/resources.js` supaya pengguna hanya perlu menukar rentetan `url`.

### 5.1 Skema `data/resources.js`

```js
// data/resources.js
export const RESOURCES = {
  // Babak 01 & 02
  dskp_standard:     { title: "Standard Kandungan & Pembelajaran", type: "slides", url: "" },
  panduan_pengguna:  { title: "Royal Guidebook — Panduan Pengguna", type: "doc",    url: "" },

  // Babak 04: Royal Projection Hall (Pengenalan Dunia Fotografi)
  proj_pengenalan:   { title: "Skrin 1: Pengenalan Fotografi Digital", type: "slides", url: "" },
  proj_keperluan:    { title: "Skrin 2: Keperluan Fotografi",        type: "slides", url: "" },
  proj_fitur:        { title: "Skrin 3: Fitur dan Fungsi Kamera",    type: "slides", url: "" },
  proj_resolusi:     { title: "Skrin 4: Resolusi Imej",              type: "slides", url: "" },
  proj_format:       { title: "Skrin 5: Format Imej",                type: "slides", url: "" },

  // Babak 05: Royal Knowledge Library (Nota & Buku Teks)
  nota_keperluan:    { title: "Rak 1: Tujuh Keperluan Fotografi",    type: "note",   url: "" },
  nota_fitur:        { title: "Rak 2: Sembilan Fitur Kamera",        type: "note",   url: "" },
  nota_resolusi:     { title: "Rak 3: Empat Asas Resolusi",          type: "note",   url: "" },
  nota_format:       { title: "Rak 4: Empat Format Imej",            type: "note",   url: "" },
  buku_teks_pdf:     { title: "Buku Teks Digital Fotografi",         type: "pdf",    url: "" },

  // Babak 06: Royal Workshop (Aktiviti — boleh link luar atau modul tempatan)
  aktiviti_padanan:  { title: "Stesen 2: Padanan Fitur Kamera",      type: "embed",  url: "" },
  aktiviti_masalah:  { title: "Stesen 3: Penyelesaian Masalah",      type: "embed",  url: "" },

  // Babak 07: Royal Cinema Garden (Video & Bahan Pengajaran)
  vid_keperluan:     { title: "Skrin 1: Video Keperluan Fotografi",  type: "video",  url: "" },
  vid_kamera_ai:     { title: "Skrin 2: Demonstrasi Kamera Digital", type: "video",  url: "" },
  vid_resolusi:      { title: "Skrin 3: Penerangan Resolusi",        type: "video",  url: "" },
  vid_format:        { title: "Skrin 4: Penerangan Format Imej",     type: "video",  url: "" },
  vid_rumusan:       { title: "Skrin 5: Video Rumusan Keseluruhan",  type: "video",  url: "" },

  // Babak 08: Royal Challenge Arena (Kuiz)
  kuiz_keperluan:    { title: "Podium 1: Kuiz Keperluan Fotografi",  type: "quiz",   url: "" },
  kuiz_penerangan:   { title: "Podium 2: Penerangan Keperluan",      type: "quiz",   url: "" },
  kuiz_fitur:        { title: "Podium 3: Kuiz Fitur Kamera",         type: "quiz",   url: "" },
  kuiz_resolusi:     { title: "Podium 4: Kuiz Resolusi",             type: "quiz",   url: "" },
  kuiz_format:       { title: "Podium 5: Kuiz Format Imej",          type: "quiz",   url: "" },
};
```

### 5.2 Peraturan `InAppEmbedModal.js` & `toEmbedUrl(url)`

1. **Zero New Tab:** Modal dibuka di atas babak semasa (`z-index: 100`) dengan bingkai gaya *Cloudy Wonderland* (biru malam `#111834`, emas `#d4af37`, kaca gelap lutsinar). Jangan letak pautan keluar tab baharu.
2. **Penukar URL Automatik `toEmbedUrl(url)`** supaya guru hanya perlu tampal pautan biasa tanpa pening cari kod embed:
   - **YouTube (`youtube.com/watch?v=...` atau `youtu.be/...`):** tukar ke `https://www.youtube.com/embed/<ID>?rel=0`.
   - **Google Slides (`docs.google.com/presentation/d/<ID>/edit...`):** tukar ke `https://docs.google.com/presentation/d/<ID>/embed?start=false&loop=false&delayms=3000`.
   - **Google Drive PDF / Fail (`drive.google.com/file/d/<ID>/view...`):** tukar ke `https://drive.google.com/file/d/<ID>/preview`.
   - **Google Docs (`docs.google.com/document/d/<ID>/edit...`):** tukar ke `https://docs.google.com/document/d/<ID>/preview`.
   - **Canva (`canva.com/design/.../view`):** pastikan ada `?embed` di hujung URL.
   - **Fail `.mp4` / `.pdf` tempatan (`/assets/...`):** paparkan terus menggunakan tag `<video controls>` atau `<iframe>`.
3. **Fallback Jika `url` Kosong (`""`):**
   - Paparkan kad berhias kemas: *"Bahan belum dipautkan lagi. Masukkan URL untuk kekunci `<key>` di dalam fail `data/resources.js`."* supaya aplikasi tetap boleh diuji dan dibentang dengan bersih sebelum pautan akhir dimasukkan.
4. **Kawalan Dalam Modal:**
   - Butang **Skrin Penuh (Fullscreen API)** pada kontena `<iframe>` (sangat membantu apabila guru menayangkan video atau slaid pada projektor kelas).
   - Butang **Tutup (`ESC` / `X`)** yang memulangkan guru tepat ke kedudukan babak asal tanpa reload.

---

## 6. Integrasi Bar Pengajaran Kelas RPH 1 (60 Minit / 5E) & Beg Bahan Guru

### 6.1 Bar RPH 1 (`RphClassBar.js`)

Letakkan sebagai bar terapung padat di bahagian bawah skrin (boleh diminimumkan dengan 1 klik supaya tidak menghalang vista 3D). Mengandungi **5 butang langkah RPH** + **Pemasa Undur** bagi setiap langkah:

| Langkah RPH (5E) | Masa | Tindakan Automatik Bila Guru Klik |
|---|---|---|
| **1. Set Induksi *(Engage)*** | 10 min | Lompat ke **04. Royal Projection Hall** → Auto-main ke Hold Zone → Buka modal **Perbandingan 2 Gambar** (gambar dengan fotografi vs tanpa fotografi + soalan perbincangan kumpulan) |
| **2. Langkah 1 *(Explore)*** | 10 min | Lompat ke **06. Royal Workshop** → Auto-main ke Hold Zone → Buka modul **Kotak Beracun** (pemain audio muzik terbina dalam / Play-Stop untuk edar squishy + kad soalan rawak *Keperluan Fotografi*) |
| **3. Langkah 2 *(Explain)*** | 20 min | Lompat ke **07. Royal Cinema Garden** → Auto-main → Buka **Skrin 2 (`vid_kamera_ai` — Video Demonstrasi AI 9 Fitur Kamera)**; disertai butang pintas **"Terus ke Padanan Fitur →"** yang membawa ke **Stesen 2 (`06. Royal Workshop`)** |
| **4. Langkah 3 *(Elaborate)*** | 15 min | Lompat ke **09. Royal Discovery Lab** → Terus buka **Stesen 3 (`stesen3.png`: Resolusi & Format Imej)**; disertai butang pintas **"Buka Kad Situasi Kumpulan →"** (`Stesen 3` di **06. Royal Workshop**) |
| **5. Penutup *(Evaluate)*** | 5 min | Lompat ke **08. Royal Challenge Arena** → Auto-main → Buka modal **Exit Ticket** (panduan/borang refleksi tahap kefahaman + persoalan belum difahami) |

### 6.2 Beg Bahan Guru (Quick Drawer)

Satu bar ikon kecil di penjuru atas-kiri (bersebelahan butang Sidebar) yang sentiasa aktif di mana-mana dunia untuk membuka terus tanpa meninggalkan babak:
- **Buku Teks Digital** (`buku_teks_pdf`)
- **Slaid Pengajaran** (senarai cepat `proj_*`)
- **Nota Ringkas** (senarai cepat `nota_*`)
- **Senarai Video** (senarai cepat `vid_*`)
- **Pemasa Kelas** (10m / 15m / 20m / 5m)

### 6.3 Royal Sidebar (`RoyalSidebar.js` — Menu 1–12)

Bina mengikut rujukan visual [side_bar_navigation/Gemini_Generated_Image_sn8tnwsn8tnwsn8t.png](file:///c:/Users/HP/OneDrive/Desktop/media%20kit%203d/side_bar_navigation/Gemini_Generated_Image_sn8tnwsn8tnwsn8t.png):
- **Menu 1–9:** `01. Royal Airship` hingga `09. Royal Discovery Laboratory`
- **Menu Tambahan:**
  - `10. Journey Map` (Modal peta keseluruhan 9 dunia untuk lompatan visual)
  - `11. Royal Guidebook` (Modal panduan pengguna / guru & murid)
  - `12. Royal Throne Room` (Membuka babak khas **Profil Pembangun `mc2/`**, sama seperti butang mahkota khusus di HUD atas-kanan)

---

## 7. Struktur Fail Cadangan, Urutan Fasa Kerja & Senarai Semak Pengesahan

### 7.1 Struktur Direktori Sasaran

```text
media kit 3d/
├── app/
│   ├── globals.css            # Tema Cloudy Wonderland (emas, ungu diraja, navy) + utiliti modal/HUD
│   ├── layout.js              # Metadata BM + Google Font (Cinzel/Playfair Display + Plus Jakarta Sans/Inter)
│   └── page.js                # Pengawal utama SceneSwitcher + HUD + Sidebar + RphClassBar + Modal
├── components/
│   ├── WorldScene.js          # Enjin <canvas> 16:9 cover + useScroll/useSpring + Auto-Main + Hold Zone
│   ├── DiscoveryLabScene.js   # Babak khas 09 (4 PNG stesen/ dengan zoom/crossfade Framer Motion)
│   ├── HotspotStage.js        # Lapisan koordinat terkunci 16:9 + butang/papan (button/ & papanpenerangan/)
│   ├── RoyalSidebar.js        # Laci navigasi Menu 1–12 ikut rujukan visual
│   ├── RphClassBar.js         # Bar bawah 5 langkah RPH 1 (60 minit) + Pemasa
│   ├── TeacherBagDrawer.js    # Beg Bahan Guru (Buku Teks, Slaid, Nota, Video)
│   ├── InAppEmbedModal.js     # Modal iframe dalam app (Zero New Tab) + penukar URL + Fullscreen
│   └── activities/
│       ├── PoisonBoxModal.js  # Kotak Beracun (Muzik Play/Stop WebAudio/MP3 + Kad Soalan Rawak)
│       ├── CameraMatchModal.js# Padanan 9 Fitur Kamera
│       ├── ExplorerPanel.js   # Panel interaktif Camera / Resolution / Format Explorer (Dunia 09)
│       ├── SetInduksiModal.js # Perbandingan 2 Gambar (dengan vs tanpa fotografi)
│       └── ExitTicketModal.js # Penilaian Penutup RPH
├── data/
│   ├── scenes.js              # Konfigurasi 10 babak (startFrame, endFrame, scrollHeight, hotspots[])
│   ├── resources.js           # Peta URL slaid, video, nota, buku teks, kuiz (diedit pengguna)
│   └── curriculum.js          # Teks kandungan tempatan (7 Keperluan, 9 Fitur, 4 Resolusi, 4 Format, Kad Situasi, Profil Pembangun)
└── public/
    ├── scenes/
    │   ├── kapal/             # 001..121
    │   ├── train/             # 001..081 (guna 012..081 sahaja!)
    │   ├── library/           # 001..056
    │   ├── racun/             # 001..056
    │   ├── cinema/            # 001..060
    │   ├── kuiz/              # 001..060
    │   ├── mc2/               # 001..101 (Profil Pembangun)
    │   └── stesen/            # mainstesen.png, stesen1..3.png
    └── ui/
        ├── button-center.png
        ├── button-left.png
        ├── button-right.png
        ├── board-front.png
        ├── board-left.png
        └── board-right.png
```

### 7.2 Urutan Fasa Pembangunan untuk Next Agent

- **Fasa 1 — Penyediaan Aset & Enjin Teras:**
  1. Salin/susun aset ke `public/scenes/` dan `public/ui/` (trim padding lutsinar PNG UI jika perlu; **jangan** salin `MC/` dan buang/abaikan `public/frames/`).
  2. Bina `WorldScene.js` dan `HotspotStage.js` dengan pengiraan `16:9` `cover` yang tepat serta butang **Auto-Main**.
- **Fasa 2 — Konfigurasi 10 Babak & Penentukuran Hotspot:**
  1. Cipta `data/scenes.js` lengkap dengan julat frame, `enterAt`/`fullAt`/`exitAt`, koordinat `(x%, y%)`, dan `variant` mengikut Seksyen 4.
  2. Bina `DiscoveryLabScene.js` untuk Dunia 09 (`stesen/`).
- **Fasa 3 — Sistem Navigasi, RPH & Paparan Pautan:**
  1. Bina `RoyalSidebar.js` (Menu 1–12), butang khas **Profil Pembangun (`mc2`)**, `TeacherBagDrawer.js`, dan `RphClassBar.js`.
  2. Bina `data/resources.js` dan `InAppEmbedModal.js` dengan `toEmbedUrl()` dan mod skrin penuh.
- **Fasa 4 — Modul Interaktif Tempatan:**
  1. Isi `data/curriculum.js` dan bina komponen aktiviti (`SetInduksiModal`, `PoisonBoxModal`, `CameraMatchModal`, `ExplorerPanel`, `ExitTicketModal`) supaya kelas boleh terus dijalankan walaupun pautan luar belum diisi.
- **Fasa 5 — Ujian & Pengesahan Akhir:**
  1. Semak responsif di nisbah skrin `16:9` (`1280x720`, `1920x1080`) dan `16:10` / `4:3` (projektor kelas).
  2. Jalankan `npm run build` dan pastikan tiada ralat kompilasi atau laluan aset `404`.

### 7.3 Senarai Semak Pengesahan (Verification Checklist)

- [ ] Tiada satu pun rujukan ke folder `MC/` atau `public/frames/` dalam mana-mana fail kod.
- [ ] `train/` pada Dunia 02 & 03 hanya memaparkan frame **`012` hingga `081`** (tiada bar hitam *letterbox* kelihatan pada mana-mana frame).
- [ ] Semua 5 butang Gerbong (Dunia 02), 5 Menara (Dunia 03), 5 Skrin (Dunia 04 & 07), 4 Rak + Podium (Dunia 05), 3 Stesen (Dunia 06), dan 5 Podium (Dunia 08) boleh diklik tanpa kawasan lutsinar bertindih.
- [ ] Dalam Babak Khas `mc2/`, papan kiri dan kanan tidak menutup kedudukan pembangun di tengah takhta (`x: 38%–62%`).
- [ ] Dalam Dunia 09 (`stesen/`), klik ketiga-tiga meja melancarkan zoom/crossfade ke `stesen1.png`, `stesen2.png`, `stesen3.png` dengan butang kembali ke `mainstesen.png`.
- [ ] Mengubah saiz tingkap browser dari skrin lebar ke skrin projektor tidak mengalihkan posisi hotspot daripada objek latar belakang.
- [ ] Semua pautan slaid/video/nota/kuiz/buku teks dibuka di dalam `InAppEmbedModal` (tiada `target="_blank"` atau pembukaan tab baharu).
- [ ] Kelima-lima butang **Bar RPH 1** membawa guru terus ke dunia, fasa animasi, dan modal aktiviti yang betul bersama pemasa kelas.
- [ ] `npm run build` lulus sepenuhnya tanpa ralat.
