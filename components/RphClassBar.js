"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RPH_STEPS } from "../data/scenes";

export default function RphClassBar({ activeRphId, onSelectStep }) {
  const [hiddenLeft, setHiddenLeft] = useState(false);
  const currentStep = RPH_STEPS.find((s) => s.id === activeRphId) || null;

  return (
    <div className="rph-wrap" role="region" aria-label="Bar Pengajaran RPH 1">
      <AnimatePresence mode="wait" initial={false}>
        {hiddenLeft ? (
          <motion.button
            key="rph-tab-left"
            type="button"
            className="rph-left-tab"
            initial={{ x: -64, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -64, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            onClick={() => setHiddenLeft(false)}
            title="Buka semula Bar Alur Kelas RPH 1"
          >
            <span className="rph-dock__dot" aria-hidden="true" />
            <span>RPH 1</span>
            <span aria-hidden="true">▸</span>
          </motion.button>
        ) : (
          <motion.div
            key="rph-bar-full"
            className="rph-dock"
            initial={{ x: -120, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: "-110%", opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="rph-dock__header">
              <button
                type="button"
                className="rph-dock__toggle"
                onClick={() => setHiddenLeft(true)}
                title="Alihkan bar ke kiri supaya tidak menghalang skrin"
              >
                <span aria-hidden="true">◂</span>
                <span className="rph-dock__dot" aria-hidden="true" />
                <span>Alur Kelas RPH 1 (60 Minit) · Sorok ke Kiri</span>
              </button>

              {currentStep?.followUp && (
                <button
                  type="button"
                  className="rph-dock__followup"
                  onClick={() =>
                    onSelectStep?.({
                      id: currentStep.id,
                      sceneId: currentStep.followUp.sceneId,
                      resourceKey: currentStep.followUp.resourceKey,
                    })
                  }
                >
                  {currentStep.followUp.label}
                </button>
              )}
            </div>

            <div className="rph-dock__steps">
              {RPH_STEPS.map((step) => {
                const active = step.id === activeRphId;
                return (
                  <button
                    key={step.id}
                    type="button"
                    className={`rph-step${active ? " rph-step--active" : ""}`}
                    title={`${step.stepLabel} (${step.timeRange}) — ${step.description}`}
                    onClick={() => onSelectStep?.(step)}
                  >
                    <span className="rph-step__top">
                      <strong>{step.stepLabel}</strong>
                      <span className="rph-step__time">{step.duration}</span>
                    </span>
                    <span className="rph-step__phase">{step.phase}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
