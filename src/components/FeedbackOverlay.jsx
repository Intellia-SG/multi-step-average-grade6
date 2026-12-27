// src/components/FeedbackOverlay.jsx
import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playClickSound } from '../utils/audio.js';

export default function FeedbackOverlay({
  visible,
  correct,
  message,
  explanation,
  xpGained = 0,
  onDismiss,
  nextLabel = 'Continue →',
  autoAdvanceMs,
}) {
  useEffect(() => {
    if (visible && correct && autoAdvanceMs && onDismiss) {
      const t = setTimeout(onDismiss, autoAdvanceMs);
      return () => clearTimeout(t);
    }
  }, [visible, correct, autoAdvanceMs, onDismiss]);

  useEffect(() => {
    if (!visible) return;
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        onDismiss?.();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
        >
          <motion.div
            className={`w-full max-w-lg border-2 rounded-3xl p-5 sm:p-6 shadow-2xl flex flex-col items-center text-center ${
              correct
                ? 'border-emerald-400 bg-[#122828]/95 text-emerald-100'
                : 'border-rose-400 bg-[#2b1022]/95 text-rose-100'
            }`}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
          >
            <div className="text-4xl sm:text-5xl mb-2" aria-hidden="true">
              {correct ? '🎉' : '💡'}
            </div>
            <h3 className="font-display font-black text-xl sm:text-2xl text-white mb-2">
              {message}
            </h3>

            {correct && xpGained > 0 && (
              <div className="inline-flex items-center gap-1.5 bg-amber-400/20 border border-amber-400/50 px-4 py-1 rounded-full text-amber-300 font-black text-sm mb-3">
                <span>✨</span>
                <span>+{xpGained} XP Earned</span>
              </div>
            )}

            {explanation && (
              <div className="w-full bg-black/40 border border-white/10 rounded-2xl p-3.5 mb-4 text-left max-h-40 overflow-y-auto">
                <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Step-by-Step Reason:
                </p>
                <p className="text-xs sm:text-sm font-bold text-white leading-relaxed">
                  {explanation}
                </p>
              </div>
            )}

            {onDismiss && (
              <button
                onClick={() => {
                  playClickSound();
                  onDismiss();
                }}
                className="btn-gold font-display font-black text-sm sm:text-base px-8 py-2.5 rounded-full shadow-lg hover:scale-105 transition cursor-pointer"
              >
                {correct ? nextLabel : 'Continue →'}
              </button>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
