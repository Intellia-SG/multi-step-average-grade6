// src/components/CompareMeansDiagram.jsx
import React from 'react';

/**
 * Compare Means & Combined Groups Diagram.
 * Renders Group A, Group B, and optional Combined Group bars with counts & average values.
 */
export default function CompareMeansDiagram({ data = {}, compact = false }) {
  const { groupA = { name: 'Group A', count: 20, avg: 70 }, groupB = { name: 'Group B', count: 30, avg: 80 }, combinedAvg, trapAvg, unit = '' } = data;

  const width = compact ? 380 : 440;
  const height = compact ? 150 : 170;

  const maxVal = Math.max(groupA.avg || 0, groupB.avg || 0, combinedAvg || 0, 100) * 1.15;
  const chartHeight = 90;
  const baselineY = height - 32;

  const getBarHeight = (val) => Math.max(12, Math.round((val / maxVal) * chartHeight));

  const barWidth = 64;
  const hasCombined = combinedAvg !== undefined && combinedAvg !== null;
  const numBars = hasCombined ? 3 : 2;
  const spacing = width / (numBars + 1);

  return (
    <div className="average-visual-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={compact ? 140 : 160}
        role="img"
        aria-label="Comparison chart of group averages"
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

        {/* Group A Bar */}
        <g transform={`translate(${spacing * 1 - barWidth / 2}, 0)`}>
          <rect
            x="0"
            y={baselineY - getBarHeight(groupA.avg)}
            width={barWidth}
            height={getBarHeight(groupA.avg)}
            rx="6"
            fill="#29b6f6"
            fillOpacity="0.8"
            stroke="#29b6f6"
            strokeWidth="2"
          />
          <text
            x={barWidth / 2}
            y={baselineY - getBarHeight(groupA.avg) - 8}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            {groupA.avg} {unit}
          </text>
          <text
            x={barWidth / 2}
            y={baselineY + 16}
            textAnchor="middle"
            fill="#29b6f6"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-display)"
          >
            {groupA.name}
          </text>
          <text
            x={barWidth / 2}
            y={baselineY + 28}
            textAnchor="middle"
            fill="rgba(255,255,255,0.6)"
            fontSize="9"
          >
            ({groupA.count} items)
          </text>
        </g>

        {/* Group B Bar */}
        <g transform={`translate(${spacing * 2 - barWidth / 2}, 0)`}>
          <rect
            x="0"
            y={baselineY - getBarHeight(groupB.avg)}
            width={barWidth}
            height={getBarHeight(groupB.avg)}
            rx="6"
            fill="#ec407a"
            fillOpacity="0.8"
            stroke="#ec407a"
            strokeWidth="2"
          />
          <text
            x={barWidth / 2}
            y={baselineY - getBarHeight(groupB.avg) - 8}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="12"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            {groupB.avg} {unit}
          </text>
          <text
            x={barWidth / 2}
            y={baselineY + 16}
            textAnchor="middle"
            fill="#ec407a"
            fontSize="11"
            fontWeight="700"
            fontFamily="var(--font-display)"
          >
            {groupB.name}
          </text>
          <text
            x={barWidth / 2}
            y={baselineY + 28}
            textAnchor="middle"
            fill="rgba(255,255,255,0.6)"
            fontSize="9"
          >
            ({groupB.count} items)
          </text>
        </g>

        {/* Optional Combined Bar */}
        {hasCombined && (
          <g transform={`translate(${spacing * 3 - barWidth / 2}, 0)`}>
            <rect
              x="0"
              y={baselineY - getBarHeight(combinedAvg)}
              width={barWidth}
              height={getBarHeight(combinedAvg)}
              rx="6"
              fill="#7c5cbf"
              fillOpacity="0.85"
              stroke="#ffd54f"
              strokeWidth="2.5"
            />
            <text
              x={barWidth / 2}
              y={baselineY - getBarHeight(combinedAvg) - 8}
              textAnchor="middle"
              fill="#ffd54f"
              fontSize="12"
              fontWeight="800"
              fontFamily="var(--font-display)"
            >
              {combinedAvg} {unit}
            </text>
            <text
              x={barWidth / 2}
              y={baselineY + 16}
              textAnchor="middle"
              fill="#ffd54f"
              fontSize="11"
              fontWeight="700"
              fontFamily="var(--font-display)"
            >
              Combined
            </text>
            <text
              x={barWidth / 2}
              y={baselineY + 28}
              textAnchor="middle"
              fill="rgba(255,255,255,0.6)"
              fontSize="9"
            >
              ({(groupA.count || 0) + (groupB.count || 0)} items)
            </text>
          </g>
        )}
      </svg>
    </div>
  );
}
