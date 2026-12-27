// src/components/AppHeader.jsx
// Fixed top navbar matching ref_g8 TopNav.jsx layout
import React, { useEffect, useRef, useState } from 'react';
import { playClickSound } from '../utils/audio.js';

const PHASES = [
  { num: '01', key: 'wonder', label: 'Wonder', icon: '🔍' },
  { num: '02', key: 'story', label: 'Story', icon: '📖' },
  { num: '03', key: 'simulate', label: 'Simulate', icon: '🧪' },
  { num: '04', key: 'play', label: 'Play', icon: '🎮' },
  { num: '05', key: 'reflect', label: 'Reflect', icon: '📝' },
];

export default function AppHeader({
  currentPhase,
  onPhaseClick,
  audioEnabled,
  onToggleAudio,
  onHome,
  slideInfo = null,
  hasProgress = false,
}) {
  const headerRef = useRef(null);
  const [showConfirmHome, setShowConfirmHome] = useState(false);

  useEffect(() => {
    if (currentPhase === 'intro' || currentPhase === 'celebration') {
      document.documentElement.style.setProperty('--header-h', '0px');
      return;
    }
    if (!headerRef.current) return;
    const update = () => {
      if (headerRef.current) {
        const h = Math.round(headerRef.current.offsetHeight);
        if (h > 0) {
          document.documentElement.style.setProperty('--header-h', `${h}px`);
        }
      }
    };
    update();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(update);
    ro.observe(headerRef.current);
    return () => ro.disconnect();
  }, [currentPhase, slideInfo]);

  // Intro & celebration show only minimal or no navbar (on intro, show audio toggle in top right)
  if (currentPhase === 'intro') {
    return (
      <div className="fixed top-3 right-4 z-50">
        <button
          onClick={() => {
            playClickSound();
            onToggleAudio();
          }}
          className={`px-3 py-1.5 rounded-full font-display font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all duration-200 cursor-pointer border shadow-lg hover:scale-105 ${
            !audioEnabled
              ? 'bg-rose-950/85 border-rose-400/50 text-rose-300'
              : 'bg-emerald-950/85 border-emerald-400/50 text-emerald-300'
          }`}
        >
          <span className="text-sm">{!audioEnabled ? '🔇' : '🔊'}</span>
          <span className="font-bold hidden sm:inline">{!audioEnabled ? 'Muted' : 'Sound'}</span>
        </button>
      </div>
    );
  }

  if (currentPhase === 'celebration') {
    return null;
  }

  const handleHomeClick = () => {
    playClickSound();
    if (hasProgress) {
      setShowConfirmHome(true);
    } else {
      onHome();
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className="w-full fixed top-0 left-0 right-0 px-3 sm:px-6 py-2.5 sm:py-3 flex flex-col items-center z-50 pointer-events-none"
      >
        {/* Top Navbar Main Row */}
        <div className="w-full flex items-center justify-between pointer-events-none max-w-7xl gap-2">
          {/* Top Left: Home Button Pill */}
          <button
            onClick={handleHomeClick}
            className="pointer-events-auto bg-[#180c3c]/90 hover:bg-[#25145b] border border-white/25 text-white font-display font-extrabold text-xs sm:text-sm md:text-base px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-lg backdrop-blur-md flex items-center gap-1.5 sm:gap-2 cursor-pointer transition-all duration-200 hover:scale-105 shrink-0"
            title="Return to Home screen"
          >
            <span className="text-base sm:text-lg">🏠</span>
            <span className="font-black tracking-wide text-xs sm:text-sm md:text-base">Home</span>
          </button>

          {/* Top Center: Capsule Progress Bar */}
          <nav
            className="pointer-events-auto bg-[#160a36]/95 border border-white/20 rounded-full px-2.5 sm:px-3.5 py-1.5 shadow-2xl backdrop-blur-md flex items-center gap-1 sm:gap-2 shrink-0 overflow-x-auto max-w-[65vw] sm:max-w-none"
            aria-label="Module phase navigation"
          >
            {PHASES.map((p, idx) => {
              const isActive = currentPhase === p.key;

              return (
                <React.Fragment key={p.key}>
                  {idx > 0 && <span className="w-1 sm:w-2 h-[2px] bg-white/20 shrink-0 hidden sm:block" />}

                  <button
                    onClick={() => {
                      playClickSound();
                      onPhaseClick(p.key);
                    }}
                    aria-current={isActive ? 'step' : undefined}
                    title={`Go to ${p.label}`}
                    className={`px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full font-display font-black text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all duration-200 shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#3b1c8c] text-white border-2 border-white shadow-[0_0_16px_rgba(255,255,255,0.45)] scale-105'
                        : 'bg-transparent text-slate-200 hover:text-white border border-transparent hover:border-white/10'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full text-[10px] sm:text-xs font-black flex items-center justify-center shrink-0 ${
                        isActive
                          ? 'bg-amber-400 text-slate-950 shadow-sm'
                          : 'bg-white/15 text-slate-200'
                      }`}
                    >
                      {p.num}
                    </span>
                    <span className="text-xs sm:text-sm hidden md:inline">{p.icon}</span>
                    <span className="font-black tracking-tight text-xs sm:text-sm">{p.label}</span>
                  </button>
                </React.Fragment>
              );
            })}
          </nav>

          {/* Top Right: Sound On/Muted + Reset */}
          <div className="pointer-events-auto flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              onClick={() => {
                playClickSound();
                onToggleAudio();
              }}
              aria-label={audioEnabled ? 'Mute narration' : 'Unmute narration'}
              className={`px-2.5 sm:px-3 py-1.5 rounded-full font-display font-black text-xs sm:text-sm flex items-center gap-1 sm:gap-1.5 transition-all duration-200 cursor-pointer border shadow-lg hover:scale-105 shrink-0 ${
                !audioEnabled
                  ? 'bg-rose-950/80 border-rose-400/50 text-rose-300'
                  : 'bg-emerald-950/80 border-emerald-400/50 text-emerald-300'
              }`}
            >
              <span className="text-sm">{!audioEnabled ? '🔇' : '🔊'}</span>
              <span className="font-bold hidden sm:inline">{!audioEnabled ? 'Muted' : 'Sound'}</span>
            </button>

            <button
              onClick={handleHomeClick}
              title="Reset or Exit"
              aria-label="Reset or Exit"
              className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-purple-900/80 hover:bg-purple-800 border border-white/20 text-white font-black text-sm sm:text-base flex items-center justify-center shadow-lg transition-all duration-200 cursor-pointer hover:scale-105 shrink-0"
            >
              ✕
            </button>
          </div>
        </div>

        {/* Story Slide Progress Track Bar */}
        {currentPhase === 'story' && slideInfo && (
          <div className="pointer-events-auto mt-2 w-full max-w-lg flex items-center gap-3 fade-in-up">
            <div className="flex-1 bg-white/15 h-2.5 rounded-full overflow-hidden shadow-inner border border-white/10">
              <div
                className="bg-amber-400 h-full rounded-full transition-all duration-300 shadow-[0_0_12px_rgba(250,204,21,0.8)]"
                style={{ width: `${(slideInfo.current / slideInfo.total) * 100}%` }}
              />
            </div>
            <span className="font-display font-black text-xs sm:text-sm text-white shrink-0">
              Slide {slideInfo.current} of {slideInfo.total}
            </span>
          </div>
        )}
      </header>

      {/* Confirmation Modal */}
      {showConfirmHome && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm fade-in-up">
          <div className="w-full max-w-md bg-[#180a36] border-2 border-purple-400/60 rounded-3xl p-6 shadow-2xl text-center">
            <span className="text-4xl mb-2 block">⚠️</span>
            <h3 className="font-display font-extrabold text-xl sm:text-2xl text-white mb-2">
              Return Home?
            </h3>
            <p className="text-slate-200 text-sm sm:text-base mb-5 font-semibold leading-relaxed">
              Returning Home will end your active session and reset your current progress. Are you sure?
            </p>
            <div className="flex items-center justify-center gap-3">
              <button
                onClick={() => setShowConfirmHome(false)}
                className="btn-secondary text-sm sm:text-base py-2 px-5 rounded-full font-bold cursor-pointer"
              >
                Keep Learning
              </button>
              <button
                onClick={() => {
                  setShowConfirmHome(false);
                  onHome();
                }}
                className="btn-gold text-sm sm:text-base py-2 px-5 rounded-full font-bold cursor-pointer"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
