// scripts/clean_audio.js
// Removes orphaned audio files from public/assets/audio/ that are no longer in audioMap.js

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { audioMap } from '../src/utils/audioMap.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');

if (fs.existsSync(AUDIO_DIR)) {
  const referencedFiles = new Set(Object.values(audioMap).map((p) => path.basename(p)));
  const existingFiles = fs.readdirSync(AUDIO_DIR).filter((f) => f.endsWith('.mp3'));

  let deletedCount = 0;
  for (const file of existingFiles) {
    if (!referencedFiles.has(file)) {
      fs.unlinkSync(path.join(AUDIO_DIR, file));
      deletedCount++;
    }
  }
  console.log(`🧹 Cleaned audio: removed ${deletedCount} unreferenced files.`);
} else {
  console.log('Audio directory does not exist yet. Nothing to clean.');
}
