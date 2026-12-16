"use client";

import { useState } from "react";
import { CASE_FORMAT_OPTIONS, CASE_RES_OPTIONS, CASE_STUDIES } from "../../data/interactiveData";

export default function CaseStudyGame({ onComplete }) {
  const [idx, setIdx] = useState(0);
  const [chosenRes, setChosenRes] = useState("");
  const [chosenFmt, setChosenFmt] = useState("");
  const [pickedItem, setPickedItem] = useState(null); // { kind: "res"|"fmt", val: string }
  const [dragOverSlot, setDragOverSlot] = useState(null);
  const [checked, setChecked] = useState(null); // { ok: boolean, msg: string }
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = CASE_STUDIES[idx];

  const assignValue = (kind, val) => {
    if (checked?.ok) return;
    if (kind === "res") setChosenRes(val);
    if (kind === "fmt") setChosenFmt(val);
    setPickedItem(null);
    setChecked(null);
  };

  const checkAnswer = () => {
    if (!chosenRes || !chosenFmt) {
      setChecked({ ok: false, msg: "Sila lengkapkan kedua-dua pilihan Asas Resolusi dan Format Imej dahulu." });
      return;
    }
    const okRes = chosenRes === current.correctRes;
    const okFmt = chosenFmt === current.correctFormat;

    if (okRes && okFmt) {
      setScore((s) => s + 1);
      setChecked({ ok: true, msg: `Tepat sekali! ${current.explanation}` });
    } else if (!okRes && !okFmt) {
      setChecked({ ok: false, msg: "Kedua-dua pilihan Resolusi dan Format masih kurang sesuai untuk situasi ini. Cuba lagi!" });
    } else if (!okRes) {
      setChecked({ ok: false, msg: "Format Imej sudah betul, tetapi Asas Resolusi masih kurang sesuai." });
    } else {
      setChecked({ ok: false, msg: "Asas Resolusi sudah betul, tetapi Format Imej masih kurang sesuai." });
    }
  };

  const nextCase = () => {
    if (idx + 1 >= CASE_STUDIES.length) {
      setDone(true);
      onComplete?.();
    } else {
      setIdx((i) => i + 1);
      setChosenRes("");
      setChosenFmt("");
      setPickedItem(null);
      setChecked(null);
    }
  };

  const restart = () => {
    setIdx(0);
    setChosenRes("");
    setChosenFmt("");
    setPickedItem(null);
    setChecked(null);
    setScore(0);
    setDone(false);
  };

  return (
    <div className="igame">
      <div className="igame__toolbar">
        <span className="igame__badge">Langkah 3 RPH · Penyelesaian Kad Situasi</span>
        <strong className="igame__score">
          Kad {Math.min(idx + 1, CASE_STUDIES.length)} / {CASE_STUDIES.length} · Selesai: {score}
        </strong>
      </div>

      {done ? (
        <div className="igame__win" style={{ margin: "auto" }}>
          <h4>Hebat! Semua {CASE_STUDIES.length} Kad Situasi Berjaya Diselesaikan!</h4>
          <p>Hasil perbincangan kumpulan sudah sedia untuk dibentangkan di hadapan kelas.</p>
          <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={restart}>
            Ulang Kad Situasi
          </button>
        </div>
      ) : (
        <div className="case-layout">
          <div className="case-prompt">
            <span className="igame__badge">{current.badge}</span>
            <h3>{current.title}</h3>
            <p>{current.scenario}</p>
          </div>

          {/* 2 Drop Slots */}
          <div className="case-slots">
            <div
              role="button"
              tabIndex={0}
              className={`dnd-zone${chosenRes ? " dnd-zone--filled" : ""}${
                dragOverSlot === "res" ? " dnd-zone--over" : ""
              }`}
              onClick={() => pickedItem?.kind === "res" && assignValue("res", pickedItem.val)}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverSlot("res");
              }}
              onDragLeave={() => setDragOverSlot(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverSlot(null);
                const raw = e.dataTransfer.getData("text/plain");
                if (raw.startsWith("res:")) assignValue("res", raw.slice(4));
              }}
            >
              <div className="dnd-zone__title">1. Pilihan Asas Resolusi</div>
              {chosenRes ? (
                <div className="dnd-zone__matched">{chosenRes}</div>
              ) : (
                <div className="dnd-zone__empty">Seret atau ketik pilihan Resolusi</div>
              )}
            </div>

            <div
              role="button"
              tabIndex={0}
              className={`dnd-zone${chosenFmt ? " dnd-zone--filled" : ""}${
                dragOverSlot === "fmt" ? " dnd-zone--over" : ""
              }`}
              onClick={() => pickedItem?.kind === "fmt" && assignValue("fmt", pickedItem.val)}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverSlot("fmt");
              }}
              onDragLeave={() => setDragOverSlot(null)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverSlot(null);
                const raw = e.dataTransfer.getData("text/plain");
                if (raw.startsWith("fmt:")) assignValue("fmt", raw.slice(4));
              }}
            >
              <div className="dnd-zone__title">2. Pilihan Format Imej</div>
              {chosenFmt ? (
                <div className="dnd-zone__matched">{chosenFmt}</div>
              ) : (
                <div className="dnd-zone__empty">Seret atau ketik pilihan Format</div>
              )}
            </div>
          </div>

          {checked && (
            <div className={`igame__alert ${checked.ok ? "igame__alert--ok" : "igame__alert--err"}`}>
              <span>{checked.msg}</span>
              {checked.ok && (
                <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={nextCase}>
                  {idx + 1 >= CASE_STUDIES.length ? "Tamat" : "Kad Seterusnya →"}
                </button>
              )}
            </div>
          )}

          {/* Option Trays */}
          <div className="case-trays">
            <div>
              <strong className="case-tray-label">Pilihan Resolusi (Seret / Ketik):</strong>
              <div className="dnd-tray">
                {CASE_RES_OPTIONS.map((opt) => (
                  <div
                    key={opt}
                    role="button"
                    tabIndex={0}
                    draggable
                    className={`igame__drag-card${
                      chosenRes === opt || (pickedItem?.kind === "res" && pickedItem.val === opt)
                        ? " igame__drag-card--picked"
                        : ""
                    }`}
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", `res:${opt}`);
                      setPickedItem({ kind: "res", val: opt });
                    }}
                    onClick={() => assignValue("res", opt)}
                  >
                    <span>⋮⋮</span>
                    <strong>{opt}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <strong className="case-tray-label">Pilihan Format Imej (Seret / Ketik):</strong>
              <div className="dnd-tray">
                {CASE_FORMAT_OPTIONS.map((opt) => (
                  <div
                    key={opt}
                    role="button"
                    tabIndex={0}
                    draggable
                    className={`igame__drag-card${
                      chosenFmt === opt || (pickedItem?.kind === "fmt" && pickedItem.val === opt)
                        ? " igame__drag-card--picked"
                        : ""
                    }`}
                    onDragStart={(e) => {
                      e.dataTransfer.setData("text/plain", `fmt:${opt}`);
                      setPickedItem({ kind: "fmt", val: opt });
                    }}
                    onClick={() => assignValue("fmt", opt)}
                  >
                    <span>⋮⋮</span>
                    <strong>{opt}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {!checked?.ok && (
            <div className="case-actions">
              <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={checkAnswer}>
                Semak Jawapan Kumpulan
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
