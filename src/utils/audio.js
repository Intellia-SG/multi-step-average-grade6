// src/utils/audio.js
// Unified Alice ElevenLabs audio playback engine + Web Audio UI chimes.
// Hard-stops overlapping voices via playback session tokens.

import { audioMap } from './audioMap.js';
import { VOICE_ID, VOICE_MODEL, VOICE_SETTINGS } from '../config/audio.config.js';

const BASE_URL = import.meta.env.BASE_URL || '/';
const API_KEY = import.meta.env?.VITE_ELEVENLABS_API_KEY || '';

let _currentAudio = null;
let _isMuted = false;
let _sessionCounter = 0;
const _dynamicCache = new Map();

// Web Audio API context for tactile UI sound effects
let _audioCtx = null;
function getCtx() {
  if (!_audioCtx && typeof window !== 'undefined') {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) _audioCtx = new AudioContext();
  }
  if (_audioCtx && _audioCtx.state === 'suspended') {
    _audioCtx.resume().catch(() => {});
  }
  return _audioCtx;
}

function tone(freq, dur, type = 'sine', vol = 0.16) {
  if (_isMuted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch {
    // Ignore audio context errors
  }
}

export function playClickSound() {
  if (_isMuted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // ignore
  }
}

export function playCorrectChime() {
  if (_isMuted) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    [523.25, 659.25, 783.99].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.11, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.25);
    });
  } catch {
    // ignore
  }
}

export const sounds = {
  click: () => playClickSound(),
  correct: () => playCorrectChime(),
  wrong: () => tone(190, 0.2, 'sawtooth', 0.12),
  streak: () => {
    tone(659, 0.1, 'triangle', 0.14);
    setTimeout(() => tone(880, 0.18, 'triangle', 0.14), 80);
  },
  badge: () => {
    tone(523, 0.12, 'triangle', 0.15);
    setTimeout(() => tone(659, 0.12, 'triangle', 0.15), 100);
    setTimeout(() => tone(880, 0.22, 'triangle', 0.15), 200);
  },
};

export function setMuted(muted) {
  _isMuted = Boolean(muted);
  if (_isMuted) {
    stopNarration();
  }
}

export function isMuted() {
  return _isMuted;
}

export function isAudioMuted() {
  return _isMuted;
}

export function stopAudio() {
  _sessionCounter++;
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.onended = null;
    _currentAudio.onerror = null;
    _currentAudio.src = '';
    _currentAudio = null;
  }
}

export function stopNarration() {
  stopAudio();
}

export async function getAudioUrl(segment) {
  const text = typeof segment === 'string' ? segment : segment?.text;
  const style = (typeof segment === 'object' && segment?.style) || 'statement';
  if (!text) return null;

  if (audioMap && audioMap[text]) {
    const path = audioMap[text];
    return path.startsWith('http') ? path : `${BASE_URL}${path.replace(/^\//, '')}`;
  }

  const cacheKey = `${style}::${text}`;
  if (_dynamicCache.has(cacheKey)) {
    return _dynamicCache.get(cacheKey);
  }

  if (!API_KEY) return null;

  try {
    const settings = VOICE_SETTINGS[style] || VOICE_SETTINGS.statement;
    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': API_KEY,
        },
        body: JSON.stringify({
          text,
          model_id: VOICE_MODEL,
          voice_settings: settings,
        }),
      }
    );

    if (!response.ok) return null;

    const blob = await response.blob();
    const url = URL.createObjectURL(blob);
    _dynamicCache.set(cacheKey, url);
    return url;
  } catch {
    return null;
  }
}

export async function narrate(segments, optsOrRestart = true) {
  if (_isMuted) return;
  const opts = typeof optsOrRestart === 'object' ? optsOrRestart : {};
  const restart = typeof optsOrRestart === 'boolean' ? optsOrRestart : (opts.restart ?? true);
  const { onSegmentStart, shouldContinue } = opts;

  const list = Array.isArray(segments) ? segments : [segments];
  const cleanList = list.filter(Boolean);
  if (cleanList.length === 0) return;

  if (restart) {
    stopAudio();
  }

  const mySession = _sessionCounter;
  let nextUrlPromise = getAudioUrl(cleanList[0]);

  for (let i = 0; i < cleanList.length; i++) {
    if (mySession !== _sessionCounter) return;
    if (shouldContinue && !shouldContinue()) return;
    if (_isMuted) return;

    const url = await nextUrlPromise;
    if (mySession !== _sessionCounter || _isMuted) return;
    if (shouldContinue && !shouldContinue()) return;

    if (i + 1 < cleanList.length) {
      nextUrlPromise = getAudioUrl(cleanList[i + 1]);
    }

    if (onSegmentStart) onSegmentStart(i, cleanList[i]);
    if (!url) continue;

    await new Promise((resolve) => {
      if (mySession !== _sessionCounter || _isMuted) {
        resolve();
        return;
      }
      const audio = new Audio(url);
      _currentAudio = audio;
      const done = () => {
        if (_currentAudio === audio) _currentAudio = null;
        resolve();
      };
      audio.onended = done;
      audio.onerror = done;
      const p = audio.play();
      if (p && typeof p.catch === 'function') {
        p.catch(done);
      }
    });
  }
}

export async function speak(segment) {
  return narrate([segment], true);
}

export function preloadNarration(segment) {
  return getAudioUrl(segment);
}
