// src/features/simulate/simulations/LevelTheStacks.jsx
// Station 1: Concept Discovery Lab
// Drag/slider redistribution of unequal block-stacks until all stacks are equal height.
// Visually derives Average = Total ÷ Count.

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

export default function LevelTheStacks({ onComplete }) {
  const [targetLevel, setTargetLevel] = useState(14);
  const [levelReached, setLevelReached] = useState(false);
  const [quizSelected, setQuizSelected] = useState(null);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const bottomRef = useRef(null);

  // Initial unequal block stacks: sum = 12 + 26 + 18 + 24 = 80, count = 4, average = 20
  const initialStacks = [12, 26, 18, 24];
  const count = initialStacks.length;
  const total = initialStacks.reduce((a, b) => a + b, 0);
  const trueAverage = total / count; // 20

  const handleLevelChange = (val) => {
    const clamped = Math.max(10, Math.min(30, val));
    setTargetLevel(clamped);
    if (clamped === trueAverage && !levelReached) {
      sounds.correct();
      setLevelReached(true);
    }
  };

  const adjustLevel = (delta) => {
    sounds.click();
    handleLevelChange(targetLevel + delta);
  };

  useEffect(() => {
    if (levelReached || quizAnswered || isCompleted) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [levelReached, quizAnswered, isCompleted]);

  const handleQuiz = (opt) => {
    if (quizAnswered) return;
    setQuizSelected(opt);
    if (opt === 'The Average (Mean)') {
      sounds.correct();
      setQuizAnswered(true);
      setTimeout(() => setIsCompleted(true), 600);
    } else {
      sounds.wrong();
    }
  };

  const isBalanced = targetLevel === trueAverage;
  const maxStack = Math.max(...initialStacks, 30);
  const svgHeight = 160;
  const svgWidth = 440;
  const baselineY = svgHeight - 24;
  const barWidth = 46;
  const spacing = svgWidth / (count + 1);

  const getY = (val) => baselineY - (val / (maxStack * 1.15)) * (svgHeight - 45);
  const levelLineY = getY(targetLevel);

  return (
    <div className="station-container">
      {/* Intro instruction */}
      <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: 'var(--radius-md)' }}>
        <p style={{ margin: 0, fontSize: '0.88rem' }}>
          <strong>⚖️ Concept Discovery Lab:</strong> Move the levelling line using the slider or +/− buttons. Find the exact height where all block stacks can be shared out equally!
        </p>
      </div>

      {/* SVG Stacks & Levelling Line */}
      <div style={{ background: 'rgba(10,10,46,0.6)', padding: '10px', borderRadius: 'var(--radius-lg)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          width="100%"
          height={160}
          role="img"
          aria-label="Interactive block stacks with levelling line"
          style={{ maxWidth: svgWidth, overflow: 'visible' }}
        >
          {/* Baseline */}
          <line x1={20} y1={baselineY} x2={svgWidth - 20} y2={baselineY} stroke="rgba(255,255,255,0.3)" strokeWidth="2" />

          {/* Stacks */}
          {initialStacks.map((val, i) => {
            const barX = spacing * (i + 1) - barWidth / 2;
            const barY = getY(val);
            const barH = baselineY - barY;
            return (
              <g key={i}>
                <rect
                  x={barX}
                  y={barY}
                  width={barWidth}
                  height={barH}
                  rx="4"
                  fill="#29b6f6"
                  fillOpacity="0.75"
                  stroke="#29b6f6"
                  strokeWidth="1.5"
                />
                <text
                  x={barX + barWidth / 2}
                  y={barY - 6}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="12"
                  fontWeight="800"
                  fontFamily="var(--font-display)"
                >
                  {val}
                </text>
                <text
                  x={barX + barWidth / 2}
                  y={baselineY + 16}
                  textAnchor="middle"
                  fill="rgba(255,255,255,0.6)"
                  fontSize="10"
                >
                  Stack {i + 1}
                </text>
              </g>
            );
          })}

          {/* Interactive Levelling Line */}
          <line
            x1={15}
            y1={levelLineY}
            x2={svgWidth - 15}
            y2={levelLineY}
            stroke={isBalanced ? '#4caf50' : '#ffd54f'}
            strokeWidth="3"
            strokeDasharray={isBalanced ? 'none' : '6,4'}
          />
          <text
            x={svgWidth - 18}
            y={levelLineY - 6}
            textAnchor="end"
            fill={isBalanced ? '#4caf50' : '#ffd54f'}
            fontSize="11"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            Level: {targetLevel} {isBalanced ? '✓ PERFECT BALANCE' : ''}
          </text>
        </svg>

        {/* Live Readout Pills */}
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 10, flexWrap: 'wrap' }}>
          <div className="stat-pill">
            <span className="stat-pill-label">Total Blocks:</span>
            <span className="stat-pill-value">{total}</span>
          </div>
          <div className="stat-pill">
            <span className="stat-pill-label">Stacks:</span>
            <span className="stat-pill-value">{count}</span>
          </div>
          <div className="stat-pill" style={{ borderColor: isBalanced ? '#4caf50' : 'rgba(255,255,255,0.2)' }}>
            <span className="stat-pill-label">Total ÷ Stacks:</span>
            <span className="stat-pill-value" style={{ color: isBalanced ? '#4caf50' : '#ffd54f' }}>
              {total} ÷ {count} = {trueAverage}
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Controls */}
      <div style={{ background: 'rgba(255,255,255,0.04)', padding: '10px 14px', borderRadius: 'var(--radius-md)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontSize: '0.88rem', fontWeight: 700 }}>Adjust Levelling Line Height:</span>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: isBalanced ? '#4caf50' : '#ffd54f' }}>
            {targetLevel}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="stepper-btn" onClick={() => adjustLevel(-1)} disabled={targetLevel <= 10} aria-label="Decrease level">
            -
          </button>
          <input
            type="range"
            min="10"
            max="30"
            value={targetLevel}
            onChange={(e) => handleLevelChange(parseInt(e.target.value, 10))}
            style={{ flex: 1, accentColor: isBalanced ? '#4caf50' : '#ffd54f', cursor: 'pointer' }}
          />
          <button className="stepper-btn" onClick={() => adjustLevel(1)} disabled={targetLevel >= 30} aria-label="Increase level">
            +
          </button>
        </div>
      </div>

      {/* Confirmation Quiz when balanced */}
      {levelReached && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'rgba(76,175,80,0.12)',
            border: '1.5px solid #4caf50',
            borderRadius: 'var(--radius-md)',
            padding: '12px 14px',
          }}
        >
          <p style={{ margin: '0 0 8px', fontSize: '0.92rem', fontWeight: 700, color: '#4caf50' }}>
            🎉 Stacks Balanced! When total {total} blocks are shared equally across {count} stacks, each stack has height {trueAverage}.
          </p>
          <p style={{ margin: '0 0 10px', fontSize: '0.88rem' }}>
            What mathematical term describes this equal, levelled-out height?
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {[
              'The Average (Mean)',
              'The Total Sum',
              'The Highest Value',
              'The Stack Count',
            ].map((opt) => {
              const isSelected = quizSelected === opt;
              const isCorrect = opt === 'The Average (Mean)';
              let bg = 'rgba(255,255,255,0.08)';
              if (quizAnswered && isCorrect) bg = '#4caf50';
              else if (isSelected && !isCorrect) bg = '#ef5350';

              return (
                <button
                  key={opt}
                  onClick={() => handleQuiz(opt)}
                  disabled={quizAnswered}
                  style={{
                    padding: '8px 10px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(255,255,255,0.18)',
                    background: bg,
                    color: '#ffffff',
                    fontWeight: 700,
                    cursor: quizAnswered ? 'default' : 'pointer',
                    fontSize: '0.84rem',
                    textAlign: 'center',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {quizAnswered && isCorrect ? `✓ ${opt}` : opt}
                </button>
              );
            })}
          </div>
          {quizSelected && !quizAnswered && (
            <p style={{ margin: '6px 0 0', color: '#ff8a80', fontSize: '0.82rem', fontWeight: 600 }}>
              ❌ Not quite! Remember: levelling out all values equally produces the mean or average!
            </p>
          )}
        </motion.div>
      )}

      {/* Completion CTA */}
      {isCompleted && (
        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} style={{ textAlign: 'center', marginTop: 4 }}>
          <Button variant="primary" size="md" onClick={() => onComplete(3)}>
            Mission Complete! Claim 3 Stars ⭐
          </Button>
        </motion.div>
      )}

      <div ref={bottomRef} style={{ height: 1 }} />
    </div>
  );
}
