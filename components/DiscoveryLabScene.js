"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const BASE_W = 2720;
const BASE_H = 1530;

const BUTTON_IMG = {
  center: "/ui/button-center.png?v=2",
  left: "/ui/button-left.png?v=2",
  right: "/ui/button-right.png?v=2",
};

function computeCoverBox(vw, vh) {
  const scale = Math.max(vw / BASE_W, vh / BASE_H);
  const width = BASE_W * scale;
  const height = BASE_H * scale;
  return {
    left: (vw - width) / 2,
    top: (vh - height) / 2,
    width,
    height,
  };
}

export default function DiscoveryLabScene({
  scene,
  initialStationId = null,
  onOpenResource,
}) {
  const [stageBox, setStageBox] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const [activeStationId, setActiveStationId] = useState(initialStationId);

  useEffect(() => {
    setActiveStationId(initialStationId);
  }, [initialStationId]);

  useEffect(() => {
    const update = () => setStageBox(computeCoverBox(window.innerWidth, window.innerHeight));
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const activeStation = scene.stations.find((s) => s.id === activeStationId) || null;
  const bgSrc = activeStation ? activeStation.image : scene.mainImage;

  return (
    <section className="lab-scene" aria-label={scene.title}>
      <div className="lab-scene__viewport">
        <AnimatePresence mode="wait">
          <motion.img
            key={bgSrc}
            src={bgSrc}
            alt={activeStation ? activeStation.sublabel : scene.title}
            className="lab-scene__bg"
            initial={{ opacity: 0, scale: activeStation ? 1.06 : 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: activeStation ? 0.98 : 1.04 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            draggable={false}
          />
        </AnimatePresence>
        <div className="world-scene__vignette" aria-hidden="true" />

        {!activeStation && stageBox.width > 0 && (
          <>
            <div className="lab-intro">
              <p className="world-hero__eyebrow">Makmal Eksplorasi & Praktikal</p>
              <h1 className="lab-intro__title">{scene.title}</h1>
              <p className="lab-intro__sub">
                Klik mana-mana meja stesen untuk mendekati alat dan memulakan eksplorasi.
              </p>
            </div>

            <div
              className="hotspot-stage"
              style={{
                left: `${stageBox.left}px`,
                top: `${stageBox.top}px`,
                width: `${stageBox.width}px`,
                height: `${stageBox.height}px`,
              }}
            >
              {scene.stations.map((st, idx) => (
                <motion.button
                  key={st.id}
                  type="button"
                  className={`cw-hotspot-btn cw-hotspot-btn--${st.variant || "center"}`}
                  style={{
                    left: `${st.x}%`,
                    top: `${st.y}%`,
                    transform: "translate(-50%, -50%)",
                    pointerEvents: "auto",
                  }}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 + idx * 0.08, duration: 0.35 }}
                  onClick={() => setActiveStationId(st.id)}
                >
                  <img
                    src={BUTTON_IMG[st.variant] || BUTTON_IMG.center}
                    alt=""
                    aria-hidden="true"
                    className="cw-hotspot-btn__bg"
                    draggable={false}
                  />
                  <span className="cw-hotspot-btn__text">
                    <span className="cw-hotspot-btn__label">{st.label}</span>
                    <span className="cw-hotspot-btn__sub">{st.sublabel}</span>
                  </span>
                </motion.button>
              ))}
            </div>
          </>
        )}

        {activeStation && (
          <div className="lab-station-ui">
            <button
              type="button"
              className="hud-pill lab-back-btn"
              onClick={() => setActiveStationId(null)}
            >
              ← Kembali ke Makmal Utama
            </button>

            <div className="lab-station-card">
              <div className="lab-station-card__meta">
                <span className="lab-station-card__badge">{activeStation.label}</span>
                <h2>{activeStation.sublabel}</h2>
                <p>{activeStation.description}</p>
              </div>
              <div className="lab-station-card__actions">
                {activeStation.tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className="royal-action-btn"
                    onClick={() => onOpenResource?.(tab.resourceKey)}
                  >
                    Buka {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
