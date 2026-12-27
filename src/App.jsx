// src/App.jsx
import React, { useState, useCallback, useEffect } from 'react';
import IntroScreen from './components/IntroScreen.jsx';
import AppHeader from './components/AppHeader.jsx';
import FloatingSymbols from './components/FloatingSymbols.jsx';

import WonderPhase from './features/wonder/WonderPhase.jsx';
import StoryPhase from './features/story/StoryPhase.jsx';
import SimulatePhase from './features/simulate/SimulatePhase.jsx';
import PracticePhase from './features/practice/PracticePhase.jsx';
import ReflectPhase, { CelebrationScreen } from './features/reflect/ReflectPhase.jsx';

import { useAudio } from './core/audio/useAudio.js';
import { resetSession } from './core/questions/questionFactory.js';
import { checkBadges } from './core/questions/questionBank.js';

const PHASE_ORDER = ['intro', 'wonder', 'story', 'simulate', 'play', 'reflect', 'celebration'];

export default function App() {
  const [phase, setPhase] = useState('intro');
  const [slideInfo, setSlideInfo] = useState(null);

  // Centralized progress state across all phases
  const [simCompleted, setSimCompleted] = useState([false, false, false]);
  const [worldResults, setWorldResults] = useState(Array(10).fill(null));
  const [xp, setXp] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [totalCorrect, setTotalCorrect] = useState(0);
  const [totalAnswered, setTotalAnswered] = useState(0);
  const [bossWon, setBossWon] = useState(false);
  const [reflectDone, setReflectDone] = useState(false);
  const [badges, setBadges] = useState([]);

  const { audioEnabled, toggleAudio, playNarration, stop } = useAudio();

  // Evaluate unlocked badges reactively
  useEffect(() => {
    const unlocked = checkBadges({
      totalScore: xp,
      correctAnswers: totalCorrect,
      maxStreak: bestStreak,
      simulateDone: simCompleted.every(Boolean),
      worldResults: worldResults.map((stars) =>
        stars != null ? { correct: stars === 3 ? 10 : stars === 2 ? 7 : 5, total: 10 } : null
      ),
      bossWon,
      practiceAnsweredCount: totalAnswered,
      reflectDone,
    });
    if (unlocked.length > 0) {
      setBadges((prev) => Array.from(new Set([...prev, ...unlocked.map((b) => b.id)])));
    }
  }, [xp, totalCorrect, bestStreak, simCompleted, worldResults, bossWon, totalAnswered, reflectDone]);

  const go = useCallback(
    (targetPhase) => {
      stop();
      setPhase(targetPhase);
    },
    [stop]
  );

  const advance = useCallback(() => {
    stop();
    const idx = PHASE_ORDER.indexOf(phase);
    if (idx < PHASE_ORDER.length - 1) setPhase(PHASE_ORDER[idx + 1]);
  }, [phase, stop]);

  const resetProgress = useCallback(() => {
    setSimCompleted([false, false, false]);
    setWorldResults(Array(10).fill(null));
    setXp(0);
    setStreak(0);
    setBestStreak(0);
    setTotalCorrect(0);
    setTotalAnswered(0);
    setBossWon(false);
    setReflectDone(false);
    setBadges([]);
    resetSession();
  }, []);

  const goHome = useCallback(() => {
    stop();
    resetProgress();
    setPhase('intro');
  }, [stop, resetProgress]);

  const restart = useCallback(() => {
    stop();
    resetProgress();
    setPhase('wonder');
  }, [stop, resetProgress]);

  const handleCompleteSimStation = useCallback((idx) => {
    setSimCompleted((prev) => {
      const next = [...prev];
      next[idx] = true;
      return next;
    });
    setXp((x) => x + 20);
  }, []);

  const handleUpdateScore = useCallback(({ xpDelta = 0, isCorrect, worldIdx, stars, bossWon: wonBoss } = {}) => {
    if (xpDelta) setXp((x) => x + xpDelta);
    if (isCorrect !== undefined) {
      setTotalAnswered((n) => n + 1);
      if (isCorrect) {
        setTotalCorrect((c) => c + 1);
        setStreak((s) => {
          const next = s + 1;
          setBestStreak((b) => Math.max(b, next));
          return next;
        });
      } else {
        setStreak(0);
      }
    }
    if (wonBoss) setBossWon(true);
    if (worldIdx !== undefined && stars !== undefined) {
      setWorldResults((prev) => {
        const next = [...prev];
        next[worldIdx] = Math.max(next[worldIdx] || 0, stars);
        return next;
      });
    }
  }, []);

  const totalStars = worldResults.reduce((a, b) => a + (b || 0), 0);
  const hasProgress = xp > 0 || totalStars > 0 || badges.length > 0 || simCompleted.some(Boolean);
  const audioProps = { playNarration, stop, audioEnabled };

  return (
    <div className="app-container h-full w-full flex flex-col relative overflow-hidden">
      <FloatingSymbols />
      <AppHeader
        currentPhase={phase}
        onPhaseClick={go}
        audioEnabled={audioEnabled}
        onToggleAudio={toggleAudio}
        onHome={goHome}
        slideInfo={phase === 'story' ? slideInfo : null}
        hasProgress={hasProgress}
      />

      <main className="app-main flex-1 flex flex-col min-h-0 w-full overflow-hidden relative z-10">
        {phase === 'intro' && <IntroScreen onBegin={() => go('wonder')} {...audioProps} />}
        {phase === 'wonder' && <WonderPhase onComplete={advance} {...audioProps} />}
        {phase === 'story' && (
          <StoryPhase
            onComplete={advance}
            onSlideChange={(current, total) => setSlideInfo({ current, total })}
            {...audioProps}
          />
        )}
        {phase === 'simulate' && (
          <SimulatePhase
            onComplete={advance}
            simCompleted={simCompleted}
            onCompleteStation={handleCompleteSimStation}
            {...audioProps}
          />
        )}
        {phase === 'play' && (
          <PracticePhase
            onComplete={advance}
            xp={xp}
            streak={streak}
            badges={badges}
            worldResults={worldResults}
            onUpdateScore={handleUpdateScore}
            {...audioProps}
          />
        )}
        {phase === 'reflect' && (
          <ReflectPhase
            xp={xp}
            stars={totalStars}
            bestStreak={bestStreak}
            worldResults={worldResults}
            onHome={goHome}
            onRestart={restart}
            onComplete={() => {
              setReflectDone(true);
              setPhase('celebration');
            }}
            {...audioProps}
          />
        )}
        {phase === 'celebration' && (
          <CelebrationScreen
            xp={xp}
            stars={totalStars}
            bestStreak={bestStreak}
            onHome={goHome}
            onRestart={restart}
          />
        )}
      </main>
    </div>
  );
}
