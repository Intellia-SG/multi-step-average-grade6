// src/features/practice/PracticePhase.jsx
// Upgraded to match ref_g8 PlayPhase.jsx clean glass-card UI + 10-world map + Badges Modal + Alice narration
import React, { useState, useCallback } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import GuidedPractice from './GuidedPractice.jsx';
import IndependentPractice from './IndependentPractice.jsx';
import TimedChallenge from './TimedChallenge.jsx';
import BossBattle from './BossBattle.jsx';
import { WORLDS, PRACTICE_MODES, BADGES, XP_REWARDS } from '../../config/worlds.config.js';
import { generateModeQuestions } from '../../core/questions/questionFactory.js';
import { calcStars } from '../../core/questions/questionBank.js';
import { playClickSound } from '../../utils/audio.js';
import { worldCompleteNarration } from '../../utils/narration.js';

function StarRow({ stars }) {
  return (
    <div className="flex items-center justify-center gap-0.5 text-sm">
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'text-amber-400' : 'text-white/15'}>★</span>
      ))}
    </div>
  );
}

function BadgesModal({ unlockedBadges = [], onClose }) {
  const unlockedSet = new Set(unlockedBadges);
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md fade-in-up">
      <div className="w-full max-w-2xl bg-[#160b38]/95 border-2 border-purple-400/50 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col max-h-[85vh] overflow-hidden">
        <div className="flex items-center justify-between border-b border-white/15 pb-3 mb-3 shrink-0">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🎖️</span>
            <div className="text-left">
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-white">Data Squad Badges</h2>
              <p className="text-xs text-slate-300 font-bold">
                {unlockedSet.size} of {BADGES.length} Badges Unlocked
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold flex items-center justify-center transition cursor-pointer"
          >
            ✕
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto flex-1 p-1">
          {BADGES.map((b) => {
            const isUnlocked = unlockedSet.has(b.id);
            return (
              <div
                key={b.id}
                className={`p-3 rounded-2xl border-2 flex items-center gap-3 transition-all ${
                  isUnlocked
                    ? 'border-amber-400/60 bg-[#25154c]/90 text-white shadow-md'
                    : 'border-white/10 bg-[#100726]/50 text-slate-400 opacity-60'
                }`}
              >
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                    isUnlocked ? 'bg-amber-400/20 border border-amber-400/40' : 'bg-white/5 border border-white/10'
                  }`}
                >
                  {isUnlocked ? b.icon : '🔒'}
                </div>
                <div className="text-left flex-1 min-w-0">
                  <h4 className="font-display font-extrabold text-xs sm:text-sm leading-tight truncate">{b.name}</h4>
                  <p className="text-[11px] text-slate-300 mt-0.5">{b.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

const MODE_META = {
  guided:      { questionCount: 5 },
  independent: { questionCount: 10 },
  timed:       { questionCount: 8 },
  boss:        { questionCount: 5 },
};

export default function PracticePhase({
  onComplete,
  playNarration,
  xp = 0,
  streak = 0,
  badges = [],
  worldResults = Array(10).fill(null),
  onUpdateScore,
}) {
  const [selectedModeId, setSelectedModeId] = useState('guided');
  const [screen, setScreen] = useState('worlds'); // 'worlds' | 'playing' | 'worldComplete'
  const [selectedWorld, setSelectedWorld] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [lastResult, setLastResult] = useState(null);
  const [showBadges, setShowBadges] = useState(false);

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);

  const startWorld = (world, modeId = selectedModeId) => {
    playClickSound();
    const count = MODE_META[modeId]?.questionCount || 5;
    setSelectedWorld(world);
    setQuestions(generateModeQuestions(world.id, count, { excludeHard: modeId === 'guided' }));
    setScreen('playing');
  };

  const handleGameComplete = useCallback(
    (result) => {
      const stars = calcStars(result.correct, result.total);
      setLastResult({ ...result, stars });
      onUpdateScore?.({
        worldIdx: selectedWorld.id,
        stars,
        bossWon: Boolean(result.boss && !result.lost),
        xpDelta: result.boss && !result.lost ? XP_REWARDS.BOSS_WIN : 0,
      });
      if (stars >= 2) {
        playNarration?.(worldCompleteNarration(selectedWorld.name, stars));
      }
      setScreen('worldComplete');
    },
    [selectedWorld, onUpdateScore, playNarration]
  );

  const renderGame = () => {
    const props = {
      questions,
      worldAccent: selectedWorld?.accent,
      onComplete: handleGameComplete,
      onAnswerRecord: onUpdateScore,
      playNarration,
    };
    switch (selectedModeId) {
      case 'guided':      return <GuidedPractice {...props} />;
      case 'independent': return <IndependentPractice {...props} />;
      case 'timed':       return <TimedChallenge {...props} />;
      case 'boss':        return <BossBattle {...props} world={selectedWorld} />;
      default: return null;
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-2 sm:p-4 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      <div className="w-full max-w-6xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] h-full glass-card flex flex-col items-center text-center fade-in-up z-20 my-auto py-3 sm:py-4 px-4 sm:px-6 overflow-hidden bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl shadow-2xl backdrop-blur-md">
        {/* Accent Band */}
        <div className="phase-band phase-band--play shrink-0" />

        {/* VIEW 1: WORLD MAP + MODE TABS */}
        {screen === 'worlds' && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            {/* Header & Stats */}
            <div className="w-full flex flex-wrap items-center justify-between gap-2 mb-2.5 shrink-0">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl sm:text-3xl">🎮</span>
              <div className="text-left">
                <h2 className="font-display font-black text-lg sm:text-2xl text-emerald-200 leading-tight">
                  Play Data Squad Worlds
                </h2>
                <span className="text-xs sm:text-sm font-extrabold text-emerald-300">
                  10 Real-World Average Missions · Pick a mode below then choose a world
                </span>
              </div>
            </div>

              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={() => {
                    playClickSound();
                    setShowBadges(true);
                  }}
                  className="bg-[#14082c]/90 border border-purple-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 shadow-md cursor-pointer hover:border-amber-400 transition text-xs font-black"
                >
                  <span>🎖️</span>
                  <span>{badges.length} Badges</span>
                </button>

                <div className="bg-[#14082c]/90 border border-emerald-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 text-xs font-black">
                  <span className="text-amber-400">⭐</span>
                  <span>{totalStars} / 30</span>
                </div>

                <div className="bg-[#14082c]/90 border border-amber-400/40 rounded-full px-3 py-1 flex items-center gap-1.5 text-xs font-black text-amber-300">
                  <span>✨</span>
                  <span>{xp} XP</span>
                </div>

                <button
                  onClick={() => {
                    playClickSound();
                    onComplete?.();
                  }}
                  className="btn-gold text-xs font-black px-4 py-1.5 rounded-full shadow-md cursor-pointer"
                >
                  Go to Reflect 📝
                </button>
              </div>
            </div>

            {/* Mode Selector Tabs */}
            <div className="w-full max-w-3xl bg-[#120726]/80 border border-white/10 rounded-2xl p-1.5 mb-3 grid grid-cols-2 sm:grid-cols-4 gap-1.5 shrink-0">
              {PRACTICE_MODES.map((m) => {
                const isActive = selectedModeId === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      playClickSound();
                      setSelectedModeId(m.id);
                    }}
                    className={`py-1.5 px-2.5 rounded-xl font-display font-bold text-xs sm:text-sm flex items-center justify-center gap-1.5 transition cursor-pointer ${
                      isActive
                        ? 'bg-emerald-500 text-slate-950 shadow-md font-black'
                        : 'text-slate-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span>{m.icon}</span>
                    <span className="truncate">{m.name}</span>
                  </button>
                );
              })}
            </div>

            {/* 10 Worlds Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 sm:gap-3 w-full flex-1 min-h-0 overflow-y-auto p-1">
              {WORLDS.map((w, idx) => {
                const stars = worldResults[idx] || 0;
                const hasPlayed = worldResults[idx] != null;

                return (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => startWorld(w, selectedModeId)}
                    style={{ borderColor: `${w.accent}80` }}
                    className="p-2.5 sm:p-3 rounded-2xl border-2 bg-[#14082c]/95 hover:scale-[1.03] cursor-pointer shadow-xl flex flex-col items-center justify-between text-center transition-all duration-200 min-h-[120px]"
                  >
                    <div className="w-full flex items-center justify-between text-[10px] font-bold text-slate-300">
                      <span className="bg-white/10 px-2 py-0.5 rounded-md font-mono">W{idx + 1}</span>
                      <span style={{ color: w.accent }} className="font-extrabold">
                        {hasPlayed ? `${stars}★` : 'OPEN'}
                      </span>
                    </div>

                    <span className="text-3xl my-1 drop-shadow-md">{w.emoji}</span>

                    <div className="w-full">
                      <span className="font-display font-extrabold text-white text-xs sm:text-sm leading-tight line-clamp-1 block">
                        {w.name}
                      </span>
                      <span className="text-[10px] text-slate-300 block line-clamp-1 mt-0.5">
                        {w.boss.name}
                      </span>
                    </div>

                    <div className="mt-1">
                      {hasPlayed ? (
                        <StarRow stars={stars} />
                      ) : (
                        <span className="text-emerald-400 text-[11px] font-bold">Play →</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* VIEW 2: ACTIVE QUESTION SESSION */}
        {screen === 'playing' && selectedWorld && (
          <div className="w-full flex flex-col items-center flex-1 min-h-0 overflow-hidden">
            {/* Top Session Bar */}
            <div className="w-full max-w-4xl flex items-center justify-between border-b border-white/10 pb-2 mb-2 shrink-0 gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <button
                  onClick={() => {
                    playClickSound();
                    setScreen('worlds');
                  }}
                  className="bg-white/10 hover:bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full transition cursor-pointer shrink-0"
                >
                  ← Worlds
                </button>
                <span className="font-display font-black text-sm sm:text-base text-white truncate">
                  {selectedWorld.emoji} {selectedWorld.name}
                </span>
                <span className="text-xs font-bold text-slate-400 hidden sm:inline shrink-0">
                  ({PRACTICE_MODES.find((m) => m.id === selectedModeId)?.name})
                </span>
              </div>

              <div className="flex items-center gap-2 text-xs font-black shrink-0">
                <span className="bg-[#14082c]/90 border border-amber-400/40 px-2.5 py-0.5 rounded-full text-amber-300">
                  🔥 {streak}
                </span>
                <span className="bg-[#14082c]/90 border border-purple-400/40 px-2.5 py-0.5 rounded-full text-purple-200">
                  ✨ {xp} XP
                </span>
              </div>
            </div>

            {renderGame()}
          </div>
        )}

        {/* VIEW 3: WORLD COMPLETE */}
        {screen === 'worldComplete' && lastResult && selectedWorld && (
          <div className="w-full max-w-md bg-[#1a0d3d]/95 border-2 border-amber-400/50 rounded-3xl p-6 text-center my-auto flex flex-col items-center gap-3 fade-in-up">
            <div className="text-5xl">{selectedWorld.emoji}</div>
            <h2 className="font-display font-black text-2xl text-amber-300">
              {selectedWorld.name} Complete!
            </h2>
            <StarRow stars={lastResult.stars} />
            <p className="text-sm sm:text-base font-bold text-slate-200">
              {lastResult.correct} / {lastResult.total} correct · +{lastResult.xp} XP
            </p>
            {lastResult.boss && !lastResult.lost && (
              <div className="bg-emerald-500/20 border border-emerald-400/50 rounded-full px-4 py-1 text-emerald-300 font-black text-xs">
                👑 Boss Defeated! +{XP_REWARDS.BOSS_WIN} Bonus XP
              </div>
            )}
            <div className="flex flex-wrap gap-2 justify-center mt-2">
              <button
                onClick={() => startWorld(selectedWorld, selectedModeId)}
                className="btn-secondary text-xs sm:text-sm py-2 px-4 rounded-full cursor-pointer"
              >
                🔄 Play Again
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  setScreen('worlds');
                }}
                className="btn-secondary text-xs sm:text-sm py-2 px-4 rounded-full cursor-pointer"
              >
                🌍 All Worlds
              </button>
              <button
                onClick={() => {
                  playClickSound();
                  onComplete?.();
                }}
                className="btn-gold text-xs sm:text-sm py-2 px-5 rounded-full cursor-pointer"
              >
                Reflect 📝
              </button>
            </div>
          </div>
        )}
      </div>

      {showBadges && <BadgesModal unlockedBadges={badges} onClose={() => setShowBadges(false)} />}
    </div>
  );
}
