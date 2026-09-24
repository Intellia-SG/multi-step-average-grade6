// src/features/practice/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import ValueBondDiagram from '../../components/ValueBondDiagram.jsx';
import CompareMeansDiagram from '../../components/CompareMeansDiagram.jsx';
import AverageBarDiagram from '../../components/AverageBarDiagram.jsx';

const TYPE_LABELS = {
  find_average: 'Find the Average (LO1)',
  find_total_count: 'Total & Squad Count (LO2/3)',
  missing_value: 'Find Missing Value (LO4)',
  adding_value: 'Adding a Value (LO5)',
  removing_value: 'Removing a Value (LO6)',
  money_rate: 'Average Cost & Total',
  compare_averages: 'Compare Group Means',
  combine_groups: 'Combined Classes Average (LO7)',
  multi_step_composite: 'Multi-Step Word Problem (LO8)',
  grand_finale_mixed: 'Grand Championship Mixed Review',
};

export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent = '#ffc107',
}) {
  const { type, questionText, visual, visualData, options, correctAnswer, explanation, hint1 } = question;
  const topicLabel = TYPE_LABELS[type] || type.replace(/_/g, ' ');

  return (
    <div className="question-card glass-card">
      {/* Topic badge */}
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      {/* Question text */}
      <p className="question-text">{questionText}</p>

      {/* Visual Diagram Aid */}
      {visual === 'value_bond' && (
        <div className="question-visual">
          <ValueBondDiagram data={visualData} compact />
        </div>
      )}
      {visual === 'compare_means' && (
        <div className="question-visual">
          <CompareMeansDiagram data={visualData} compact />
        </div>
      )}
      {visual === 'average_bars' && (
        <div className="question-visual">
          <AverageBarDiagram data={visualData} compact />
        </div>
      )}

      {/* Hint bubble */}
      {showHint && !confirmed && hint1 && (
        <HintBubble>{hint1}</HintBubble>
      )}

      {/* Options grid */}
      <div className="options-grid">
        {options.map((opt) => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correctAnswer) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) {
            cls += ' selected';
          }
          return (
            <button
              key={opt}
              className={cls}
              onClick={() => onSelect(opt)}
              disabled={confirmed}
            >
              {opt}
            </button>
          );
        })}
      </div>

      {/* Explanation shown after answer confirmation */}
      {confirmed && explanation && (
        <div
          style={{
            marginTop: 14,
            padding: '10px 14px',
            background: 'rgba(255,255,255,0.06)',
            borderRadius: 'var(--radius-md)',
            borderLeft: '3px solid var(--gold)',
            fontSize: '0.92rem',
            lineHeight: 1.5,
          }}
        >
          <strong style={{ color: 'var(--gold)' }}>Step-by-Step Reason: </strong>
          {explanation}
        </div>
      )}
    </div>
  );
}
