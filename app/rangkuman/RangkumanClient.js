"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import styles from "./rangkuman.module.css";

const TEXTBOOK_URL =
  "https://www.scribd.com/document/570882715/Reka-Bentuk-Grafik-Digital-Ting-4-5-Full-Version-1";
const SCRIBD_EMBED_URL =
  "https://www.scribd.com/embeds/570882715/content?start_page=1&view_mode=scroll";

const CHAPTERS = [
  {
    id: 1,
    label: "BAB 1 · 0:00",
    name: "Kristal Kuasa Imej",
    desc: "Masalah Kerajaan Awan, definisi & kepentingan fotografi (Niépce 1826), peranan imej foto.",
    start: 0,
    end: 36.14,
  },
  {
    id: 2,
    label: "BAB 2 · 0:36",
    name: "Dewan Penjaga Kamera",
    desc: "4 jenis kamera, persamaan kamera–mata, Mode Dial, shutter & lensa, memori & komponen.",
    start: 36.14,
    end: 89.12,
  },
  {
    id: 3,
    label: "BAB 3 · 1:29",
    name: "Dimensi Piksel & Resolusi",
    desc: "Pixel & Megapixel, perbezaan PPI (skrin) vs DPI (cetakan), saiz cetakan 3R hingga 12R.",
    start: 89.12,
    end: 119.76,
  },
  {
    id: 4,
    label: "BAB 4 · 2:00",
    name: "Bilik Kebal Format & Misi Akhir",
    desc: "Format RAW, JPEG, TIFF, BMP, pemilihan resolusi cetakan vs skrin, dan Kerajaan Awan pulih!",
    start: 119.76,
    end: 161,
  },
];

const SCENES = [
  { num: 1, title: "Masalah Kerajaan Awan", time: 0.0 },
  { num: 2, title: "Definisi Fotografi", time: 15.69 },
  { num: 3, title: "Peranan Imej Foto", time: 25.46 },
  { num: 4, title: "4 Jenis Kamera", time: 36.14 },
  { num: 5, title: "Kamera & Mata", time: 46.46 },
  { num: 6, title: "Mode Dial", time: 57.96 },
  { num: 7, title: "Shutter & Lensa", time: 67.08 },
  { num: 8, title: "Memori & Komponen", time: 78.46 },
  { num: 9, title: "Pixel & Megapixel", time: 89.12 },
  { num: 10, title: "PPI & DPI", time: 100.26 },
  { num: 11, title: "Resolusi & Saiz 3R–12R", time: 109.36 },
  { num: 12, title: "RAW & JPEG", time: 119.76 },
  { num: 13, title: "TIFF & BMP", time: 130.3 },
  { num: 14, title: "Pilihan Resolusi", time: 138.8 },
  { num: 15, title: "Misi Selesai", time: 147.78 },
];

export default function RangkumanClient() {
  const videoRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);

  const jumpTo = (seconds) => {
    const vid = videoRef.current;
    if (!vid) return;
    vid.currentTime = seconds;
    vid.play().catch(() => {});
  };

  const activeChapterId =
    CHAPTERS.find((c) => currentTime >= c.start && currentTime < c.end)?.id ?? 1;

  let activeSceneNum = 1;
  for (let i = 0; i < SCENES.length; i++) {
    if (currentTime >= SCENES[i].time) activeSceneNum = SCENES[i].num;
  }

  return (
    <main className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.topbar} aria-label="Navigasi halaman rangkuman">
          <Link href="/" className={styles.backLink}>
            ← Kembali ke Cloudy Wonderland
          </Link>
          <span className={styles.pillTag}>
            4.1 Fotografi Digital · Video Rangkuman &amp; Buku Teks
          </span>
        </nav>

        <header className={styles.heroHeader}>
          <h1 className={styles.title}>
            Video Rangkuman Topik: Pengembaraan Magic Camera
          </h1>
          <p className={styles.subtitle}>
            Ikuti misi Princess &amp; Fluffy mengumpul 4 Kristal Fotografi merentasi
            15 babak lengkap, disokong oleh rujukan terus Buku Teks Reka Bentuk
            Grafik Digital Tingkatan 4 &amp; 5.
          </p>
        </header>

        {/* Video Section */}
        <section className={styles.card} aria-labelledby="video-heading">
          <div className={styles.sectionHeading}>
            <h2 id="video-heading" className={styles.sectionTitle}>
              Tayangan Video Rangkuman (15 Babak · 720p)
            </h2>
            <span className={styles.sectionMeta}>
              Durasi 2:40 · Klik mana-mana bab atau babak untuk melompat terus
            </span>
          </div>

          <div className={styles.videoShell}>
            <video
              ref={videoRef}
              className={styles.video}
              controls
              preload="metadata"
              poster="/videos/poster-rangkuman.jpg"
              onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
            >
              <source src="/videos/video-rangkuman-topik.mp4" type="video/mp4" />
              Pelayar anda tidak menyokong pemain video HTML5.
            </video>
          </div>

          {/* 4 Adventure Chapters */}
          <div className={styles.chapterGrid}>
            {CHAPTERS.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => jumpTo(ch.start)}
                className={`${styles.chapterBtn} ${
                  activeChapterId === ch.id ? styles.chapterBtnActive : ""
                }`}
              >
                <span className={styles.chapterTime}>{ch.label}</span>
                <span className={styles.chapterName}>{ch.name}</span>
                <span className={styles.chapterDesc}>{ch.desc}</span>
              </button>
            ))}
          </div>

          {/* 15 Scene Quick Jump */}
          <p className={styles.sceneListTitle}>Lompat Pantas Mengikut 15 Babak:</p>
          <div className={styles.sceneChips}>
            {SCENES.map((sc) => (
              <button
                key={sc.num}
                type="button"
                onClick={() => jumpTo(sc.time)}
                className={`${styles.sceneChip} ${
                  activeSceneNum === sc.num ? styles.sceneChipActive : ""
                }`}
              >
                {sc.num}. {sc.title}
              </button>
            ))}
          </div>
        </section>

        {/* Textbook Section */}
        <section className={styles.card} aria-labelledby="textbook-heading">
          <div className={styles.sectionHeading}>
            <div>
              <h2 id="textbook-heading" className={styles.sectionTitle}>
                Buku Teks Digital — Reka Bentuk Grafik Digital (Tingkatan 4 &amp; 5)
              </h2>
              <p className={styles.sectionMeta}>
                Rujukan rasmi DSKP (Bab 4.1 Fotografi Digital) melalui Scribd
              </p>
            </div>
            <div className={styles.textbookActions}>
              <a
                href={TEXTBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primaryBtn}
              >
                Buka Buku Teks di Scribd ↗
              </a>
            </div>
          </div>

          <div className={styles.scribdWrap}>
            <iframe
              className={styles.scribdFrame}
              title="Buku Teks Reka Bentuk Grafik Digital Tingkatan 4 & 5"
              src={SCRIBD_EMBED_URL}
              loading="lazy"
              allowFullScreen
            />
          </div>

          <p className={styles.textbookNote}>
            Jika paparan terbenam Scribd tersekat pada rangkaian sekolah atau pelayar
            tertentu, klik butang <strong>Buka Buku Teks di Scribd ↗</strong> di atas
            untuk membuka dokumen penuh dalam tab baharu.
          </p>
        </section>
      </div>
    </main>
  );
}
