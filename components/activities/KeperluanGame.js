"use client";

import { useState } from "react";
import { KEPERLUAN_PAIRS } from "../../data/interactiveData";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function KeperluanGame({ onComplete }) {
  const [cards, setCards] = useState(() => shuffle(KEPERLUAN_PAIRS));
  const [matched, setMatched] = useState({}); // cueId -> cardId
  const [pickedId, setPickedId] = useState(null);
  const [dragOverId, setDragOverId] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const attemptDrop = (cardId, targetId) => {
    if (!cardId || matched[targetId]) return;
    if (cardId === targetId) {
      const item = KEPERLUAN_PAIRS.find((k) => k.id === targetId);
      const nextMatched = { ...matched, [targetId]: cardId };
      setMatched(nextMatched);
      setPickedId(null);
      setFeedback({ ok: true, msg: `Tepat! "${item.fn}" sepadan dengan situasi tersebut.` });
      if (Object.keys(nextMatched).length === KEPERLUAN_PAIRS.length) {
        onComplete?.();
      }
    } else {
      setFeedback({ ok: false, msg: "Belum sepadan. Cuba baca semula contoh situasi karya grafik itu." });
    }
  };

  const reset = () => {
    setMatched({});
    setCards(shuffle(KEPERLUAN_PAIRS));
    setPickedId(null);
    setFeedback(null);
  };

  const matchedIds = new Set(Object.values(matched));
  const remaining = cards.filter((c) => !matchedIds.has(c.id));
  const score = matchedIds.size;

  return (
    <div className="igame">
      <div className="igame__toolbar">
        <span className="igame__badge">Galeri Rujukan · 7 Fungsi Khusus Fotografi</span>
        <strong className="igame__score">Dipadankan: {score} / {KEPERLUAN_PAIRS.length}</strong>
      </div>

      {feedback && (
        <div className={`igame__alert ${feedback.ok ? "igame__alert--ok" : "igame__alert--err"}`}>
          {feedback.msg}
        </div>
      )}

      <div className="kep-grid">
        <div className="kep-zones">
          {KEPERLUAN_PAIRS.map((item, i) => {
            const isDone = Boolean(matched[item.id]);
            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                className={`dnd-zone kep-zone${isDone ? " dnd-zone--filled" : ""}${
                  dragOverId === item.id ? " dnd-zone--over" : ""
                }`}
                onClick={() => pickedId && attemptDrop(pickedId, item.id)}
                onDragOver={(e) => {
                  if (isDone) return;
                  e.preventDefault();
                  setDragOverId(item.id);
                }}
                onDragLeave={() => setDragOverId(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverId(null);
                  attemptDrop(e.dataTransfer.getData("text/plain"), item.id);
                }}
              >
                <div className="dnd-zone__title">Contoh Karya {i + 1}</div>
                <div className="dnd-zone__spec">{item.cue}</div>
                {isDone ? (
                  <div className="dnd-zone__matched">✓ {item.fn}</div>
                ) : (
                  <div className="dnd-zone__empty">Seret / ketik fungsi yang sesuai</div>
                )}
              </div>
            );
          })}
        </div>

        <aside className="kep-tray-col">
          <h4>7 Fungsi Khusus (Seret / Ketik)</h4>
          {score === KEPERLUAN_PAIRS.length ? (
            <div className="igame__win">
              <h4>Tahniah! Semua 7 Fungsi Fotografi Dipadankan!</h4>
              <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={reset}>
                Main Semula
              </button>
            </div>
          ) : (
            <div className="kep-tray">
              {remaining.map((c) => (
                <div
                  key={c.id}
                  role="button"
                  tabIndex={0}
                  draggable
                  className={`igame__drag-card${pickedId === c.id ? " igame__drag-card--picked" : ""}`}
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", c.id);
                    setPickedId(c.id);
                  }}
                  onClick={() => setPickedId((cur) => (cur === c.id ? null : c.id))}
                >
                  <span>⋮⋮</span>
                  <strong>{c.fn}</strong>
                </div>
              ))}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
