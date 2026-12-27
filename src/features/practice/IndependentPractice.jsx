// src/features/practice/IndependentPractice.jsx
import React, { useState } from 'react';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';
import { CORRECT_NARRATIONS, WRONG_NARRATIONS } from '../../utils/narration.js';

export default function IndependentPractice({ questions, worldAccent, onComplete, onAnswerRecord, playNarration }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [streak, setStreak] = useState(0);
  const [lives, setLives] = useState(3);
  const [showFeedback, setShowFeedback] = useState(false);
  const [popups, setPopups] = useState([]);

  const question = questions[index];
  const isLast = index >= questions.length - 1;

  const handleConfirm = () => {
    if (!selected || confirmed || !question) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (isCorrect) {
      sounds.correct();
      const newStreak = streak + 1;
      setStreak(newStreak);
      const gained = newStreak >= 5 ? XP_REWARDS.STREAK_BONUS : XP_REWARDS.CORRECT;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerRecord?.({ isCorrect: true, xpDelta: gained });
      playNarration?.([CORRECT_NARRATIONS[index % CORRECT_NARRATIONS.length]]);
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '40%' }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1200);
    } else {
      sounds.wrong();
      setStreak(0);
      setLives((l) => Math.max(0, l - 1));
      onAnswerRecord?.({ isCorrect: false, xpDelta: 0 });
      playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    if (isLast || lives <= 0) {
      onComplete?.({ xp, correct, total: questions.length, streak });
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setConfirmed(false);
    }
  };

  if (!question) return null;

  return (
    <div className="w-full max-w-3xl flex flex-col items-center gap-2.5 flex-1 min-h-0 overflow-y-auto pr-1">
      {/* HUD */}
      <div className="flex items-center justify-center gap-2 flex-wrap shrink-0 text-xs sm:text-sm font-black">
        <span className="bg-rose-950/60 border border-rose-400/40 px-3 py-1 rounded-full">
          {'❤️'.repeat(lives)}{'🖤'.repeat(Math.max(0, 3 - lives))}
        </span>
        <span className="bg-amber-400/15 border border-amber-400/40 text-amber-300 px-3 py-1 rounded-full">⭐ {xp} XP</span>
        {streak >= 2 && (
          <span className="bg-orange-500/20 border border-orange-400/40 text-orange-300 px-3 py-1 rounded-full">🔥 {streak} Streak</span>
        )}
        <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full">📝 {index + 1} / {questions.length}</span>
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
          disabled={!selected}
          className="btn-gold font-display font-black text-sm sm:text-base px-8 py-2.5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer shrink-0 mt-1"
        >
          Check Answer ✓
        </button>
      )}

      <FeedbackOverlay
        visible={showFeedback}
        correct={selected === question?.correctAnswer}
        message={selected === question?.correctAnswer ? 'Brilliant! Keep going! 🎉' : 'Almost! Check your formula carefully.'}
        explanation={question?.explanation}
        xpGained={selected === question?.correctAnswer ? (streak >= 5 ? XP_REWARDS.STREAK_BONUS : XP_REWARDS.CORRECT) : 0}
        onDismiss={handleDismiss}
        nextLabel={isLast || lives <= 0 ? 'View Results ✓' : 'Next Question →'}
      />
      <XPPopup popups={popups} />
    </div>
  );
}
