"use client";

import { useEffect, useState } from "react";
import {
  SET_INDUKSI_CARDS,
  SET_INDUKSI_IMAGES,
  SET_INDUKSI_SUMMARY,
  SET_INDUKSI_ZONES,
} from "../../data/interactiveData";

const TEN_MINUTES_SEC = 10 * 60;

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function formatTime(totalSec) {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function getMismatchHint(card, zone) {
  const sameImg =
    (card.targetZone.startsWith("a_") && zone.imageId === "a") ||
    (card.targetZone.startsWith("b_") && zone.imageId === "b");
  const targetKind = card.targetZone.endsWith("_pro") ? "Kelebihan" : "Kekurangan";

  if (!sameImg) {
    const expectedImg = card.targetZone.startsWith("a_") ? "Gambar A" : "Gambar B";
    return `Cuba perhatikan semula butiran visual — kad ini lebih tepat menggambarkan ${expectedImg}.`;
  }
  return `Gambarnya sudah betul, tetapi pertimbangkan sama ada pernyataan ini satu ${targetKind}.`;
}

export default function SetInduksiGame({ onComplete }) {
  const [cards, setCards] = useState(() => shuffle(SET_INDUKSI_CARDS));
  const [placed, setPlaced] = useState({}); // zoneId -> card[]
  const [pickedId, setPickedId] = useState(null);
  const [dragOverZone, setDragOverZone] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [showSummary, setShowSummary] = useState(false);
  const [zoomImage, setZoomImage] = useState(null);
  const [secondsLeft, setSecondsLeft] = useState(TEN_MINUTES_SEC);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning || secondsLeft <= 0) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning, secondsLeft]);

  const placedIds = new Set(
    Object.values(placed)
      .flat()
      .map((c) => c.id)
  );
  const remaining = cards.filter((c) => !placedIds.has(c.id));
  const score = placedIds.size;
  const total = SET_INDUKSI_CARDS.length;
  const isAllDone = score === total;

  const attemptDrop = (cardId, zoneId) => {
    if (!cardId || !zoneId) return;
    const card = SET_INDUKSI_CARDS.find((c) => c.id === cardId);
    const zone = SET_INDUKSI_ZONES.find((z) => z.id === zoneId);
    if (!card || !zone || placedIds.has(card.id)) return;

    const currentInZone = placed[zoneId] || [];
    if (currentInZone.length >= zone.capacity) {
      setFeedback({ ok: false, msg: `Kotak ${zone.title} sudah penuh (${zone.capacity}/${zone.capacity}).` });
      return;
    }

    if (card.targetZone === zoneId) {
      const nextPlaced = {
        ...placed,
        [zoneId]: [...currentInZone, card],
      };
      const nextCount = score + 1;
      setPlaced(nextPlaced);
      setPickedId(null);
      setFeedback({
        ok: true,
        msg: `Tepat! Kad ${card.groupLabel} dilekatkan pada ${zone.title}.`,
      });
      if (nextCount === total) {
        setShowSummary(true);
        setTimerRunning(false);
        onComplete?.();
      }
    } else {
      setFeedback({ ok: false, msg: getMismatchHint(card, zone) });
    }
  };

  const resetGame = () => {
    setPlaced({});
    setCards(shuffle(SET_INDUKSI_CARDS));
    setPickedId(null);
    setDragOverZone(null);
    setFeedback(null);
    setShowSummary(false);
  };

  const resetTimer = () => {
    setTimerRunning(false);
    setSecondsLeft(TEN_MINUTES_SEC);
  };

  const imageList = [SET_INDUKSI_IMAGES.a, SET_INDUKSI_IMAGES.b];

  return (
    <div className="igame si-game">
      <div className="igame__toolbar si-toolbar">
        <span className="igame__badge">Set Induksi · Model 5E (Engage · 10 Minit)</span>

        <div className="si-toolbar__right">
          <div className={`si-timer${secondsLeft === 0 ? " si-timer--done" : ""}`}>
            <span className="si-timer__clock">{formatTime(secondsLeft)}</span>
            <button
              type="button"
              className="si-timer__btn"
              onClick={() => setTimerRunning((r) => !r)}
              disabled={secondsLeft === 0}
            >
              {timerRunning ? "Jeda" : "Mula"}
            </button>
            <button type="button" className="si-timer__btn" onClick={resetTimer}>
              Set 10m
            </button>
          </div>

          <strong className="igame__score">
            Dipadankan: {score} / {total}
          </strong>

          <button
            type="button"
            className="royal-action-btn"
            onClick={() => setShowSummary((s) => !s)}
          >
            {showSummary ? "Sembunyi Rumusan" : "Rumusan Guru"}
          </button>

          <button type="button" className="royal-action-btn" onClick={resetGame}>
            Main Semula
          </button>
        </div>
      </div>

      {feedback && (
        <div className={`igame__alert ${feedback.ok ? "igame__alert--ok" : "igame__alert--err"}`}>
          {feedback.msg}
        </div>
      )}

      <div className="si-compare-grid">
        {imageList.map((img) => {
          const zones = SET_INDUKSI_ZONES.filter((z) => z.imageId === img.id);
          return (
            <section key={img.id} className="si-col">
              <div className="si-photo-card">
                <button
                  type="button"
                  className="si-photo-card__media"
                  onClick={() => setZoomImage(img)}
                  title="Klik untuk besarkan gambar"
                >
                  <img src={img.src} alt={img.alt} className="si-photo-card__img" />
                  <span className="si-photo-card__zoom">Besarkan Gambar</span>
                </button>
                <div className="si-photo-card__meta">
                  <strong>{img.label}</strong>
                  <span
                    className={`si-photo-card__badge ${
                      img.id === "a" ? "si-photo-card__badge--pro" : "si-photo-card__badge--raw"
                    }`}
                  >
                    {img.badge}
                  </span>
                </div>
              </div>

              <div className="si-zones">
                {zones.map((zone) => {
                  const zoneCards = placed[zone.id] || [];
                  const isFull = zoneCards.length >= zone.capacity;
                  return (
                    <div
                      key={zone.id}
                      role="button"
                      tabIndex={0}
                      className={`dnd-zone si-zone si-zone--${zone.kind}${
                        isFull ? " dnd-zone--filled" : ""
                      }${dragOverZone === zone.id ? " dnd-zone--over" : ""}`}
                      onClick={() => pickedId && attemptDrop(pickedId, zone.id)}
                      onKeyDown={(e) => {
                        if ((e.key === "Enter" || e.key === " ") && pickedId) {
                          e.preventDefault();
                          attemptDrop(pickedId, zone.id);
                        }
                      }}
                      onDragOver={(e) => {
                        if (isFull) return;
                        e.preventDefault();
                        setDragOverZone(zone.id);
                      }}
                      onDragLeave={() => setDragOverZone(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverZone(null);
                        attemptDrop(e.dataTransfer.getData("text/plain"), zone.id);
                      }}
                    >
                      <div className="si-zone__head">
                        <span className="dnd-zone__title">{zone.title}</span>
                        <span className="si-zone__count">
                          {zoneCards.length} / {zone.capacity}
                        </span>
                      </div>

                      {zoneCards.length > 0 ? (
                        <ul className="si-zone__list">
                          {zoneCards.map((c) => (
                            <li key={c.id} className={`si-placed si-paper--${c.colorTheme}`}>
                              <span className="si-magnet" aria-hidden="true" />
                              <div>
                                <span className="si-paper__tag">{c.groupLabel}</span>
                                <p>{c.text}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      ) : (
                        <div className="dnd-zone__empty">
                          Seret atau ketik kad kertas warna ke sini
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <section className="si-tray-wrap">
        <div className="si-tray-wrap__head">
          <h4>Papan Kertas Warna Kumpulan (Seret / Ketik Kad &amp; Pilih Kotak)</h4>
          {pickedId && (
            <span className="si-tray-wrap__hint">
              Kad dipilih — klik mana-mana kotak Kelebihan / Kekurangan di atas
            </span>
          )}
        </div>

        {isAllDone ? (
          <div className="igame__win">
            <h4>Tahniah! Semua 8 kad kertas warna berjaya dipadankan.</h4>
            <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={resetGame}>
              Main Semula
            </button>
          </div>
        ) : (
          <div className="si-tray">
            {remaining.map((c) => (
              <div
                key={c.id}
                role="button"
                tabIndex={0}
                draggable
                className={`si-paper si-paper--${c.colorTheme}${
                  pickedId === c.id ? " si-paper--picked" : ""
                }`}
                onDragStart={(e) => {
                  e.dataTransfer.setData("text/plain", c.id);
                  setPickedId(c.id);
                }}
                onClick={() => setPickedId((cur) => (cur === c.id ? null : c.id))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setPickedId((cur) => (cur === c.id ? null : c.id));
                  }
                }}
              >
                <div className="si-paper__top">
                  <span className="si-magnet" aria-hidden="true" />
                  <span className="si-paper__tag">{c.groupLabel}</span>
                </div>
                <p className="si-paper__text">{c.text}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {showSummary && (
        <section className="si-summary" aria-label="Rumusan Guru Set Induksi">
          <div className="si-summary__head">
            <strong>Rumusan Guru (Langkah 4 Set Induksi)</strong>
            <span>{SET_INDUKSI_SUMMARY.praise}</span>
          </div>
          <div className="si-summary__grid">
            {SET_INDUKSI_SUMMARY.points.map((pt) => (
              <div key={pt.label} className="si-summary__item">
                <h5>{pt.label}</h5>
                <p>{pt.detail}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {zoomImage && (
        <div
          className="si-zoom-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={zoomImage.label}
          onClick={() => setZoomImage(null)}
        >
          <div className="si-zoom-card" onClick={(e) => e.stopPropagation()}>
            <div className="si-zoom-card__head">
              <strong>
                {zoomImage.label} — {zoomImage.badge}
              </strong>
              <button
                type="button"
                className="royal-action-btn"
                onClick={() => setZoomImage(null)}
              >
                Tutup ✕
              </button>
            </div>
            <img src={zoomImage.src} alt={zoomImage.alt} className="si-zoom-card__img" />
          </div>
        </div>
      )}
    </div>
  );
}
