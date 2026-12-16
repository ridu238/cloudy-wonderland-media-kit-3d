"use client";

import { useState } from "react";
import { FORMAT_CHESTS, FORMAT_MISSIONS } from "../../data/interactiveData";

export default function FormatExplorerGame({ onComplete }) {
  const [missionIdx, setMissionIdx] = useState(0);
  const [score, setScore] = useState(0);
  const [solved, setSolved] = useState(false);
  const [finished, setFinished] = useState(false);
  const [pickedMission, setPickedMission] = useState(false);
  const [dragOverChest, setDragOverChest] = useState(null);
  const [feedback, setFeedback] = useState(null);

  const mission = FORMAT_MISSIONS[missionIdx];

  const attemptChest = (chestId) => {
    if (solved || finished) return;
    if (chestId === mission.answer) {
      setSolved(true);
      setPickedMission(false);
      setScore((s) => s + 1);
      setFeedback({ ok: true, msg: `Tepat (${chestId})! ${mission.reason}` });
    } else {
      const chosen = FORMAT_CHESTS.find((c) => c.id === chestId);
      setFeedback({
        ok: false,
        msg: `Bukan ${chestId} (${chosen?.tagline}). Cuba baca semula keperluan klien dan pilih peti lain!`,
      });
    }
  };

  const nextMission = () => {
    if (missionIdx + 1 >= FORMAT_MISSIONS.length) {
      setFinished(true);
      onComplete?.();
    } else {
      setMissionIdx((i) => i + 1);
      setSolved(false);
      setPickedMission(false);
      setFeedback(null);
    }
  };

  const restart = () => {
    setMissionIdx(0);
    setScore(0);
    setSolved(false);
    setFinished(false);
    setPickedMission(false);
    setFeedback(null);
  };

  return (
    <div className="igame">
      <div className="igame__toolbar">
        <span className="igame__badge">Peti Format Diraja · RAW · JPEG · TIFF · BMP</span>
        <strong className="igame__score">
          Misi: {Math.min(missionIdx + 1, FORMAT_MISSIONS.length)} / {FORMAT_MISSIONS.length} · Markah: {score}
        </strong>
      </div>

      {finished ? (
        <div className="igame__win" style={{ margin: "auto" }}>
          <h4>Tahniah! Semua {FORMAT_MISSIONS.length} Misi Format Imej Selesai!</h4>
          <p>Anda kini mahir membezakan kegunaan RAW, JPEG, TIFF dan BMP dalam grafik digital.</p>
          <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={restart}>
            Main Semula
          </button>
        </div>
      ) : (
        <div className="fmt-layout">
          {/* Active Draggable Mission Card */}
          <div
            role="button"
            tabIndex={0}
            draggable={!solved}
            className={`fmt-mission${pickedMission ? " igame__drag-card--picked" : ""}${
              solved ? " fmt-mission--solved" : ""
            }`}
            onDragStart={(e) => {
              e.dataTransfer.setData("text/plain", mission.id);
              setPickedMission(true);
            }}
            onClick={() => !solved && setPickedMission((v) => !v)}
          >
            <div className="fmt-mission__top">
              <span className="igame__badge">Klien: {mission.client}</span>
              <span className="fmt-mission__drag-hint">
                {solved ? "✓ Misi Selesai" : "Seret kad ini ke peti format di bawah (atau ketik peti)"}
              </span>
            </div>
            <h3>{mission.mission}</h3>
          </div>

          {feedback && (
            <div className={`igame__alert ${feedback.ok ? "igame__alert--ok" : "igame__alert--err"}`}>
              <span>{feedback.msg}</span>
              {solved && (
                <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={nextMission}>
                  {missionIdx + 1 >= FORMAT_MISSIONS.length ? "Lihat Keputusan" : "Misi Seterusnya →"}
                </button>
              )}
            </div>
          )}

          {/* 4 Format Chests */}
          <div className="fmt-chests">
            {FORMAT_CHESTS.map((ch) => {
              const isWinner = solved && ch.id === mission.answer;
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`fmt-chest${dragOverChest === ch.id ? " dnd-zone--over" : ""}${
                    isWinner ? " dnd-zone--filled" : ""
                  }`}
                  onClick={() => attemptChest(ch.id)}
                  onDragOver={(e) => {
                    if (solved) return;
                    e.preventDefault();
                    setDragOverChest(ch.id);
                  }}
                  onDragLeave={() => setDragOverChest(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverChest(null);
                    attemptChest(ch.id);
                  }}
                >
                  <div className="fmt-chest__head">
                    <span className="fmt-chest__code">{ch.name}</span>
                    <small>{ch.tagline}</small>
                  </div>
                  <p className="fmt-chest__desc">{ch.desc}</p>
                  <div className="fmt-meters">
                    <div>
                      <span>Kualiti</span>
                      <div className="fmt-bar">
                        <i style={{ width: `${ch.quality}%` }} />
                      </div>
                    </div>
                    <div>
                      <span>Saiz Fail</span>
                      <div className="fmt-bar fmt-bar--size">
                        <i style={{ width: `${ch.size}%` }} />
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
