"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MAIN_WORLDS, SCENES } from "../data/scenes";
import WorldScene from "./WorldScene";
import DiscoveryLabScene from "./DiscoveryLabScene";
import RoyalSidebar from "./RoyalSidebar";
import RphClassBar from "./RphClassBar";
import InAppEmbedModal from "./InAppEmbedModal";

export default function CloudyExperience() {
  const [activeSceneId, setActiveSceneId] = useState("royal-airship");
  const [previousSceneId, setPreviousSceneId] = useState("royal-airship");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalResourceKey, setModalResourceKey] = useState(null);
  const [showJourneyMap, setShowJourneyMap] = useState(false);
  const [activeRphId, setActiveRphId] = useState(null);
  const [labStationId, setLabStationId] = useState(null);
  const [autoPlayNonce, setAutoPlayNonce] = useState(0);
  const [sceneProgress, setSceneProgress] = useState(0);
  const [musicOn, setMusicOn] = useState(true);
  const [musicReady, setMusicReady] = useState(true);
  const [musicPlaying, setMusicPlaying] = useState(false);

  const pendingTimerRef = useRef(null);
  const audioRef = useRef(null);
  const musicOnRef = useRef(true);

  const activeScene = SCENES.find((s) => s.id === activeSceneId) || SCENES[0];
  const mainIndex = MAIN_WORLDS.findIndex((w) => w.id === activeSceneId);

  const clearPendingTimer = () => {
    if (pendingTimerRef.current) {
      clearTimeout(pendingTimerRef.current);
      pendingTimerRef.current = null;
    }
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual";
      }
      window.scrollTo({ top: 0, behavior: "instant" });
    }
    return () => clearPendingTimer();
  }, []);

  // Bunyi klik global untuk semua <button> di dalam web
  useEffect(() => {
    const baseSfx = new Audio("/ui/button-click.mp3?v=2");
    baseSfx.preload = "auto";
    baseSfx.volume = 0.7;

    const onGlobalClick = (e) => {
      const btn = e.target?.closest?.("button");
      if (!btn || btn.disabled) return;
      try {
        const sfx = baseSfx.cloneNode();
        sfx.volume = 0.7;
        sfx.play().catch(() => {});
      } catch {
        baseSfx.currentTime = 0;
        baseSfx.play().catch(() => {});
      }
    };

    document.addEventListener("click", onGlobalClick, true);
    return () => document.removeEventListener("click", onGlobalClick, true);
  }, []);

  // Muzik latar berterusan merentasi semua dunia (loop tanpa henti selagi web dibuka)
  useEffect(() => {
    musicOnRef.current = musicOn;
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.45;

    const tryPlay = () => {
      if (!musicOnRef.current || !musicReady) return;
      audio.muted = false;
      audio
        .play()
        .then(() => {
          if (!musicOnRef.current) {
            audio.muted = true;
            audio.pause();
            setMusicPlaying(false);
          } else {
            setMusicPlaying(true);
          }
        })
        .catch(() => {
          // Browser sekat autoplay sebelum interaksi pertama; tunggu klik/sentuh pertama
        });
    };

    if (musicOn) {
      tryPlay();
    } else {
      audio.muted = true;
      audio.pause();
      setMusicPlaying(false);
    }

    const resumeOnFirstGesture = (e) => {
      if (e?.target?.closest?.(".hud-pill--music")) return;
      if (musicOnRef.current && audio.paused) {
        tryPlay();
      }
    };

    window.addEventListener("pointerdown", resumeOnFirstGesture, { passive: true });
    window.addEventListener("keydown", resumeOnFirstGesture, { passive: true });
    return () => {
      window.removeEventListener("pointerdown", resumeOnFirstGesture);
      window.removeEventListener("keydown", resumeOnFirstGesture);
    };
  }, [musicOn, musicReady]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (musicOn) {
      musicOnRef.current = false;
      setMusicOn(false);
      if (audio) {
        audio.muted = true;
        audio.pause();
      }
      setMusicPlaying(false);
    } else {
      if (!musicReady) return;
      musicOnRef.current = true;
      setMusicOn(true);
      if (audio) {
        audio.muted = false;
        audio
          .play()
          .then(() => {
            if (musicOnRef.current) setMusicPlaying(true);
          })
          .catch(() => {});
      }
    }
  };

  const navigateToScene = useCallback(
    (targetId, options = {}) => {
      const { autoPlay = false, stationId = null, openResourceKey = null } = options;
      clearPendingTimer();

      const isSwitchingScene = targetId !== activeSceneId;

      if (isSwitchingScene) {
        if (activeSceneId !== "royal-throne-room") {
          setPreviousSceneId(activeSceneId);
        }
        setActiveSceneId(targetId);
        setSceneProgress(0);
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      }

      setLabStationId(stationId);
      setShowJourneyMap(false);

      if (autoPlay) {
        // Jika tukar babak, WorldScene baharu akan automatik jalankan Auto-Masuk dari 0%
        if (!isSwitchingScene) {
          setAutoPlayNonce((n) => n + 1);
        }
        if (openResourceKey) {
          pendingTimerRef.current = setTimeout(() => {
            setModalResourceKey(openResourceKey);
          }, 4550);
        }
      } else if (openResourceKey) {
        setModalResourceKey(openResourceKey);
      } else {
        setModalResourceKey(null);
      }
    },
    [activeSceneId]
  );

  const handleHotspotAction = useCallback(
    (action) => {
      if (!action) return;
      if (action.type === "embed" && action.resourceKey) {
        setShowJourneyMap(false);
        setModalResourceKey(action.resourceKey);
        return;
      }
      if (action.type === "navigate" && action.target) {
        setActiveRphId(null);
        navigateToScene(action.target);
        return;
      }
      if (action.type === "back") {
        navigateToScene(previousSceneId || "royal-airship");
      }
    },
    [navigateToScene, previousSceneId]
  );

  const handleSelectRphStep = useCallback(
    (step) => {
      setActiveRphId(step.id);
      const targetScene = SCENES.find((s) => s.id === step.sceneId);
      const isSequence = targetScene?.engine === "sequence";
      navigateToScene(step.sceneId, {
        autoPlay: Boolean(isSequence),
        stationId: step.stationId || null,
        openResourceKey: step.resourceKey || null,
      });
    },
    [navigateToScene]
  );

  const handleStepWorld = (delta) => {
    if (mainIndex < 0) {
      navigateToScene(previousSceneId || "royal-airship");
      return;
    }
    const nextIdx = Math.max(0, Math.min(MAIN_WORLDS.length - 1, mainIndex + delta));
    setActiveRphId(null);
    navigateToScene(MAIN_WORLDS[nextIdx].id);
  };

  const progressPct = Math.round(sceneProgress * 100);

  return (
    <div className="cw-app">
      {/* Top Floating HUD */}
      <header className="cw-hud" role="banner">
        <div className="cw-hud__left">
          <button
            type="button"
            className="cw-menu-btn"
            onClick={() => setSidebarOpen(true)}
            aria-label="Buka menu navigasi Cloudy Wonderland"
          >
            <span aria-hidden="true" className="cw-menu-btn__bars">
              <i />
              <i />
              <i />
            </span>
          </button>

          <div className="cw-world-badge">
            <span className="cw-world-badge__num">{activeScene.number}</span>
            <div className="cw-world-badge__text">
              <strong>{activeScene.title}</strong>
              <span>{activeScene.subtitle}</span>
            </div>
          </div>
        </div>

        <div className="cw-hud__right">
          {activeScene.engine === "sequence" && (
            <button
              type="button"
              className="hud-pill hud-pill--gold"
              onClick={() => setAutoPlayNonce((n) => n + 1)}
              title="Mainkan animasi masuk secara automatik hingga butang muncul"
            >
              <span>Auto-Masuk</span>
              <span className="hud-pill__pct">{progressPct}%</span>
            </button>
          )}

          <div className="cw-stepper" aria-label="Tukar dunia bersebelahan">
            <button
              type="button"
              className="hud-pill hud-pill--icon"
              disabled={mainIndex === 0}
              onClick={() => handleStepWorld(-1)}
              aria-label="Dunia sebelumnya"
              title="Dunia sebelumnya"
            >
              ←
            </button>
            <button
              type="button"
              className="hud-pill hud-pill--icon"
              disabled={mainIndex === MAIN_WORLDS.length - 1}
              onClick={() => handleStepWorld(1)}
              aria-label="Dunia seterusnya"
              title="Dunia seterusnya"
            >
              →
            </button>
          </div>

          <button
            type="button"
            className={`hud-pill hud-pill--music${musicOn && musicReady ? " hud-pill--active" : ""}`}
            onClick={toggleMusic}
            title={
              !musicReady
                ? "Letakkan fail lagu (.mp3/.wav/.ogg) ke dalam folder musicbackground"
                : musicOn
                  ? "Matikan muzik latar"
                  : "Hidupkan muzik latar"
            }
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
              {musicOn && musicReady ? (
                <>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                  <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
                </>
              ) : (
                <path d="m22 9-6 6M16 9l6 6" />
              )}
            </svg>
            <span>
              {!musicReady
                ? "Tiada Lagu"
                : musicOn
                  ? musicPlaying
                    ? "Muzik: ON"
                    : "Muzik: Sedia"
                  : "Muzik: OFF"}
            </span>
          </button>

          <button
            type="button"
            className={`hud-pill hud-pill--crown${
              activeSceneId === "royal-throne-room" ? " hud-pill--active" : ""
            }`}
            onClick={() => {
              if (activeSceneId === "royal-throne-room") {
                navigateToScene(previousSceneId || "royal-airship");
              } else {
                navigateToScene("royal-throne-room", { autoPlay: false });
              }
            }}
          >
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 17h14l1-9-4.5 3L12 5l-3.5 6L4 8l1 9Z" />
              <path d="M6 20h12" />
            </svg>
            <span>
              {activeSceneId === "royal-throne-room" ? "Kembali" : "Profil Pembangun"}
            </span>
          </button>
        </div>
      </header>

      {/* Active World Stage */}
      <main>
        {activeScene.engine === "lab" ? (
          <DiscoveryLabScene
            key={activeScene.id}
            scene={activeScene}
            initialStationId={labStationId}
            onOpenResource={(key) => {
              setShowJourneyMap(false);
              setModalResourceKey(key);
            }}
          />
        ) : activeScene.engine === "placeholder" ? (
          <section className="placeholder-scene" aria-label={activeScene.title}>
            <div className="world-hero">
              <p className="world-hero__eyebrow">{activeScene.hero?.eyebrow}</p>
              <h1 className="world-hero__title">{activeScene.hero?.title}</h1>
              <p className="world-hero__subtitle">{activeScene.hero?.subtitle}</p>
            </div>
            <div className="placeholder-scene__grid">
              {activeScene.hotspots?.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  className="placeholder-gerbong-btn"
                  onClick={() => handleHotspotAction(spot.action)}
                >
                  <strong>{spot.label}</strong>
                  <span>{spot.sublabel}</span>
                </button>
              ))}
            </div>
          </section>
        ) : (
          <WorldScene
            key={activeScene.id}
            scene={activeScene}
            autoPlayNonce={autoPlayNonce}
            onProgressChange={setSceneProgress}
            onAction={handleHotspotAction}
          />
        )}
      </main>

      {/* Scroll Progress Hairline for Sequence Scenes */}
      {activeScene.engine === "sequence" && (
        <div className="cw-progress-track" aria-hidden="true">
          <div className="cw-progress-fill" style={{ width: `${progressPct}%` }} />
        </div>
      )}

      {/* Royal Sidebar (Menu 1–12) */}
      <RoyalSidebar
        open={sidebarOpen}
        activeSceneId={activeSceneId}
        onClose={() => setSidebarOpen(false)}
        onSelectScene={(id) => {
          setActiveRphId(null);
          navigateToScene(id);
        }}
        onOpenJourneyMap={() => {
          setModalResourceKey(null);
          setShowJourneyMap(true);
        }}
        onOpenGuidebook={() => {
          setShowJourneyMap(false);
          setModalResourceKey("panduan_pengguna");
        }}
      />

      {/* Bar Pengajaran Kelas RPH 1 (60 Minit) */}
      <RphClassBar activeRphId={activeRphId} onSelectStep={handleSelectRphStep} />

      {/* In-App Modal (Zero New Tab) + Journey Map */}
      <InAppEmbedModal
        resourceKey={modalResourceKey}
        showJourneyMap={showJourneyMap}
        activeSceneId={activeSceneId}
        onClose={() => {
          setModalResourceKey(null);
          setShowJourneyMap(false);
        }}
        onSelectScene={(id) => {
          setActiveRphId(null);
          navigateToScene(id);
        }}
        onSwitchResource={(key) => setModalResourceKey(key)}
      />

      {/* Audio Latar Global (Kekal main & loop merentasi semua halaman) */}
      <audio
        ref={audioRef}
        src="/api/bgm"
        loop
        preload="auto"
        onCanPlay={() => setMusicReady(true)}
        onError={() => {
          setMusicReady(false);
          setMusicPlaying(false);
        }}
      />
    </div>
  );
}
