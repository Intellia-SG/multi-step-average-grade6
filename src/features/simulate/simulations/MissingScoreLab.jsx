// src/features/simulate/simulations/MissingScoreLab.jsx
// Station B (Aligned with Story Part B): Reversing the Formula (Total = Average × Count) & Missing Value
import React, { useState } from 'react';
import { playClickSound, playCorrectChime, narrate } from '../../../utils/audio.js';
import { simStationBCompleteNarration, simBalancedNarration } from '../../../utils/narration.js';

const SCENARIOS = {
  bakesale: {
    id: 'bakesale',
    label: '🧁 4-Day Bake Sale',
    unit: 'cookies',
    targetAvg: 25,
    knownLabels: ['Mon Jar', 'Tue Jar', 'Wed Jar'],
    knownValues: [22, 28, 19], // sum = 69, target total = 100, missing = 31
    mysteryLabel: 'Thu Jar (?)',
    initialGuess: 18,
    minVal: 10,
    maxVal: 45,
    followUp: {
      prompt: 'Step 2: On Friday (Day 5), Mei sells 35 cookies — MORE than the 25-cookie average! What happens to the 5-day average?',
      correctText: 'It increases to 27 cookies/day because (100 + 35) ÷ 5 = 27',
      wrongText: 'It stays at 25 cookies/day because the first 4 days already averaged 25',
    },
  },
  relay: {
    id: 'relay',
    label: '🏃 4-Player Relay Target',
    unit: 'pts',
    targetAvg: 24,
    knownLabels: ['Maya', 'Lucas', 'Priya'],
    knownValues: [20, 26, 18], // sum = 64, target total = 96, missing = 32
    mysteryLabel: 'Dev (?)',
    initialGuess: 20,
    minVal: 10,
    maxVal: 45,
    followUp: {
      prompt: 'Step 2: A 5th teammate joins and scores 14 pts — LESS than the 24-pt average! What happens to the squad average?',
      correctText: 'It decreases to 22 pts because (96 + 14) ÷ 5 = 22',
      wrongText: 'It increases because adding another player always increases the average',
    },
  },
};

export default function MissingScoreLab({ onComplete, audioEnabled = true }) {
  const [scenarioId, setScenarioId] = useState('bakesale');
  const scenario = SCENARIOS[scenarioId];

  const [mysteryVal, setMysteryVal] = useState(scenario.initialGuess);
  const [targetHit, setTargetHit] = useState(false);
  const [followUpChoice, setFollowUpChoice] = useState(null);
  const [isCompleted, setIsCompleted] = useState(false);

  const count = scenario.knownValues.length + 1; // 4
  const knownSum = scenario.knownValues.reduce((a, b) => a + b, 0);
  const requiredTotal = scenario.targetAvg * count;
  const neededMissing = requiredTotal - knownSum;

  const currentTotal = knownSum + mysteryVal;
  const currentAvg = Math.round((currentTotal / count) * 10) / 10;
  const isExact = mysteryVal === neededMissing;

  const switchScenario = (id) => {
    playClickSound();
    setScenarioId(id);
    setMysteryVal(SCENARIOS[id].initialGuess);
    setTargetHit(false);
    setFollowUpChoice(null);
    setIsCompleted(false);
  };

  const updateMystery = (val) => {
    const clamped = Math.max(scenario.minVal, Math.min(scenario.maxVal, val));
    setMysteryVal(clamped);
    if (clamped === neededMissing && !targetHit) {
      playCorrectChime();
      setTargetHit(true);
      if (audioEnabled) {
        narrate(simBalancedNarration(), true);
      }
    }
  };

  const handleFollowUp = (isCorrect) => {
    playClickSound();
    setFollowUpChoice(isCorrect);
    if (isCorrect) {
      playCorrectChime();
      setIsCompleted(true);
      if (audioEnabled) {
        narrate(simStationBCompleteNarration(), true);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col justify-between gap-2 text-white select-none overflow-y-auto pr-1">
      {/* 1. Real-World Scene Banner + Scenario Switcher */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md flex flex-col sm:flex-row items-center gap-3 shrink-0">
        <div className="w-full sm:w-40 h-24 rounded-xl overflow-hidden border border-white/20 shrink-0 bg-black/30">
          <img
            src="/assets/sim/station_b_bakesale.jpg"
            alt="Four school bake sale cookie jars with the fourth glowing with a question mark"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex-1 min-w-0 flex flex-col gap-1.5 w-full">
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="font-display font-black text-sm sm:text-base md:text-lg text-cyan-300">
              Missing Value & Target Average Lab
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
            To hit an average of <strong>{scenario.targetAvg} {scenario.unit}</strong> across <strong>{count} items</strong>, first compute <strong>Required Total = {scenario.targetAvg} × {count} = {requiredTotal}</strong>. Then adjust the 4th mystery value!
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm font-mono font-black">
            <span className="bg-amber-400/15 border border-amber-400/40 text-amber-300 px-3 py-0.5 rounded-full">
              Target Total: {requiredTotal} {scenario.unit}
            </span>
            <span className="bg-sky-400/15 border border-sky-400/40 text-sky-300 px-3 py-0.5 rounded-full">
              Known Sum (3 items): {knownSum} {scenario.unit}
            </span>
            <span className={`px-3 py-0.5 rounded-full border ${
              isExact
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                : 'bg-purple-500/20 border-purple-400/40 text-purple-200'
            }`}>
              Live Avg: {currentAvg} {scenario.unit}
            </span>
          </div>
        </div>
      </div>

      {/* 2. 4 Items Row + Interactive Mystery Control */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md flex flex-col gap-2 shrink-0">
        {/* 4 Item Cards */}
        <div className="grid grid-cols-4 gap-2">
          {scenario.knownValues.map((val, i) => (
            <div
              key={scenario.knownLabels[i]}
              className="bg-[#0b041c] border border-sky-400/35 rounded-xl p-2 flex flex-col items-center text-center"
            >
              <span className="text-xs sm:text-sm text-slate-300 font-bold">{scenario.knownLabels[i]}</span>
              <span className="font-display font-black text-xl sm:text-2xl text-sky-300">{val}</span>
              <span className="text-[11px] sm:text-xs text-slate-400">{scenario.unit} (fixed)</span>
            </div>
          ))}

          {/* 4th Mystery Item */}
          <div
            className={`rounded-xl p-2 flex flex-col items-center text-center border-2 transition ${
              isExact
                ? 'bg-emerald-950/70 border-emerald-400 shadow-[0_0_14px_rgba(74,222,128,0.35)]'
                : 'bg-amber-950/40 border-amber-400'
            }`}
          >
            <span className="text-xs sm:text-sm text-amber-300 font-black">{scenario.mysteryLabel}</span>
            <span className={`font-display font-black text-xl sm:text-2xl ${isExact ? 'text-emerald-300' : 'text-amber-300'}`}>
              {mysteryVal}
            </span>
            <span className="text-[11px] sm:text-xs text-slate-200 font-bold">
              {isExact ? '✓ Exact Match!' : 'Adjust below'}
            </span>
          </div>
        </div>

        {/* Slider & Steppers */}
        <div className="bg-[#0b041c] border border-white/15 rounded-xl p-2.5 flex flex-col gap-1.5">
          <div className="flex items-center justify-between text-xs sm:text-sm font-bold flex-wrap gap-1">
            <span className="text-slate-200">
              Live Total: <strong className="text-amber-300">{knownSum} + {mysteryVal} = {currentTotal}</strong>
            </span>
            <span className={`font-mono font-black ${isExact ? 'text-emerald-400' : 'text-cyan-300'}`}>
              {currentTotal} ÷ {count} = {currentAvg} {scenario.unit} {isExact ? '🎯 TARGET HIT!' : `(Target: ${scenario.targetAvg})`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              className="stepper-btn text-xs"
              onClick={() => { playClickSound(); updateMystery(mysteryVal - 5); }}
              disabled={mysteryVal <= scenario.minVal}
              title="Decrease by 5"
            >
              -5
            </button>
            <button
              className="stepper-btn"
              onClick={() => { playClickSound(); updateMystery(mysteryVal - 1); }}
              disabled={mysteryVal <= scenario.minVal}
              title="Decrease by 1"
            >
              -
            </button>
            <input
              type="range"
              min={scenario.minVal}
              max={scenario.maxVal}
              value={mysteryVal}
              onChange={(e) => updateMystery(parseInt(e.target.value, 10))}
              className="flex-1 accent-amber-400 cursor-pointer"
            />
            <button
              className="stepper-btn"
              onClick={() => { playClickSound(); updateMystery(mysteryVal + 1); }}
              disabled={mysteryVal >= scenario.maxVal}
              title="Increase by 1"
            >
              +
            </button>
            <button
              className="stepper-btn text-xs"
              onClick={() => { playClickSound(); updateMystery(mysteryVal + 5); }}
              disabled={mysteryVal >= scenario.maxVal}
              title="Increase by 5"
            >
              +5
            </button>
          </div>
        </div>
      </div>

      {/* 3. Step 2: Effect of Adding a 5th Value */}
      <div className="bg-[#120728]/95 border border-purple-400/30 rounded-2xl p-2.5 shadow-md shrink-0 flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <h4 className="font-display font-extrabold text-sm sm:text-base text-amber-300">
            {targetHit
              ? scenario.followUp.prompt
              : `Step 1: Set ${scenario.mysteryLabel} so the average equals ${scenario.targetAvg} ${scenario.unit} to unlock Step 2!`}
          </h4>
          {isCompleted && (
            <span className="text-xs sm:text-sm font-black text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-md border border-emerald-400/50">
              ✓ Solved!
            </span>
          )}
        </div>

        {targetHit && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                onClick={() => handleFollowUp(true)}
                className={`p-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold transition cursor-pointer ${
                  followUpChoice === true
                    ? 'bg-emerald-950/90 border-emerald-400 text-emerald-200 ring-2 ring-emerald-400'
                    : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                }`}
              >
                <span className="block text-emerald-300 font-black">Option A ✓</span>
                <span className="text-xs sm:text-sm text-slate-200">{scenario.followUp.correctText}</span>
              </button>

              <button
                onClick={() => handleFollowUp(false)}
                className={`p-2.5 rounded-xl border text-left text-xs sm:text-sm font-bold transition cursor-pointer ${
                  followUpChoice === false
                    ? 'bg-rose-950/90 border-rose-400 text-rose-200 ring-2 ring-rose-400'
                    : 'bg-white/5 hover:bg-white/10 border-white/15 text-slate-200'
                }`}
              >
                <span className="block text-rose-300 font-black">Option B</span>
                <span className="text-xs sm:text-sm text-slate-200">{scenario.followUp.wrongText}</span>
              </button>
            </div>

            {followUpChoice === false && (
              <p className="text-xs sm:text-sm text-rose-300 font-bold">
                ⚠️ Remember: adding a value above the current average pulls the average UP; adding one below pulls it DOWN!
              </p>
            )}

            {isCompleted && (
              <div className="flex items-center justify-between bg-emerald-950/90 border border-emerald-400/60 rounded-xl px-3 py-2 fade-in-up">
                <span className="text-xs sm:text-sm font-black text-emerald-300">
                  Station B Complete! Missing Value = (Average × Count) − Known Sum.
                </span>
                <button
                  onClick={() => onComplete?.(3)}
                  className="btn-gold font-display font-black text-xs sm:text-sm py-1.5 px-5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
                >
                  Complete Station B ✓
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
