// src/components/FloatingSymbols.jsx
import React, { useMemo } from 'react';

const SYMBOLS = ['x̄', 'Σ', '÷', '+', 'avg', '84', '100', 'kg', 'mm', '🦉', '⚖️', '📊'];

export default function FloatingSymbols() {
  const items = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      id: i,
      symbol: SYMBOLS[i % SYMBOLS.length],
      left: `${(i * 5.6 + 3) % 96}%`,
      top: `${(i * 7.3 + 5) % 92}%`,
      delay: `${(i * 1.3) % 8}s`,
      duration: `${18 + (i % 7) * 2}s`,
      size: `${1.8 + (i % 4) * 0.4}rem`,
    }));
  }, []);

  return (
    <div className="floating-numbers" aria-hidden="true">
      {items.map((it) => (
        <span
          key={it.id}
          className="floating-number"
          style={{
            left: it.left,
            top: it.top,
            fontSize: it.size,
            animationDelay: it.delay,
            animationDuration: it.duration,
          }}
        >
          {it.symbol}
        </span>
      ))}
    </div>
  );
}
