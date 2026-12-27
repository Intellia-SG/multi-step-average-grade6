// src/components/ValueBondDiagram.jsx
import React from 'react';

/**
 * Singapore Math Number/Value Bond Diagram.
 * Renders a Whole (Total) circle at the top and branching part circles below.
 * Dynamically groups repeated parts if count > 5 so circles never overlap.
 */
export default function ValueBondDiagram({ data = {}, compact = false }) {
  const { total = '?', parts = [], missing = null, totalLabel = 'TOTAL' } = data;
  const width = compact ? 380 : 440;
  const height = compact ? 148 : 168;

  // Avoid overcrowding if there are more than 5 identical parts
  let displayParts = [...parts];
  if (displayParts.length > 5 && displayParts.every((p) => p === displayParts[0])) {
    displayParts = [
      displayParts[0],
      displayParts[0],
      `… (×${displayParts.length})`,
      displayParts[0],
    ];
  } else if (displayParts.length > 5) {
    displayParts = [...displayParts.slice(0, 4), `+${displayParts.length - 4} more`];
  }

  const allParts = [...displayParts];
  if (missing !== undefined && missing !== null) {
    allParts.push(missing);
  }

  const numParts = Math.max(2, allParts.length);
  const topX = width / 2;
  const topY = 34;
  const bottomY = height - 34;
  const partSpacing = width / (numParts + 1);
  const partRadius = numParts <= 4 ? 23 : numParts === 5 ? 20 : 18;

  return (
    <div className="average-visual-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={compact ? 136 : 156}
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
        {allParts.map((partVal, i) => {
          const partX = partSpacing * (i + 1);
          const isMissing = missing !== null && i === allParts.length - 1;
          return (
            <line
              key={`line-${i}`}
              x1={topX}
              y1={topY}
              x2={partX}
              y2={bottomY}
              stroke={isMissing ? 'rgba(250, 204, 21, 0.7)' : 'rgba(255, 255, 255, 0.35)'}
              strokeWidth="2.5"
              strokeDasharray={isMissing ? '5,4' : 'none'}
            />
          );
        })}

        {/* Top Whole / Total Circle */}
        <g transform={`translate(${topX}, ${topY})`}>
          <circle
            r="30"
            fill="rgba(30, 30, 100, 0.9)"
            stroke="#facc15"
            strokeWidth="3"
            filter="url(#goldGlow)"
          />
          <text
            y="-5"
            textAnchor="middle"
            fill="rgba(255,255,255,0.75)"
            fontSize="9.5"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            {totalLabel}
          </text>
          <text
            y="12"
            textAnchor="middle"
            fill={total === '?' ? '#facc15' : '#ffffff'}
            fontSize={String(total).length > 5 ? '11' : '13'}
            fontWeight="900"
            fontFamily="var(--font-display)"
          >
            {total}
          </text>
        </g>

        {/* Bottom Part Circles */}
        {allParts.map((p, i) => {
          const partX = partSpacing * (i + 1);
          const isMissing = missing !== null && i === allParts.length - 1;
          const labelStr = String(p);
          const fontSize = labelStr.length > 6 ? '9.5' : labelStr.length > 4 ? '10.5' : '12';
          return (
            <g key={`part-${i}`} transform={`translate(${partX}, ${bottomY})`}>
              <circle
                r={partRadius}
                fill={isMissing ? 'rgba(250, 204, 21, 0.22)' : 'rgba(20, 20, 60, 0.9)'}
                stroke={isMissing ? '#facc15' : '#38bdf8'}
                strokeWidth={isMissing ? '2.5' : '2'}
                strokeDasharray={isMissing ? '4,3' : 'none'}
              />
              <text
                y="4"
                textAnchor="middle"
                fill={isMissing ? '#fde047' : '#ffffff'}
                fontSize={fontSize}
                fontWeight="800"
                fontFamily="var(--font-display)"
              >
                {labelStr}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
