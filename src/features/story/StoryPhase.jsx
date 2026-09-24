// src/features/story/StoryPhase.jsx
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import CharacterDialogue from './CharacterDialogue.jsx';
import Button from '../../components/Button.jsx';
import { STORY_SLIDES } from './storyScripts/slides.js';
import { storyNarrations } from '../../utils/narration.js';

import story1 from '../../assets/story/1.jpg';
import story2 from '../../assets/story/2.jpg';
import story3 from '../../assets/story/3.jpg';
import story4 from '../../assets/story/4.jpg';

const SLIDE_IMAGES = [story1, story2, story3, story4];

const CHAR_DIALOGUE = [
  "Let's help Dev and Mei find a fair way to compare the team scores! 🧮",
  "Tally says: Redistribute the blocks until all stacks are equal! 🦉",
  "Watch out! Never average the averages when team sizes differ! ⚠️",
  "Fair champions crowned! Let's jump into the Simulate stations! 🏆",
];

function SlideImage({ src, alt }) {
  const [errored, setErrored] = useState(false);

  useEffect(() => {
    setErrored(false);
  }, [src]);

  if (errored) {
    return (
      <div className="story-image-placeholder">
        <span className="story-image-placeholder-icon">🖼️</span>
        <span>Image coming soon</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      style={{
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block',
        borderRadius: 'var(--radius-md)',
      }}
      onError={() => setErrored(true)}
    />
  );
}

export default function StoryPhase({ onComplete, playNarration, stop }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection]       = useState(1);
  const narrationSlideRef = useRef(-1);

  const total = STORY_SLIDES.length;
  const slide = STORY_SLIDES[currentSlide];
  const isLast = currentSlide === total - 1;
  const progress = ((currentSlide + 1) / total) * 100;

  // Narration triggers on each slide visit
  useEffect(() => {
    const seg = storyNarrations.gamesDaySquad?.[currentSlide];
    if (seg) {
      narrationSlideRef.current = currentSlide;
      playNarration?.([seg]);
    }

    return () => {
      stop?.();
    };
  }, [currentSlide, playNarration, stop]);

  const goTo = (idx) => {
    stop?.();
    setDirection(idx > currentSlide ? 1 : -1);
    setCurrentSlide(idx);
  };

  const goNext = () => (isLast ? onComplete?.() : goTo(currentSlide + 1));
  const goBack = () => currentSlide > 0 && goTo(currentSlide - 1);

  return (
    <div className="story-screen">
      <div className="story-card glass-card">
        {/* Progress bar + slide counter */}
        <div className="story-progress-header">
          <div className="story-progress-bar-track">
            <motion.div
              className="story-progress-bar-fill"
              initial={false}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
            />
          </div>
          <span className="story-slide-counter">
            {currentSlide + 1} / {total}
          </span>
        </div>

        {/* ── Main content area: side-by-side layout ── */}
        <div className="story-main-layout">
          {/* ── Left: Slide image ── */}
          <div className="story-image-side">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide}
                custom={direction}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1, transition: { duration: 0.3 } }}
                exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.18 } }}
                style={{ width: '100%', height: '100%' }}
              >
                <SlideImage
                  src={SLIDE_IMAGES[currentSlide]}
                  alt={`Games Day panel ${currentSlide + 1}: ${slide.title}`}
                />
              </motion.div>
            </AnimatePresence>
          </div>

          {/* ── Right: Text content ── */}
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentSlide}
              custom={direction}
              initial={{ opacity: 0, x: direction * 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -direction * 28 }}
              transition={{ duration: 0.28 }}
              className="story-content"
            >
              <h2 className="story-title">{slide.title}</h2>
              <p className="story-body">{slide.text}</p>
              {slide.highlight && (
                <div className="story-highlight">{slide.highlight}</div>
              )}
              {slide.answer && (
                <p className="story-answer">💡 {slide.answer}</p>
              )}
              <CharacterDialogue
                slideIndex={currentSlide}
                text={CHAR_DIALOGUE[currentSlide]}
              />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Navigation bar ── */}
        <div className="story-nav">
          <Button
            variant="outline"
            size="sm"
            onClick={goBack}
            disabled={currentSlide === 0}
          >
            ← Back
          </Button>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
            <div className="story-dots">
              {STORY_SLIDES.map((_, i) => (
                <button
                  key={i}
                  className={`story-dot ${i === currentSlide ? 'active' : ''}`}
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                />
              ))}
            </div>
          </div>

          <Button variant="primary" size="sm" onClick={goNext}>
            {isLast ? 'Simulate! 🧪' : 'Next →'}
          </Button>
        </div>
      </div>
    </div>
  );
}
