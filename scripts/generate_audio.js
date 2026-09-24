// scripts/generate_audio.js
// Pre-generates all known narration phrases as .mp3 files into public/assets/audio/
// and writes src/utils/audioMap.js.
// Usage: npm run generate-audio
// Requires: VITE_ELEVENLABS_API_KEY in .env.local

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ── Load .env.local ────────────────────────────────────────────────────────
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

const API_KEY = process.env.VITE_ELEVENLABS_API_KEY;

const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';
const VOICE_MODEL = 'eleven_multilingual_v2';
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH  = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

const VOICE_SETTINGS = {
  statement:     { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
  question:      { stability: 0.55, similarity_boost: 0.75, style: 0.50 },
  encouragement: { stability: 0.50, similarity_boost: 0.85, style: 0.60 },
  emphasis:      { stability: 0.75, similarity_boost: 0.90, style: 0.20 },
  thinking:      { stability: 0.70, similarity_boost: 0.78, style: 0.40 },
  celebration:   { stability: 0.45, similarity_boost: 0.85, style: 0.80 },
  instruction:   { stability: 0.65, similarity_boost: 0.80, style: 0.30 },
};

// ── Phrases to pre-generate ────────────────────────────────────────────────
// 1:1 parity with narration.js
export const phrases = [
  // INTRO
  { text: "Welcome to Games Day Data Squad! Let's level the playing field and master multi-step average problems with Tally the Owl!", style: 'encouragement' },

  // WONDER (5 questions + subtexts)
  { text: "Hmm, I wonder! Your class's Games Day team scored 18, 22, 15, and 25 points across four events. Without listing every single score, how would you find the one number that best describes how your team did overall?", style: 'encouragement' },
  { text: "The average levels all the scores out into one typical value!", style: 'thinking' },
  { text: "Hmm, I wonder! A basketball squad has an average score of 20 points across 5 players. What must their combined total score be?", style: 'encouragement' },
  { text: "Total points always equals the average multiplied by the number of players!", style: 'thinking' },
  { text: "Hmm, I wonder! Over 5 days, the average daily rainfall was 18 millimetres. If you know four of the days, how do you find the missing fifth day?", style: 'encouragement' },
  { text: "Find the 5-day total first, then subtract the sum of the known days!", style: 'thinking' },
  { text: "Hmm, I wonder! If Class A with 20 pupils has an average score of 70, and Class B with 30 pupils has an average score of 80, can you just average 70 and 80 to get 75?", style: 'encouragement' },
  { text: "Never average the averages when class sizes are different! Total all marks first!", style: 'thinking' },
  { text: "Hmm, I wonder! Can an average ever be higher than the highest score or lower than the lowest score in a data set?", style: 'encouragement' },
  { text: "An average must always fall between the smallest and largest values in the set!", style: 'thinking' },

  // STORY — Dev & Mei's Games Day Data Squad (4 panels)
  { text: "Dev and Mei watch two teams argue over who won Games Day just by looking at total points, even though the teams have different numbers of players. Comparing raw totals is unfair when squad sizes differ!", style: 'statement' },
  { text: "Tally the Owl introduces the levelling blocks trick: stack each player's score as blocks, then redistribute until every stack is the exact same height. That equal height is the average — Total divided by Number of Items!", style: 'statement' },
  { text: "Dev and Mei use the formula to find the missing score a teammate needs to hit their target average. Then, Tally cautions them: when merging two different-sized teams, never just average the two averages together!", style: 'statement' },
  { text: "With the correct combined average calculated, the Games Day results are finally fair for everyone. Tally sends the squad off to the four Simulate missions to practice!", style: 'celebration' },

  // SIMULATE (4 stations)
  { text: "Mission one — Level the Stacks! Move the levelling line until all stacks balance to an equal height. Experience why average equals total divided by count!", style: 'statement' },
  { text: "Mission two — Hit the Target Average! Adjust the player score sliders so the live average lands inside the target zone within tolerance!", style: 'statement' },
  { text: "Mission three — Combine the Teams! Build two squads with different sizes and averages, then calculate the true combined average without falling into the trap!", style: 'statement' },
  { text: "Mission four — Spot the Slip-Up! Inspect the worked solution, detect the seeded error, and choose the correct mathematical step! Case closed!", style: 'statement' },

  // PRACTICE FEEDBACK
  { text: "Excellent! That's the perfectly balanced average!", style: 'encouragement' },
  { text: "Brilliant calculation! Keep the streak going!", style: 'encouragement' },
  { text: "Exactly right! Numbers levelled!", style: 'encouragement' },
  { text: "Not quite, but good try! Remember: Average equals Total divided by Number of Items.", style: 'thinking' },
  { text: "Almost! Check your total first before subtracting the known values.", style: 'thinking' },

  // BOSS BATTLE
  { text: "The Boss Battle begins! Solve the multi-step average challenges correctly to defeat the boss and claim your trophy!", style: 'emphasis' },
  { text: "You defeated the boss! Your scoreboard calculations are masterclass!", style: 'celebration' },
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

  if (!API_KEY) {
    console.log('ℹ️  No VITE_ELEVENLABS_API_KEY found in .env.local.');
    console.log('Writing clean audioMap.js schema...');
    const mapObj = {};
    const content = `// src/utils/audioMap.js\n// Auto-generated audio map dictionary for AverageQuest\nexport const audioMap = ${JSON.stringify(mapObj, null, 2)};\n`;
    fs.writeFileSync(MAP_PATH, content, 'utf-8');
    console.log('✅ Wrote audioMap.js');
    return;
  }

  const map = {};
  console.log(`🎙️ Generating audio for ${phrases.length} phrases via ElevenLabs...`);

  for (let i = 0; i < phrases.length; i++) {
    const { text, style } = phrases[i];
    const filename = `audio_${slugify(text)}_${i}.mp3`;
    const filePath = path.join(AUDIO_DIR, filename);

    if (fs.existsSync(filePath)) {
      console.log(`⏩ [${i + 1}/${phrases.length}] Cached: ${filename}`);
      map[text] = `assets/audio/${filename}`;
      continue;
    }

    console.log(`⚡ [${i + 1}/${phrases.length}] Generating: ${text.slice(0, 40)}...`);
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
        console.warn(`❌ Failed for phrase ${i}: ${resp.statusText}`);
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
