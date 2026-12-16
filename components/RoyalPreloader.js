"use client";

import { useEffect, useRef, useState } from "react";
import { SCENES } from "../data/scenes";
import CloudyProgressBar from "./CloudyProgressBar";

const STATIC_ASSETS = [
  { url: "/ui/button-center.png?v=2", label: "Memuatkan butang & papan diraja..." },
  { url: "/ui/button-left.png?v=2", label: "Memuatkan butang & papan diraja..." },
  { url: "/ui/button-right.png?v=2", label: "Memuatkan butang & papan diraja..." },
  { url: "/ui/board-front.png?v=2", label: "Memuatkan butang & papan diraja..." },
  { url: "/ui/board-left.png?v=2", label: "Memuatkan butang & papan diraja..." },
  { url: "/ui/board-right.png?v=2", label: "Memuatkan butang & papan diraja..." },
  { url: "/ui/button-click.mp3?v=2", label: "Memuatkan kesan bunyi..." },
  { url: "/activities/kotak-beracun.jpg", label: "Memuatkan bahan aktiviti..." },
  { url: "/notes/nota-4-1-1-keperluan.jpg", label: "Memuatkan nota pembelajaran..." },
  { url: "/notes/nota-4-1-2-kamera.jpg", label: "Memuatkan nota pembelajaran..." },
  { url: "/notes/nota-4-1-3-resolusi-format.jpg", label: "Memuatkan nota pembelajaran..." },
];

function buildAssetManifest() {
  const queue = [];
  const seenUrls = new Set();
  const seenFolders = new Set();

  const pushAsset = (url, label, homeFrameIdx = -1) => {
    if (!url || seenUrls.has(url)) return;
    seenUrls.add(url);
    queue.push({ url, label, homeFrameIdx });
  };

  // 1. UI & nota penting dahulu
  for (const item of STATIC_ASSETS) {
    pushAsset(item.url, item.label, -1);
  }

  // 2. Semua babak animasi (folder dikongsi seperti /scenes/cinema hanya dimuat sekali)
  for (const scene of SCENES) {
    if (scene.engine === "sequence" && scene.folder) {
      if (seenFolders.has(scene.folder)) continue;
      seenFolders.add(scene.folder);

      const start = scene.startFrame ?? 1;
      const end = scene.endFrame ?? 60;
      const isHome = scene.id === "royal-airship";
      const label = `Memuatkan ${scene.number}. ${scene.title}...`;

      for (let f = start; f <= end; f++) {
        const url = `${scene.folder}/ezgif-frame-${String(f).padStart(3, "0")}.webp`;
        pushAsset(url, label, isHome ? f - start : -1);
      }
    } else if (scene.engine === "lab") {
      const label = `Memuatkan ${scene.number}. ${scene.title}...`;
      pushAsset(scene.mainImage, label, -1);
      for (const st of scene.stations || []) {
        pushAsset(st.image, label, -1);
      }
    }
  }

  return queue;
}

/**
 * Skrin Memuatkan Penuh (Cloudy Princess Preloader)
 * Menahan pengguna sehingga semua aset 9 dunia masuk ke cache browser,
 * dan pra-dekod babak utama (01. Royal Airship) supaya 0ms lag sebaik masuk!
 */
export default function RoyalPreloader({ onReady }) {
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState("Menyediakan Cloudy Wonderland...");
  const [showSkip, setShowSkip] = useState(false);
  const finishedRef = useRef(false);

  const finishLoading = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setPercent(100);
    setStatusText("Semua dunia sedia! Membuka Royal Airship...");
    setTimeout(() => {
      onReady?.();
    }, 320);
  };

  useEffect(() => {
    let cancelled = false;
    const manifest = buildAssetManifest();
    const total = manifest.length;

    // Siapkan cache ImageBitmap khas untuk babak 01 (Royal Airship)
    const homeScene = SCENES.find((s) => s.id === "royal-airship");
    const homeCount = homeScene
      ? Math.max(1, (homeScene.endFrame ?? 61) - (homeScene.startFrame ?? 1) + 1)
      : 0;
    const homeBitmaps = new Array(homeCount).fill(null);

    if (typeof window !== "undefined") {
      window.__CW_PRELOADED_SCENE__ = {
        sceneId: "royal-airship",
        bitmaps: homeBitmaps,
      };
    }

    // Butang pintas keselamatan jika sambungan internet terlalu perlahan (> 12s)
    const skipTimer = setTimeout(() => {
      if (!cancelled) setShowSkip(true);
    }, 12000);

    let cursor = 0;
    let loaded = 0;
    const CONCURRENCY = 10;

    const loadItem = async (item) => {
      if (cancelled) return;
      try {
        const res = await fetch(item.url, { cache: "force-cache" });
        if (res.ok) {
          const blob = await res.blob();
          // Pra-dekod frame babak 01 sahaja ke GPU/RAM supaya 60fps serta-merta tanpa makan RAM berlebihan
          if (!cancelled && item.homeFrameIdx >= 0 && typeof createImageBitmap === "function") {
            try {
              homeBitmaps[item.homeFrameIdx] = await createImageBitmap(blob);
            } catch {
              // Abaikan jika browser gagal decode satu frame
            }
          }
        }
      } catch {
        // Teruskan walaupun satu aset gagal supaya skrin tidak tersangkut
      } finally {
        if (!cancelled) {
          loaded += 1;
          const pct = Math.min(100, Math.round((loaded / total) * 100));
          setPercent(pct);
          if (loaded === total || loaded % 6 === 0) {
            setStatusText(item.label);
          }
        }
      }
    };

    const runWorker = async () => {
      while (!cancelled && cursor < total) {
        const item = manifest[cursor++];
        await loadItem(item);
      }
    };

    Promise.all(Array.from({ length: CONCURRENCY }, () => runWorker())).then(() => {
      if (!cancelled) {
        finishLoading();
      }
    });

    return () => {
      cancelled = true;
      clearTimeout(skipTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="royal-preloader" role="status" aria-live="polite" aria-label="Memuatkan Cloudy Wonderland">
      <div className="royal-preloader__backdrop" aria-hidden="true" />

      <div className="royal-preloader__card">
        {/* Gelang Berputar Pastel + Awan Bermahkota Puteri (mengikut reka bentuk rujukan) */}
        <div className="royal-preloader__emblem">
          {/* Gelang berputar gradien lavender -> merah jambu -> biru langit + bintang emas */}
          <svg
            className="royal-preloader__ring"
            viewBox="0 0 240 240"
            width="210"
            height="210"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cwRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#c4a6ff" />
                <stop offset="45%" stopColor="#f9a8d4" />
                <stop offset="100%" stopColor="#8be0ff" />
              </linearGradient>
              <filter id="cwRingGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Lingkaran luar bercahaya */}
            <circle
              cx="120"
              cy="120"
              r="98"
              fill="none"
              stroke="url(#cwRingGrad)"
              strokeWidth="16"
              opacity="0.34"
              filter="url(#cwRingGlow)"
            />
            <circle
              cx="120"
              cy="120"
              r="98"
              fill="none"
              stroke="url(#cwRingGrad)"
              strokeWidth="12"
              strokeLinecap="round"
            />
            {/* Garisan titik stardust di tengah gelang */}
            <circle
              cx="120"
              cy="120"
              r="98"
              fill="none"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeDasharray="2 10"
              strokeLinecap="round"
              opacity="0.9"
            />

            {/* 5 Bintang emas kecil di sepanjang orbit gelang */}
            <g fill="#ffe89e" stroke="#e4b252" strokeWidth="1">
              <path d="M120 14 L122.4 19.6 L128 22 L122.4 24.4 L120 30 L117.6 24.4 L112 22 L117.6 19.6 Z" />
              <path d="M214 106 L216 110.5 L220.5 112.5 L216 114.5 L214 119 L212 114.5 L207.5 112.5 L212 110.5 Z" />
              <path d="M180 194 L182 198.5 L186.5 200.5 L182 202.5 L180 207 L178 202.5 L173.5 200.5 L178 198.5 Z" />
              <path d="M72 200 L74 204.5 L78.5 206.5 L74 208.5 L72 213 L70 208.5 L65.5 206.5 L70 204.5 Z" />
              <path d="M24 128 L26 132.5 L30.5 134.5 L26 136.5 L24 141 L22 136.5 L17.5 134.5 L22 132.5 Z" />
            </g>
          </svg>

          {/* Awan Gebu + Mahkota Emas Puteri di tengah (terapung lembut) */}
          <svg
            className="royal-preloader__cloud"
            viewBox="0 0 150 116"
            width="136"
            height="106"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="cwHeroCloud" x1="0" y1="0" x2="0.8" y2="1">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="55%" stopColor="#fdebf6" />
                <stop offset="100%" stopColor="#dceeff" />
              </linearGradient>
              <linearGradient id="cwTiaraGold" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#fff4b8" />
                <stop offset="55%" stopColor="#f0c869" />
                <stop offset="100%" stopColor="#d49a3a" />
              </linearGradient>
            </defs>

            {/* Sparkle emas sebelah kanan mahkota */}
            <path
              d="M116 20 L119 28 L127 31 L119 34 L116 42 L113 34 L105 31 L113 28 Z"
              fill="#fce48b"
            />
            <path
              d="M130 39 L131.6 43 L135.6 44.6 L131.6 46.2 L130 50.2 L128.4 46.2 L124.4 44.6 L128.4 43 Z"
              fill="#f9d876"
            />

            {/* Mahkota Puteri Emas */}
            <g stroke="#b7812c" strokeWidth="2" strokeLinejoin="round">
              <path
                d="M46 46 C49 32 58 23 75 23 C92 23 101 32 104 46 C94 42 84 40 75 40 C66 40 56 42 46 46 Z"
                fill="url(#cwTiaraGold)"
              />
              <path
                d="M57 42 C60 32 67 28 75 28 C83 28 90 32 93 42"
                fill="none"
                stroke="#fff6d1"
                strokeWidth="2.2"
              />
              <circle cx="75" cy="18" r="3.4" fill="#fff2b2" />
              <circle cx="60" cy="24" r="2.5" fill="#fff2b2" />
              <circle cx="90" cy="24" r="2.5" fill="#fff2b2" />
              <circle cx="75" cy="34" r="2.6" fill="#f9a8d4" stroke="#b7812c" strokeWidth="1.2" />
            </g>

            {/* Awan Gebu Pastel */}
            <path
              d="M35 95 H114 C129 95 139 85.8 139 73.5 C139 62.6 131 53.6 120.2 51.8 C116.5 39.2 104.2 31 89.8 31 C78.4 31 68.5 36.8 63 45.6 C60.2 44.5 57.1 43.9 53.8 43.9 C41.4 43.9 31.4 53.1 30.4 65.1 C21.8 67.5 15.5 74.8 15.5 83.2 C15.5 90.2 22.8 95 35 95 Z"
              fill="url(#cwHeroCloud)"
              stroke="#b89ee6"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Bayangan gebu lembut di dalam awan */}
            <ellipse cx="52" cy="79" rx="16" ry="7" fill="#fbcfe8" opacity="0.52" />
            <ellipse cx="102" cy="80" rx="18" ry="7.5" fill="#bae6fd" opacity="0.48" />
          </svg>
        </div>

        <h1 className="royal-preloader__title">
          Loading...
          <span className="royal-preloader__title-sparks" aria-hidden="true">✦</span>
        </h1>

        <p className="royal-preloader__subtitle">
          Cloudy Wonderland · Pixel Playground (Fotografi Digital T4)
        </p>

        {/* Progress bar awan pastel */}
        <div className="royal-preloader__bar">
          <CloudyProgressBar
            percent={percent}
            label={statusText}
            variant="preloader"
          />
        </div>

        {showSkip && percent < 100 && (
          <button
            type="button"
            className="royal-preloader__skip"
            onClick={finishLoading}
          >
            Masuk Terus ke Royal Airship →
          </button>
        )}
      </div>
    </div>
  );
}
