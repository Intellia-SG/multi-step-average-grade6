// src/components/IntroScreen.jsx
import React from 'react';
import { motion } from 'framer-motion';
import Button from './Button.jsx';
import { MASCOT } from '../config/characters.config.js';

const PHASES = [
  { icon: '🤔', label: 'Wonder',   desc: 'A Scoreboard Puzzle' },
  { icon: '📖', label: 'Story',    desc: 'Games Day Squad' },
  { icon: '🧪', label: 'Simulate', desc: '4 Balance Missions' },
  { icon: '🎯', label: 'Practice', desc: '100 Challenges' },
  { icon: '📓', label: 'Reflect',  desc: 'Quiz & Review' },
];

const FEATURES = [
  { icon: '🎯', label: '100 Questions' },
  { icon: '⚖️', label: 'Multi-Step Mastery' },
  { icon: '🏆', label: '8 Badges & XP' },
];

export default function IntroScreen({ onBegin }) {
  return (
    <div className="intro-screen">
      <motion.div
        className="intro-badge"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
      >
        ✨ Intellia Global · Grade 6 Math (Singapore MOE Primary 6)
      </motion.div>

      <motion.h1
        className="intro-title"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.08, type: 'spring', stiffness: 200, damping: 16 }}
      >
        <span className="title-main">AverageQuest</span>
        <span className="title-sub">
          Games Day Data Squad — Master Multi-Step Averages and Level the Championship Scoreboard!
        </span>
      </motion.h1>

      {/* Mascot: Tally the Owl 🦉 */}
      <motion.div
        className="mascot-container"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.18 }}
      >
        <span className="mascot" role="img" aria-label="Tally the Owl">{MASCOT.emoji}</span>
        <div className="speech-bubble">
          {MASCOT.greeting}
        </div>
      </motion.div>

      {/* 5-Phase Journey map */}
      <motion.div
        className="intro-journey-map"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.28 }}
      >
        {PHASES.map((step, i) => (
          <motion.div
            key={step.label}
            className="intro-journey-step glass-card"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.32 + i * 0.06 }}
          >
            <span className="step-icon" role="img" aria-hidden="true">{step.icon}</span>
            <div className="step-label">{step.label}</div>
            <div className="step-desc">{step.desc}</div>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
      >
        <Button variant="primary" size="lg" onClick={onBegin}>
          ⚖️ Begin Your Data Squad Journey!
        </Button>
      </motion.div>

      <div className="intro-feature-cards">
        {FEATURES.map((f) => (
          <div key={f.label} className="intro-feature-card glass-card">
            {f.icon} {f.label}
          </div>
        ))}
      </div>
    </div>
  );
}
