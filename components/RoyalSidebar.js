"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MAIN_WORLDS } from "../data/scenes";

function WorldIcon({ num }) {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (num) {
    case "01":
      return (
        <svg {...common}>
          <path d="M3 13c2-5 14-5 18 0-4 5-16 5-18 0Z" />
          <path d="M9 17v3h6v-3" />
          <path d="M12 8V4" />
        </svg>
      );
    case "02":
      return (
        <svg {...common}>
          <rect x="4" y="6" width="16" height="10" rx="2" />
          <path d="M4 11h16M8 19l2-3M16 19l-2-3" />
          <circle cx="8" cy="14" r="1" />
          <circle cx="16" cy="14" r="1" />
        </svg>
      );
    case "03":
      return (
        <svg {...common}>
          <path d="M4 20V9l3-3 3 3v11M14 20V9l3-3 3 3v11M10 20v-7h4v7M2 20h20" />
        </svg>
      );
    case "04":
      return (
        <svg {...common}>
          <rect x="3" y="7" width="13" height="10" rx="2" />
          <path d="m16 10 5-2v8l-5-2" />
        </svg>
      );
    case "05":
      return (
        <svg {...common}>
          <path d="M4 5h6a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4Z" />
          <path d="M20 5h-6a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h7Z" />
        </svg>
      );
    case "06":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
        </svg>
      );
    case "07":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
        </svg>
      );
    case "08":
      return (
        <svg {...common}>
          <path d="M4 18h16M6 18V9l6-4 6 4v9M10 18v-5h4v5" />
        </svg>
      );
    case "09":
      return (
        <svg {...common}>
          <path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3" />
        </svg>
      );
    case "10":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="9" />
          <polygon points="15.5 8.5 13.5 13.5 8.5 15.5 10.5 10.5 15.5 8.5" />
        </svg>
      );
    case "11":
      return (
        <svg {...common}>
          <path d="M6 3h11a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Z" />
          <path d="M8 8h7M8 12h7M8 16h4" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <path d="M5 17h14l1-9-4.5 3L12 5l-3.5 6L4 8l1 9Z" />
          <path d="M6 20h12" />
        </svg>
      );
  }
}

export default function RoyalSidebar({
  open,
  activeSceneId,
  onClose,
  onSelectScene,
  onOpenJourneyMap,
  onOpenGuidebook,
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="sidebar-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            aria-hidden="true"
          />

          <motion.aside
            className="royal-sidebar"
            role="dialog"
            aria-modal="true"
            aria-label="Navigasi Cloudy Wonderland"
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 280, damping: 32 }}
          >
            <div className="royal-sidebar__head">
              <div className="royal-sidebar__brand">
                <span className="royal-sidebar__crest" aria-hidden="true">
                  <WorldIcon num="12" />
                </span>
                <div>
                  <h2 className="royal-sidebar__title">Cloudy Wonderland</h2>
                  <p className="royal-sidebar__sub">Royal Journey · Navigasi Dunia</p>
                </div>
              </div>
              <button
                type="button"
                className="royal-sidebar__close"
                onClick={onClose}
                aria-label="Tutup menu navigasi"
              >
                ✕
              </button>
            </div>

            <nav className="royal-sidebar__list" aria-label="Sembilan Dunia">
              {MAIN_WORLDS.map((w) => {
                const active = w.id === activeSceneId;
                return (
                  <button
                    key={w.id}
                    type="button"
                    className={`sidebar-item${active ? " sidebar-item--active" : ""}`}
                    onClick={() => {
                      onSelectScene?.(w.id);
                      onClose?.();
                    }}
                  >
                    <span className="sidebar-item__icon">
                      <WorldIcon num={w.number} />
                    </span>
                    <span className="sidebar-item__text">
                      <strong>
                        {Number(w.number)}. {w.title}
                      </strong>
                      <span>{w.subtitle}</span>
                    </span>
                  </button>
                );
              })}

              <div className="sidebar-divider">
                <span>Menu Tambahan</span>
              </div>

              <button
                type="button"
                className="sidebar-item"
                onClick={() => {
                  onOpenJourneyMap?.();
                  onClose?.();
                }}
              >
                <span className="sidebar-item__icon">
                  <WorldIcon num="10" />
                </span>
                <span className="sidebar-item__text">
                  <strong>10. Journey Map</strong>
                  <span>Peta Perjalanan 9 Dunia</span>
                </span>
              </button>

              <button
                type="button"
                className="sidebar-item"
                onClick={() => {
                  onOpenGuidebook?.();
                  onClose?.();
                }}
              >
                <span className="sidebar-item__icon">
                  <WorldIcon num="11" />
                </span>
                <span className="sidebar-item__text">
                  <strong>11. Royal Guidebook</strong>
                  <span>Panduan Pengguna</span>
                </span>
              </button>

              <button
                type="button"
                className={`sidebar-item${
                  activeSceneId === "royal-throne-room" ? " sidebar-item--active" : ""
                }`}
                onClick={() => {
                  onSelectScene?.("royal-throne-room");
                  onClose?.();
                }}
              >
                <span className="sidebar-item__icon">
                  <WorldIcon num="12" />
                </span>
                <span className="sidebar-item__text">
                  <strong>12. Royal Throne Room</strong>
                  <span>Profil Pembangun</span>
                </span>
              </button>
            </nav>

            <footer className="royal-sidebar__foot">
              Royal Academy of Cloudy Wonderland · Fotografi Digital T4
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
