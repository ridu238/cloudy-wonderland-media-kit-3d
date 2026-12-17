"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RESOURCES, toEmbedUrl } from "../data/resources";
import { MAIN_WORLDS } from "../data/scenes";
import { SLIDE_DECKS } from "../data/slideDecks";
import { TASKS, TASK_BY_RESOURCE } from "../data/tasks";
import RoyalSlideDeck from "./RoyalSlideDeck";
import Camera3DGame from "./activities/Camera3DGame";
import ResolutionExplorerGame from "./activities/ResolutionExplorerGame";
import FormatExplorerGame from "./activities/FormatExplorerGame";
import CaseStudyGame from "./activities/CaseStudyGame";
import KeperluanGame from "./activities/KeperluanGame";
import ExitTicketAnalyzer from "./activities/ExitTicketAnalyzer";
import SetInduksiGame from "./activities/SetInduksiGame";

export default function InAppEmbedModal({
  resourceKey,
  showJourneyMap = false,
  showTaskList = false,
  activeSceneId,
  completedTaskIds = [],
  onCompleteTask,
  onToggleTask,
  onResetTasks,
  onOpenTask,
  onClose,
  onSelectScene,
  onSwitchResource,
}) {
  const frameWrapRef = useRef(null);
  const [showActivityVideo, setShowActivityVideo] = useState(false);
  const [activeVideoIndex, setActiveVideoIndex] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const open = Boolean(resourceKey) || showJourneyMap || showTaskList;
  const resource = resourceKey ? RESOURCES[resourceKey] : null;
  const currentTask = resourceKey ? TASK_BY_RESOURCE[resourceKey] || null : null;
  const isCurrentTaskDone = Boolean(currentTask && completedTaskIds.includes(currentTask.id));
  const completedSet = new Set(completedTaskIds);
  const taskGroups = Array.from(new Set(TASKS.map((t) => t.group)));
  const slideDeck = resource?.deckKey ? SLIDE_DECKS[resource.deckKey] : null;
  const isInteractive = resource?.type === "interactive" && Boolean(resource?.interactiveKey);
  const isImageOnly = resource?.type === "image" && Boolean(resource?.imageSrc);
  const isImageVideo = resource?.type === "image-video";
  const activityVideoEmbed = isImageVideo ? toEmbedUrl(resource.videoUrl) : "";
  const videoList =
    Array.isArray(resource?.videos) && resource.videos.length > 0 ? resource.videos : null;
  const activeVideo = videoList ? videoList[activeVideoIndex] || videoList[0] : null;
  const activeEmbedUrl = activeVideo ? toEmbedUrl(activeVideo.url) : "";
  const embedUrl = resource ? toEmbedUrl(resource.url) : "";
  const isLocalVideo = Boolean(embedUrl && /\.(mp4|webm|ogg)(\?.*)?$/i.test(embedUrl));
  const isExternalLaunch = Boolean(
    embedUrl && (resource?.type === "quiz" || /gimkit\.com/i.test(embedUrl))
  );

  useEffect(() => {
    setShowActivityVideo(false);
    setActiveVideoIndex(0);
    setCopiedUrl(false);
  }, [resourceKey]);

  const handleCopyUrl = () => {
    if (!resource?.url) return;
    navigator.clipboard?.writeText(resource.url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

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
            aria-label={
              showTaskList
                ? "Senarai Tugasan & Kemajuan"
                : showJourneyMap
                  ? "Peta Perjalanan 9 Dunia"
                  : resource?.title || "Paparan Bahan"
            }
            initial={{ opacity: 0, scale: 0.94, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="royal-modal__head">
              <div>
                <span className="royal-modal__cat">
                  {showTaskList
                    ? `Kemajuan Tugasan · ${completedTaskIds.length}/${TASKS.length} Selesai`
                    : showJourneyMap
                      ? "Peta Dunia · Cloudy Wonderland"
                      : resource?.category || "Bahan Pengajaran"}
                </span>
                <h2 className="royal-modal__title">
                  {showTaskList
                    ? "Senarai Tugasan — 12 Aktiviti & Penilaian"
                    : showJourneyMap
                      ? "Journey Map — 9 Dunia Fotografi Digital"
                      : resource?.title || resourceKey}
                </h2>
              </div>
              <div className="royal-modal__controls">
                {showTaskList && completedTaskIds.length > 0 && (
                  <button
                    type="button"
                    className="hud-pill"
                    onClick={onResetTasks}
                    title="Set semula semua status tugasan ke 0%"
                  >
                    Reset Kemajuan
                  </button>
                )}
                {!showJourneyMap && !showTaskList && currentTask && (
                  currentTask.manualConfirm ? (
                    <button
                      type="button"
                      className={`hud-pill ${isCurrentTaskDone ? "hud-pill--done" : "hud-pill--confirm"}`}
                      onClick={() => onToggleTask?.(currentTask.id)}
                      title={
                        isCurrentTaskDone
                          ? "Tugasan ini telah ditanda selesai (klik untuk batal)"
                          : "Klik untuk tanda tugasan ini sebagai selesai"
                      }
                    >
                      {isCurrentTaskDone ? "✓ Tugasan Selesai" : "Tanda Selesai ✓"}
                    </button>
                  ) : isCurrentTaskDone ? (
                    <span className="hud-pill hud-pill--done">✓ Tugasan Selesai</span>
                  ) : null
                )}
                {!showJourneyMap && !showTaskList && embedUrl && !isLocalVideo && !isExternalLaunch && !videoList && (
                  <a
                    href={resource?.url || embedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hud-pill"
                    style={{ textDecoration: "none" }}
                  >
                    Buka Tab Baharu ↗
                  </a>
                )}
                {!showJourneyMap && !showTaskList && !isExternalLaunch && (embedUrl || activeEmbedUrl || slideDeck || isInteractive || isImageVideo || isImageOnly) && (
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

            {showTaskList ? (
              <div className="task-list">
                <div className="task-list__summary">
                  <div>
                    <strong>
                      {completedTaskIds.length} daripada {TASKS.length} tugasan telah diselesaikan (
                      {Math.round((completedTaskIds.length / TASKS.length) * 100)}%)
                    </strong>
                    <span>
                      Permainan interaktif &amp; Exit Ticket ditanda automatik apabila selesai. Kuiz Gimkit boleh ditanda selesai selepas dijawab.
                    </span>
                  </div>
                </div>

                {taskGroups.map((group) => {
                  const groupTasks = TASKS.filter((t) => t.group === group);
                  const groupDone = groupTasks.filter((t) => completedSet.has(t.id)).length;
                  return (
                    <section key={group} className="task-group">
                      <header className="task-group__head">
                        <h3>{group}</h3>
                        <span>
                          {groupDone}/{groupTasks.length} selesai
                        </span>
                      </header>
                      <div className="task-grid">
                        {groupTasks.map((task) => {
                          const done = completedSet.has(task.id);
                          return (
                            <button
                              key={task.id}
                              type="button"
                              className={`task-card${done ? " task-card--done" : ""}`}
                              onClick={() => onOpenTask?.(task)}
                            >
                              <div className="task-card__top">
                                <span className={`task-badge${done ? " task-badge--done" : ""}`}>
                                  {done ? "✓ Selesai" : "Belum Selesai"}
                                </span>
                                <span className="task-card__go">Buka →</span>
                              </div>
                              <strong>{task.title}</strong>
                              <span className="task-card__sub">{task.subtitle}</span>
                              <span className="task-card__hint">{task.hint}</span>
                            </button>
                          );
                        })}
                      </div>
                    </section>
                  );
                })}
              </div>
            ) : showJourneyMap ? (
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
                    {resource.interactiveKey === "camera3d" && (
                      <Camera3DGame
                        initialMode="explore"
                        onComplete={() => onCompleteTask?.("aktiviti_padanan")}
                      />
                    )}
                    {resource.interactiveKey === "padanan3d" && (
                      <Camera3DGame
                        initialMode="match3d"
                        onComplete={() => onCompleteTask?.("aktiviti_padanan")}
                      />
                    )}
                    {resource.interactiveKey === "resolution" && (
                      <ResolutionExplorerGame onComplete={() => onCompleteTask?.("lab_resolution")} />
                    )}
                    {resource.interactiveKey === "format" && (
                      <FormatExplorerGame onComplete={() => onCompleteTask?.("lab_format")} />
                    )}
                    {resource.interactiveKey === "casestudy" && (
                      <CaseStudyGame onComplete={() => onCompleteTask?.("aktiviti_masalah")} />
                    )}
                    {resource.interactiveKey === "keperluan" && (
                      <KeperluanGame onComplete={() => onCompleteTask?.("lab_keperluan")} />
                    )}
                    {resource.interactiveKey === "exit_ticket" && (
                      <ExitTicketAnalyzer onComplete={() => onCompleteTask?.("exit_ticket")} />
                    )}
                    {resource.interactiveKey === "set_induksi" && (
                      <SetInduksiGame onComplete={() => onCompleteTask?.("set_induksi_banding")} />
                    )}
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
                            onClick={() => {
                              setShowActivityVideo(true);
                              if (currentTask) onCompleteTask?.(currentTask.id);
                            }}
                          >
                            {resource.videoBtnLabel || "▶ Mainkan Video YouTube"}
                          </button>
                        </footer>
                      </>
                    )}
                  </div>
                ) : videoList && activeVideo ? (
                  <div className="royal-vidlist">
                    <div className="royal-vidlist__player">
                      <iframe
                        key={activeEmbedUrl}
                        className="royal-modal__iframe"
                        src={activeEmbedUrl}
                        title={activeVideo.title}
                        allow="fullscreen; autoplay; clipboard-write; encrypted-media"
                        allowFullScreen
                      />
                    </div>
                    <footer className="royal-vidlist__bar">
                      <div className="royal-vidlist__meta">
                        <strong>{activeVideo.title}</strong>
                        <span>
                          {activeVideo.channel} · {activeVideo.duration}
                        </span>
                      </div>
                      <div className="royal-vidlist__controls">
                        <div className="royal-vidlist__tabs" role="tablist" aria-label="Pilih Video">
                          {videoList.map((vid, idx) => (
                            <button
                              key={vid.url}
                              type="button"
                              role="tab"
                              aria-selected={idx === activeVideoIndex}
                              className={`royal-vidlist__tab${
                                idx === activeVideoIndex ? " royal-vidlist__tab--active" : ""
                              }`}
                              onClick={() => setActiveVideoIndex(idx)}
                            >
                              <span>Video {idx + 1}</span>
                              <small>{vid.duration}</small>
                            </button>
                          ))}
                        </div>
                        <a
                          href={activeVideo.url}
                          target="_blank"
                          rel="noreferrer"
                          className="royal-vidlist__ext"
                        >
                          Buka di YouTube ↗
                        </a>
                      </div>
                    </footer>
                  </div>
                ) : isExternalLaunch ? (
                  <div className="royal-launch">
                    <div className="royal-launch__card">
                      <span className="royal-launch__badge">{resource?.category}</span>
                      <h3 className="royal-launch__title">{resource?.title}</h3>
                      {resource?.summary && (
                        <p className="royal-launch__summary">{resource.summary}</p>
                      )}
                      <p className="royal-launch__note">
                        Gimkit mengehadkan paparan terus dalam iframe atas faktor keselamatan. Klik butang di bawah untuk melancarkan kuiz secara terus di tab baharu.
                      </p>
                      <div className="royal-launch__actions">
                        <a
                          href={resource.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="royal-action-btn royal-action-btn--gold"
                          style={{ textDecoration: "none" }}
                        >
                          Buka Kuiz di Gimkit ↗
                        </a>
                        <button
                          type="button"
                          className="royal-action-btn"
                          onClick={handleCopyUrl}
                        >
                          {copiedUrl ? "✓ Pautan Disalin" : "Salin Pautan"}
                        </button>
                      </div>
                    </div>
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
