"use client";

import { useEffect, useRef } from "react";

const BUTTON_IMG = {
  center: "/ui/button-center.png?v=2",
  left: "/ui/button-left.png?v=2",
  right: "/ui/button-right.png?v=2",
};

const BOARD_IMG = {
  center: "/ui/board-front.png?v=2",
  front: "/ui/board-front.png?v=2",
  left: "/ui/board-left.png?v=2",
  right: "/ui/board-right.png?v=2",
};

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function computeVisibility(progress, enterAt = 0, fullAt = 0.1, exitAt = null) {
  if (progress < enterAt) return 0;
  const inSpan = Math.max(0.01, fullAt - enterAt);
  let alpha = clamp01((progress - enterAt) / inSpan);

  if (exitAt !== null && exitAt !== undefined) {
    const fadeOutStart = Math.max(fullAt, exitAt - 0.08);
    if (progress > fadeOutStart) {
      const outSpan = Math.max(0.01, exitAt - fadeOutStart);
      alpha *= 1 - clamp01((progress - fadeOutStart) / outSpan);
    }
  }
  return clamp01(alpha);
}

export default function HotspotStage({ stageBox, hotspots = [], progressMV, onAction }) {
  const itemRefs = useRef([]);

  useEffect(() => {
    const applyProgress = (p) => {
      hotspots.forEach((spot, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;

        const opacity = computeVisibility(p, spot.enterAt, spot.fullAt, spot.exitAt);
        const interactive = opacity >= 0.6 && Boolean(spot.action);
        const scale = 0.88 + 0.12 * opacity;
        const translateY = (1 - opacity) * 14;

        el.style.opacity = opacity < 0.01 ? "0" : opacity.toFixed(3);
        el.style.visibility = opacity < 0.01 ? "hidden" : "visible";
        el.style.transform = `translate(-50%, -50%) translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.pointerEvents = interactive ? "auto" : "none";
        if (el.tagName === "BUTTON") {
          el.tabIndex = interactive ? 0 : -1;
        }
      });
    };

    applyProgress(progressMV ? progressMV.get() : 0);
    if (!progressMV) return undefined;
    return progressMV.on("change", applyProgress);
  }, [hotspots, progressMV]);

  if (!stageBox || stageBox.width <= 0 || stageBox.height <= 0) return null;

  return (
    <div
      className="hotspot-stage"
      style={{
        left: `${stageBox.left}px`,
        top: `${stageBox.top}px`,
        width: `${stageBox.width}px`,
        height: `${stageBox.height}px`,
      }}
      aria-live="polite"
    >
      {hotspots.map((spot, idx) => {
        if (spot.kind === "board") {
          const imgSrc = BOARD_IMG[spot.variant] || BOARD_IMG.front;
          return (
            <div
              key={spot.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              className={`cw-board cw-board--${spot.variant || "center"}`}
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                opacity: 0,
                visibility: "hidden",
                pointerEvents: "none",
              }}
            >
              <img src={imgSrc} alt="" aria-hidden="true" className="cw-board__bg" draggable={false} />
              <div className="cw-board__content">
                {spot.sublabel && <span className="cw-board__sub">{spot.sublabel}</span>}
                <h3 className="cw-board__title">{spot.label}</h3>
                {Array.isArray(spot.details) && spot.details.length > 0 ? (
                  <dl className="cw-board__details">
                    {spot.details.map((item) => (
                      <div key={item.label} className="cw-board__detail-row">
                        <dt>{item.label}</dt>
                        <dd>{item.value}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  spot.body && <p className="cw-board__body">{spot.body}</p>
                )}
              </div>
            </div>
          );
        }

        const btnSrc = BUTTON_IMG[spot.variant] || BUTTON_IMG.center;
        return (
          <button
            key={spot.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            type="button"
            className={`cw-hotspot-btn cw-hotspot-btn--${spot.variant || "center"}${
              spot.featured ? " cw-hotspot-btn--featured" : ""
            }${spot.compact ? " cw-hotspot-btn--compact" : ""}`}
            style={{
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              opacity: 0,
              visibility: "hidden",
              pointerEvents: "none",
            }}
            tabIndex={-1}
            onClick={(e) => {
              if (e.currentTarget.style.pointerEvents === "auto") {
                onAction?.(spot.action, spot);
              }
            }}
          >
            <img src={btnSrc} alt="" aria-hidden="true" className="cw-hotspot-btn__bg" draggable={false} />
            <span className="cw-hotspot-btn__text">
              <span className="cw-hotspot-btn__label">{spot.label}</span>
              {spot.sublabel && <span className="cw-hotspot-btn__sub">{spot.sublabel}</span>}
            </span>
          </button>
        );
      })}
    </div>
  );
}
