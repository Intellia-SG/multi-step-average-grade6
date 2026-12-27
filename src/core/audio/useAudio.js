// src/core/audio/useAudio.js
import { useCallback, useEffect, useRef, useState } from 'react';
import { narrate, stopNarration, setMuted, isMuted } from '../../utils/audio.js';

/**
 * Hook exposing playNarration / stop and global audio-enabled state.
 */
export function useAudio() {
  const [audioEnabled, setAudioEnabledState] = useState(!isMuted());
  const activeRef = useRef(null);

  useEffect(() => {
    setMuted(!audioEnabled);
  }, [audioEnabled]);

  const playNarration = useCallback((segments, opts = {}) => {
    const token = Symbol('narration');
    activeRef.current = token;

    return narrate(segments, {
      ...opts,
      restart: true,
      shouldContinue: () => activeRef.current === token,
    });
  }, []);

  const stop = useCallback(() => {
    activeRef.current = null;
    stopNarration();
  }, []);

  const toggleAudio = useCallback(() => {
    setAudioEnabledState((prev) => {
      const next = !prev;
      setMuted(!next);
      if (!next) stopNarration();
      return next;
    });
  }, []);

  return { audioEnabled, toggleAudio, playNarration, stop };
}
