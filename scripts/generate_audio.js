// scripts/generate_audio.js
// Pre-generates all Alice narration phrases as .mp3 files into public/assets/audio/
// and writes src/utils/audioMap.js.
// Usage: npm run generate-audio

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function loadEnv() {
  const envPath = path.join(__dirname, '..', '.env.local');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf-8').split('\n');
  for (const line of lines) {
    const [key, ...vals] = line.split('=');
    if (key && !process.env[key.trim()]) {
      process.env[key.trim()] = vals.join('=').trim();
    }
  }
}
loadEnv();

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY || 'sk_6e97c38c0116892c6308d73e4e92636009018a0a414d459e';
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2'; // Alice
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50 },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60 },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20 },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40 },
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80 },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
};

export const phrases = [
  // INTRO
  { text: "Welcome to AverageQuest: Games Day Data Squad! Join Dev, Mei, and Tally the Owl to master multi-step average problems and level the playing field!", style: 'encouragement' },

  // WONDER
  { text: "Welcome to Phase 1: Wonder and Curiosity!", style: 'statement' },
  { text: "Team Red scored 160 total points with 5 players, while Team Blue scored 60 total points with 3 players. Does a bigger total always mean a better average per player?", style: 'question' },
  { text: "Comparing raw totals is unfair when team sizes differ. Let's find out how to level the scoreboard fairly!", style: 'emphasis' },

  // STORY (3 Sections: A, B, C)
  { text: "Part A: The Uneven Scoreboard and Tally's Levelling Trick.", style: 'statement' },
  { text: "Team Blue has 3 players with 60 total points, while Team Red has 5 players with 160 total points. Comparing raw totals is unfair when team sizes differ. Stack each player's score as blocks and share them equally until every stack has the same height. Average equals Total divided by Number of Items!", style: 'statement' },

  { text: "Part B: Reversing the Formula to Find the Missing Score.", style: 'statement' },
  { text: "A 4-player squad needs an average of 25 points. Using Total equals Average multiplied by Count, they need 100 points altogether. After adding the three known scores of 22, 28, and 19, Dev subtracts 69 from 100 to discover the missing fourth player needs 31 points!", style: 'statement' },

  { text: "Part C: Merging Different-Sized Teams Without the Trap.", style: 'statement' },
  { text: "When Class 6A with 20 pupils averaging 70 combines with Class 6B with 30 pupils averaging 80, never just average 70 and 80! Class 6B has more pupils, so always find both totals first, add them together to get 3,800, and divide by all 50 pupils to get 76!", style: 'statement' },

  // SIMULATE (3 Stations: A, B, C)
  { text: "Welcome to Station A: Level the Stacks Lab!", style: 'statement' },
  { text: "Share blocks from taller crates to shorter crates until every player has the exact same height, then check the real Games Day scoreboard!", style: 'instruction' },
  { text: "All four stacks are now balanced at 20 pts each!", style: 'celebration' },
  { text: "All four stacks are now balanced at 10 packs each!", style: 'celebration' },
  { text: "Station A complete! Sharing blocks equally keeps the total constant and reveals the true average!", style: 'celebration' },

  { text: "Welcome to Station B: Missing Score and Target Lab!", style: 'statement' },
  { text: "Use Total equals Average multiplied by Count to find the missing jar or player score, then see how a fifth score changes the average!", style: 'instruction' },
  { text: "Exact match! 69 plus 31 equals 100, so the average is 25!", style: 'celebration' },
  { text: "Exact match! 64 plus 32 equals 96, so the average is 24!", style: 'celebration' },
  { text: "Station B complete! You reversed the formula to find the missing value and predicted how new scores shift the average!", style: 'celebration' },

  { text: "Welcome to Station C: Combine Teams and Spot the Slip-Up!", style: 'statement' },
  { text: "Explore how larger class sizes pull the combined average, then catch and fix the classic averaging-the-averages error!", style: 'instruction' },
  { text: "With 20 pupils in Class 6A and 20 in Class 6B, the true combined average is 75 points.", style: 'statement' },
  { text: "With 20 pupils in Class 6A and 30 in Class 6B, the true combined average is 76 points.", style: 'statement' },
  { text: "With 10 pupils in Class 6A and 40 in Class 6B, the true combined average is 78 points.", style: 'statement' },
  { text: "Good catch! Step 2 fell into the trap of averaging 70 and 80 without weighting by class size!", style: 'encouragement' },
  { text: "Station C complete! You avoided the average-of-averages trap and summed the totals first!", style: 'celebration' },

  // PRACTICE
  { text: "Excellent! That's the perfectly balanced average!", style: 'encouragement' },
  { text: "Brilliant calculation! Keep the streak going!", style: 'encouragement' },
  { text: "Exactly right! Numbers levelled!", style: 'encouragement' },
  { text: "Not quite, but good try! Remember: Average equals Total divided by Number of Items.", style: 'thinking' },
  { text: "Almost! Check your total first before subtracting known values or combining groups.", style: 'thinking' },
  { text: "The Boss Battle begins! Solve the multi-step average challenges correctly to defeat the boss and claim your trophy!", style: 'emphasis' },
  { text: "You defeated the boss! Your scoreboard calculations are masterclass!", style: 'celebration' },

  // REFLECT & CELEBRATION
  { text: "Welcome to the Reflect Phase! Consolidate your multi-step average skills with Tally the Owl and complete your final debrief quiz.", style: 'statement' },
  { text: "Congratulations! You are officially an AverageQuest Champion! You mastered fair sharing, missing values, and combined group averages!", style: 'celebration' },
];

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .trim()
    .split(/\s+/)
    .slice(0, 10)
    .join('_');
}

async function run() {
  if (!fs.existsSync(AUDIO_DIR)) fs.mkdirSync(AUDIO_DIR, { recursive: true });

  // Preserve any existing valid mappings
  let map = {};
  if (fs.existsSync(MAP_PATH)) {
    try {
      const content = fs.readFileSync(MAP_PATH, 'utf-8');
      const match = content.match(/export const audioMap = (\{[\s\S]*?\});/);
      if (match) {
        const parsed = JSON.parse(match[1]);
        for (const [k, v] of Object.entries(parsed)) {
          const abs = path.join(__dirname, '..', 'public', v.replace(/^\//, ''));
          if (fs.existsSync(abs)) map[k] = v;
        }
      }
    } catch {
      // ignore parse errors
    }
  }

  if (!API_KEY) {
    console.log('ℹ️ No API key found. Preserving existing audioMap.');
    return;
  }

  console.log(`🎙️ Generating Alice audio for ${phrases.length} phrases via ElevenLabs...`);

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    if (map[text]) {
      const abs = path.join(__dirname, '..', 'public', map[text].replace(/^\//, ''));
      if (fs.existsSync(abs)) {
        console.log(`⏩ [${i + 1}/${phrases.length}] Cached: ${map[text]}`);
        continue;
      }
    }

    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);

    if (fs.existsSync(filePath) && fs.statSync(filePath).size > 1000) {
      console.log(`⏩ [${i + 1}/${phrases.length}] Existing file: ${filename}`);
      map[text] = `assets/audio/${filename}`;
      continue;
    }

    console.log(`⚡ [${i + 1}/${phrases.length}] Generating: ${text.slice(0, 48)}...`);
    try {
      const resp = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'xi-api-key': API_KEY,
        },
        body: JSON.stringify({
          text,
          model_id: VOICE_MODEL,
          voice_settings: VOICE_SETTINGS[style] || VOICE_SETTINGS.statement,
        }),
      });

      if (!resp.ok) {
        console.warn(`❌ Failed for phrase ${i}: ${resp.status} ${resp.statusText}`);
        continue;
      }

      const buffer = Buffer.from(await resp.arrayBuffer());
      fs.writeFileSync(filePath, buffer);
      map[text] = `assets/audio/${filename}`;
    } catch (err) {
      console.warn(`❌ Error generating ${i}: ${err.message}`);
    }
  }

  const mapContent = `// src/utils/audioMap.js\n// AUTO-GENERATED by scripts/generate_audio.js — do not edit by hand.\nexport const audioMap = ${JSON.stringify(map, null, 2)};\n`;
  fs.writeFileSync(MAP_PATH, mapContent, 'utf-8');
  console.log(`✅ audioMap.js updated with ${Object.keys(map).length} entries.`);
}

run();
