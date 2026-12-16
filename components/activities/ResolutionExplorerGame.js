"use client";

import { useEffect, useRef, useState } from "react";
import { RESOLUTION_CARDS, RESOLUTION_ZONES } from "../../data/interactiveData";

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const DPI_PRESETS = [
  { label: "Sangat Rendah (16 px)", blocks: 16, dpiText: "16 × 9 piksel", useCase: "Pecah & kabur — tidak sesuai untuk paparan atau cetakan" },
  { label: "Rendah (36 px)", blocks: 36, dpiText: "36 × 20 piksel", useCase: "Ikon kecil / pratonton kasar" },
  { label: "Paparan Skrin (72–150 DPI)", blocks: 96, dpiText: "72 – 150 DPI", useCase: "Sesuai untuk laman web, slaid & skrin (JPEG)" },
  { label: "Cetakan Tajam (300–4800 DPI)", blocks: 640, dpiText: "300 – 4800 DPI", useCase: "Tajam untuk buku, majalah & poster cetakan (TIFF/RAW)" },
];

export default function ResolutionExplorerGame({ onComplete }) {
  const [tab, setTab] = useState("sim"); // "sim" | "game"
  const [presetIdx, setPresetIdx] = useState(1);
  const [showGrid, setShowGrid] = useState(true);

  const canvasRef = useRef(null);
  const srcImgRef = useRef(null);

  // Drag & Drop Game state
  const [cards, setCards] = useState(() => shuffle(RESOLUTION_CARDS));
  const [placed, setPlaced] = useState({}); // zoneId -> cardId
  const [pickedCardId, setPickedCardId] = useState(null);
  const [dragOverZone, setDragOverZone] = useState(null);
  const [feedback, setFeedback] = useState(null);

  useEffect(() => {
    const img = new Image();
    img.src = "/scenes/kapal/ezgif-frame-001.webp";
    img.onload = () => {
      srcImgRef.current = img;
      renderPreview();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderPreview = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const cw = canvas.width;
    const ch = canvas.height;
    const preset = DPI_PRESETS[presetIdx];
    const sampleW = preset.blocks;
    const sampleH = Math.max(9, Math.round((sampleW * 9) / 16));

    // Downsample offscreen then draw crisp nearest-neighbor to show real pixelation
    const off = document.createElement("canvas");
    off.width = sampleW;
    off.height = sampleH;
    const octx = off.getContext("2d");

    if (srcImgRef.current) {
      octx.drawImage(srcImgRef.current, 0, 0, sampleW, sampleH);
    } else {
      const grad = octx.createLinearGradient(0, 0, sampleW, sampleH);
      grad.addColorStop(0, "#43318b");
      grad.addColorStop(0.5, "#f0c987");
      grad.addColorStop(1, "#1e2759");
      octx.fillStyle = grad;
      octx.fillRect(0, 0, sampleW, sampleH);
    }

    ctx.clearRect(0, 0, cw, ch);
    ctx.imageSmoothingEnabled = sampleW >= 300;
    ctx.drawImage(off, 0, 0, cw, ch);

    if (showGrid && sampleW <= 96) {
      ctx.strokeStyle = "rgba(255, 255, 255, 0.16)";
      ctx.lineWidth = 1;
      const stepX = cw / sampleW;
      const stepY = ch / sampleH;
      ctx.beginPath();
      for (let x = stepX; x < cw; x += stepX) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, ch);
      }
      for (let y = stepY; y < ch; y += stepY) {
        ctx.moveTo(0, y);
        ctx.lineTo(cw, y);
      }
      ctx.stroke();
    }
  };

  useEffect(() => {
    if (tab === "sim") renderPreview();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [presetIdx, showGrid, tab]);

  const attemptDrop = (cardId, zone) => {
    if (!cardId || placed[zone.id]) return;
    if (zone.acceptId === cardId) {
      const card = RESOLUTION_CARDS.find((c) => c.id === cardId);
      const nextPlaced = { ...placed, [zone.id]: cardId };
      setPlaced(nextPlaced);
      setPickedCardId(null);
      setFeedback({ ok: true, msg: `Tepat! ${card.label} dipadankan ke ${zone.title} (${zone.spec}).` });
      if (Object.keys(nextPlaced).length === RESOLUTION_ZONES.length) {
        onComplete?.();
      }
    } else {
      const card = RESOLUTION_CARDS.find((c) => c.id === cardId);
      setFeedback({ ok: false, msg: `Belum tepat untuk ${zone.title}. Petunjuk: ${card?.hint}` });
    }
  };

  const resetGame = () => {
    setPlaced({});
    setCards(shuffle(RESOLUTION_CARDS));
    setPickedCardId(null);
    setFeedback(null);
  };

  const placedIds = new Set(Object.values(placed));
  const remaining = cards.filter((c) => !placedIds.has(c.id));
  const score = placedIds.size;
  const preset = DPI_PRESETS[presetIdx];

  return (
    <div className="igame">
      <div className="igame__toolbar">
        <div className="igame__tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "sim"}
            className={`igame__tab${tab === "sim" ? " igame__tab--active" : ""}`}
            onClick={() => setTab("sim")}
          >
            1. Simulator Piksel & DPI
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "game"}
            className={`igame__tab${tab === "game" ? " igame__tab--active" : ""}`}
            onClick={() => setTab("game")}
          >
            2. Permainan Drag & Drop ({score}/5)
          </button>
        </div>
      </div>

      {tab === "sim" ? (
        <div className="res-sim">
          <div className="res-sim__canvas-wrap">
            <canvas ref={canvasRef} width={640} height={360} className="res-sim__canvas" />
            <div className="res-sim__pill">{preset.dpiText}</div>
          </div>

          <div className="res-sim__controls">
            <div className="res-sim__slider-head">
              <strong>Tahap Resolusi: {preset.label}</strong>
              <label className="res-sim__check">
                <input
                  type="checkbox"
                  checked={showGrid}
                  onChange={(e) => setShowGrid(e.target.checked)}
                />
                <span>Tunjuk Grid Piksel</span>
              </label>
            </div>

            <input
              type="range"
              min={0}
              max={DPI_PRESETS.length - 1}
              step={1}
              value={presetIdx}
              onChange={(e) => setPresetIdx(Number(e.target.value))}
              className="res-sim__range"
              aria-label="Pilih tahap resolusi"
            />

            <div className="res-sim__marks">
              {DPI_PRESETS.map((p, idx) => (
                <button
                  key={p.label}
                  type="button"
                  className={`igame__chip${presetIdx === idx ? " igame__chip--active" : ""}`}
                  onClick={() => setPresetIdx(idx)}
                >
                  {p.dpiText}
                </button>
              ))}
            </div>

            <div className="res-sim__info">
              <p>
                <strong>Kegunaan:</strong> {preset.useCase}
              </p>
              <div className="res-sim__glossary">
                <span><strong>Pixel:</strong> Titik kecil berwarna</span>
                <span><strong>MP:</strong> 1 Juta piksel</span>
                <span><strong>PPI:</strong> Piksel/inci (Skrin)</span>
                <span><strong>DPI:</strong> Dakwat/inci (Pencetak)</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="dnd-board">
          <div className="dnd-board__head">
            <p>
              Seret kad situasi di bawah ke kotak saiz cetakan / DPI yang betul (atau <strong>ketik kad → ketik kotak</strong>).
            </p>
            <strong className="igame__score">Markah: {score} / 5</strong>
          </div>

          {feedback && (
            <div className={`igame__alert ${feedback.ok ? "igame__alert--ok" : "igame__alert--err"}`}>
              {feedback.msg}
            </div>
          )}

          <div className="dnd-zones">
            {RESOLUTION_ZONES.map((z) => {
              const matchedCard = placed[z.id]
                ? RESOLUTION_CARDS.find((c) => c.id === placed[z.id])
                : null;
              return (
                <div
                  key={z.id}
                  role="button"
                  tabIndex={0}
                  className={`dnd-zone${matchedCard ? " dnd-zone--filled" : ""}${
                    dragOverZone === z.id ? " dnd-zone--over" : ""
                  }`}
                  onClick={() => pickedCardId && attemptDrop(pickedCardId, z)}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && pickedCardId) attemptDrop(pickedCardId, z);
                  }}
                  onDragOver={(e) => {
                    if (matchedCard) return;
                    e.preventDefault();
                    setDragOverZone(z.id);
                  }}
                  onDragLeave={() => setDragOverZone(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverZone(null);
                    attemptDrop(e.dataTransfer.getData("text/plain"), z);
                  }}
                >
                  <div className="dnd-zone__title">{z.title}</div>
                  <div className="dnd-zone__spec">{z.spec}</div>
                  {matchedCard ? (
                    <div className="dnd-zone__matched">✓ {matchedCard.label}</div>
                  ) : (
                    <div className="dnd-zone__empty">Lepaskan kad di sini</div>
                  )}
                </div>
              );
            })}
          </div>

          {score === RESOLUTION_ZONES.length ? (
            <div className="igame__win">
              <h4>Cemerlang! Semua 5 Asas Resolusi & Saiz Cetakan Berjaya Dipadankan!</h4>
              <button type="button" className="royal-action-btn royal-action-btn--gold" onClick={resetGame}>
                Main Semula
              </button>
            </div>
          ) : (
            <div className="dnd-tray">
              {remaining.map((c) => (
                <div
                  key={c.id}
                  role="button"
                  tabIndex={0}
                  draggable
                  className={`igame__drag-card${pickedCardId === c.id ? " igame__drag-card--picked" : ""}`}
                  onDragStart={(e) => {
                    e.dataTransfer.setData("text/plain", c.id);
                    setPickedCardId(c.id);
                  }}
                  onClick={() => setPickedCardId((cur) => (cur === c.id ? null : c.id))}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      setPickedCardId((cur) => (cur === c.id ? null : c.id));
                    }
                  }}
                >
                  <span>⋮⋮</span>
                  <strong>{c.label}</strong>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
