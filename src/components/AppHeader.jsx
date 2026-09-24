// src/components/AppHeader.jsx
import React, { useEffect, useRef } from 'react';
import PhaseNav from './PhaseNav.jsx';
import { HomeButton, AudioButton } from './TopBar.jsx';

/**
 * Fixed top-centre header cluster: [Home] [PhaseNav] [Audio]
 * Measures its own rendered height and synchronizes `--header-h` on :root
 * to eliminate viewport clipping on mobile and desktop viewports.
 */
export default function AppHeader({ currentPhase, onPhaseClick, audioEnabled, onToggleAudio, onHome }) {
  const headerRef = useRef(null);

  useEffect(() => {
    if (!headerRef.current || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const height = Math.round(entry.contentRect.height || entry.target.getBoundingClientRect().height);
        if (height > 0) {
          document.documentElement.style.setProperty('--header-h', `${height}px`);
        }
      }
    });

    ro.observe(headerRef.current);
    return () => ro.disconnect();
  }, [currentPhase]);

  if (currentPhase === 'intro') {
    return (
      <div ref={headerRef} className="app-header intro-header">
        <AudioButton audioEnabled={audioEnabled} onToggleAudio={onToggleAudio} />
      </div>
    );
  }

  return (
    <div ref={headerRef} className="app-header">
      <HomeButton onHome={onHome} show />
      <PhaseNav currentPhase={currentPhase} onPhaseClick={onPhaseClick} />
      <AudioButton audioEnabled={audioEnabled} onToggleAudio={onToggleAudio} />
    </div>
  );
}
