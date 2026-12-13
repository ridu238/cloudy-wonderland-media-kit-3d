"use client";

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

export default function HotspotStage({ stageBox, hotspots = [], progress = 0, onAction }) {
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
      {hotspots.map((spot) => {
        const opacity = computeVisibility(progress, spot.enterAt, spot.fullAt, spot.exitAt);
        const interactive = opacity >= 0.6 && Boolean(spot.action);
        const scale = 0.88 + 0.12 * opacity;
        const translateY = (1 - opacity) * 14;

        if (spot.kind === "board") {
          const imgSrc = BOARD_IMG[spot.variant] || BOARD_IMG.front;
          return (
            <div
              key={spot.id}
              className={`cw-board cw-board--${spot.variant || "center"}`}
              style={{
                left: `${spot.x}%`,
                top: `${spot.y}%`,
                opacity,
                transform: `translate(-50%, -50%) translateY(${translateY}px) scale(${scale})`,
                pointerEvents: interactive ? "auto" : "none",
              }}
            >
              <img src={imgSrc} alt="" aria-hidden="true" className="cw-board__bg" draggable={false} />
              <div className="cw-board__content">
                {spot.sublabel && <span className="cw-board__sub">{spot.sublabel}</span>}
                <h3 className="cw-board__title">{spot.label}</h3>
                {spot.body && <p className="cw-board__body">{spot.body}</p>}
              </div>
            </div>
          );
        }

        const btnSrc = BUTTON_IMG[spot.variant] || BUTTON_IMG.center;
        return (
          <button
            key={spot.id}
            type="button"
            className={`cw-hotspot-btn cw-hotspot-btn--${spot.variant || "center"}${
              spot.featured ? " cw-hotspot-btn--featured" : ""
            }${spot.compact ? " cw-hotspot-btn--compact" : ""}`}
            style={{
              left: `${spot.x}%`,
              top: `${spot.y}%`,
              opacity,
              transform: `translate(-50%, -50%) translateY(${translateY}px) scale(${scale})`,
              pointerEvents: interactive ? "auto" : "none",
            }}
            tabIndex={interactive ? 0 : -1}
            onClick={() => interactive && onAction?.(spot.action, spot)}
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
