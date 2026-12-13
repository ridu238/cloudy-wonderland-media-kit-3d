"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import HotspotStage from "./HotspotStage";

const BASE_W = 1280;
const BASE_H = 720;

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

function frameUrl(folder, frameNum) {
  return `${folder}/ezgif-frame-${String(frameNum).padStart(3, "0")}.jpg`;
}

export default function WorldScene({
  scene,
  autoPlayNonce = 0,
  onProgressChange,
  onAction,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const imgsRef = useRef([]);
  const drawnIdxRef = useRef(-1);
  const boxRef = useRef({ left: 0, top: 0, width: BASE_W, height: BASE_H });

  const [stageBox, setStageBox] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const [progress, setProgress] = useState(0);
  const [loadedRatio, setLoadedRatio] = useState(0);

  const startFrame = scene.startFrame ?? 1;
  const endFrame = scene.endFrame ?? 60;
  const totalFrames = Math.max(1, endFrame - startFrame + 1);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 150,
    damping: 30,
    mass: 0.35,
  });

  const drawFrame = useCallback((idx) => {
    const c = canvasRef.current;
    const img = imgsRef.current[idx];
    if (!c || !img || !img.complete || !img.naturalWidth) return;

    drawnIdxRef.current = idx;
    const ctx = c.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const box = boxRef.current;

    ctx.fillStyle = "#0b1026";
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(
      img,
      box.left * dpr,
      box.top * dpr,
      box.width * dpr,
      box.height * dpr
    );
  }, []);

  // Load scene frames & handle viewport resize
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;
    drawnIdxRef.current = -1;
    setLoadedRatio(0);
    setProgress(0);

    const updateCanvasSize = () => {
      const c = canvasRef.current;
      if (!c) return;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      c.width = Math.round(vw * dpr);
      c.height = Math.round(vh * dpr);
      const nextBox = computeCoverBox(vw, vh);
      boxRef.current = nextBox;
      setStageBox(nextBox);
      if (drawnIdxRef.current >= 0) {
        drawFrame(drawnIdxRef.current);
      } else {
        drawFrame(0);
      }
    };

    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    const loadedImages = Array.from({ length: totalFrames }, (_, idx) => {
      const im = new Image();
      im.decoding = "async";
      im.onload = () => {
        if (cancelled) return;
        loaded += 1;
        if (idx === 0 && drawnIdxRef.current < 0) {
          drawFrame(0);
        }
        if (loaded === totalFrames || loaded % 6 === 0) {
          setLoadedRatio(loaded / totalFrames);
        }
      };
      im.src = frameUrl(scene.folder, startFrame + idx);
      return im;
    });

    imgsRef.current = loadedImages;

    return () => {
      cancelled = true;
      window.removeEventListener("resize", updateCanvasSize);
      imgsRef.current = [];
    };
  }, [scene.id, scene.folder, startFrame, totalFrames, drawFrame]);

  // Map scroll progress to frames (Hold Zone after 0.82 so buttons settle cleanly)
  useMotionValueEvent(smoothProgress, "change", (v) => {
    const clamped = Math.max(0, Math.min(1, v));
    setProgress(clamped);
    onProgressChange?.(clamped);

    if (scene.ambientLoop) return;

    const animProgress = Math.min(1, clamped / 0.82);
    const frameIdx = Math.min(totalFrames - 1, Math.max(0, Math.round(animProgress * (totalFrames - 1))));
    if (frameIdx !== drawnIdxRef.current) {
      requestAnimationFrame(() => drawFrame(frameIdx));
    }
  });

  // Ambient train loop for 03. Castle of Five Pillars (visual life while towers stay steady)
  useEffect(() => {
    if (!scene.ambientLoop) return;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      drawFrame(Math.floor(totalFrames * 0.65));
      return;
    }

    let rafId = 0;
    let lastTime = 0;
    let cursor = 0;
    const stepMs = 1000 / 15; // ~15fps gentle glide

    const tick = (now) => {
      if (now - lastTime >= stepMs) {
        lastTime = now;
        const img = imgsRef.current[cursor];
        if (img && img.complete && img.naturalWidth) {
          drawFrame(cursor);
        }
        cursor = (cursor + 1) % totalFrames;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [scene.ambientLoop, scene.id, totalFrames, drawFrame]);

  // Auto-Masuk smooth scroll trigger (for teacher 1-click entry)
  useEffect(() => {
    if (!autoPlayNonce) return;
    const el = wrapRef.current;
    if (!el) return;

    const targetY = Math.max(0, el.offsetHeight - window.innerHeight);
    const startY = window.scrollY;
    const distance = targetY - startY;
    if (Math.abs(distance) < 4) return;

    let rafId = 0;
    let stopped = false;
    const duration = 5556; // +20% lebih laju daripada 6667ms (~5.56s)
    const t0 = performance.now();

    const stopOnUserInput = () => {
      stopped = true;
      cancelAnimationFrame(rafId);
    };

    window.addEventListener("wheel", stopOnUserInput, { passive: true, once: true });
    window.addEventListener("touchstart", stopOnUserInput, { passive: true, once: true });

    const step = (now) => {
      if (stopped) return;
      const t = Math.min(1, (now - t0) / duration);
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      window.scrollTo({ top: startY + distance * eased, behavior: "instant" });
      if (t < 1) {
        rafId = requestAnimationFrame(step);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => {
      stopped = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", stopOnUserInput);
      window.removeEventListener("touchstart", stopOnUserInput);
    };
  }, [autoPlayNonce]);

  const hero = scene.hero;
  const heroExit = hero?.exitAt ?? 0.35;
  const heroOpacity = hero
    ? Math.max(0, Math.min(1, 1 - Math.max(0, (progress - heroExit * 0.55) / (heroExit * 0.45))))
    : 0;

  return (
    <section
      ref={wrapRef}
      className="world-scene"
      style={{ height: scene.scrollHeight || "340vh" }}
      aria-label={scene.title}
    >
      <div className="world-scene__sticky">
        <canvas ref={canvasRef} className="world-scene__canvas" />
        <div className="world-scene__vignette" aria-hidden="true" />

        {loadedRatio < 0.99 && (
          <div className="world-scene__loader" aria-hidden="true">
            <div className="world-scene__loader-bar" style={{ width: `${Math.round(loadedRatio * 100)}%` }} />
          </div>
        )}

        {hero && heroOpacity > 0.02 && (
          <div
            className="world-hero"
            style={{
              opacity: heroOpacity,
              transform: `translateY(${(1 - heroOpacity) * -18}px)`,
            }}
          >
            <p className="world-hero__eyebrow">{hero.eyebrow}</p>
            <h1 className="world-hero__title">{hero.title}</h1>
            <p className="world-hero__subtitle">{hero.subtitle}</p>
            {hero.hint && <p className="world-hero__hint">{hero.hint}</p>}
          </div>
        )}

        <HotspotStage
          stageBox={stageBox}
          hotspots={scene.hotspots}
          progress={progress}
          onAction={onAction}
        />
      </div>
    </section>
  );
}
