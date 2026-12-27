// src/features/reflect/ReflectPhase.jsx
// Exact ref_g8 ReflectPhase.jsx + CelebrationScreen adapted for Grade 6 AverageQuest + fixed ProgressRing + Alice narration
import React, { useState, useMemo, useEffect } from 'react';
import FloatingSymbols from '../../components/FloatingSymbols.jsx';
import ProgressRing from '../../components/ProgressRing.jsx';
import { WORLDS } from '../../config/worlds.config.js';
import { sounds, playClickSound } from '../../utils/audio.js';
import { reflectNarration, celebrationNarration } from '../../utils/narration.js';

const TAKEAWAYS = [
  { icon: '⚖️', text: 'Average = Total ÷ Number of Items (sharing blocks equally into equal heights).' },
  { icon: '🔢', text: 'Total = Average × Number of Items (reversing the formula to find the whole).' },
  { icon: '❓', text: 'Missing Value = Required Total − Sum of Known Values.' },
  { icon: '⚠️', text: 'Never average the averages when group sizes differ — always sum totals first!' },
  { icon: '🔍', text: 'Sanity Check: An average must always lie between the smallest and largest values.' },
];

export default function ReflectPhase({
  xp = 0,
  stars = 0,
  bestStreak = 0,
  worldResults = Array(10).fill(null),
  playNarration,
  stop,
  onComplete,
  onHome,
  onRestart,
}) {
  const [recapIdx, setRecapIdx] = useState(0);
  const [recapAnswers, setRecapAnswers] = useState({});
  const [recapCompleted, setRecapCompleted] = useState(false);
  const [reflectionText, setReflectionText] = useState('');
  const [recapFeedback, setRecapFeedback] = useState(null);

  useEffect(() => {
    playNarration?.(reflectNarration());
    return () => stop?.();
  }, [playNarration, stop]);

  const questions = useMemo(
    () => [
      {
        id: 'recap-1',
        prompt:
          'Class 6A (20 pupils) has an average score of 70. Class 6B (30 pupils) has an average score of 80. Why is the combined average NOT simply 75?',
        options: [
          { text: 'Because Class 6B has more pupils (30 vs 20) and pulls the combined average closer to 80', correct: true },
          { text: 'Because averages can never be calculated for two groups', correct: false },
          { text: 'Because 70 and 80 are both multiples of 10', correct: false },
          { text: 'Because Class 6A scored higher than Class 6B', correct: false },
        ],
        explanation:
          'Total 6A = 20 × 70 = 1,400 and Total 6B = 30 × 80 = 2,400. Grand Total = 3,800 ÷ 50 = 76 points!',
      },
      {
        id: 'recap-2',
        prompt:
          "A squad of 4 players needs an average score of 25 points. What must their total score be before finding a missing player's score?",
        options: [
          { text: '100 points (25 × 4)', correct: true },
          { text: '29 points (25 + 4)', correct: false },
          { text: '21 points (25 − 4)', correct: false },
          { text: '6.25 points (25 ÷ 4)', correct: false },
        ],
        explanation: 'Always reverse the formula first: Total = Average × Number of Items = 25 × 4 = 100 points.',
      },
      {
        id: 'recap-3',
        prompt:
          'Dev calculates the average of four test scores: 65, 72, 80, and 85, and gets 88. Without calculating, how do you know 88 must be wrong?',
        options: [
          { text: 'An average can never be greater than the highest score (85)', correct: true },
          { text: 'An average must always end in zero', correct: false },
          { text: 'An average must be less than 50', correct: false },
          { text: 'An average can only be an odd number', correct: false },
        ],
        explanation: 'An average always falls between the smallest value (65) and the largest value (85).',
      },
    ],
    []
  );

  const currentQ = questions[recapIdx];
  const minLength = 10;
  const charCount = reflectionText.trim().length;

  const handleSelectOption = (opt) => {
    if (recapFeedback) return;
    playClickSound();
    setRecapAnswers((prev) => ({ ...prev, [currentQ.id]: opt }));
    if (opt.correct) {
      sounds.correct();
      setRecapFeedback({ status: 'correct', text: currentQ.explanation });
    } else {
      sounds.wrong();
      setRecapFeedback({ status: 'wrong', text: `Review the rule: ${currentQ.explanation}` });
    }
  };

  const handleNextRecap = () => {
    playClickSound();
    setRecapFeedback(null);
    if (recapIdx < questions.length - 1) {
      setRecapIdx((i) => i + 1);
    } else {
      setRecapCompleted(true);
    }
  };

  const correctCount = Object.values(recapAnswers).filter((o) => o?.correct).length;
  const pct = Math.round((correctCount / questions.length) * 100);

  return (
    <div className="flex-1 min-h-0 flex flex-col items-center justify-center p-3 sm:p-5 relative overflow-hidden select-none z-10 w-full h-full">
      <FloatingSymbols />

      <div className="w-full max-w-4xl max-h-[calc(100dvh-var(--header-h,56px)-16px)] reflect-card bg-[#160b38]/95 border-2 border-purple-400/40 rounded-3xl p-4 sm:p-6 shadow-2xl backdrop-blur-md flex flex-col items-center fade-in-up z-20 my-auto overflow-y-auto">
        <div className="phase-band phase-band--reflect shrink-0" />

        <div className="flex items-center gap-2 mb-3 shrink-0">
          <span className="text-2xl sm:text-3xl">🏆</span>
          <h2 className="font-display font-black text-xl sm:text-2xl md:text-3xl text-white">
            Data Squad Debrief & Scorecard
          </h2>
          <button
            type="button"
            onClick={() => {
              playClickSound();
              playNarration?.(reflectNarration());
            }}
            className="bg-purple-900/70 hover:bg-purple-800 border border-purple-400/40 text-amber-300 text-xs font-extrabold px-2.5 py-0.5 rounded-full cursor-pointer transition"
          >
            🔊 Listen
          </button>
        </div>

        {/* PART 1: 3-QUESTION DEBRIEF QUIZ */}
        {!recapCompleted && currentQ && (
          <div className="w-full bg-[#1e1044]/95 border-2 border-purple-400/40 rounded-2xl p-4 sm:p-5 flex flex-col items-center gap-3.5 shrink-0">
            <div className="w-full flex items-center justify-between flex-wrap gap-2">
              <span className="text-xs sm:text-sm font-bold text-amber-300 uppercase tracking-wider">
                📝 Conceptual Debrief Quiz (Question {recapIdx + 1} of {questions.length})
              </span>
              <span className="text-xs text-slate-300 font-bold">
                Grade 6 Multi-Step Averages
              </span>
            </div>

            <p className="font-display font-black text-base sm:text-lg text-white text-center leading-snug">
              {currentQ.prompt}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full">
              {currentQ.options.map((opt, oi) => {
                const isSelected = recapAnswers[currentQ.id]?.text === opt.text;
                const showRes = recapFeedback !== null;
                let cls = 'border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400';
                if (showRes) {
                  if (opt.correct) cls = 'border-emerald-400 bg-emerald-950/80 text-white';
                  else if (isSelected) cls = 'border-rose-400 bg-rose-950/80 text-white';
                }

                return (
                  <button
                    key={oi}
                    onClick={() => handleSelectOption(opt)}
                    disabled={showRes}
                    className={`p-3 rounded-xl border-2 font-display text-xs sm:text-sm text-left transition cursor-pointer flex items-center justify-between disabled:cursor-default ${cls}`}
                  >
                    <span className="flex-1 font-bold">{opt.text}</span>
                    <span className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center text-xs font-mono ml-2 shrink-0">
                      {String.fromCharCode(65 + oi)}
                    </span>
                  </button>
                );
              })}
            </div>

            {recapFeedback && (
              <div className="w-full flex flex-col sm:flex-row items-center justify-between mt-1 gap-2">
                <span
                  className={`text-xs sm:text-sm font-extrabold text-left ${
                    recapFeedback.status === 'correct' ? 'text-emerald-300' : 'text-rose-300'
                  }`}
                >
                  {recapFeedback.text}
                </span>
                <button
                  onClick={handleNextRecap}
                  className="btn-gold text-xs sm:text-sm font-black py-2 px-6 rounded-full shrink-0 cursor-pointer shadow-lg hover:scale-105 transition"
                >
                  {recapIdx < questions.length - 1 ? 'Next Question →' : 'View Final Scorecard ✓'}
                </button>
              </div>
            )}
          </div>
        )}

        {/* PART 2: SCORECARD & REFLECTION */}
        {recapCompleted && (
          <div className="w-full flex flex-col items-center gap-3 fade-in-up">
            {/* Top Scorecard Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 w-full">
              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-lg">
                <ProgressRing value={pct} size={74} strokeWidth={7} label="Quiz" />
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-lg">
                <span className="text-xl mb-0.5">✨</span>
                <span className="font-display font-black text-2xl text-amber-400">{xp}</span>
                <span className="text-xs font-black text-slate-200">Total XP</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-lg">
                <span className="text-xl mb-0.5">⭐</span>
                <span className="font-display font-black text-2xl text-amber-400">{stars} / 30</span>
                <span className="text-xs font-black text-slate-200">Stars</span>
              </div>

              <div className="bg-[#1a0e42]/95 border-2 border-purple-400/35 rounded-2xl p-2.5 flex flex-col items-center justify-center text-center shadow-lg">
                <span className="text-xl mb-0.5">🔥</span>
                <span className="font-display font-black text-2xl text-amber-400">{bestStreak}</span>
                <span className="text-xs font-black text-slate-200">Best Streak</span>
              </div>
            </div>

            {/* 10 World Results Strip */}
            <div className="w-full flex flex-col items-center">
              <span className="text-[11px] font-black text-amber-400 tracking-wider uppercase mb-1">
                10 WORLD RESULTS
              </span>
              <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 w-full">
                {WORLDS.map((w, idx) => {
                  const res = worldResults[idx];
                  return (
                    <div
                      key={w.id}
                      className="bg-[#1a0e42]/80 border border-purple-400/30 rounded-xl p-1 flex flex-col items-center justify-center text-center min-h-[42px]"
                    >
                      <span className="text-[10px] font-black text-slate-300">W{idx + 1}</span>
                      <span className="text-xs font-black text-amber-400">
                        {res != null && res > 0 ? `${res}★` : '—'}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Key Takeaways */}
            <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-3 text-left">
              <span className="text-xs font-black text-amber-300 block mb-1.5">
                🔑 Key Data Squad Rules to Remember:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px] sm:text-xs text-slate-200">
                {TAKEAWAYS.map((t, idx) => (
                  <div key={idx} className="flex items-start gap-1.5">
                    <span className="shrink-0">{t.icon}</span>
                    <span>{t.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Reflection Prompt to Tally */}
            <div className="w-full flex items-start gap-3">
              <div className="w-11 h-11 rounded-full bg-[#1e0e4a] border-2 border-amber-400 flex items-center justify-center text-2xl shadow-lg shrink-0 mt-1">
                🦉
              </div>

              <div className="flex-1 flex flex-col text-left">
                <h3 className="font-display font-black text-xs sm:text-sm text-white mb-1">
                  Tell Tally: Why can't we just average Class 6A's 70 and Class 6B's 80 when they have different pupil counts?
                </h3>

                <div className="w-full bg-[#0e0626] border-2 border-purple-400/40 rounded-2xl p-2.5 flex flex-col shadow-inner">
                  <textarea
                    rows="2"
                    value={reflectionText}
                    onChange={(e) => setReflectionText(e.target.value)}
                    placeholder="Dear Tally, because Class 6B has more pupils, we must find both totals first..."
                    className="w-full bg-transparent text-xs sm:text-sm font-bold text-white placeholder-slate-400 outline-none resize-none font-sans"
                  />
                  <div className="text-[11px] font-black text-slate-300 text-right">
                    {charCount} / {minLength} min characters
                  </div>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <button
                onClick={() => {
                  playClickSound();
                  onRestart?.();
                }}
                className="btn-secondary text-xs sm:text-sm py-2 px-5 rounded-full cursor-pointer"
              >
                🔄 Play Again
              </button>
              <button
                disabled={charCount < minLength}
                onClick={() => {
                  playClickSound();
                  playNarration?.(celebrationNarration());
                  if (onComplete) onComplete();
                  else onHome?.();
                }}
                className="btn-gold font-display font-black text-sm sm:text-base px-8 py-2.5 rounded-full shadow-[0_0_25px_rgba(250,204,21,0.65)] hover:scale-105 transition cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Complete AverageQuest! 🎖️
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function CelebrationScreen({ xp = 0, stars = 0, bestStreak = 0, onRestart, onHome }) {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center p-4 relative overflow-hidden select-none z-20">
      <FloatingSymbols />

      <div className="w-full max-w-md glass-card flex flex-col items-center text-center fade-in-up z-30 my-auto py-6 px-6 border-2 border-amber-400/50 rounded-3xl bg-[#160a36]/95 shadow-2xl">
        <span className="text-6xl mb-2 animate-bounce">🏆🦉</span>

        <div className="bg-[#1c0d38] border border-amber-400/40 text-amber-300 text-xs font-bold px-4 py-1 rounded-full mb-2">
          Grade 6 Math: Multi-Step Averages Mastered!
        </div>

        <h1 className="font-display font-black text-2xl sm:text-3xl text-white mb-2">
          AverageQuest Champion!
        </h1>

        <p className="text-slate-300 text-xs sm:text-sm mb-4 leading-relaxed font-extrabold">
          Congratulations! You mastered fair sharing, reversing totals, finding missing values, and combining different-sized groups!
        </p>

        <div className="grid grid-cols-3 gap-2.5 w-full mb-5">
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2 text-center">
            <span className="text-[10px] text-slate-400 font-bold block">TOTAL XP</span>
            <span className="font-display font-black text-xl text-amber-300">{xp}</span>
          </div>
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2 text-center">
            <span className="text-[10px] text-slate-400 font-bold block">STARS</span>
            <span className="font-display font-black text-xl text-amber-300">{stars} / 30</span>
          </div>
          <div className="bg-[#1e1342] border border-purple-400/30 rounded-2xl p-2 text-center">
            <span className="text-[10px] text-slate-400 font-bold block">STREAK</span>
            <span className="font-display font-black text-xl text-amber-300">{bestStreak}</span>
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => {
              playClickSound();
              onHome?.();
            }}
            className="btn-secondary font-display font-black text-sm py-2.5 px-5 rounded-full cursor-pointer"
          >
            🏠 Home
          </button>
          <button
            onClick={() => {
              playClickSound();
              onRestart?.();
            }}
            className="btn-gold font-display font-black text-sm py-2.5 px-6 rounded-full shadow-xl hover:scale-105 transition cursor-pointer"
          >
            Play Again 🚀
          </button>
        </div>
      </div>
    </div>
  );
}
