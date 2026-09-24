// src/features/simulate/simulations/SpotTheSlipUp.jsx
// Station 4: Error-Detective Mission
// Inspect a worked solution, locate the seeded mistake, and choose the correct step.

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

export default function SpotTheSlipUp({ onComplete }) {
  const [selectedLine, setSelectedLine] = useState(null);
  const [lineConfirmed, setLineConfirmed] = useState(false);
  const [replacementChosen, setReplacementChosen] = useState(null);
  const [isFixed, setIsFixed] = useState(false);

  const bottomRef = useRef(null);

  // Worked Solution:
  // Problem: Class 6A has 20 pupils with an average score of 70.
  // Class 6B has 30 pupils with an average score of 80.
  // Find the combined average score of both classes.
  const steps = [
    { id: 1, text: 'Step 1: Total score for Class 6A = 20 × 70 = 1,400 points', isError: false },
    { id: 2, text: 'Step 2: Total score for Class 6B = 30 × 80 = 2,400 points', isError: false },
    { id: 3, text: 'Step 3: Combine averages = (70 + 80) ÷ 2 = 75 points', isError: true },
    { id: 4, text: 'Step 4: Final combined average concluded as 75 points', isError: true },
  ];

  const fixOptions = [
    { label: 'Step 3 Fix: Combined average = (1,400 + 2,400) ÷ 50 = 3,800 ÷ 50 = 76 points', isCorrect: true },
    { label: 'Step 3 Fix: Combined average = (1,400 + 2,400) ÷ 2 = 3,800 ÷ 2 = 1,900 points', isCorrect: false },
    { label: 'Step 3 Fix: Combined average = (70 × 80) ÷ 50 = 5,600 ÷ 50 = 112 points', isCorrect: false },
  ];

  const handleLineClick = (stepItem) => {
    if (lineConfirmed) return;
    setSelectedLine(stepItem.id);
    if (stepItem.isError) {
      sounds.correct();
      setLineConfirmed(true);
    } else {
      sounds.wrong();
    }
  };

  const handleFixPick = (fix) => {
    if (isFixed) return;
    setReplacementChosen(fix.label);
    if (fix.isCorrect) {
      sounds.correct();
      setIsFixed(true);
    } else {
      sounds.wrong();
    }
  };

  useEffect(() => {
    if (lineConfirmed || isFixed) {
      bottomRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [lineConfirmed, isFixed]);

  return (
    <div className="station-container">
      {/* Station Banner */}
      <div style={{ background: 'rgba(255,255,255,0.05)', padding: '8px 12px', borderRadius: 'var(--radius-md)' }}>
        <p style={{ margin: 0, fontSize: '0.88rem' }}>
          <strong>🔍 Error-Detective Mission:</strong> A student solved this combined-average problem sum, but made a critical slip-up! Tap the step that contains the mathematical error.
        </p>
      </div>

      {/* Problem Box */}
      <div style={{ background: 'rgba(10, 10, 46, 0.7)', border: '1px solid rgba(255, 193, 7, 0.3)', borderRadius: 'var(--radius-md)', padding: '10px 14px' }}>
        <span style={{ fontSize: '0.78rem', color: '#ffd54f', fontWeight: 800, textTransform: 'uppercase' }}>Word Problem</span>
        <p style={{ margin: '4px 0 0', fontSize: '0.9rem' }}>
          Class 6A has 20 pupils with average score 70. Class 6B has 30 pupils with average score 80. What is their combined average?
        </p>
      </div>

      {/* Worked Solution Steps */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {steps.map((st) => {
          const isSelected = selectedLine === st.id;
          let border = 'rgba(255,255,255,0.15)';
          let bg = 'rgba(255,255,255,0.04)';
          let statusBadge = null;

          if (lineConfirmed && st.isError) {
            border = '#ef5350';
            bg = 'rgba(239, 83, 80, 0.2)';
            statusBadge = '❌ THE SLIP-UP!';
          } else if (isSelected && !st.isError) {
            border = '#ffb74d';
            bg = 'rgba(255, 183, 77, 0.15)';
            statusBadge = '✓ This step is correct, keep searching!';
          }

          return (
            <button
              key={st.id}
              onClick={() => handleLineClick(st)}
              disabled={lineConfirmed}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '10px 12px',
                borderRadius: 'var(--radius-md)',
                border: `1.5px solid ${border}`,
                background: bg,
                color: '#ffffff',
                textAlign: 'left',
                cursor: lineConfirmed ? 'default' : 'pointer',
                transition: 'all 0.18s ease',
              }}
            >
              <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>{st.text}</span>
              {statusBadge && (
                <span style={{ fontSize: '0.78rem', fontWeight: 800, color: st.isError ? '#ef5350' : '#ffb74d', marginLeft: 8 }}>
                  {statusBadge}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Step 2: Fix the Error */}
      {lineConfirmed && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: 'rgba(76, 175, 80, 0.12)',
            border: '1.5px solid #4caf50',
            borderRadius: 'var(--radius-md)',
            padding: '12px 14px',
          }}
        >
          <p style={{ margin: '0 0 8px', fontSize: '0.92rem', fontWeight: 700, color: '#4caf50' }}>
            🎯 Great Detective Work! In Step 3, the student made the classic mistake of averaging the two averages together ((70 + 80) ÷ 2) instead of totaling all marks and dividing by 50 pupils!
          </p>
          <p style={{ margin: '0 0 10px', fontSize: '0.88rem' }}>
            Choose the correct replacement for Step 3:
          </p>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {fixOptions.map((fix) => {
              const isSelected = replacementChosen === fix.label;
              let bg = 'rgba(255,255,255,0.06)';
              if (isFixed && fix.isCorrect) bg = '#4caf50';
              else if (isSelected && !fix.isCorrect) bg = '#ef5350';

              return (
                <button
                  key={fix.label}
                  onClick={() => handleFixPick(fix)}
                  disabled={isFixed}
                  style={{
                    padding: '10px 12px',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(255,255,255,0.2)',
                    background: bg,
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '0.86rem',
                    textAlign: 'left',
                    cursor: isFixed ? 'default' : 'pointer',
                    transition: 'all 0.15s ease',
                  }}
                >
                  {isFixed && fix.isCorrect ? `✓ ${fix.label}` : fix.label}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}

      {isFixed && (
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
