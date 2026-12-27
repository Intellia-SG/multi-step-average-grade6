// src/features/simulate/simulations/LevelTheStacks.jsx
// Station A (Aligned with Story Part A): Fair Sharing & Levelling Blocks Lab
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, narrate } from '../../../utils/audio.js';
import { simStationACompleteNarration, simBalancedNarration } from '../../../utils/narration.js';

const SCENARIOS = {
  crates: {
    id: 'crates',
    label: '🏀 Basketball Crates',
    unit: 'pts',
    players: ['Dev', 'Mei', 'Ahmad', 'Siti'],
    colors: ['#38bdf8', '#4ade80', '#facc15', '#fb7185'],
    initial: [12, 26, 18, 24], // sum = 80, avg = 20
    maxDisplay: 30,
  },
  bottles: {
    id: 'bottles',
    label: '💧 Hydration Packs',
    unit: 'packs',
    players: ['Station 1', 'Station 2', 'Station 3', 'Station 4'],
    colors: ['#38bdf8', '#4ade80', '#facc15', '#fb7185'],
    initial: [6, 14, 8, 12], // sum = 40, avg = 10
    maxDisplay: 16,
  },
};

export default function LevelTheStacks({ onComplete, audioEnabled = true }) {
  const [scenarioId, setScenarioId] = useState('crates');
  const scenario = SCENARIOS[scenarioId];

  const [stacks, setStacks] = useState([...SCENARIOS.crates.initial]);
  const [selectedDonor, setSelectedDonor] = useState(null);
  const [quizAnswer, setQuizAnswer] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const count = stacks.length;
  const total = stacks.reduce((a, b) => a + b, 0);
  const targetAvg = total / count;
  const isBalanced = stacks.every((v) => v === targetAvg);

  const switchScenario = (id) => {
    playClickSound();
    setScenarioId(id);
    setStacks([...SCENARIOS[id].initial]);
    setSelectedDonor(null);
    setQuizAnswer(null);
    setIsCompleted(false);
  };

  const resetStacks = () => {
    playClickSound();
    setStacks([...scenario.initial]);
    setSelectedDonor(null);
  };

  // Transfer blocks between two stacks while conserving the Total
  const transferBlocks = (fromIdx, toIdx, amount = 1) => {
    if (fromIdx === toIdx) return;
    setStacks((prev) => {
      if (prev[fromIdx] <= 0) return prev;
      const move = Math.min(amount, prev[fromIdx]);
      const next = [...prev];
      next[fromIdx] -= move;
      next[toIdx] += move;
      if (next.every((v) => v === targetAvg)) {
        playCorrectChime();
        if (audioEnabled) {
          narrate(simBalancedNarration(), true);
        }
      }
      return next;
    });
  };

  const handleStackClick = (idx) => {
    if (isBalanced) return;
    playClickSound();
    if (selectedDonor === null) {
      if (stacks[idx] > targetAvg) {
        setSelectedDonor(idx);
      } else {
        // Auto-pick tallest stack if they clicked a short stack first, or select any non-empty
        if (stacks[idx] > 0) setSelectedDonor(idx);
      }
      return;
    }
    if (selectedDonor === idx) {
      setSelectedDonor(null);
      return;
    }
    // Move 2 blocks if difference >= 2, else 1 block
    const donorExcess = stacks[selectedDonor] - targetAvg;
    const receiverNeed = targetAvg - stacks[idx];
    const step = donorExcess >= 2 && receiverNeed >= 2 ? 2 : 1;
    transferBlocks(selectedDonor, idx, step);
    setSelectedDonor(null);
  };

  const shareTallestToShortest = (step = 1) => {
    if (isBalanced) return;
    playClickSound();
    let maxIdx = 0;
    let minIdx = 0;
    stacks.forEach((v, i) => {
      if (v > stacks[maxIdx]) maxIdx = i;
      if (v < stacks[minIdx]) minIdx = i;
    });
    const actualStep = Math.min(step, stacks[maxIdx] - targetAvg, targetAvg - stacks[minIdx]);
    transferBlocks(maxIdx, minIdx, Math.max(1, actualStep));
    setSelectedDonor(null);
  };

  const handleQuizPick = (isCorrect) => {
    playClickSound();
    setQuizAnswer(isCorrect);
    if (isCorrect) {
      playCorrectChime();
      setIsCompleted(true);
      if (audioEnabled) {
        narrate(simStationACompleteNarration(), true);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto pr-1">
      {/* 1. Real-World Scene Header + Scenario Switcher */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md flex flex-col sm:flex-row items-center gap-3 shrink-0">
        <div className="w-full sm:w-40 h-24 rounded-xl overflow-hidden border border-white/20 shrink-0 bg-black/30">
          <img
            src="/assets/sim/station_a_court.jpg"
            alt="Four sports crates with basketballs and Tally the Owl holding a levelling ruler"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1.5 w-full">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-display font-black text-sm sm:text-base md:text-lg text-cyan-300">
              Games Day Fair-Sharing Lab
            </span>
            <div className="flex items-center gap-1.5">
              {Object.values(SCENARIOS).map((sc) => (
                <button
                  key={sc.id}
                  onClick={() => switchScenario(sc.id)}
                  className={`px-3 py-1 rounded-full text-xs sm:text-sm font-bold border transition cursor-pointer ${
                    scenarioId === sc.id
                      ? 'bg-cyan-500/25 border-cyan-400 text-cyan-200'
                      : 'bg-white/5 border-white/15 text-slate-300 hover:bg-white/10'
                  }`}
                >
                  {sc.label}
                </button>
              ))}
            </div>
          </div>

          <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-snug font-semibold">
            Click a <strong>tall crate</strong> (gold surplus) then click a <strong>short crate</strong> to share blocks—or press <strong>Share Blocks</strong> below until all 4 crates reach the exact same height!
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono font-black">
            <span className="bg-amber-400/15 border border-amber-400/40 text-amber-300 px-3 py-0.5 rounded-full">
              Total Conserved: {total} {scenario.unit}
            </span>
            <span className="bg-sky-400/15 border border-sky-400/40 text-sky-300 px-3 py-0.5 rounded-full">
              Crates: {count}
            </span>
            <span className={`px-3 py-0.5 rounded-full border ${
              isBalanced
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-purple-500/20 border-purple-400/40 text-purple-200'
            }`}>
              Formula: {total} ÷ {count} = {targetAvg} {scenario.unit}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Interactive Redistribution Stacks */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md flex flex-col gap-2 shrink-0">
        <div className="bg-[#0b041c] border border-white/15 rounded-xl px-3 pt-4 pb-2">
          <div className="relative">
            {/* Pixel-exact Dashed Target Average Line aligned to the h-24 bar zone */}
            <div className="grid grid-cols-4 gap-2 sm:gap-4 items-end">
              {stacks.map((val, idx) => {
                const diff = val - targetAvg;
                const isSelected = selectedDonor === idx;
                const heightPct = Math.max(8, Math.min(100, Math.round((val / scenario.maxDisplay) * 100)));
                const targetPct = Math.round((targetAvg / scenario.maxDisplay) * 100);
                const color = scenario.colors[idx];

                return (
                  <button
                    key={scenario.players[idx]}
                    type="button"
                    onClick={() => handleStackClick(idx)}
                    className={`flex flex-col items-center justify-end p-1 rounded-xl transition cursor-pointer relative ${
                      isSelected
                        ? 'bg-amber-400/15 ring-2 ring-amber-400'
                        : 'hover:bg-white/5'
                    }`}
                  >
                    {/* Value badge */}
                    <span className="font-mono font-black text-sm sm:text-base text-white mb-1 flex items-center gap-1">
                      <span>{val}</span>
                      {diff > 0 && (
                        <span className="text-xs text-amber-300">(+{diff})</span>
                      )}
                      {diff < 0 && (
                        <span className="text-xs text-cyan-300">({diff})</span>
                      )}
                      {diff === 0 && (
                        <span className="text-xs text-emerald-400">✓</span>
                      )}
                    </span>

                    {/* Visual Bar with exact internal target marker */}
                    <div className="relative w-10 sm:w-14 h-24 flex items-end justify-center bg-white/5 rounded-t-lg overflow-hidden border border-white/10">
                      <div
                        style={{ bottom: `${targetPct}%` }}
                        className="absolute left-0 right-0 border-t-2 border-dashed border-amber-300/90 pointer-events-none z-10"
                      />
                      <div
                        style={{
                          height: `${heightPct}%`,
                          backgroundColor: isBalanced ? '#4ade80' : color,
                        }}
                        className="w-full transition-all duration-300 rounded-t-md shadow-inner"
                      />
                    </div>

                    {/* Player label */}
                    <span className="text-xs sm:text-sm font-bold text-slate-200 mt-1 truncate w-full text-center">
                      {scenario.players[idx]}
                    </span>
                  </button>
                );
              })}
            </div>
            <div className="text-right mt-1">
              <span className="text-xs font-mono font-black text-amber-300 bg-amber-400/10 border border-amber-400/30 px-2.5 py-0.5 rounded-full">
                --- Dashed Line = Fair Level ({targetAvg} {scenario.unit})
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="text-xs sm:text-sm font-bold text-slate-300">
            {isBalanced ? (
              <span className="text-emerald-300 font-black">
                ✓ Balanced! All 4 stacks equal {targetAvg} {scenario.unit} while Total stayed {total}!
              </span>
            ) : selectedDonor !== null ? (
              <span className="text-amber-300">
                Selected <strong>{scenario.players[selectedDonor]}</strong> ({stacks[selectedDonor]}). Now click a shorter stack to give blocks!
              </span>
            ) : (
              <span>Tip: Click a stack above target, or use the quick share buttons →</span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            {!isBalanced && (
              <>
                <button
                  onClick={() => shareTallestToShortest(1)}
                  className="bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/60 text-amber-200 text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-full cursor-pointer transition"
                >
                  ⚖️ Share 1 Block
                </button>
                <button
                  onClick={() => shareTallestToShortest(2)}
                  className="bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/60 text-cyan-200 text-xs sm:text-sm font-black px-3.5 py-1.5 rounded-full cursor-pointer transition"
                >
                  ⚡ Share 2 Blocks
                </button>
              </>
            )}
            <button
              onClick={resetStacks}
              className="bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full cursor-pointer transition"
            >
              ↺ Reset
            </button>
          </div>
        </div>
      </div>

      {/* 3. Aligned Real-World Story Check (Unlocks when balanced) */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md shrink-0 flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-extrabold text-sm sm:text-base text-amber-300">
            {isBalanced
              ? 'Step 2 (Story Check): Team Blue has 3 players (60 pts) & Team Red has 5 players (160 pts). Who had the higher average per player?'
              : 'Step 2: Balance all 4 crates to unlock the Games Day Scoreboard Check!'}
          </h4>
          {isCompleted && (
            <span className="text-xs sm:text-sm font-black text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-md border border-emerald-400/50">
              ✓ Solved!
            </span>
          )}
        </div>

        {isBalanced && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => handleQuizPick(true)}
                className={`p-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold transition cursor-pointer ${
                  quizAnswer === true
                    ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                    : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                }`}
              >
                <span className="block text-emerald-300 font-black">Option A ✓</span>
                <span className="text-xs sm:text-sm text-slate-200">
                  Team Red: 160 ÷ 5 = 32 pts/player (higher than Team Blue's 60 ÷ 3 = 20 pts/player)
                </span>
              </button>

              <button
                onClick={() => handleQuizPick(false)}
                className={`p-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold transition cursor-pointer ${
                  quizAnswer === false
                    ? 'bg-rose-950/90 border-rose-400 text-rose-200 ring-2 ring-rose-400'
                    : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                }`}
              >
                <span className="block text-rose-300 font-black">Option B</span>
                <span className="text-xs sm:text-sm text-slate-200">
                  Team Blue: fewer players always guarantees a higher average
                </span>
              </button>
            </div>

            {quizAnswer === false && (
              <p className="text-xs sm:text-sm text-rose-300 font-bold">
                ⚠️ Check both averages: Team Blue = 60 ÷ 3 = 20, while Team Red = 160 ÷ 5 = 32!
              </p>
            )}

            {isCompleted && (
              <div className="flex items-center justify-between bg-emerald-950/90 border border-emerald-400/60 rounded-xl px-3 py-2 fade-in-up">
                <span className="text-xs sm:text-sm font-black text-emerald-300">
                  Station A Complete! Average = Total ÷ Number of Items.
                </span>
                <button
                  onClick={() => onComplete?.(3)}
                  className="btn-gold font-display font-black text-xs sm:text-sm py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
                >
                  Complete Station A ✓
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
