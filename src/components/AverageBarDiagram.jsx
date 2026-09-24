// src/components/AverageBarDiagram.jsx
import React from 'react';

/**
 * Bar Chart with Average Leveling Line.
 * Renders individual data point bars and a dashed horizontal average line.
 */
export default function AverageBarDiagram({ data = {}, compact = false }) {
  const { values = [18, 22, 15, 25], average = 20, unit = '' } = data;

  const width = compact ? 380 : 440;
  const height = compact ? 150 : 170;

  const maxVal = Math.max(...values, average, 30) * 1.2;
  const chartHeight = 90;
  const baselineY = height - 28;

  const getBarHeight = (val) => Math.max(8, Math.round((val / maxVal) * chartHeight));
  const avgY = baselineY - getBarHeight(average);

  const numBars = values.length;
  const barWidth = Math.min(48, Math.floor((width - 80) / numBars - 12));
  const spacing = (width - 60) / numBars;

  return (
    <div className="average-visual-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={compact ? 140 : 160}
        role="img"
        aria-label="Bar chart showing values and level average line"
        style={{ maxWidth: width, overflow: 'visible' }}
      >
        {/* Baseline */}
        <line
          x1={20}
          y1={baselineY}
          x2={width - 20}
          y2={baselineY}
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="2"
        />

        {/* Dashed Average Line across chart */}
        <line
          x1={20}
          y1={avgY}
          x2={width - 20}
          y2={avgY}
          stroke="#ffd54f"
          strokeWidth="2"
          strokeDasharray="5,4"
        />
        <text
          x={width - 24}
          y={avgY - 6}
          textAnchor="end"
          fill="#ffd54f"
          fontSize="10"
          fontWeight="800"
          fontFamily="var(--font-display)"
        >
          Avg: {average} {unit}
        </text>

        {/* Individual Value Bars */}
        {values.map((val, i) => {
          const barX = 35 + spacing * i + (spacing - barWidth) / 2;
          const barH = getBarHeight(val);
          const barY = baselineY - barH;
          const isAboveAvg = val >= average;

          return (
            <g key={`bar-${i}`}>
              <rect
                x={barX}
                y={barY}
                width={barWidth}
                height={barH}
                rx="5"
                fill={isAboveAvg ? '#4caf50' : '#29b6f6'}
                fillOpacity="0.8"
                stroke={isAboveAvg ? '#4caf50' : '#29b6f6'}
                strokeWidth="1.5"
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
                y={baselineY + 16}
                textAnchor="middle"
                fill="rgba(255,255,255,0.6)"
                fontSize="10"
              >
                #{i + 1}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
