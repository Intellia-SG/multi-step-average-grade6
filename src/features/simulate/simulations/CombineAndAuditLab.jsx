// src/features/simulate/simulations/CombineAndAuditLab.jsx
// Station C (Aligned with Story Part C): Combining Different-Sized Groups & Error Detective Audit
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, narrate } from '../../../utils/audio.js';
import { simStationCCompleteNarration, simStationCTrapNarration, simBalancedNarration } from '../../../utils/narration.js';

const PRESETS = [
  { id: 'equal', label: 'Equal Sizes (20 vs 20)', countA: 20, countB: 20, avgA: 70, avgB: 80 },
  { id: 'story', label: 'Story Case (20 vs 30) ⭐', countA: 20, countB: 30, avgA: 70, avgB: 80 },
  { id: 'heavy', label: 'Heavy 6B (10 vs 40)', countA: 10, countB: 40, avgA: 70, avgB: 80 },
];

const WORKED_STEPS = [
  { id: 1, text: 'Step 1: Total 6A = 20 × 70 = 1,400 pts · Total 6B = 30 × 80 = 2,400 pts', isError: false },
  { id: 2, text: 'Step 2: Combined Average = (70 + 80) ÷ 2 = 75 pts', isError: true },
  { id: 3, text: 'Step 3: Report final combined average as 75 pts', isError: false },
];

const FIX_OPTIONS = [
  { id: 'fix_correct', text: 'Combined Average = (1,400 + 2,400) ÷ (20 + 30) = 3,800 ÷ 50 = 76 pts', isCorrect: true },
  { id: 'fix_div2', text: 'Combined Average = (1,400 + 2,400) ÷ 2 = 1,900 pts', isCorrect: false },
];

export default function CombineAndAuditLab({ onComplete, audioEnabled = true }) {
  const [presetId, setPresetId] = useState('story');
  const [flaggedStep, setFlaggedStep] = useState(null);
  const [errorFound, setErrorFound] = useState(false);
  const [fixChoice, setFixChoice] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const preset = PRESETS.find((p) => p.id === presetId) || PRESETS[1];
  const totA = preset.countA * preset.avgA;
  const totB = preset.countB * preset.avgB;
  const grandTotal = totA + totB;
  const totalPupils = preset.countA + preset.countB;
  const trueCombined = Math.round((grandTotal / totalPupils) * 10) / 10;
  const naiveMidpoint = (preset.avgA + preset.avgB) / 2; // 75

  // Position along 70..80 scale (0% to 100%)
  const markerPct = ((trueCombined - 70) / 10) * 100;

  const handlePreset = (id) => {
    playClickSound();
    setPresetId(id);
    if (audioEnabled && id !== 'equal') {
      narrate(simStationCTrapNarration(), true);
    }
  };

  const handleStepClick = (st) => {
    if (errorFound) return;
    playClickSound();
    setFlaggedStep(st.id);
    if (st.isError) {
      playCorrectChime();
      setErrorFound(true);
      if (audioEnabled) {
        narrate(simBalancedNarration(), true);
      }
    }
  };

  const handlePickFix = (opt) => {
    if (isCompleted) return;
    playClickSound();
    setFixChoice(opt.id);
    if (opt.isCorrect) {
      playCorrectChime();
      setIsCompleted(true);
      if (audioEnabled) {
        narrate(simStationCCompleteNarration(), true);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto pr-1">
      {/* 1. Real-World Scene Banner + Weighted Size Presets */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md flex flex-col sm:flex-row items-center gap-3 shrink-0">
        <div className="w-full sm:w-40 h-24 rounded-xl overflow-hidden border border-white/20 shrink-0 bg-black/30">
          <img
            src="/assets/sim/station_c_teams.jpg"
            alt="Smaller Class 6A group and larger Class 6B group under a glowing balance beam"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1.5 w-full">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-display font-black text-sm sm:text-base md:text-lg text-cyan-300">
              Combined Classes & Weighted Balance Lab
            </span>
            <div className="flex flex-wrap items-center gap-1">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handlePreset(p.id)}
                  className={`px-2.5 py-1 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    presetId === p.id
                      ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                      : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 text-xs sm:text-sm font-mono">
            <div className="bg-sky-950/60 border border-sky-400/35 rounded-lg p-1.5 text-center">
              <div className="text-sky-300 font-black">Class 6A ({preset.countA})</div>
              <div className="text-white font-bold">Avg 70 · Tot {totA.toLocaleString()}</div>
            </div>
            <div className="bg-rose-950/60 border border-rose-400/35 rounded-lg p-1.5 text-center">
              <div className="text-rose-300 font-black">Class 6B ({preset.countB})</div>
              <div className="text-white font-bold">Avg 80 · Tot {totB.toLocaleString()}</div>
            </div>
            <div className="bg-purple-950/70 border border-amber-400/50 rounded-lg p-1.5 text-center">
              <div className="text-amber-300 font-black">Merged ({totalPupils})</div>
              <div className="text-emerald-300 font-black">
                {grandTotal.toLocaleString()} ÷ {totalPupils} = {trueCombined}
              </div>
            </div>
          </div>

          {/* Weighted Pull Gauge */}
          <div className="bg-[#0b041c] border border-white/15 rounded-xl px-3 py-1.5">
            <div className="flex justify-between text-xs font-mono font-bold text-slate-300 mb-1 flex-wrap gap-1">
              <span className="text-sky-300">70 (6A Avg)</span>
              <span className="text-rose-300">⚠️ Trap Midpoint: {naiveMidpoint}</span>
              <span className="text-emerald-300">🎯 True Avg: {trueCombined}</span>
              <span className="text-pink-300">80 (6B Avg)</span>
            </div>
            <div className="relative h-3 bg-white/10 rounded-full">
              <div style={{ left: '50%' }} className="absolute top-0 bottom-0 w-0.5 bg-rose-400/80" />
              <div
                style={{ left: `calc(${markerPct}% - 7px)` }}
                className="absolute -top-0.5 w-4 h-4 rounded-full bg-emerald-400 border-2 border-white shadow-[0_0_10px_#4ade80] transition-all duration-300"
                title={`True combined average: ${trueCombined}`}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 2. Spot the Slip-Up Detective Panel */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md flex flex-col gap-1.5 shrink-0">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-extrabold text-sm sm:text-base text-amber-300">
            Step 1 (Spot the Slip-Up): For Class 6A (20, avg 70) + Class 6B (30, avg 80), tap the faulty calculation line!
          </h4>
          {errorFound && (
            <span className="text-xs sm:text-sm font-black text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-md border border-emerald-400/40">
              ✓ Slip-Up Found!
            </span>
          )}
        </div>

        <div className="flex flex-col gap-1.5">
          {WORKED_STEPS.map((st) => {
            const isPicked = flaggedStep === st.id;
            let cls = 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200';
            let tag = null;
            if (errorFound && st.isError) {
              cls = 'bg-rose-950/80 border-rose-400 text-rose-100 ring-1 ring-rose-400';
              tag = '❌ THE TRAP!';
            } else if (isPicked && !st.isError) {
              cls = 'bg-amber-950/70 border-amber-400 text-amber-100';
              tag = '✓ Correct step — keep looking!';
            }
            return (
              <button
                key={st.id}
                onClick={() => handleStepClick(st)}
                disabled={errorFound}
                className={`px-3.5 py-2 rounded-xl border text-left text-xs sm:text-sm font-bold flex items-center justify-between transition cursor-pointer ${cls}`}
              >
                <span>{st.text}</span>
                {tag && <span className="text-xs font-black ml-2 shrink-0">{tag}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Step 2: Fix the Faulty Step */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md shrink-0 flex flex-col gap-1.5">
        <h4 className="font-display font-extrabold text-sm sm:text-base text-amber-300">
          {errorFound
            ? 'Step 2: Choose the mathematically sound replacement for Step 2:'
            : 'Step 2: Flag the faulty step above to unlock the fix!'}
        </h4>

        {errorFound && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {FIX_OPTIONS.map((opt) => {
                const isSel = fixChoice === opt.id;
                let cls = 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200';
                if (isSel && opt.isCorrect) {
                  cls = 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400';
                } else if (isSel && !opt.isCorrect) {
                  cls = 'bg-rose-950/90 border-rose-400 text-rose-200 ring-2 ring-rose-400';
                }
                return (
                  <button
                    key={opt.id}
                    onClick={() => handlePickFix(opt)}
                    className={`p-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold transition cursor-pointer ${cls}`}
                  >
                    <span className="block font-black mb-0.5">
                      {opt.id === 'fix_correct' ? 'Option A' : 'Option B'} {isSel && opt.isCorrect ? '✓' : ''}
                    </span>
                    <span className="text-xs sm:text-sm">{opt.text}</span>
                  </button>
                );
              })}
            </div>

            {fixChoice === 'fix_div2' && (
              <p className="text-xs sm:text-sm text-rose-300 font-bold">
                ⚠️ Remember: there are 20 + 30 = 50 pupils in total, not 2 pupils! Divide Grand Total by 50.
              </p>
            )}

            {isCompleted && (
              <div className="flex items-center justify-between bg-emerald-950/90 border border-emerald-400/60 rounded-xl px-3 py-2 fade-in-up">
                <span className="text-xs sm:text-sm font-black text-emerald-300">
                  Station C Complete! Grand Total ÷ Total Count = 3,800 ÷ 50 = 76 pts!
                </span>
                <button
                  onClick={() => onComplete?.(3)}
                  className="btn-gold font-display font-black text-xs sm:text-sm py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
                >
                  Complete Station C ✓
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
