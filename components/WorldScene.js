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
  return `${folder}/ezgif-frame-${String(frameNum).padStart(3, "0")}.webp`;
}

function buildPriorityOrder(total) {
  if (total <= 1) return [0];
  const order = [];
  const seen = new Set();
  const add = (idx) => {
    if (idx >= 0 && idx < total && !seen.has(idx)) {
      seen.add(idx);
      order.push(idx);
    }
  };

  // Progressive binary-halving pass so 0%..100% timeline works within the first ~1s
  add(0);
  add(total - 1);
  const queue = [[0, total - 1]];
  while (queue.length > 0 && order.length < total) {
    const [lo, hi] = queue.shift();
    if (hi - lo <= 1) continue;
    const mid = (lo + hi) >> 1;
    add(mid);
    queue.push([lo, mid], [mid, hi]);
  }
  return order;
}

export default function WorldScene({
  scene,
  autoPlayOnMount = true,
  autoPlayNonce = 0,
  onProgressChange,
  onAction,
}) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const heroRef = useRef(null);
  const bitmapsRef = useRef([]);
  const drawnIdxRef = useRef(-1);
  const lastPctRef = useRef(-1);
  const autoScrollCancelRef = useRef(null);
  const prevNonceRef = useRef(autoPlayNonce);

  const [stageBox, setStageBox] = useState({ left: 0, top: 0, width: 0, height: 0 });
  const [loadedRatio, setLoadedRatio] = useState(0);

  const startFrame = scene.startFrame ?? 1;
  const endFrame = scene.endFrame ?? 60;
  const totalFrames = Math.max(1, endFrame - startFrame + 1);

  const { scrollYProgress } = useScroll({
    target: wrapRef,
    offset: ["start start", "end end"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    mass: 0.3,
  });

  const findNearestReady = useCallback((targetIdx) => {
    const arr = bitmapsRef.current;
    if (arr[targetIdx]) return targetIdx;
    for (let d = 1; d < arr.length; d++) {
      if (targetIdx - d >= 0 && arr[targetIdx - d]) return targetIdx - d;
      if (targetIdx + d < arr.length && arr[targetIdx + d]) return targetIdx + d;
    }
    return -1;
  }, []);

  const drawFrame = useCallback(
    (idx) => {
      const c = canvasRef.current;
      if (!c) return;
      const readyIdx = findNearestReady(idx);
      if (readyIdx < 0) return;

      const bmp = bitmapsRef.current[readyIdx];
      if (!bmp) return;

      drawnIdxRef.current = readyIdx;
      const ctx = c.getContext("2d", { alpha: false });
      ctx.drawImage(bmp, 0, 0, BASE_W, BASE_H);
    },
    [findNearestReady]
  );

  // Maintain 16:9 cover box on viewport resize without heavy canvas upscaling
  useEffect(() => {
    const updateBox = () => {
      setStageBox(computeCoverBox(window.innerWidth, window.innerHeight));
    };
    updateBox();
    window.addEventListener("resize", updateBox);
    return () => window.removeEventListener("resize", updateBox);
  }, []);

  // Load and off-thread decode frames in priority batches (frame 0 -> keyframes -> fill)
  useEffect(() => {
    let cancelled = false;
    const bitmaps = new Array(totalFrames).fill(null);

    // Guna semula ImageBitmap pra-dekod dari RoyalPreloader (0ms lag untuk babak 01!)
    let preloadedCount = 0;
    if (
      typeof window !== "undefined" &&
      window.__CW_PRELOADED_SCENE__ &&
      window.__CW_PRELOADED_SCENE__.sceneId === scene.id &&
      Array.isArray(window.__CW_PRELOADED_SCENE__.bitmaps)
    ) {
      const pre = window.__CW_PRELOADED_SCENE__.bitmaps;
      for (let i = 0; i < totalFrames && i < pre.length; i++) {
        if (pre[i]) {
          bitmaps[i] = pre[i];
          preloadedCount += 1;
        }
      }
      // Pindah milik kepada WorldScene supaya RAM dibersihkan bila keluar babak
      window.__CW_PRELOADED_SCENE__ = null;
    }

    bitmapsRef.current = bitmaps;
    drawnIdxRef.current = -1;
    lastPctRef.current = -1;
    setLoadedRatio(preloadedCount / totalFrames);

    if (bitmaps[0]) {
      drawFrame(0);
    }

    const order = buildPriorityOrder(totalFrames).filter((idx) => !bitmaps[idx]);
    let cursor = 0;
    let doneCount = preloadedCount;
    const CONCURRENCY = 6;

    const loadOne = async (idx) => {
      if (cancelled) return;
      const url = frameUrl(scene.folder, startFrame + idx);
      try {
        const res = await fetch(url, { cache: "force-cache" });
        if (!res.ok || cancelled) return;
        const blob = await res.blob();
        if (cancelled) return;

        let decoded = null;
        if (typeof createImageBitmap === "function") {
          decoded = await createImageBitmap(blob);
        } else {
          decoded = await new Promise((resolve) => {
            const im = new Image();
            im.onload = () => resolve(im);
            im.onerror = () => resolve(null);
            im.src = URL.createObjectURL(blob);
          });
        }

        if (cancelled) {
          decoded?.close?.();
          return;
        }

        bitmaps[idx] = decoded;
        doneCount += 1;

        if (idx === 0 && drawnIdxRef.current < 0) {
          drawFrame(0);
        }
        if (doneCount === totalFrames || doneCount % 8 === 0) {
          setLoadedRatio(doneCount / totalFrames);
        }
      } catch {
        doneCount += 1;
      }
    };

    const worker = async () => {
      while (!cancelled && cursor < order.length) {
        const nextIdx = order[cursor++];
        await loadOne(nextIdx);
      }
    };

    if (order.length > 0) {
      for (let w = 0; w < CONCURRENCY; w++) {
        worker();
      }
    }

    return () => {
      cancelled = true;
      bitmaps.forEach((b) => b?.close?.());
      bitmapsRef.current = [];
    };
  }, [scene.id, scene.folder, startFrame, totalFrames, drawFrame]);

  // Direct DOM hero fade + canvas frame draw + quantized HUD % (0 React re-renders per scroll frame)
  useMotionValueEvent(smoothProgress, "change", (v) => {
    const clamped = Math.max(0, Math.min(1, v));

    const pct = Math.round(clamped * 100);
    if (pct !== lastPctRef.current) {
      lastPctRef.current = pct;
      onProgressChange?.(clamped);
    }

    if (heroRef.current && scene.hero) {
      const heroExit = scene.hero.exitAt ?? 0.35;
      const op = Math.max(
        0,
        Math.min(1, 1 - Math.max(0, (clamped - heroExit * 0.55) / (heroExit * 0.45)))
      );
      heroRef.current.style.opacity = op < 0.01 ? "0" : op.toFixed(3);
      heroRef.current.style.visibility = op < 0.01 ? "hidden" : "visible";
      heroRef.current.style.transform = `translate3d(0, ${((1 - op) * -18).toFixed(1)}px, 0)`;
    }

    const animProgress = Math.min(1, clamped / 0.82);
    const frameIdx = Math.min(totalFrames - 1, Math.max(0, Math.round(animProgress * (totalFrames - 1))));
    if (frameIdx !== drawnIdxRef.current) {
      drawFrame(frameIdx);
    }
  });

  const startAutoScroll = useCallback(
    ({ fromZero = false } = {}) => {
      autoScrollCancelRef.current?.();
      const el = wrapRef.current;
      if (!el) return;

      const targetY = Math.max(0, el.offsetHeight - window.innerHeight);
      if (targetY < 4) return;

      let startY = window.scrollY;
      if (fromZero || startY >= targetY - 12) {
        window.scrollTo({ top: 0, behavior: "instant" });
        smoothProgress.jump(0);
        lastPctRef.current = 0;
        onProgressChange?.(0);
        startY = 0;
      }

      const distance = targetY - startY;
      if (distance < 4) return;

      let rafId = 0;
      let stopped = false;
      const duration = Math.max(1200, Math.round(5556 * (distance / targetY)));
      const t0 = performance.now();

      const cancel = () => {
        if (stopped) return;
        stopped = true;
        cancelAnimationFrame(rafId);
        window.removeEventListener("wheel", cancel);
        window.removeEventListener("touchstart", cancel);
        window.removeEventListener("pointerdown", cancelOnNonButton);
      };

      const cancelOnNonButton = (e) => {
        if (e.target?.closest?.("button")) return;
        cancel();
      };

      autoScrollCancelRef.current = cancel;
      window.addEventListener("wheel", cancel, { passive: true, once: true });
      window.addEventListener("touchstart", cancel, { passive: true, once: true });
      window.addEventListener("pointerdown", cancelOnNonButton, { passive: true });

      const step = (now) => {
        if (stopped) return;
        const t = Math.min(1, (now - t0) / duration);
        const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
        window.scrollTo({ top: startY + distance * eased, behavior: "instant" });
        if (t < 1) {
          rafId = requestAnimationFrame(step);
        } else {
          cancel();
        }
      };

      rafId = requestAnimationFrame(step);
    },
    [smoothProgress, onProgressChange]
  );

  // Pastikan setiap babak sentiasa bermula tepat di 0% dan Auto-Masuk aktif automatik
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    smoothProgress.jump(0);
    lastPctRef.current = 0;
    onProgressChange?.(0);

    if (!autoPlayOnMount) {
      return () => autoScrollCancelRef.current?.();
    }

    const timer = setTimeout(() => {
      startAutoScroll({ fromZero: true });
    }, 220);

    return () => {
      clearTimeout(timer);
      autoScrollCancelRef.current?.();
    };
  }, [scene.id, autoPlayOnMount, smoothProgress, onProgressChange, startAutoScroll]);

  // Trigger manual apabila pengguna klik butang Auto-Masuk di HUD
  useEffect(() => {
    if (autoPlayNonce === prevNonceRef.current) return;
    prevNonceRef.current = autoPlayNonce;
    startAutoScroll({ fromZero: false });
  }, [autoPlayNonce, startAutoScroll]);

  const hero = scene.hero;

  return (
    <section
      ref={wrapRef}
      className="world-scene"
      style={{ height: scene.scrollHeight || "340vh" }}
      aria-label={scene.title}
    >
      <div className="world-scene__sticky">
        <canvas
          ref={canvasRef}
          width={BASE_W}
          height={BASE_H}
          className="world-scene__canvas"
          style={
            stageBox.width > 0
              ? {
                  left: `${stageBox.left}px`,
                  top: `${stageBox.top}px`,
                  width: `${stageBox.width}px`,
                  height: `${stageBox.height}px`,
                }
              : undefined
          }
        />
        <div className="world-scene__vignette" aria-hidden="true" />

        {loadedRatio < 0.99 && (
          <div className="world-scene__loader" aria-hidden="true">
            <div
              className="world-scene__loader-bar"
              style={{ width: `${Math.round(loadedRatio * 100)}%` }}
            />
          </div>
        )}

        {hero && (
          <div ref={heroRef} className="world-hero">
            <p className="world-hero__eyebrow">{hero.eyebrow}</p>
            <h1 className="world-hero__title">{hero.title}</h1>
            <p className="world-hero__subtitle">{hero.subtitle}</p>
            {hero.hint && <p className="world-hero__hint">{hero.hint}</p>}
          </div>
        )}

        <HotspotStage
          stageBox={stageBox}
          hotspots={scene.hotspots}
          progressMV={smoothProgress}
          onAction={onAction}
        />
      </div>
    </section>
  );
}
