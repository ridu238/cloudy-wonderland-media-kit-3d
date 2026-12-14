"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RESOURCES, toEmbedUrl } from "../data/resources";
import { MAIN_WORLDS } from "../data/scenes";
import { SLIDE_DECKS } from "../data/slideDecks";
import RoyalSlideDeck from "./RoyalSlideDeck";
import Camera3DGame from "./activities/Camera3DGame";
import ResolutionExplorerGame from "./activities/ResolutionExplorerGame";
import FormatExplorerGame from "./activities/FormatExplorerGame";
import CaseStudyGame from "./activities/CaseStudyGame";
import KeperluanGame from "./activities/KeperluanGame";
import ExitTicketAnalyzer from "./activities/ExitTicketAnalyzer";

export default function InAppEmbedModal({
  resourceKey,
  showJourneyMap = false,
  activeSceneId,
  onClose,
  onSelectScene,
  onSwitchResource,
}) {
  const frameWrapRef = useRef(null);
  const [showActivityVideo, setShowActivityVideo] = useState(false);

  const open = Boolean(resourceKey) || showJourneyMap;
  const resource = resourceKey ? RESOURCES[resourceKey] : null;
  const slideDeck = resource?.deckKey ? SLIDE_DECKS[resource.deckKey] : null;
  const isInteractive = resource?.type === "interactive" && Boolean(resource?.interactiveKey);
  const isImageOnly = resource?.type === "image" && Boolean(resource?.imageSrc);
  const isImageVideo = resource?.type === "image-video";
  const activityVideoEmbed = isImageVideo ? toEmbedUrl(resource.videoUrl) : "";
  const embedUrl = resource ? toEmbedUrl(resource.url) : "";
  const isLocalVideo = Boolean(embedUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(embedUrl));

  useEffect(() => {
    setShowActivityVideo(false);
  }, [resourceKey]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const handleFullscreen = () => {
    const el = frameWrapRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else {
      el.requestFullscreen?.();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="royal-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose?.();
          }}
        >
          <motion.div
            className="royal-modal"
            role="dialog"
            aria-modal="true"
            aria-label={showJourneyMap ? "Peta Perjalanan 9 Dunia" : resource?.title || "Paparan Bahan"}
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="royal-modal__head">
              <div>
                <span className="royal-modal__cat">
                  {showJourneyMap ? "Peta Dunia · Cloudy Wonderland" : resource?.category || "Bahan Pengajaran"}
                </span>
                <h2 className="royal-modal__title">
                  {showJourneyMap ? "Journey Map — 9 Dunia Fotografi Digital" : resource?.title || resourceKey}
                </h2>
              </div>
              <div className="royal-modal__controls">
                {!showJourneyMap && (embedUrl || slideDeck || isInteractive || isImageVideo || isImageOnly) && (
                  <button type="button" className="hud-pill" onClick={handleFullscreen}>
                    Skrin Penuh
                  </button>
                )}
                <button
                  type="button"
                  className="royal-modal__close"
                  onClick={onClose}
                  aria-label="Tutup paparan"
                >
                  ✕
                </button>
              </div>
            </header>

            {showJourneyMap ? (
              <div className="journey-grid">
                {MAIN_WORLDS.map((w) => {
                  const active = w.id === activeSceneId;
                  return (
                    <button
                      key={w.id}
                      type="button"
                      className={`journey-card${active ? " journey-card--active" : ""}`}
                      onClick={() => {
                        onSelectScene?.(w.id);
                        onClose?.();
                      }}
                    >
                      <span className="journey-card__num">{w.number}</span>
                      <strong>{w.title}</strong>
                      <span>{w.subtitle}</span>
                    </button>
                  );
                })}
              </div>
            ) : (
              <div ref={frameWrapRef} className="royal-modal__body">
                {slideDeck ? (
                  <RoyalSlideDeck deck={slideDeck} />
                ) : isInteractive ? (
                  <>
                    {resource.interactiveKey === "camera3d" && <Camera3DGame initialMode="explore" />}
                    {resource.interactiveKey === "padanan3d" && <Camera3DGame initialMode="match3d" />}
                    {resource.interactiveKey === "resolution" && <ResolutionExplorerGame />}
                    {resource.interactiveKey === "format" && <FormatExplorerGame />}
                    {resource.interactiveKey === "casestudy" && <CaseStudyGame />}
                    {resource.interactiveKey === "keperluan" && <KeperluanGame />}
                    {resource.interactiveKey === "exit_ticket" && <ExitTicketAnalyzer />}
                  </>
                ) : isImageOnly ? (
                  <div className="royal-imgvid">
                    <div className="royal-imgvid__stage">
                      <img
                        src={resource.imageSrc}
                        alt={resource.title}
                        className="royal-imgvid__img"
                      />
                    </div>
                    {Array.isArray(resource.noteGroup) && (
                      <footer className="royal-imgvid__bar">
                        <span className="royal-imgvid__note">{resource.category}</span>
                        <div className="royal-obj-tabs" role="tablist" aria-label="Pilih Rak Nota">
                          {resource.noteGroup.map((k, idx) => (
                            <button
                              key={k}
                              type="button"
                              role="tab"
                              aria-selected={k === resourceKey}
                              className={`royal-obj-tab${k === resourceKey ? " royal-obj-tab--active" : ""}`}
                              onClick={() => onSwitchResource?.(k)}
                            >
                              Rak {idx + 1}
                            </button>
                          ))}
                        </div>
                      </footer>
                    )}
                  </div>
                ) : isImageVideo ? (
                  <div className="royal-imgvid">
                    {showActivityVideo && activityVideoEmbed ? (
                      <>
                        <div className="royal-imgvid__media">
                          <iframe
                            className="royal-modal__iframe"
                            src={
                              activityVideoEmbed.includes("?")
                                ? `${activityVideoEmbed}&autoplay=1`
                                : `${activityVideoEmbed}?autoplay=1`
                            }
                            title={`Video — ${resource.title}`}
                            allow="fullscreen; autoplay; clipboard-write; encrypted-media"
                            allowFullScreen
                          />
                        </div>
                        <footer className="royal-imgvid__bar">
                          <span className="royal-imgvid__note">
                            Tayangan terus dalam web tanpa membuka tab baharu.
                          </span>
                          <button
                            type="button"
                            className="royal-action-btn"
                            onClick={() => setShowActivityVideo(false)}
                          >
                            ← Kembali ke Penerangan Aktiviti
                          </button>
                        </footer>
                      </>
                    ) : (
                      <>
                        <div className="royal-imgvid__stage">
                          <img
                            src={resource.imageSrc}
                            alt={resource.title}
                            className="royal-imgvid__img"
                          />
                        </div>
                        <footer className="royal-imgvid__bar">
                          <span className="royal-imgvid__note">
                            Selesai penerangan? Tekan butang di kanan untuk memainkan video YouTube terus di sini.
                          </span>
                          <button
                            type="button"
                            className="royal-action-btn royal-action-btn--gold"
                            onClick={() => setShowActivityVideo(true)}
                          >
                            {resource.videoBtnLabel || "▶ Mainkan Video YouTube"}
                          </button>
                        </footer>
                      </>
                    )}
                  </div>
                ) : embedUrl ? (
                  isLocalVideo ? (
                    <video className="royal-modal__media" src={embedUrl} controls autoPlay />
                  ) : (
                    <iframe
                      className="royal-modal__iframe"
                      src={embedUrl}
                      title={resource?.title || "Paparan Bahan"}
                      allow="fullscreen; autoplay; clipboard-write; encrypted-media"
                      allowFullScreen
                    />
                  )
                ) : (
                  <div className="royal-modal__placeholder">
                    <div className="royal-modal__board-preview">
                      <img
                        src="/ui/board-front.png?v=2"
                        alt=""
                        aria-hidden="true"
                        className="royal-modal__board-img"
                        draggable={false}
                      />
                      <div className="royal-modal__board-copy">
                        <span className="royal-modal__tag">
                          {resource?.type === "direct"
                            ? `Menara ${resource.pillarNum || ""} · Objektif Pembelajaran`
                            : "Paparan Dalam App · Tanpa Tab Baharu"}
                        </span>
                        <h3>{resource?.title}</h3>
                        {resource?.type === "direct" ? (
                          <>
                            <div className="royal-obj-box">
                              <p>{resource.summary}</p>
                            </div>
                            {Array.isArray(resource.pillarGroup) && (
                              <div className="royal-obj-tabs" role="tablist" aria-label="Pilih Menara Objektif">
                                {resource.pillarGroup.map((k, idx) => (
                                  <button
                                    key={k}
                                    type="button"
                                    role="tab"
                                    aria-selected={k === resourceKey}
                                    className={`royal-obj-tab${k === resourceKey ? " royal-obj-tab--active" : ""}`}
                                    onClick={() => onSwitchResource?.(k)}
                                  >
                                    Menara {idx + 1}
                                  </button>
                                ))}
                              </div>
                            )}
                          </>
                        ) : (
                          <>
                            {resource?.summary && <p>{resource.summary}</p>}
                            <div className="royal-modal__hint">
                              Pautan bahan belum dimasukkan. Tampal URL (YouTube, Google Slides, PDF Drive, Canva atau Kuiz) pada kekunci{" "}
                              <code>{resourceKey}</code> dalam <code>data/resources.js</code>.
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
