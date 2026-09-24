// src/components/ValueBondDiagram.jsx
import React from 'react';

/**
 * Singapore Math Number/Value Bond Diagram.
 * Renders a Whole (Total) circle at the top and branching part circles below.
 * Missing parts are highlighted with gold ring and '?'.
 */
export default function ValueBondDiagram({ data = {}, compact = false }) {
  const { total, parts = [], missing } = data;
  const width = compact ? 380 : 440;
  const height = compact ? 150 : 170;

  const allParts = [...parts];
  if (missing !== undefined && missing !== null) {
    allParts.push(missing);
  }

  const numParts = Math.max(2, allParts.length);
  const topX = width / 2;
  const topY = 36;
  const bottomY = height - 36;
  const partSpacing = width / (numParts + 1);

  return (
    <div className="average-visual-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={compact ? 140 : 160}
        role="img"
        aria-label="Value bond diagram showing total and parts"
        style={{ maxWidth: width, overflow: 'visible' }}
      >
        <defs>
          <filter id="goldGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="4" floodColor="#ffc107" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Branching lines from top circle to each part circle */}
        {allParts.map((_, i) => {
          const partX = partSpacing * (i + 1);
          return (
            <line
              key={`line-${i}`}
              x1={topX}
              y1={topY}
              x2={partX}
              y2={bottomY}
              stroke="rgba(255, 255, 255, 0.35)"
              strokeWidth="2.5"
              strokeDasharray={allParts[i] === missing ? '4,4' : 'none'}
            />
          );
        })}

        {/* Top Whole / Total Circle */}
        <g transform={`translate(${topX}, ${topY})`}>
          <circle
            r="30"
            fill="rgba(30, 30, 100, 0.85)"
            stroke="#ffd54f"
            strokeWidth="3"
            filter="url(#goldGlow)"
          />
          <text
            y="-4"
            textAnchor="middle"
            fill="rgba(255,255,255,0.7)"
            fontSize="10"
            fontWeight="700"
            fontFamily="var(--font-display)"
          >
            TOTAL
          </text>
          <text
            y="12"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="13"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            {total || '?'}
          </text>
        </g>

        {/* Bottom Part Circles */}
        {allParts.map((p, i) => {
          const partX = partSpacing * (i + 1);
          const isMissing = p === missing;
          return (
            <g key={`part-${i}`} transform={`translate(${partX}, ${bottomY})`}>
              <circle
                r="24"
                fill={isMissing ? 'rgba(255, 193, 7, 0.2)' : 'rgba(20, 20, 60, 0.85)'}
                stroke={isMissing ? '#ffc107' : '#29b6f6'}
                strokeWidth={isMissing ? '2.5' : '2'}
              />
              <text
                y="5"
                textAnchor="middle"
                fill={isMissing ? '#ffd54f' : '#ffffff'}
                fontSize="12"
                fontWeight="800"
                fontFamily="var(--font-display)"
              >
                {p}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
