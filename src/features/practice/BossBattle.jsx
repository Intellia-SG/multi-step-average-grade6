// src/features/practice/BossBattle.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds, playClickSound } from '../../utils/audio.js';
import { bossBattleNarration, bossWinNarration, CORRECT_NARRATIONS, WRONG_NARRATIONS } from '../../utils/narration.js';

export default function BossBattle({ questions, world, onComplete, onAnswerRecord, playNarration }) {
  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [lives, setLives] = useState(3);
  const [xp, setXp] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [showFeedback, setShowFeedback] = useState(false);
  const [won, setWon] = useState(false);
  const [lost, setLost] = useState(false);
  const [popups, setPopups] = useState([]);

  const boss = world?.boss ?? { name: 'Champion Boss', emoji: '🏆', reward: 'AverageQuest Champion 🏆' };
  const question = questions[index];
  const isLast = index >= questions.length - 1;

  const handleConfirm = () => {
    if (!selected || confirmed || !question) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);

    if (isCorrect) {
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
      setLives((l) => Math.max(0, l - 1));
      onAnswerRecord?.({ isCorrect: false, xpDelta: 0 });
      playNarration?.([WRONG_NARRATIONS[index % WRONG_NARRATIONS.length]]);
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    // `lives` is already decremented from handleConfirm render
    if (lives <= 0) {
      setLost(true);
      return;
    }
    if (isLast) {
      sounds.badge();
      setWon(true);
      playNarration?.(bossWinNarration());
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setConfirmed(false);
  };

  if (!started) {
    return (
      <div className="w-full max-w-lg bg-[#1c0d3d]/95 border-2 border-amber-400/50 rounded-3xl p-6 text-center shadow-2xl my-auto flex flex-col items-center gap-3">
        <motion.div
          className="text-5xl sm:text-6xl"
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          {boss.emoji}
        </motion.div>
        <h2 className="font-display font-black text-2xl text-amber-300">{boss.name}</h2>
        <p className="text-sm text-slate-200 font-semibold">
          Answer {questions.length} multi-step average challenges with 3 lives ❤️❤️❤️ to defeat the boss!
        </p>
        <div className="w-full bg-amber-400/10 border border-amber-400/40 rounded-2xl p-3 text-xs sm:text-sm font-bold text-amber-200">
          🔑 Remember: Average = Total ÷ Count. When combining groups, sum totals first!
        </div>
        <button
          onClick={() => {
            playClickSound();
            playNarration?.(bossBattleNarration());
            setStarted(true);
          }}
          className="btn-gold font-display font-black text-base px-8 py-3 rounded-full shadow-lg hover:scale-105 transition cursor-pointer mt-1"
        >
          Begin Boss Battle! 👑
        </button>
      </div>
    );
  }

  if (won) {
    return (
      <div className="w-full max-w-lg bg-[#102925]/95 border-2 border-emerald-400 rounded-3xl p-6 text-center shadow-2xl my-auto flex flex-col items-center gap-3 fade-in-up">
        <div className="text-5xl">🎉</div>
        <h2 className="font-display font-black text-2xl text-emerald-300">{boss.name} Defeated!</h2>
        <p className="text-sm text-slate-200 font-bold">
          Incredible! You earned <strong>{boss.reward}</strong>!
        </p>
        <div className="bg-amber-400/20 border border-amber-400/50 rounded-full px-5 py-1.5 text-amber-300 font-black text-sm">
          +{XP_REWARDS.BOSS_WIN} Bonus Boss XP Awarded!
        </div>
        <button
          onClick={() => {
            playClickSound();
            onComplete?.({ xp: xp + XP_REWARDS.BOSS_WIN, correct, total: questions.length, boss: true });
          }}
          className="btn-gold font-display font-black text-base px-8 py-2.5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer mt-1"
        >
          Claim Victory & Continue 🏆
        </button>
      </div>
    );
  }

  if (lost) {
    return (
      <div className="w-full max-w-lg bg-[#2a1023]/95 border-2 border-rose-400 rounded-3xl p-6 text-center shadow-2xl my-auto flex flex-col items-center gap-3 fade-in-up">
        <div className="text-5xl">💔</div>
        <h2 className="font-display font-black text-2xl text-rose-300">Out of Lives!</h2>
        <p className="text-sm text-slate-200 font-semibold">
          The boss proved tough this round, but every attempt sharpens your average skills!
        </p>
        <p className="text-xs font-mono text-slate-300">
          Score: {correct} / {questions.length} · {xp} XP earned
        </p>
        <button
          onClick={() => {
            playClickSound();
            onComplete?.({ xp, correct, total: questions.length, boss: false, lost: true });
          }}
          className="btn-gold font-display font-black text-base px-8 py-2.5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer mt-1"
        >
          Continue →
        </button>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div className="w-full max-w-3xl flex flex-col items-center gap-2.5 flex-1 min-h-0 overflow-y-auto pr-1">
      {/* Boss HUD */}
      <div className="flex items-center justify-center gap-2 flex-wrap shrink-0 text-xs sm:text-sm font-black">
        <span className="bg-amber-400/15 border border-amber-400/40 text-amber-300 px-3 py-1 rounded-full">
          {boss.emoji} {boss.name}
        </span>
        <span className="bg-rose-950/60 border border-rose-400/40 px-3 py-1 rounded-full">
          {'❤️'.repeat(Math.max(0, lives))}{'🖤'.repeat(Math.max(0, 3 - lives))}
        </span>
        <span className="bg-white/10 border border-white/15 px-3 py-1 rounded-full">
          📝 {index + 1} / {questions.length}
        </span>
      </div>

      {/* Boss HP Bar */}
      <div className="w-full max-w-2xl h-2 bg-white/10 rounded-full overflow-hidden shrink-0">
        <div
          className="h-full bg-rose-500 rounded-full transition-all duration-300"
          style={{ width: `${((index + 1) / questions.length) * 100}%` }}
        />
      </div>

      <QuestionCard
        question={question}
        selected={selected}
        confirmed={confirmed}
        onSelect={setSelected}
        showHint={false}
        worldAccent="#f43f5e"
      />

      {!confirmed && (
        <button
          onClick={handleConfirm}
          disabled={!selected}
          className="btn-gold font-display font-black text-sm sm:text-base px-8 py-2.5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer shrink-0 mt-1"
        >
          Strike the Boss! ⚔️
        </button>
      )}

      <FeedbackOverlay
        visible={showFeedback}
        correct={selected === question?.correctAnswer}
        message={selected === question?.correctAnswer ? "Critical Hit! That's correct! 💥" : 'Boss counterattack! ❤️ -1'}
        explanation={question?.explanation}
        xpGained={selected === question?.correctAnswer ? XP_REWARDS.CORRECT : 0}
        onDismiss={handleDismiss}
        nextLabel={lives <= 0 ? 'See Outcome' : isLast ? 'Finish Battle 🏆' : 'Next Strike →'}
      />
      <XPPopup popups={popups} />
    </div>
  );
}
