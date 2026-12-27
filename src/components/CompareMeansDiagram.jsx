// src/components/CompareMeansDiagram.jsx
import React from 'react';

/**
 * Compare Means & Combined Groups Diagram.
 * Renders Group A, Group B, and optional Combined mystery "?" bar (never leaks the answer).
 */
export default function CompareMeansDiagram({ data = {}, compact = false }) {
  const {
    groupA = { name: 'Group A', count: 20, avg: 70 },
    groupB = { name: 'Group B', count: 30, avg: 80 },
    showCombinedMystery = false,
    unit = '',
  } = data;

  const width = compact ? 380 : 440;
  const height = compact ? 148 : 168;

  const maxVal = Math.max(groupA.avg || 0, groupB.avg || 0, 100) * 1.15;
  const chartHeight = 86;
  const baselineY = height - 32;

  const getBarHeight = (val) => Math.max(12, Math.round((val / maxVal) * chartHeight));

  const barWidth = 64;
  const numBars = showCombinedMystery ? 3 : 2;
  const spacing = width / (numBars + 1);
  const mysteryVal = Math.round(((groupA.avg || 70) + (groupB.avg || 80)) / 2);

  return (
    <div className="average-visual-container">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        height={compact ? 136 : 156}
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
          stroke="rgba(255,255,255,0.28)"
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
            fill="#38bdf8"
            fillOpacity="0.82"
            stroke="#38bdf8"
            strokeWidth="2"
          />
          <text
            x={barWidth / 2}
            y={baselineY - getBarHeight(groupA.avg) - 7}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            {groupA.avg} {unit}
          </text>
          <text
            x={barWidth / 2}
            y={baselineY + 15}
            textAnchor="middle"
            fill="#38bdf8"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            {groupA.name}
          </text>
          <text
            x={barWidth / 2}
            y={baselineY + 27}
            textAnchor="middle"
            fill="rgba(255,255,255,0.65)"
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
            fillOpacity="0.82"
            stroke="#ec407a"
            strokeWidth="2"
          />
          <text
            x={barWidth / 2}
            y={baselineY - getBarHeight(groupB.avg) - 7}
            textAnchor="middle"
            fill="#ffffff"
            fontSize="11.5"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            {groupB.avg} {unit}
          </text>
          <text
            x={barWidth / 2}
            y={baselineY + 15}
            textAnchor="middle"
            fill="#ec407a"
            fontSize="10.5"
            fontWeight="800"
            fontFamily="var(--font-display)"
          >
            {groupB.name}
          </text>
          <text
            x={barWidth / 2}
            y={baselineY + 27}
            textAnchor="middle"
            fill="rgba(255,255,255,0.65)"
            fontSize="9"
          >
            ({groupB.count} items)
          </text>
        </g>

        {/* Optional Combined Mystery Bar (never leaks the answer!) */}
        {showCombinedMystery && (
          <g transform={`translate(${spacing * 3 - barWidth / 2}, 0)`}>
            <rect
              x="0"
              y={baselineY - getBarHeight(mysteryVal)}
              width={barWidth}
              height={getBarHeight(mysteryVal)}
              rx="6"
              fill="rgba(250, 204, 21, 0.16)"
              stroke="#facc15"
              strokeWidth="2.5"
              strokeDasharray="5,4"
            />
            <text
              x={barWidth / 2}
              y={baselineY - getBarHeight(mysteryVal) / 2 + 6}
              textAnchor="middle"
              fill="#fde047"
              fontSize="18"
              fontWeight="900"
              fontFamily="var(--font-display)"
            >
              ?
            </text>
            <text
              x={barWidth / 2}
              y={baselineY + 15}
              textAnchor="middle"
              fill="#fde047"
              fontSize="10.5"
              fontWeight="800"
              fontFamily="var(--font-display)"
            >
              Combined
            </text>
            <text
              x={barWidth / 2}
              y={baselineY + 27}
              textAnchor="middle"
              fill="rgba(255,255,255,0.65)"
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
