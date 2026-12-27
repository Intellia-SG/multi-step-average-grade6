// src/features/simulate/SimulatePhase.jsx
// Exact ref_g8 SimulatePhase.jsx layout with ONLY 3 Stations (A, B, C) aligned with Story A, B, C + Alice narration
import React, { useState, useEffect } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import LevelTheStacks from './simulations/LevelTheStacks.jsx';
import MissingScoreLab from './simulations/MissingScoreLab.jsx';
import CombineAndAuditLab from './simulations/CombineAndAuditLab.jsx';
import { simulationStationNarration } from '../../utils/narration.js';
import { playClickSound } from '../../utils/audio.js';

const STATIONS = [
  {
    id: 0,
    letter: 'A',
    icon: '⚖️',
    name: 'Station A: Level the Stacks',
    sub: 'Fair sharing & Average = Total ÷ Count',
    Comp: LevelTheStacks,
  },
  {
    id: 1,
    letter: 'B',
    icon: '🎯',
    name: 'Station B: Missing Score Lab',
    sub: 'Reverse Total = Avg × Count & shift rules',
    Comp: MissingScoreLab,
  },
  {
    id: 2,
    letter: 'C',
    icon: '🤝',
    name: 'Station C: Combine & Audit Lab',
    sub: 'Merge unequal teams & spot the trap',
    Comp: CombineAndAuditLab,
  },
];

export default function SimulatePhase({
  onComplete,
  playNarration,
  stop,
  audioEnabled = true,
  simCompleted = [false, false, false],
  onCompleteStation,
}) {
  const [stationIdx, setStationIdx] = useState(0);

  const currentStation = STATIONS[stationIdx];
  const CurrentComp = currentStation.Comp;

  useEffect(() => {
    const segs = simulationStationNarration(stationIdx);
    if (segs.length) {
      playNarration?.(segs);
    }
    return () => stop?.();
  }, [stationIdx, playNarration, stop]);

  const handleStationFinished = () => {
    onCompleteStation?.(stationIdx);
    if (stationIdx < STATIONS.length - 1) {
      setStationIdx(stationIdx + 1);
    }
  };

  const handleSelectStation = (i) => {
    playClickSound();
    stop?.();
    setStationIdx(i);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-3 md:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      {/* Main Simulation Stations Card (Matches ref_g8 layout) */}
      <div className="w-full max-w-6xl h-full max-h-[calc(100dvh-var(--header-h,56px)-16px)] sim-card bg-[#160b36]/95 border-2 border-purple-400/40 rounded-3xl p-3 sm:p-4 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-hidden">
        {/* Cyan Accent Bar */}
        <div className="sim-accent w-20 h-1.5 bg-cyan-400 rounded-full mb-1.5 shadow-[0_0_16px_rgba(56,189,248,0.85)] shrink-0" />

        {/* Card Header Title */}
        <h2 className="sim-title font-display font-black text-xl sm:text-2xl md:text-3xl text-white flex items-center gap-2 mb-2 shrink-0">
          <span className="text-2xl sm:text-3xl">🧪</span>
          <span>Average Simulation Lab — 3 Investigation Stations</span>
        </h2>

        {/* 2-Column Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 w-full items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Left Column: Station Sidebar Tabs & Practice Phase CTA */}
          <div className="md:col-span-4 flex flex-col justify-between gap-2 shrink-0 overflow-y-auto">
            <div className="flex flex-col gap-2">
              {STATIONS.map((st, i) => {
                const isSelected = stationIdx === i;
                const isDone = simCompleted[i];

                return (
                  <button
                    key={st.id}
                    onClick={() => handleSelectStation(i)}
                    className={`p-2.5 sm:p-3 rounded-2xl border-2 flex items-center justify-between text-left transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'border-cyan-400 bg-[#1e2852] text-white shadow-[0_0_20px_rgba(56,189,248,0.35)] scale-[1.01]'
                        : isDone
                        ? 'border-emerald-400/40 bg-emerald-950/20 text-emerald-200 hover:border-emerald-400'
                        : 'border-purple-500/25 bg-[#13082b]/80 text-slate-300 hover:border-cyan-400/50'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-9 h-9 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center text-xl font-bold shrink-0 ${
                          isSelected ? 'bg-cyan-500/30 text-cyan-300' : 'bg-white/10 text-white'
                        }`}
                      >
                        {st.icon}
                      </div>
                      <div className="min-w-0">
                        <p className="font-display font-black text-sm sm:text-base leading-tight truncate">
                          {st.name}
                        </p>
                        <p className="text-xs sm:text-sm font-bold text-slate-300 mt-0.5 truncate">
                          {st.sub}
                        </p>
                      </div>
                    </div>
                    <span className="text-base sm:text-lg shrink-0 ml-1.5">
                      {isDone ? '✅' : '🔓'}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Left CTA Button (Always Unlocked & Accessible) */}
            <div className="flex flex-col gap-1 mt-auto pt-1">
              <button
                onClick={() => {
                  playClickSound();
                  onComplete?.();
                }}
                className="btn-gold font-display font-black text-sm sm:text-base py-2.5 px-5 shadow-[0_0_22px_rgba(250,204,21,0.65)] hover:scale-105 transition w-full flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Go to Play Phase!</span>
                <span>→</span>
              </button>
              <span className="text-xs text-emerald-300 font-extrabold text-center leading-tight">
                ✓ Play Phase Unlocked! Play all 10 Game Worlds
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Station Workspace */}
          <div className="sim-right md:col-span-8 bg-[#13092e]/95 border-2 border-purple-400/35 rounded-3xl p-3 sm:p-4 flex flex-col justify-between shadow-inner flex-1 min-h-0 overflow-hidden">
            <div className="flex flex-col flex-1 min-h-0 justify-between overflow-hidden">
              {/* Station Workspace Header */}
              <div className="sim-head flex items-center justify-between border-b border-white/15 pb-1.5 mb-2 shrink-0 gap-2">
                <h3 className="font-display font-black text-base sm:text-lg md:text-xl text-cyan-300 flex items-center gap-2 truncate">
                  <span className="text-xl sm:text-2xl">{currentStation.icon}</span>
                  <span className="truncate">{currentStation.name}</span>
                </h3>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      playClickSound();
                      const segs = simulationStationNarration(stationIdx);
                      if (segs.length) playNarration?.(segs);
                    }}
                    className="bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-amber-300 text-xs font-extrabold px-3 py-1 rounded-full cursor-pointer transition"
                    title="Replay Alice instructions"
                  >
                    🔊 Listen
                  </button>
                  <span className="font-display font-black text-xs text-slate-200 bg-white/10 px-3 py-1 rounded-full border border-white/15">
                    Station {stationIdx + 1} of 3
                  </span>
                </div>
              </div>

              {/* Interactive Station Component */}
              <div className="sim-body flex-1 min-h-0 flex flex-col overflow-hidden">
                <CurrentComp
                  key={stationIdx}
                  onComplete={handleStationFinished}
                  audioEnabled={audioEnabled}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
