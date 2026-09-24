// src/features/story/CharacterDialogue.jsx
import React from 'react';
import { CHARACTERS } from '../../config/characters.config.js';

// Map slide index (0..3) → character for AverageQuest
const SLIDE_CHARACTERS = ['dev', 'owl', 'owl', 'mei'];

export default function CharacterDialogue({ slideIndex, text }) {
  const charKey = SLIDE_CHARACTERS[slideIndex] || 'owl';
  const char = CHARACTERS[charKey] || CHARACTERS.owl;

  return (
    <div className="mascot-container" style={{ marginTop: 16 }}>
      <span className="mascot" role="img" aria-label={char.name}>{char.emoji}</span>
      <div className="speech-bubble" style={{ borderColor: `${char.colour}44` }}>
        {text}
      </div>
    </div>
  );
}
