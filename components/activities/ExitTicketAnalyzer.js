"use client";

import { useEffect, useMemo, useState } from "react";
import { EXIT_TOPICS, INITIAL_EXIT_TICKETS } from "../../data/interactiveData";

const STORAGE_KEY = "cw_exit_tickets_v1";

const LEVEL_META = {
  faham: { label: "Sangat Faham", short: "Faham", cls: "lvl-faham" },
  bimbingan: { label: "Perlu Bimbingan", short: "Bimbingan", cls: "lvl-bimbingan" },
  keliru: { label: "Masih Keliru", short: "Keliru", cls: "lvl-keliru" },
};

export default function ExitTicketAnalyzer({ onComplete }) {
  const [tab, setTab] = useState("analysis"); // "analysis" | "submit"
  const [tickets, setTickets] = useState(INITIAL_EXIT_TICKETS);
  const [filterLevel, setFilterLevel] = useState("all");

  // Student submission form
  const [name, setName] = useState("");
  const [group, setGroup] = useState("Kump. 1");
  const [level, setLevel] = useState("faham");
  const [topic, setTopic] = useState("4.1.3-res");
  const [note, setNote] = useState("");
  const [dragOverBox, setDragOverBox] = useState(false);
  const [submitMsg, setSubmitMsg] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setTickets(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const persistTickets = (next) => {
    setTickets(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
  };

  const analytics = useMemo(() => {
    const total = tickets.length || 1;
    const faham = tickets.filter((t) => t.level === "faham").length;
    const bimbingan = tickets.filter((t) => t.level === "bimbingan").length;
    const keliru = tickets.filter((t) => t.level === "keliru").length;

    const topicBreakdown = EXIT_TOPICS.map((tp) => {
      const list = tickets.filter((t) => t.topic === tp.id);
      const needHelp = list.filter((t) => t.level !== "faham").length;
      const pctHelp = list.length ? Math.round((needHelp / list.length) * 100) : 0;
      return { ...tp, count: list.length, needHelp, pctHelp };
    });

    const weakest = [...topicBreakdown].sort((a, b) => b.needHelp - a.needHelp)[0];
    const pctFaham = Math.round((faham / total) * 100);
    const pctBimbingan = Math.round((bimbingan / total) * 100);
    const pctKeliru = Math.round((keliru / total) * 100);

    const recommendations = [];
    if (weakest && weakest.needHelp > 0) {
      recommendations.push({
        tag: "Fokus Topik Lemah",
        text: `Topik paling banyak persoalan ialah "${weakest.label}" (${weakest.needHelp} daripada ${weakest.count} respon memerlukan bimbingan/keliru). Mulakan kelas seterusnya dengan ulang kaji ringkas 5 minit bagi topik ini.`,
      });
    }
    if (keliru > 0) {
      recommendations.push({
        tag: "Pemulihan Berfokus (Masih Keliru)",
        text: `Kumpulkan ${keliru} murid kategori Masih Keliru dalam klinik bimbingan ringkas menggunakan Simulator Resolusi & Peti Format di Royal Discovery Laboratory.`,
      });
    }
    if (bimbingan > 0) {
      recommendations.push({
        tag: "Pembelajaran Rakan Sebaya (Perlu Bimbingan)",
        text: `Pasangkan ${bimbingan} murid kategori Perlu Bimbingan bersama ${faham} murid Sangat Faham semasa tugasan Kad Situasi dan latihan pengukuhan 4.1.4.`,
      });
    }
    recommendations.push({
      tag: "Pengayaan (Sangat Faham)",
      text: `${faham} murid (${pctFaham}%) sudah menguasai asas 4.1.1–4.1.3 dan bersedia melangkah ke tugasan luar bilik darjah 4.1.4 (Exposure Triangle & Rule of Thirds).`,
    });

    return {
      total: tickets.length,
      faham,
      bimbingan,
      keliru,
      pctFaham,
      pctBimbingan,
      pctKeliru,
      topicBreakdown,
      recommendations,
    };
  }, [tickets]);

  const handleSubmitTicket = () => {
    const cleanName = name.trim() || `Murid #${tickets.length + 1}`;
    const cleanNote =
      note.trim() || "Sudah mengikuti aktiviti kelas dan menghantar Exit Ticket hari ini.";
    const newEntry = {
      id: `t-${Date.now()}`,
      name: cleanName,
      group,
      level,
      topic,
      note: cleanNote,
    };
    persistTickets([newEntry, ...tickets]);
    setName("");
    setNote("");
    setSubmitMsg(`Kad Exit Ticket "${cleanName}" berjaya dimasukkan ke dalam Peti Khas! Analisis guru telah dikemas kini.`);
    onComplete?.();
  };

  const resetSimulation = () => {
    persistTickets(INITIAL_EXIT_TICKETS);
    setFilterLevel("all");
    setSubmitMsg("");
  };

  const visibleTickets =
    filterLevel === "all" ? tickets : tickets.filter((t) => t.level === filterLevel);

  return (
    <div className="igame">
      <div className="igame__toolbar">
        <div className="igame__tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === "analysis"}
            className={`igame__tab${tab === "analysis" ? " igame__tab--active" : ""}`}
            onClick={() => setTab("analysis")}
          >
            Analisis Guru & Tindakan Susulan ({analytics.total})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === "submit"}
            className={`igame__tab${tab === "submit" ? " igame__tab--active" : ""}`}
            onClick={() => {
              setTab("submit");
              setSubmitMsg("");
            }}
          >
            + Masuk Kad Exit Ticket (Murid)
          </button>
        </div>

        <button type="button" className="igame__chip" onClick={resetSimulation}>
          Reset Simulasi
        </button>
      </div>

      {tab === "analysis" ? (
        <div className="exit-dash">
          {/* KPI Summary Row */}
          <div className="exit-kpis">
            <div className="exit-kpi">
              <span>Jumlah Respon</span>
              <strong>{analytics.total}</strong>
              <small>Simulasi Kelas RPH 1</small>
            </div>
            <div className="exit-kpi exit-kpi--faham">
              <span>Sangat Faham</span>
              <strong>{analytics.pctFaham}%</strong>
              <small>{analytics.faham} orang murid</small>
            </div>
            <div className="exit-kpi exit-kpi--bimbingan">
              <span>Perlu Bimbingan</span>
              <strong>{analytics.pctBimbingan}%</strong>
              <small>{analytics.bimbingan} orang murid</small>
            </div>
            <div className="exit-kpi exit-kpi--keliru">
              <span>Masih Keliru</span>
              <strong>{analytics.pctKeliru}%</strong>
              <small>{analytics.keliru} orang murid</small>
            </div>
          </div>

          {/* Topic Weakness Breakdown + Automated Recommendations */}
          <div className="exit-mid">
            <section className="exit-panel">
              <h4>Analisis Kefahaman Mengikut Subtopik</h4>
              <div className="exit-bars">
                {analytics.topicBreakdown.map((tp) => (
                  <div key={tp.id} className="exit-bar-row">
                    <div className="exit-bar-head">
                      <span>{tp.label}</span>
                      <small>
                        {tp.needHelp}/{tp.count} perlukan sokongan ({tp.pctHelp}%)
                      </small>
                    </div>
                    <div className="fmt-bar">
                      <i style={{ width: `${tp.pctHelp}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="exit-panel">
              <h4>Cadangan Penambahbaikan & Tindakan Susulan</h4>
              <div className="exit-recs">
                {analytics.recommendations.map((rec) => (
                  <div key={rec.tag} className="exit-rec">
                    <span className="igame__badge">{rec.tag}</span>
                    <p>{rec.text}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sticky Notes Wall of Student Responses */}
          <section className="exit-wall-wrap">
            <div className="exit-wall-head">
              <h4>Dinding Respon & Persoalan Murid</h4>
              <div className="igame__presets">
                {[
                  ["all", `Semua (${analytics.total})`],
                  ["faham", `Faham (${analytics.faham})`],
                  ["bimbingan", `Bimbingan (${analytics.bimbingan})`],
                  ["keliru", `Keliru (${analytics.keliru})`],
                ].map(([k, lbl]) => (
                  <button
                    key={k}
                    type="button"
                    className={`igame__chip${filterLevel === k ? " igame__chip--active" : ""}`}
                    onClick={() => setFilterLevel(k)}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            <div className="exit-wall">
              {visibleTickets.map((t) => {
                const meta = LEVEL_META[t.level] || LEVEL_META.faham;
                const topicLabel = EXIT_TOPICS.find((x) => x.id === t.topic)?.label || t.topic;
                return (
                  <article key={t.id} className={`exit-note ${meta.cls}`}>
                    <div className="exit-note__top">
                      <strong>{t.name}</strong>
                      <span className="exit-note__pill">{meta.short}</span>
                    </div>
                    <div className="exit-note__meta">
                      {t.group} · {topicLabel}
                    </div>
                    <p>{t.note}</p>
                  </article>
                );
              })}
            </div>
          </section>
        </div>
      ) : (
        <div className="exit-submit-grid">
          <div className="exit-form">
            <h4>Tulis Kad Exit Ticket Anda</h4>
            <div className="exit-form__row">
              <label>
                <span>Nama Murid</span>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Aisyah Humaira"
                />
              </label>
              <label>
                <span>Kumpulan</span>
                <select value={group} onChange={(e) => setGroup(e.target.value)}>
                  <option>Kump. 1</option>
                  <option>Kump. 2</option>
                  <option>Kump. 3</option>
                  <option>Kump. 4</option>
                  <option>Kump. 5</option>
                </select>
              </label>
            </div>

            <div className="exit-form__row">
              <label>
                <span>Tahap Kefahaman</span>
                <select value={level} onChange={(e) => setLevel(e.target.value)}>
                  <option value="faham">Sangat Faham</option>
                  <option value="bimbingan">Perlu Sedikit Bimbingan</option>
                  <option value="keliru">Masih Keliru</option>
                </select>
              </label>
              <label>
                <span>Topik Berkaitan</span>
                <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                  {EXIT_TOPICS.map((tp) => (
                    <option key={tp.id} value={tp.id}>
                      {tp.label}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="exit-form__full">
              <span>Tahap Kefahaman & Persoalan yang Masih Belum Difahami</span>
              <textarea
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Contoh: Saya faham fitur kamera, tetapi masih ingin tahu lebih lanjut tentang perbezaan DPI cetakan."
              />
            </label>

            {submitMsg && <div className="igame__alert igame__alert--ok">{submitMsg}</div>}
          </div>

          {/* Draggable Card + Royal Drop Box */}
          <div className="exit-dropbox-col">
            <div
              draggable
              className="exit-paper-card"
              onDragStart={(e) => e.dataTransfer.setData("text/plain", "exit-card")}
            >
              <span className="igame__badge">⋮⋮ Kad Kertas Exit Ticket</span>
              <strong>{name.trim() || "Nama Murid"} ({group})</strong>
              <small>{LEVEL_META[level].label}</small>
              <p>{note.trim() || "Tulis refleksi di sebelah, kemudian seret kad ini ke Peti Khas!"}</p>
            </div>

            <div
              role="button"
              tabIndex={0}
              className={`exit-chest-drop${dragOverBox ? " dnd-zone--over" : ""}`}
              onClick={handleSubmitTicket}
              onDragOver={(e) => {
                e.preventDefault();
                setDragOverBox(true);
              }}
              onDragLeave={() => setDragOverBox(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragOverBox(false);
                handleSubmitTicket();
              }}
            >
              <strong>Peti Khas Exit Ticket</strong>
              <span>Seret kad kertas ke sini atau klik untuk masukkan</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
