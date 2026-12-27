// src/features/practice/GuidedPractice.jsx
import React, { useState } from 'react';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';
import { CORRECT_NARRATIONS, WRONG_NARRATIONS, practiceHintNarration } from '../../utils/narration.js';

export default function GuidedPractice({ questions, worldAccent, onComplete, onAnswerRecord, playNarration }) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [hintLevel, setHintLevel] = useState(0);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [popups, setPopups] = useState([]);

  const question = questions[index];
  const isLast = index >= questions.length - 1;

  const handleUseHint = () => {
    if (hintLevel >= 2 || !question) return;
    const nextLevel = hintLevel + 1;
    setHintLevel(nextLevel);
    const hintText = nextLevel === 1 ? question.hint1 : (question.hint2 || question.hint1);
    playNarration?.(practiceHintNarration(hintText));
  };

  const handleConfirm = () => {
    if (!selected || confirmed || !question) return;
    const ok = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (ok) {
      sounds.correct();
      const gained = XP_REWARDS.CORRECT;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      onAnswerRecord?.({ isCorrect: true, xpDelta: gained });
      playNarration?.([CORRECT_NARRATIONS[index % CORRECT_NARRATIONS.length]]);
      setPopups((p) => [...p, { id: Date.now(), amount: gained, x: '50%', y: '40%' }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1200);
    } else {
      sounds.wrong();
      onAnswerRecord?.({ isCorrect: false, xpDelta: 0 });
      playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    if (isLast) {
      onComplete?.({ xp, correct, total: questions.length });
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setConfirmed(false);
    setHintLevel(0);
  };

  if (!question) return null;

  return (
    <div className="w-full max-w-3xl flex flex-col items-center gap-2.5 flex-1 min-h-0 overflow-y-auto pr-1">
      {/* HUD */}
      <div className="flex items-center justify-center gap-2 flex-wrap shrink-0 text-xs sm:text-sm font-black">
        <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full">📝 {index + 1} / {questions.length}</span>
        <span className="bg-amber-400/15 border border-amber-400/40 text-amber-300 px-3 py-1 rounded-full">⭐ {xp} XP</span>
        <span className="bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 px-3 py-1 rounded-full">✅ {correct}</span>
      </div>

      {/* Progress */}
      <div className="w-full max-w-2xl h-2 bg-white/10 rounded-full overflow-hidden shrink-0">
        <div
          className="h-full bg-amber-400 rounded-full transition-all duration-300"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      <QuestionCard
        question={question}
        selected={selected}
        confirmed={confirmed}
        onSelect={setSelected}
        showHint
        hintLevel={hintLevel}
        onUseHint={handleUseHint}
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
        message={selected === question?.correctAnswer ? "Excellent! You've got it! 🎉" : 'Not quite — check the steps! 🤔'}
        explanation={question?.explanation}
        xpGained={selected === question?.correctAnswer ? XP_REWARDS.CORRECT : 0}
        onDismiss={handleDismiss}
        nextLabel={isLast ? 'Finish Play ✓' : 'Next Question →'}
      />
      <XPPopup popups={popups} />
    </div>
  );
}
