// src/features/wonder/WonderPhase.jsx
// Matches ref_g8 WonderPhase.jsx layout with custom Games Day scoreboard illustration & Alice narration
import React, { useEffect, useMemo, useState } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import { WONDER_QUESTIONS, WONDER_REACTIONS } from './wonder.constants.js';
import { wonderHookNarration } from '../../utils/narration.js';
import { playClickSound } from '../../utils/audio.js';

export default function WonderPhase({ onComplete, playNarration, stop }) {
  const [qIdx, setQIdx] = useState(0);
  const [reaction, setReaction] = useState(null);
  const wonder = useMemo(() => WONDER_QUESTIONS[qIdx % WONDER_QUESTIONS.length], [qIdx]);

  useEffect(() => {
    playNarration?.(wonderHookNarration(wonder));
    return () => stop?.();
  }, [wonder, playNarration, stop]);

  const cycleQuestion = () => {
    playClickSound();
    setReaction(null);
    setQIdx((i) => (i + 1) % WONDER_QUESTIONS.length);
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      <div className="w-full max-w-3xl glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 border-2 border-purple-400/40 rounded-3xl shadow-2xl bg-[#160b38]/95 max-h-[calc(100dvh-var(--header-h,56px)-14px)] overflow-y-auto overflow-x-hidden justify-between gap-2">
        {/* Glowing Phase Band */}
        <div className="phase-band phase-band--wonder shrink-0" />

        <div className="flex items-center justify-center gap-2 flex-wrap shrink-0">
          <span className="text-xl sm:text-2xl">🔍</span>
          <span className="text-purple-300 font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase">
            Phase 1: Wonder & Curiosity
          </span>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              playNarration?.(wonderHookNarration(wonder));
            }}
            className="bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-amber-300 text-[11px] font-extrabold px-2.5 py-0.5 rounded-full cursor-pointer transition"
            title="Replay Alice narration"
          >
            🔊 Listen
          </button>
          <button
            type="button"
            onClick={cycleQuestion}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-slate-200 text-[11px] font-bold px-2.5 py-0.5 rounded-full cursor-pointer transition"
            title="Try another Wonder question"
          >
            🔄 Next Puzzle ({qIdx + 1}/{WONDER_QUESTIONS.length})
          </button>
        </div>

        <h2 className="font-display font-black text-lg sm:text-xl md:text-2xl text-purple-100 max-w-2xl shrink-0 leading-snug">
          {wonder.question}
        </h2>

        {/* Feature Visual Box with High-Quality Image */}
        <div className="w-full bg-[#1e143c]/90 border border-purple-400/30 rounded-2xl p-2.5 sm:p-3 flex flex-col items-center shadow-xl shrink-0 gap-2">
          <div className="w-full max-w-md h-32 sm:h-40 rounded-xl overflow-hidden border border-white/15 bg-black/30 shadow-lg">
            <img
              src="/assets/wonder/wonder_gamesday.jpg"
              alt="Team Blue (3 players, 60 total points) vs Team Red (5 players, 160 total points) on Tally's balance scale"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-mono font-black">
            <span className="bg-sky-950/80 border border-sky-400/40 text-sky-300 px-3 py-0.5 rounded-full">
              🔵 Team Blue: 3 Players · 60 pts
            </span>
            <span className="text-white/40">vs</span>
            <span className="bg-rose-950/80 border border-rose-400/40 text-rose-300 px-3 py-0.5 rounded-full">
              🔴 Team Red: 5 Players · 160 pts
            </span>
          </div>

          <p className="text-amber-200 text-xs sm:text-sm max-w-xl leading-relaxed font-bold">
            {wonder.emoji} {wonder.subtext}
          </p>
        </div>

        {/* Reaction Pills */}
        <div className="grid grid-cols-3 gap-2 w-full max-w-xl shrink-0">
          {WONDER_REACTIONS.map((r) => (
            <button
              key={r.id}
              type="button"
              onClick={() => {
                playClickSound();
                setReaction(r.id);
              }}
              className={`py-1.5 px-2 rounded-xl border-2 font-display font-bold text-xs flex items-center justify-center gap-1.5 transition cursor-pointer ${
                reaction === r.id
                  ? 'border-amber-400 bg-amber-400/20 text-amber-200 shadow-md'
                  : 'border-white/15 bg-white/5 text-slate-200 hover:border-amber-400/40'
              }`}
            >
              <span>{r.icon}</span>
              <span className="truncate">{r.label}</span>
            </button>
          ))}
        </div>

        {/* Mascot Thinking Bubble */}
        <div className="flex items-center gap-2.5 bg-[#14082c]/90 border border-purple-500/40 rounded-2xl px-3.5 py-1.5 shrink-0 max-w-xl shadow-md">
          <div className="w-8 h-8 rounded-xl bg-purple-500/30 text-purple-200 flex items-center justify-center font-bold text-base shrink-0">
            🦉
          </div>
          <p className="text-slate-100 text-xs sm:text-sm font-bold text-left leading-snug">
            "Let's level the playing field! Find each player's fair share by dividing Total by Count."
          </p>
        </div>

        <button
          onClick={() => {
            playClickSound();
            onComplete();
          }}
          className="btn-gold text-xs sm:text-sm md:text-base font-black px-8 py-2 rounded-full flex items-center gap-2 cursor-pointer shadow-lg hover:scale-105 transition shrink-0"
        >
          <span>Discover the 3-Part Story (A, B, C)</span>
          <span>→</span>
        </button>
      </div>
    </div>
  );
}
