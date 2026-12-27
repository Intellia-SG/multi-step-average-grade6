// src/features/practice/TimedChallenge.jsx
import React, { useState, useEffect, useRef } from 'react';
import QuestionCard from './QuestionCard.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';
import { CORRECT_NARRATIONS, WRONG_NARRATIONS } from '../../utils/narration.js';

const TIME_LIMIT = 60;

export default function TimedChallenge({ questions, worldAccent, onComplete, onAnswerRecord, playNarration }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
  const [finished, setFinished] = useState(false);
  const [popups, setPopups] = useState([]);

  const timerRef = useRef(null);
  const advanceRef = useRef(null);
  const completedRef = useRef(false);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setFinished(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => {
      clearInterval(timerRef.current);
      if (advanceRef.current) clearTimeout(advanceRef.current);
    };
  }, []);

  useEffect(() => {
    if ((finished || index >= questions.length) && !completedRef.current) {
      completedRef.current = true;
      clearInterval(timerRef.current);
      if (advanceRef.current) clearTimeout(advanceRef.current);
      onComplete?.({ xp, correct, total: questions.length, timed: true });
    }
  }, [finished, index, questions.length, xp, correct, onComplete]);

  const question = questions[index];
  if (!question || finished) return null;

  const timerColor = timeLeft <= 10 ? '#f43f5e' : timeLeft <= 20 ? '#facc15' : '#4ade80';
  const timerPct = (timeLeft / TIME_LIMIT) * 100;

  const handleConfirm = () => {
    if (!selected || confirmed || finished) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);

    if (isCorrect) {
      sounds.correct();
      const gained = XP_REWARDS.CORRECT + 5;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerRecord?.({ isCorrect: true, xpDelta: gained });
      playNarration?.([CORRECT_NARRATIONS[index % CORRECT_NARRATIONS.length]]);
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '40%' }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1000);
    } else {
      sounds.wrong();
      onAnswerRecord?.({ isCorrect: false, xpDelta: 0 });
      playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
    }

    advanceRef.current = setTimeout(() => {
      setIndex((i) => i + 1);
      setSelected(null);
      setConfirmed(false);
    }, 1100);
  };

  return (
    <div className="w-full max-w-3xl flex flex-col items-center gap-2.5 flex-1 min-h-0 overflow-y-auto pr-1">
      {/* HUD */}
      <div className="flex items-center justify-center gap-2 flex-wrap shrink-0 text-xs sm:text-sm font-black">
        <span
          className="bg-white/10 border px-3 py-1 rounded-full"
          style={{ color: timerColor, borderColor: `${timerColor}66` }}
        >
          ⏱️ {timeLeft}s
        </span>
        <span className="bg-amber-400/15 border border-amber-400/40 text-amber-300 px-3 py-1 rounded-full">⭐ {xp} XP</span>
        <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full">📝 {index + 1} / {questions.length}</span>
      </div>

      {/* Timer Bar */}
      <div className="w-full max-w-2xl h-2 bg-white/10 rounded-full overflow-hidden shrink-0">
        <div
          className="h-full rounded-full transition-all duration-1000 linear"
          style={{ width: `${timerPct}%`, backgroundColor: timerColor }}
        />
      </div>

      <QuestionCard
        question={question}
        selected={selected}
        confirmed={confirmed}
        onSelect={setSelected}
        showHint={false}
        worldAccent={worldAccent}
      />

      {!confirmed && (
        <button
          onClick={handleConfirm}
          disabled={!selected || finished}
          className="btn-gold font-display font-black text-sm sm:text-base px-8 py-2.5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer shrink-0 mt-1"
        >
          Answer! ⚡
        </button>
      )}

      <XPPopup popups={popups} />
    </div>
  );
}
