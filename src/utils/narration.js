// src/utils/narration.js
// Semantic helper functions wrapping narration text with ElevenLabs style tags.
// Every string here MUST have 1:1 parity with on-screen text and scripts/generate_audio.js.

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

// ─── INTRO ────────────────────────────────────────────────────────────────
export function introNarration() {
  return [
    cheer("Welcome to Games Day Data Squad! Let's level the playing field and master multi-step average problems with Tally the Owl!"),
  ];
}

// Spells out units and symbols in full so text-to-speech reads them naturally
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

// ─── WONDER ──────────────────────────────────────────────────────────────
export function wonderHookNarration(wonder) {
  if (!wonder) return [];
  return [
    cheer(`Hmm, I wonder! ${spellUnits(wonder.question)}`),
    think(spellUnits(wonder.subtext)),
  ];
}

// ─── STORY — "Dev & Mei's Games Day Data Squad" (4 panels) ────────────────
export const storyNarrations = {
  gamesDaySquad: [
    say("Dev and Mei watch two teams argue over who won Games Day just by looking at total points, even though the teams have different numbers of players. Comparing raw totals is unfair when squad sizes differ!"),
    say("Tally the Owl introduces the levelling blocks trick: stack each player's score as blocks, then redistribute until every stack is the exact same height. That equal height is the average — Total divided by Number of Items!"),
    say("Dev and Mei use the formula to find the missing score a teammate needs to hit their target average. Then, Tally cautions them: when merging two different-sized teams, never just average the two averages together!"),
    celebrate("With the correct combined average calculated, the Games Day results are finally fair for everyone. Tally sends the squad off to the four Simulate missions to practice!"),
  ],
};

// ─── SIMULATE (4 stations matching SimulatePhase.jsx STATIONS) ───────────
const SIMULATION_NARRATIONS = [
  [say("Mission one — Level the Stacks! Move the levelling line until all stacks balance to an equal height. Experience why average equals total divided by count!")],
  [say("Mission two — Hit the Target Average! Adjust the player score sliders so the live average lands inside the target zone within tolerance!")],
  [say("Mission three — Combine the Teams! Build two squads with different sizes and averages, then calculate the true combined average without falling into the trap!")],
  [say("Mission four — Spot the Slip-Up! Inspect the worked solution, detect the seeded error, and choose the correct mathematical step! Case closed!")],
];

export function simulationStationNarration(stationIndex) {
  return SIMULATION_NARRATIONS[stationIndex] ?? [];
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

export function bossBattleNarration() {
  return [emphasize("The Boss Battle begins! Solve the multi-step average challenges correctly to defeat the boss and claim your trophy!")];
}

export function bossWinNarration() {
  return [celebrate("You defeated the boss! Your scoreboard calculations are masterclass!")];
}
