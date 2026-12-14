"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

function CrownCrest() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 17h14l1-9-4.5 3L12 5l-3.5 6L4 8l1 9Z" />
      <path d="M6 20h12" />
    </svg>
  );
}

export default function RoyalSlideDeck({ deck }) {
  const slides = deck?.slides || [];
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);

  useEffect(() => {
    setIndex(0);
    setDir(1);
  }, [deck?.deckTitle]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowRight" || e.key === "PageDown") {
        setDir(1);
        setIndex((i) => Math.min(slides.length - 1, i + 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        setDir(-1);
        setIndex((i) => Math.max(0, i - 1));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slides.length]);

  if (!slides.length) return null;

  const slide = slides[index];
  const goTo = (nextIdx) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
    setDir(clamped >= index ? 1 : -1);
    setIndex(clamped);
  };

  return (
    <div className="rdeck">
      {/* Decorative Cloudy Princess Ambient Glows */}
      <div className="rdeck__clouds" aria-hidden="true" />
      <div className="rdeck__corner rdeck__corner--tl" aria-hidden="true" />
      <div className="rdeck__corner rdeck__corner--tr" aria-hidden="true" />
      <div className="rdeck__corner rdeck__corner--bl" aria-hidden="true" />
      <div className="rdeck__corner rdeck__corner--br" aria-hidden="true" />

      {/* Slide Stage */}
      <div className="rdeck__stage">
        <AnimatePresence mode="wait" custom={dir}>
          <motion.article
            key={slide.id}
            custom={dir}
            className={`rdeck__slide rdeck__slide--${slide.layout || "list"}`}
            initial={{ opacity: 0, x: dir * 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: dir * -32 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rdeck__top-badge">
              <span className="rdeck__crest">
                <CrownCrest />
              </span>
              <span>{slide.badge}</span>
            </div>

            <h3 className="rdeck__title">{slide.title}</h3>
            {slide.subtitle && <p className="rdeck__subtitle">{slide.subtitle}</p>}
            {slide.lead && <p className="rdeck__lead">{slide.lead}</p>}

            {/* Layout: Cover */}
            {slide.layout === "cover" && Array.isArray(slide.highlights) && (
              <div className="rdeck__highlights">
                {slide.highlights.map((h) => (
                  <div key={h.tag} className="rdeck__highlight-card">
                    <span className="rdeck__highlight-tag">{h.tag}</span>
                    <strong>{h.label}</strong>
                    <span>{h.meta}</span>
                  </div>
                ))}
              </div>
            )}

            {/* Layout: List */}
            {slide.layout === "list" && Array.isArray(slide.items) && (
              <ul className="rdeck__list">
                {slide.items.map((item) => (
                  <li key={item.code} className="rdeck__list-item">
                    <span className="rdeck__code">{item.code}</span>
                    <span className="rdeck__item-text">{item.text}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Layout: Columns */}
            {slide.layout === "columns" && Array.isArray(slide.columns) && (
              <div className="rdeck__cols">
                {slide.columns.map((col) => (
                  <div key={col.heading} className="rdeck__col-card">
                    <h4>{col.heading}</h4>
                    <ul>
                      {col.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Layout: Table (2 or 3 columns) */}
            {slide.layout === "table" && Array.isArray(slide.rows) && (
              <>
                <div className="rdeck__table-wrap">
                  <table className="rdeck__table">
                    <thead>
                      <tr>
                        {slide.columns.map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {slide.rows.map((row) => (
                        <tr key={row[0]}>
                          <td className="rdeck__key-cell">
                            <span>{row[0]}</span>
                          </td>
                          {row.slice(1).map((cell, ci) => (
                            <td key={ci}>{cell}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                {slide.footnote && <p className="rdeck__footnote">{slide.footnote}</p>}
              </>
            )}

            {/* Layout: Specimens (4 Cameras / 4 Image Formats) */}
            {slide.layout === "specimens" && Array.isArray(slide.specimens) && (
              <div className="rdeck__specimens">
                {slide.specimens.map((sp) => (
                  <div key={sp.tag} className="rdeck__specimen-card">
                    <div className="rdeck__specimen-head">
                      <span className="rdeck__specimen-tag">{sp.tag}</span>
                      <h4>{sp.name}</h4>
                    </div>
                    <ul>
                      {sp.points.map((pt, i) => (
                        <li key={i}>{pt}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}

            {/* Layout: Compare (Cetakan vs Paparan Skrin) */}
            {slide.layout === "compare" && Array.isArray(slide.cards) && (
              <>
                <div className="rdeck__compare">
                  {slide.cards.map((c) => (
                    <div key={c.label} className="rdeck__compare-card">
                      <span className="rdeck__compare-label">{c.label}</span>
                      <div className="rdeck__compare-metric">{c.metric}</div>
                      <span className="rdeck__compare-unit">{c.unit}</span>
                      <p>{c.detail}</p>
                    </div>
                  ))}
                </div>
                {slide.footnote && <p className="rdeck__footnote">{slide.footnote}</p>}
              </>
            )}

            {/* Layout: Visual Infographic Slide */}
            {slide.layout === "visual" && slide.imageSrc && (
              <div className="rdeck__visual-wrap">
                <img src={slide.imageSrc} alt={slide.title} className="rdeck__visual-img" />
                {slide.caption && <p className="rdeck__footnote">{slide.caption}</p>}
              </div>
            )}

            {/* Layout: Visual + Compact Table Split (Dial Mode + Camera Diagram) */}
            {slide.layout === "visual-table" && Array.isArray(slide.rows) && (
              <div className="rdeck__split">
                <div className="rdeck__split-img-box">
                  <img src={slide.imageSrc} alt={slide.title} className="rdeck__split-img" />
                </div>
                <div className="rdeck__table-wrap">
                  <table className="rdeck__table">
                    <thead>
                      <tr>
                        {slide.columns.map((col) => (
                          <th key={col}>{col}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {slide.rows.map((row) => (
                        <tr key={row[0]}>
                          <td className="rdeck__key-cell">
                            <span>{row[0]}</span>
                          </td>
                          <td>{row[1]}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Layout: 9-World Grid */}
            {slide.layout === "grid" && Array.isArray(slide.cards) && (
              <div className="rdeck__world-grid">
                {slide.cards.map((c) => (
                  <div key={c.tag} className="rdeck__world-card">
                    <div className="rdeck__world-head">
                      <span className="rdeck__world-tag">{c.tag}</span>
                      <strong>{c.title}</strong>
                    </div>
                    <p>{c.text}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.article>
        </AnimatePresence>
      </div>

      {/* Bottom Slide Controls */}
      <footer className="rdeck__footer">
        <button
          type="button"
          className="rdeck__nav-btn"
          disabled={index === 0}
          onClick={() => goTo(index - 1)}
        >
          ← Sebelum
        </button>

        <div className="rdeck__dots" role="tablist" aria-label="Pilih nombor slaid">
          {slides.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === index}
              aria-label={`Slaid ${idx + 1}: ${s.title}`}
              className={`rdeck__dot${idx === index ? " rdeck__dot--active" : ""}`}
              onClick={() => goTo(idx)}
            />
          ))}
          <span className="rdeck__counter">
            {index + 1} / {slides.length}
          </span>
        </div>

        <button
          type="button"
          className="rdeck__nav-btn rdeck__nav-btn--primary"
          disabled={index === slides.length - 1}
          onClick={() => goTo(index + 1)}
        >
          Seterusnya →
        </button>
      </footer>
    </div>
  );
}
