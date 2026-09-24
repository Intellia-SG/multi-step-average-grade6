// src/features/simulate/simulations/CombineTheTeams.jsx
// Station 3: Multi-Step Construction
// Build two squads with different sizes and averages, then construct the true combined average.
// Directly targets LO7 and confronts the naive "average of the averages" trap.

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

export default function CombineTheTeams({ onComplete }) {
  // Team A: 3 members (average 20)
  const teamA = [16, 20, 24];
  const countA = teamA.length;
  const totA = teamA.reduce((a, b) => a + b, 0); // 60
  const avgA = totA / countA; // 20

  // Team B: 5 members (average 32)
  const teamB = [26, 30, 32, 34, 38];
  const countB = teamB.length;
  const totB = teamB.reduce((a, b) => a + b, 0); // 160
  const avgB = totB / countB; // 32

  // Combined stats
  const totalCount = countA + countB; // 8
  const grandTotal = totA + totB; // 220
  const trueCombined = Math.round((grandTotal / totalCount) * 10) / 10; // 27.5
  const trapAverage = Math.round(((avgA + avgB) / 2) * 10) / 10; // 26.0

  const [selectedOpt, setSelectedOpt] = useState(null);
  const [trapTriggered, setTrapTriggered] = useState(false);
  const [solved, setSolved] = useState(false);

  const bottomRef = useRef(null);

  const options = [
    { label: `${trapAverage} pts`, isTrap: true, isCorrect: false },
    { label: `${trueCombined} pts`, isTrap: false, isCorrect: true },
    { label: '24.0 pts', isTrap: false, isCorrect: false },
    { label: '30.0 pts', isTrap: false, isCorrect: false },
  ];

  const handlePick = (opt) => {
    if (solved) return;
    setSelectedOpt(opt.label);
    if (opt.isCorrect) {
      sounds.correct();
      setSolved(true);
      setTrapTriggered(false);
    } else if (opt.isTrap) {
      sounds.wrong();
      setTrapTriggered(true);
    } else {
      sounds.wrong();
      setTrapTriggered(false);
    }
  };

  useEffect(() => {
    if (solved || trapTriggered) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [solved, trapTriggered]);

  return (
    <div className="station-container">
      {/* Intro instruction */}
      <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: 'var(--radius-md)' }}>
        <p style={{ margin: 0, fontSize: '0.88rem' }}>
          <strong>🤝 Multi-Step Construction:</strong> Two teams are merging for the championship. Inspect each team’s average, then determine the true combined average for the merged squad!
        </p>
      </div>

      {/* Team Comparison Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        {/* Team A */}
        <div style={{ background: 'rgba(41, 182, 246, 0.1)', border: '1.5px solid #29b6f6', borderRadius: 'var(--radius-md)', padding: '10px 12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontWeight: 800, color: '#29b6f6', fontSize: '0.95rem' }}>Team Blue 🔵</span>
            <span style={{ fontSize: '0.78rem', background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: 4 }}>
              {countA} Players
            </span>
          </div>
          <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
            Scores: {teamA.join(', ')}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginTop: 4 }}>
            <span>Total Points:</span>
            <strong style={{ color: '#ffd54f' }}>{totA}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', marginTop: 2 }}>
            <span>Average:</span>
            <strong style={{ color: '#29b6f6' }}>{avgA} pts</strong>
          </div>
        </div>

        {/* Team B */}
        <div style={{ background: 'rgba(236, 64, 122, 0.1)', border: '1.5px solid #ec407a', borderRadius: 'var(--radius-md)', padding: '10px 12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontWeight: 800, color: '#ec407a', fontSize: '0.95rem' }}>Team Red 🔴</span>
            <span style={{ fontSize: '0.78rem', background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: 4 }}>
              {countB} Players
            </span>
          </div>
          <div style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.7)', marginBottom: 4 }}>
            Scores: {teamB.join(', ')}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.86rem', marginTop: 4 }}>
            <span>Total Points:</span>
            <strong style={{ color: '#ffd54f' }}>{totB}</strong>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.92rem', marginTop: 2 }}>
            <span>Average:</span>
            <strong style={{ color: '#ec407a' }}>{avgB} pts</strong>
          </div>
        </div>
      </div>

      {/* Combined Challenge Card */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        style={{
          background: 'rgba(124, 92, 191, 0.12)',
          border: '1.5px solid #7c5cbf',
          borderRadius: 'var(--radius-lg)',
          padding: '12px 14px',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, flexWrap: 'wrap', gap: 6 }}>
          <strong style={{ color: '#ffd54f', fontSize: '0.96rem' }}>Combined Squad ({totalCount} Players)</strong>
          <span style={{ fontSize: '0.82rem', color: 'rgba(255,255,255,0.6)' }}>
            Grand Total = {totA} + {totB} = {grandTotal} pts
          </span>
        </div>

        <p style={{ margin: '0 0 10px', fontSize: '0.9rem' }}>
          What is the true combined average score of all {totalCount} players together?
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          {options.map((opt) => {
            const isSelected = selectedOpt === opt.label;
            let bg = 'rgba(255,255,255,0.08)';
            if (solved && opt.isCorrect) bg = '#4caf50';
            else if (isSelected && !opt.isCorrect) bg = '#ef5350';

            return (
              <button
                key={opt.label}
                onClick={() => handlePick(opt)}
                disabled={solved}
                style={{
                  padding: '10px 8px',
                  borderRadius: 'var(--radius-sm)',
                  border: '1px solid rgba(255,255,255,0.2)',
                  background: bg,
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.92rem',
                  cursor: solved ? 'default' : 'pointer',
                  transition: 'all 0.15s ease',
                }}
              >
                {solved && opt.isCorrect ? `✓ ${opt.label}` : opt.label}
              </button>
            );
          })}
        </div>

        {/* Trap warning feedback */}
        {trapTriggered && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              marginTop: 10,
              padding: '8px 10px',
              background: 'rgba(255, 112, 67, 0.2)',
              border: '1px solid #ff7043',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.84rem',
              color: '#ffe082',
            }}
          >
            ⚠️ <strong>Trap Alert!</strong> {trapAverage} pts is simply ({avgA} + {avgB}) ÷ 2. But Team Red has <strong>5 players</strong> while Team Blue only has <strong>3</strong>! Team Red pulls the combined average higher. You must sum the total points ({grandTotal}) and divide by total players ({totalCount})!
          </motion.div>
        )}

        {/* Correct feedback */}
        {solved && (
          <motion.div
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              marginTop: 10,
              padding: '8px 10px',
              background: 'rgba(76, 175, 80, 0.2)',
              border: '1px solid #4caf50',
              borderRadius: 'var(--radius-md)',
              fontSize: '0.84rem',
              color: '#e8f5e9',
            }}
          >
            🎉 <strong>Correct!</strong> Grand Total = {totA} + {totB} = {grandTotal} pts. Total players = {countA} + {countB} = {totalCount}. Combined Average = {grandTotal} ÷ {totalCount} = <strong>{trueCombined} pts</strong>!
          </motion.div>
        )}
      </motion.div>

      {solved && (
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
