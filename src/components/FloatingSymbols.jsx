// src/components/FloatingSymbols.jsx
import React from 'react';

export default function FloatingSymbols() {
  const symbols = [
    { text: 'x̄ = Σ ÷ n', top: '12%', left: '6%', size: '20px' },
    { text: 'Total = Avg × n', top: '18%', left: '82%', size: '18px' },
    { text: '⚖️', top: '74%', left: '8%', size: '26px' },
    { text: '📊', top: '82%', left: '84%', size: '26px' },
    { text: '÷', top: '44%', left: '92%', size: '28px' },
    { text: 'Σ', top: '26%', left: '48%', size: '22px' },
    { text: '📋', top: '68%', left: '48%', size: '22px' },
    { text: '🏆', top: '88%', left: '32%', size: '24px' },
    { text: '🦉', top: '35%', left: '4%', size: '24px' },
  ];

  return (
    <div className="floating-bg-container pointer-events-none select-none z-0" aria-hidden="true">
      {symbols.map((s, idx) => (
        <span
          key={idx}
          className="floating-bg-item opacity-15 font-mono select-none"
          style={{
            top: s.top,
            left: s.left,
            fontSize: s.size,
            animationDelay: `${idx * 2}s`,
          }}
        >
          {s.text}
        </span>
      ))}
    </div>
  );
}
