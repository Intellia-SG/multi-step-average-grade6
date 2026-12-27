// src/components/AverageBarDiagram.jsx
import React from 'react';

/**
 * Bar Chart with Optional Reference Average Line.
 * Never leaks the answer: only shows a dashed line when `referenceAvg` is passed
 * (e.g., Old Avg before adding/removing a value).
 */
export default function AverageBarDiagram({ data = {}, compact = false }) {
  const {
    values = [18, 22, 15, 25],
    labels = null,
    referenceAvg = null,
    referenceLabel = 'Old Avg',
    highlightIndex = -1,
    highlightType = 'add', // 'add' | 'remove'
    unit = '',
  } = data;

  const width = compact ? 380 : 440;
  const height = compact ? 148 : 168;

  const maxVal = Math.max(...values, referenceAvg || 0, 20) * 1.2;
  const chartHeight = 86;
  const baselineY = height - 28;

  const getBarHeight = (val) => Math.max(10, Math.round((val / maxVal) * chartHeight));
  const avgY = referenceAvg !== null && referenceAvg !== undefined
    ? baselineY - getBarHeight(referenceAvg)
    : null;

  const numBars = values.length;
  const barWidth = Math.min(44, Math.floor((width - 80) / Math.max(1, numBars) - 10));
  const spacing = (width - 60) / Math.max(1, numBars);

  return (
    <div className="average-visual-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={compact ? 136 : 156}
        role="img"
        aria-label="Bar chart showing data values"
        style={{ maxWidth: width, overflow: 'visible' }}
      >
        {/* Baseline */}
        <line
          x1={20}
          y1={baselineY}
          x2={width - 20}
          y2={baselineY}
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2"
        />

        {/* Optional Reference Line (e.g., Old Average before change) */}
        {avgY !== null && (
          <>
            <line
              x1={20}
              y1={avgY}
              x2={width - 20}
              y2={avgY}
              stroke="#facc15"
              strokeWidth="2"
              strokeDasharray="5,4"
            />
            <text
              x={width - 22}
              y={avgY - 6}
              textAnchor="end"
              fill="#fde047"
              fontSize="10"
              fontWeight="800"
              fontFamily="var(--font-display)"
            >
              {referenceLabel}: {referenceAvg} {unit}
            </text>
          </>
        )}

        {/* Individual Value Bars */}
        {values.map((val, i) => {
          const barX = 30 + spacing * i + (spacing - barWidth) / 2;
          const barH = getBarHeight(val);
          const barY = baselineY - barH;
          const isHighlighted = i === highlightIndex;
          const fill = isHighlighted
            ? highlightType === 'remove'
              ? '#f43f5e'
              : '#4ade80'
            : '#38bdf8';

          return (
            <g key={`bar-${i}`}>
              <rect
                x={barX}
                y={barY}
                width={barWidth}
                height={barH}
                rx="5"
                fill={fill}
                fillOpacity={isHighlighted && highlightType === 'remove' ? '0.32' : '0.82'}
                stroke={fill}
                strokeWidth="1.8"
                strokeDasharray={isHighlighted && highlightType === 'remove' ? '4,3' : 'none'}
              />
              <text
                x={barX + barWidth / 2}
                y={barY - 6}
                textAnchor="middle"
                fill="#ffffff"
                fontSize="11"
                fontWeight="800"
                fontFamily="var(--font-display)"
              >
                {val}
              </text>
              <text
                x={barX + barWidth / 2}
                y={baselineY + 15}
                textAnchor="middle"
                fill={isHighlighted ? fill : 'rgba(255,255,255,0.68)'}
                fontSize="9.5"
                fontWeight="700"
              >
                {labels?.[i] || `#${i + 1}`}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
