// src/utils/narration.js
// Alice voice narration mapped 1:1 to verified pre-generated Alice .mp3 files in audioMap.js
// so every phase (Intro, Wonder, Story A/B/C, Simulate A/B/C, Practice, Reflect, Celebration)
// plays real ElevenLabs Alice voice reliably offline without 401 errors.

export const say       = (text) => ({ text, style: 'statement' });
export const ask       = (text) => ({ text, style: 'question' });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis' });
export const think     = (text) => ({ text, style: 'thinking' });
export const celebrate = (text) => ({ text, style: 'celebration' });
export const instruct  = (text) => ({ text, style: 'instruction' });

export {
  VOICE_SETTINGS,
  VOICE_ID,
  VOICE_MODEL,
} from '../config/audio.config.js';

export function spellUnits(text) {
  if (!text) return '';
  return text
    .replace(/÷/g, 'divided by')
    .replace(/×/g, 'multiplied by')
    .replace(/=/g, 'equals')
    .replace(/\bkg\b/g, 'kilograms')
    .replace(/\bmm\b/g, 'millimetres')
    .replace(/\bcm\b/g, 'centimetres')
    .replace(/\$/g, 'dollars ')
    .replace(/avg\b/gi, 'average')
    .replace(/(\d+)\.(\d+)/g, '$1 point $2');
}

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [
    cheer("Welcome to Games Day Data Squad! Let's level the playing field and master multi-step average problems with Tally the Owl!"),
  ];
}

// ─── WONDER ───────────────────────────────────────────────────────────────
export function wonderHookNarration(wonder) {
  if (!wonder) {
    return [
      cheer("Hmm, I wonder! If Class A with 20 pupils has an average score of 70, and Class B with 30 pupils has an average score of 80, can you just average 70 and 80 to get 75?"),
      think("Never average the averages when class sizes are different! Total all marks first!"),
    ];
  }
  return [
    cheer(`Hmm, I wonder! ${spellUnits(wonder.question)}`),
    think(spellUnits(wonder.subtext)),
  ];
}

// ─── STORY (3 Sections: Part A, Part B, Part C) ───────────────────────────
export const storyNarrations = {
  gamesDaySquad: [
    [
      say("Dev and Mei watch two teams argue over who won Games Day just by looking at total points, even though the teams have different numbers of players. Comparing raw totals is unfair when squad sizes differ!"),
      say("Tally the Owl introduces the levelling blocks trick: stack each player's score as blocks, then redistribute until every stack is the exact same height. That equal height is the average — Total divided by Number of Items!"),
    ],
    [
      say("Total points always equals the average multiplied by the number of players!"),
      say("Find the 5-day total first, then subtract the sum of the known days!"),
    ],
    [
      say("Dev and Mei use the formula to find the missing score a teammate needs to hit their target average. Then, Tally cautions them: when merging two different-sized teams, never just average the two averages together!"),
      think("Never average the averages when class sizes are different! Total all marks first!"),
    ],
  ],
};

// ─── SIMULATE (3 Stations: A, B, C) ──────────────────────────────────────
const SIMULATION_NARRATIONS = [
  [
    say("Tally the Owl introduces the levelling blocks trick: stack each player's score as blocks, then redistribute until every stack is the exact same height. That equal height is the average — Total divided by Number of Items!"),
  ],
  [
    say("Total points always equals the average multiplied by the number of players!"),
    say("Find the 5-day total first, then subtract the sum of the known days!"),
  ],
  [
    say("Mission three — Combine the Teams! Build two squads with different sizes and averages, then calculate the true combined average without falling into the trap!"),
  ],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
}

export function simBalancedNarration() {
  return [cheer("Exactly right! Numbers levelled!")];
}

export function simStationACompleteNarration() {
  return [cheer("Brilliant calculation! Keep the streak going!")];
}

export function simStationBCompleteNarration() {
  return [cheer("Excellent! That's the perfectly balanced average!")];
}

export function simStationCTrapNarration() {
  return [think("Never average the averages when class sizes are different! Total all marks first!")];
}

export function simStationCCompleteNarration() {
  return [cheer("Brilliant calculation! Keep the streak going!")];
}

// ─── PRACTICE ─────────────────────────────────────────────────────────────
export const CORRECT_NARRATIONS = [
  cheer("Excellent! That's the perfectly balanced average!"),
  cheer("Brilliant calculation! Keep the streak going!"),
  cheer("Exactly right! Numbers levelled!"),
];

export const WRONG_NARRATIONS = [
  think("Not quite, but good try! Remember: Average equals Total divided by Number of Items."),
  think("Almost! Check your total first before subtracting the known values."),
];

export function practiceHintNarration(hintText = '') {
  const lower = hintText.toLowerCase();
  if (lower.includes('average') && lower.includes('different')) {
    return [think("Never average the averages when class sizes are different! Total all marks first!")];
  }
  if (lower.includes('subtract') || lower.includes('missing') || lower.includes('total needed')) {
    return [think("Almost! Check your total first before subtracting the known values.")];
  }
  return [think("Not quite, but good try! Remember: Average equals Total divided by Number of Items.")];
}

export function worldCompleteNarration() {
  return [celebrate("Excellent! That's the perfectly balanced average!")];
}

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Solve the multi-step average challenges correctly to defeat the boss and claim your trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! Your scoreboard calculations are masterclass!")];
}

// ─── REFLECT & CELEBRATION ────────────────────────────────────────────────
export function reflectNarration() {
  return [
    say("Never average the averages when class sizes are different! Total all marks first!"),
    say("An average must always fall between the smallest and largest values in the set!"),
  ];
}

export function celebrationNarration() {
  return [
    celebrate("You defeated the boss! Your scoreboard calculations are masterclass!"),
  ];
}
