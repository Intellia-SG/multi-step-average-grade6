// src/features/simulate/simulations/HitTheTargetAverage.jsx
// Station 2: Build-to-Target Challenge
// Adjust up to 4 player score sliders so the live average lands exactly on the target average.

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const TARGET_POOLS = [20, 25, 24, 28, 30];

export default function HitTheTargetAverage({ onComplete }) {
  const [targetIndex, setTargetIndex] = useState(0);
  const targetAverage = TARGET_POOLS[targetIndex];

  // 4 player scores
  const [scores, setScores] = useState([15, 20, 22, 18]);
  const [roundsCompleted, setRoundsCompleted] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);

  const bottomRef = useRef(null);

  const count = scores.length;
  const runningTotal = scores.reduce((a, b) => a + b, 0);
  const runningAverage = Math.round((runningTotal / count) * 10) / 10;
  const targetTotal = targetAverage * count;
  const isMatch = runningAverage === targetAverage;

  const handleScoreChange = (index, newVal) => {
    const clamped = Math.max(10, Math.min(45, newVal));
    const next = [...scores];
    next[index] = clamped;
    setScores(next);

    const newTot = next.reduce((a, b) => a + b, 0);
    const newAvg = Math.round((newTot / count) * 10) / 10;
    if (newAvg === targetAverage) {
      sounds.correct();
      setRoundsCompleted((r) => r + 1);
      setTimeout(() => setIsCompleted(true), 600);
    }
  };

  const adjustScore = (index, delta) => {
    sounds.click();
    handleScoreChange(index, scores[index] + delta);
  };

  const nextRound = () => {
    sounds.click();
    const nextIdx = (targetIndex + 1) % TARGET_POOLS.length;
    setTargetIndex(nextIdx);
    setScores([16, 22, 18, 20]);
  };

  useEffect(() => {
    if (isMatch || isCompleted) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isMatch, isCompleted]);

  return (
    <div className="station-container">
      {/* Station Banner */}
      <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: 'var(--radius-md)' }}>
        <p style={{ margin: 0, fontSize: '0.88rem' }}>
          <strong>🎯 Build-to-Target Challenge:</strong> Adjust the 4 player score sliders until the live squad average lands exactly on <strong>{targetAverage} points</strong>!
        </p>
      </div>

      {/* Target HUD & Live Average Readout */}
      <div
        style={{
          background: isMatch ? 'rgba(76, 175, 80, 0.15)' : 'rgba(10, 10, 46, 0.7)',
          border: `1.5px solid ${isMatch ? '#4caf50' : 'rgba(255, 193, 7, 0.35)'}`,
          padding: '12px 14px',
          borderRadius: 'var(--radius-lg)',
          textAlign: 'center',
          transition: 'all 0.3s ease',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Target Average</span>
            <div style={{ fontSize: '1.6rem', fontWeight: 900, color: '#ffd54f', fontFamily: 'var(--font-display)' }}>
              {targetAverage} pts
            </div>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>Need Total: {targetTotal} pts</span>
          </div>

          <div style={{ fontSize: '1.8rem', color: 'rgba(255,255,255,0.3)' }}>⚖️</div>

          <div>
            <span style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Current Average</span>
            <div
              style={{
                fontSize: '1.6rem',
                fontWeight: 900,
                color: isMatch ? '#4caf50' : '#29b6f6',
                fontFamily: 'var(--font-display)',
              }}
            >
              {runningAverage} pts
            </div>
            <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.5)' }}>
              Current Total: {runningTotal} pts
            </span>
          </div>
        </div>

        {isMatch && (
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{
              marginTop: 10,
              padding: '6px 12px',
              background: '#4caf50',
              color: '#0a0a2e',
              borderRadius: 'var(--radius-pill)',
              fontWeight: 800,
              fontSize: '0.92rem',
              display: 'inline-block',
            }}
          >
            🎯 TARGET HIT! Average: {runningTotal} ÷ {count} = {targetAverage} pts!
          </motion.div>
        )}
      </div>

      {/* 4 Player Score Sliders with + / - Stepper Buttons */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {scores.map((score, i) => (
          <div
            key={i}
            style={{
              background: 'rgba(255,255,255,0.04)',
              padding: '8px 12px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(255,255,255,0.1)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
              <span style={{ fontSize: '0.84rem', fontWeight: 700 }}>Player {i + 1} Score:</span>
              <span style={{ fontSize: '0.96rem', fontWeight: 800, color: '#29b6f6' }}>{score} pts</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <button className="stepper-btn" onClick={() => adjustScore(i, -1)} disabled={score <= 10} aria-label={`Decrease player ${i+1}`}>
                -
              </button>
              <input
                type="range"
                min="10"
                max="45"
                value={score}
                onChange={(e) => handleScoreChange(i, parseInt(e.target.value, 10))}
                style={{ flex: 1, accentColor: '#29b6f6', cursor: 'pointer' }}
              />
              <button className="stepper-btn" onClick={() => adjustScore(i, 1)} disabled={score >= 45} aria-label={`Increase player ${i+1}`}>
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Actions */}
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center', marginTop: 6, flexWrap: 'wrap' }}>
        {isMatch && (
          <Button variant="outline" size="sm" onClick={nextRound}>
            🔄 Try Another Target ({TARGET_POOLS[(targetIndex + 1) % TARGET_POOLS.length]} pts)
          </Button>
        )}

        {isCompleted && (
          <Button variant="primary" size="md" onClick={() => onComplete(3)}>
            Mission Complete! Claim 3 Stars ⭐
          </Button>
        )}
      </div>

      <div ref={bottomRef} style={{ height: 1 }} />
    </div>
  );
}
