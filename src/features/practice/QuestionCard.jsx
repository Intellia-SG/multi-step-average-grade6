// src/features/practice/QuestionCard.jsx
import React from 'react';
import ValueBondDiagram from '../../components/ValueBondDiagram.jsx';
import CompareMeansDiagram from '../../components/CompareMeansDiagram.jsx';
import AverageBarDiagram from '../../components/AverageBarDiagram.jsx';
import { playClickSound } from '../../utils/audio.js';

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
  showHint = false,
  hintLevel = 0,
  onUseHint,
  worldAccent = '#facc15',
}) {
  if (!question) return null;
  const { type, questionText, visual, visualData, options, correctAnswer, explanation, hint1, hint2 } = question;
  const topicLabel = TYPE_LABELS[type] || type.replace(/_/g, ' ');

  return (
    <div className="w-full flex flex-col items-center gap-2.5 max-w-3xl mx-auto">
      {/* Topic badge */}
      <div
        className="inline-flex items-center gap-2 bg-[#2a1752] border px-4 py-1 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider shrink-0"
        style={{ borderColor: `${worldAccent}66`, color: worldAccent }}
      >
        <span>📊</span>
        <span>{topicLabel}</span>
      </div>

      {/* Question text */}
      <h3 className="font-display font-black text-xl sm:text-2xl md:text-[1.65rem] text-white text-center leading-snug max-w-3xl px-2">
        {questionText}
      </h3>

      {/* Visual Diagram Aid */}
      {visual && (
        <div className="w-full max-w-lg bg-[#120726]/90 border border-purple-400/35 rounded-2xl p-2 flex items-center justify-center shadow-lg">
          {visual === 'value_bond' && <ValueBondDiagram data={visualData} compact />}
          {visual === 'compare_means' && <CompareMeansDiagram data={visualData} compact />}
          {visual === 'average_bars' && <AverageBarDiagram data={visualData} compact />}
        </div>
      )}

      {/* Guided Hint Banner */}
      {showHint && !confirmed && hintLevel > 0 && (
        <div className="w-full max-w-2xl bg-amber-950/70 border border-amber-400/60 rounded-xl p-3 text-left fade-in-up">
          <div className="flex items-center gap-1.5 text-amber-300 font-bold text-xs sm:text-sm uppercase mb-0.5">
            <span>💡</span>
            <span>Tally's Hint #{hintLevel}</span>
          </div>
          <p className="text-sm sm:text-base text-slate-100 font-bold leading-snug">
            {hintLevel === 1 ? hint1 : (hint2 || hint1)}
          </p>
        </div>
      )}

      {/* Options grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full max-w-2xl">
        {options.map((opt, idx) => {
          let cls =
            'border-white/15 bg-[#170b33]/90 text-slate-100 hover:border-amber-400/55 hover:bg-[#201042]';
          if (confirmed) {
            if (opt === correctAnswer) {
              cls = 'border-emerald-400 bg-emerald-950/85 text-emerald-200 ring-2 ring-emerald-400';
            } else if (opt === selected) {
              cls = 'border-rose-400 bg-rose-950/85 text-rose-200 ring-2 ring-rose-400';
            } else {
              cls = 'border-white/10 bg-[#120826]/60 text-slate-400 opacity-60';
            }
          } else if (selected === opt) {
            cls = 'border-amber-400 bg-[#351b68] text-white shadow-[0_0_16px_rgba(250,204,21,0.45)] scale-[1.01]';
          }

          return (
            <button
              key={opt}
              type="button"
              onClick={() => {
                if (confirmed) return;
                playClickSound();
                onSelect(opt);
              }}
              disabled={confirmed}
              className={`py-3 px-4 rounded-2xl border-2 font-display font-bold text-base sm:text-lg md:text-xl flex items-center justify-between text-left transition-all duration-150 cursor-pointer disabled:cursor-default ${cls}`}
            >
              <span className="flex-1">{opt}</span>
              <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-white/10 flex items-center justify-center text-xs sm:text-sm text-slate-200 ml-2 shrink-0">
                {String.fromCharCode(65 + idx)}
              </span>
            </button>
          );
        })}
      </div>

      {/* Hint trigger button (Guided Mode) */}
      {showHint && !confirmed && hintLevel < 2 && onUseHint && (
        <button
          type="button"
          onClick={() => {
            playClickSound();
            onUseHint();
          }}
          className="text-sm sm:text-base text-amber-300 hover:text-amber-200 font-extrabold flex items-center gap-1.5 underline cursor-pointer mt-0.5"
        >
          <span>💡 Need a hint from Tally? ({2 - hintLevel} left)</span>
        </button>
      )}

      {/* Post-confirmation explanation */}
      {confirmed && explanation && (
        <div className="w-full max-w-2xl bg-white/5 border-l-4 border-amber-400 rounded-xl p-3 text-left text-sm sm:text-base text-slate-100 leading-relaxed">
          <strong className="text-amber-300">Step-by-Step Reason: </strong>
          {explanation}
        </div>
      )}
    </div>
  );
}
