// src/features/reflect/ReflectPhase.jsx
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProgressRing from '../../components/ProgressRing.jsx';
import Button from '../../components/Button.jsx';
import { sounds } from '../../utils/audio.js';

const TAKEAWAYS = [
  { icon: '⚖️', text: 'Average = Total ÷ Number of Items (sharing out equally into equal stacks).' },
  { icon: '🔢', text: 'Total = Average × Number of Items (reversing the formula to find the whole).' },
  { icon: '❓', text: 'Missing Value = Required Total minus the sum of all known values.' },
  { icon: '⚠️', text: 'Never average the averages when group sizes differ — always sum totals first!' },
  { icon: '🔍', text: 'Sanity Check: An average must always fall between the smallest and largest data values.' },
];

const CONFIDENCE_OPTIONS = [
  { emoji: '🌟', text: 'Master Leveller! I know all multi-step average strategies and trap-avoidance!' },
  { emoji: '👍', text: 'Confident! I can calculate totals, missing values, and combined averages!' },
  { emoji: '📚', text: 'Still Practicing! I want a bit more practice on combining different group sizes.' },
];

function StarRating({ stars }) {
  return (
    <div className="star-rating" style={{ fontSize: '1.4rem', margin: '6px 0' }}>
      {[0, 1, 2].map((i) => (
        <span key={i} className={i < stars ? 'star-filled' : 'star-empty'}>⭐</span>
      ))}
    </div>
  );
}

function ReflectQuestion({ question, onAnswer, answered }) {
  const [sel, setSel] = useState(null);
  const pick = (opt) => {
    if (answered) return;
    setSel(opt);
    sounds[opt === question.correctAnswer ? 'correct' : 'wrong']();
    setTimeout(() => onAnswer(opt === question.correctAnswer), 280);
  };

  return (
    <div>
      <p className="question-text" style={{ fontSize: '1.15rem', marginBottom: 14 }}>
        {question.questionText}
      </p>
      <div className="options-grid">
        {question.options.map((opt) => {
          let cls = 'option-btn';
          if (answered || sel) {
            if (opt === question.correctAnswer) cls += ' correct';
            else if (opt === sel) cls += ' wrong';
            else cls += ' disabled';
          } else if (sel === opt) cls += ' selected';
          return (
            <button key={opt} className={cls} onClick={() => pick(opt)} style={{ textAlign: 'center' }}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function ReflectPhase({ onHome, onRestart }) {
  const [screen, setScreen] = useState('quiz'); // 'quiz' | 'confidence' | 'results'
  const [qIndex, setQIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [confidence, setConfidence] = useState(null);

  // Dedicated 3-question conceptual recap per PRD §8.5 & TRD §12
  const questions = useMemo(() => [
    {
      questionText: 'Class 6A (20 pupils) has an average score of 70. Class 6B (30 pupils) has an average score of 80. Why is the combined average NOT simply 75?',
      options: [
        'Because Class B has 30 pupils and pulls the overall average closer to 80',
        'Because averages can never be calculated for two groups',
        'Because 70 and 80 are both even numbers',
        'Because Class A scored higher than Class B',
      ],
      correctAnswer: 'Because Class B has 30 pupils and pulls the overall average closer to 80',
    },
    {
      questionText: "A squad of 4 players needs an average score of 25 points. What must their total score be before finding a missing player's score?",
      options: [
        '100 points (25 × 4)',
        '29 points (25 + 4)',
        '21 points (25 - 4)',
        '6.25 points (25 ÷ 4)',
      ],
      correctAnswer: '100 points (25 × 4)',
    },
    {
      questionText: 'Dev calculates the average of four test scores: 65, 72, 80, and 85. He gets an answer of 88. How do you know without doing any calculation that this answer must be wrong?',
      options: [
        'An average can never be greater than the highest score (85)',
        'An average must always end in zero',
        'An average must be less than 50',
        'An average can only be an odd number',
      ],
      correctAnswer: 'An average can never be greater than the highest score (85)',
    },
  ], []);

  const total = questions.length;

  const handleAnswer = (ok) => {
    const updated = [...answers, ok];
    setAnswers(updated);
    if (updated.length < total) {
      setQIndex((i) => i + 1);
    } else {
      setTimeout(() => setScreen('confidence'), 300);
    }
  };

  const handleConfidence = (opt) => {
    setConfidence(opt);
    sounds.click();
    setTimeout(() => setScreen('results'), 220);
  };

  const correctCount = answers.filter(Boolean).length;
  const starsEarned = correctCount === 3 ? 3 : correctCount === 2 ? 2 : correctCount === 1 ? 1 : 0;
  const pct = Math.round((correctCount / total) * 100);

  return (
    <div className="reflect-screen game-scale">
      <AnimatePresence mode="wait">
        {/* ── Screen 1: Recap Quiz ── */}
        {screen === 'quiz' && (
          <motion.div
            key="quiz"
            className="reflect-card glass-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
          >
            <div className="reflect-header">
              <span className="reflect-badge">📓 Conceptual Recap</span>
              <span className="reflect-progress">
                {qIndex + 1} / {total}
              </span>
            </div>

            <ReflectQuestion
              key={qIndex}
              question={questions[qIndex]}
              onAnswer={handleAnswer}
              answered={answers.length > qIndex}
            />
          </motion.div>
        )}

        {/* ── Screen 2: Confidence Check ── */}
        {screen === 'confidence' && (
          <motion.div
            key="confidence"
            className="reflect-card glass-card"
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.25 }}
          >
            <div className="reflect-header">
              <span className="reflect-badge">🌟 Self-Reflection</span>
            </div>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', margin: '8px 0 16px', textAlign: 'center' }}>
              How confident do you feel solving multi-step average problems?
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {CONFIDENCE_OPTIONS.map((opt) => (
                <button
                  key={opt.text}
                  className="option-btn"
                  onClick={() => handleConfidence(opt)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 12,
                    padding: '12px 16px',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ fontSize: '1.6rem', flexShrink: 0 }}>{opt.emoji}</span>
                  <span style={{ fontSize: '0.96rem' }}>{opt.text}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── Screen 3: Results & Key Takeaways ── */}
        {screen === 'results' && (
          <motion.div
            key="results"
            className="reflect-card glass-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{ maxWidth: 540 }}
          >
            <div style={{ textAlign: 'center', marginBottom: 12 }}>
              <div style={{ fontSize: '2.8rem', marginBottom: 4 }}>🏆</div>
              <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', color: 'var(--gold)', margin: '0 0 4px' }}>
                AverageQuest Complete!
              </h2>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', margin: 0 }}>
                Games Day Data Squad Mastery Achieved
              </p>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 24, margin: '14px 0' }}>
              <ProgressRing percent={pct} size={84} strokeWidth={8} />
              <div>
                <StarRating stars={starsEarned} />
                <div style={{ fontSize: '1.1rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
                  {correctCount} / {total} Correct ({pct}%)
                </div>
                {confidence && (
                  <div style={{ fontSize: '0.84rem', color: 'var(--color-text-muted)', marginTop: 2 }}>
                    {confidence.emoji} {confidence.text.split('!')[0]}!
                  </div>
                )}
              </div>
            </div>

            {/* Core Takeaways */}
            <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-md)', padding: '10px 14px', margin: '12px 0' }}>
              <strong style={{ fontSize: '0.88rem', color: 'var(--gold)', display: 'block', marginBottom: 6 }}>
                🔑 Key Data Squad Rules to Remember:
              </strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {TAKEAWAYS.map((t, idx) => (
                  <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: '0.83rem', lineHeight: 1.4 }}>
                    <span style={{ flexShrink: 0 }}>{t.icon}</span>
                    <span>{t.text}</span>
                  </div>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 14 }}>
              <Button variant="outline" size="md" onClick={onRestart}>
                🔄 Play Again
              </Button>
              <Button variant="primary" size="md" onClick={onHome}>
                🏠 Home Screen
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
