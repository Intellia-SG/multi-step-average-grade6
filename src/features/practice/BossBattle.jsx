// src/features/practice/BossBattle.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import QuestionCard from './QuestionCard.jsx';
import FeedbackOverlay from '../../components/FeedbackOverlay.jsx';
import Button from '../../components/Button.jsx';
import { XPPopup } from '../../components/CoinCounter.jsx';
import { XP_REWARDS } from '../../config/worlds.config.js';
import { sounds } from '../../utils/audio.js';
import { bossBattleNarration, bossWinNarration } from '../../utils/narration.js';

export default function BossBattle({ questions, world, worldAccent, onComplete, playNarration }) {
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
    if (!selected || confirmed) return;
    const isCorrect = selected === question.correctAnswer;
    setConfirmed(true);
    setShowFeedback(true);
    if (isCorrect) {
      sounds.correct();
      const gained = XP_REWARDS.CORRECT;
      setXp((x) => x + gained);
      setCorrect((c) => c + 1);
      setPopups((p) => [...p, { id: Date.now(), amount: gained }]);
      setTimeout(() => setPopups((p) => p.slice(1)), 1400);
    } else {
      sounds.wrong();
      setLives((l) => l - 1);
    }
  };

  const handleDismiss = () => {
    setShowFeedback(false);
    const isCorrect = selected === question?.correctAnswer;
    const dead = lives - (isCorrect ? 0 : 1) <= 0;

    if (dead && !isCorrect) {
      setLost(true);
      return;
    }
    if (isLast && isCorrect) {
      sounds.badge();
      setWon(true);
      playNarration?.(bossWinNarration());
      onComplete?.({ xp: xp + XP_REWARDS.BOSS_WIN, correct: correct + 1, total: questions.length, boss: true });
      return;
    }
    if (isLast) {
      onComplete?.({ xp, correct, total: questions.length, boss: true });
      return;
    }
    setIndex((i) => i + 1);
    setSelected(null);
    setConfirmed(false);
  };

  if (!started) {
    return (
      <div className="boss-banner glass-card">
        <motion.div
          className="boss-emoji"
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ repeat: Infinity, duration: 1.6 }}
        >
          {boss.emoji}
        </motion.div>
        <h2 className="boss-title">
          {boss.name}
        </h2>
        <p className="boss-subtitle">
          Answer {questions.length} questions correctly to defeat the boss!
          You have 3 lives ❤️❤️❤️
        </p>
        <div className="conversion-fact-box" style={{ marginBottom: 20 }}>
          🔑 Remember: <span className="mass-value">Average = Total ÷ Count. When combining groups, sum totals first!</span>
        </div>
        <Button variant="primary" size="lg" onClick={() => { playNarration?.(bossBattleNarration()); setStarted(true); }}>
          Begin Boss Battle! 👑
        </Button>
      </div>
    );
  }

  if (won) {
    return (
      <div className="boss-banner glass-card" style={{ borderColor: '#4caf50' }}>
        <div style={{ fontSize: '3rem', marginBottom: 12 }}>🎉</div>
        <h2 className="boss-title" style={{ color: '#4caf50' }}>
          {boss.name} Defeated!
        </h2>
        <p className="boss-subtitle">
          Incredible! You earned {boss.reward}!
        </p>
        <p style={{ margin: '14px 0', fontSize: '1.1rem' }}>
          +{XP_REWARDS.BOSS_WIN} Bonus XP awarded!
        </p>
        <Button variant="primary" size="md" onClick={() => onComplete?.({ xp: xp + XP_REWARDS.BOSS_WIN, correct, total: questions.length, boss: true })}>
          Claim Victory & Continue 🏆
        </Button>
      </div>
    );
  }

  if (lost) {
    return (
      <div className="boss-banner glass-card" style={{ borderColor: '#ef5350' }}>
        <div style={{ fontSize: '3rem', marginBottom: 12 }}>💔</div>
        <h2 className="boss-title" style={{ color: '#ef5350' }}>
          Out of Lives!
        </h2>
        <p className="boss-subtitle">
          The boss proved tough this round, but every attempt levels up your data skills!
        </p>
        <p style={{ margin: '14px 0', fontSize: '1rem', color: 'var(--color-text-muted)' }}>
          Score: {correct} / {questions.length} · {xp} XP earned
        </p>
        <Button variant="primary" size="md" onClick={() => onComplete?.({ xp, correct, total: questions.length, boss: false, lost: true })}>
          Try Again 🔄
        </Button>
      </div>
    );
  }

  if (!question) return null;

  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: 600, display: 'flex', flexDirection: 'column', gap: 10, height: '100%' }}>
      {/* Boss Battle HUD */}
      <div className="hud" style={{ flexShrink: 0, borderColor: 'rgba(239, 83, 80, 0.4)' }}>
        <div className="hud-item" style={{ color: 'var(--gold)' }}>
          {boss.emoji} {boss.name}
        </div>
        <div className="hud-item">
          {'❤️'.repeat(Math.max(0, lives))}
          {'🖤'.repeat(Math.max(0, 3 - lives))}
        </div>
        <div className="hud-item">
          📝 {index + 1}/{questions.length}
        </div>
      </div>

      {/* Progress track */}
      <div className="progress-bar-track" style={{ flexShrink: 0 }}>
        <div
          className="progress-bar-fill"
          style={{ width: `${((index) / questions.length) * 100}%`, background: 'var(--red)' }}
        />
      </div>

      {/* Question Card */}
      <div className="play-question-area">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.22 }}
          >
            <QuestionCard
              question={question}
              selected={selected}
              confirmed={confirmed}
              onSelect={setSelected}
              showHint={false}
              worldAccent="#ef5350"
            />
          </motion.div>
        </AnimatePresence>

        {!confirmed && (
          <div style={{ textAlign: 'center', padding: '10px 0' }}>
            <Button variant="primary" onClick={handleConfirm} disabled={!selected}>
              Strike the Boss! ⚔️
            </Button>
          </div>
        )}
      </div>

      <FeedbackOverlay
        visible={showFeedback}
        correct={selected === question?.correctAnswer}
        message={selected === question?.correctAnswer ? "Critical Hit! That's correct! 💥" : "Boss counterattack! ❤️ -1"}
        explanation={confirmed ? question?.explanation : null}
        onDismiss={handleDismiss}
        autoAdvanceMs={selected === question?.correctAnswer ? 1800 : undefined}
      />
      <XPPopup popups={popups} />
    </div>
  );
}
