# AverageQuest — Grade 6: Multi-Step Average Problems

Interactive Grade 6 Mathematics educational module built for **Singapore MOE Primary 6 (2021 Syllabus / 2026 PSLE Cohort)**, following Intellia Global's 5-phase learning architecture (**Wonder → Story → Simulate → Practice → Reflect**) and gamification system.

---

## 1. Syllabus & Standards Alignment

- **Strand:** Statistics
- **Sub-topic:** Average (Mean) & Multi-Step Word Problems
- **Placement:** Primary 6 (under the updated MOE 2021 syllabus, Average moved from P5 to P6, tested in PSLE year).
- **Core Learning Objectives:**
  1. Find the average (mean) of a set of values (Total ÷ Number of Items).
  2. Find total from average and count (Average × Number of Items).
  3. Find squad/item count from total and average.
  4. Find a missing value given target average and known values.
  5. Calculate changes when a value is added to a set.
  6. Calculate changes when a value is removed from a set.
  7. Combine two groups of different sizes into one overall average (**avoiding the naive "average of the averages" shortcut**).
  8. Solve multi-step composite word problems chaining these operations.
- **Explicit Exclusions:** Speed (distance ÷ time) was removed from the MOE primary syllabus in the 2021 update; all rates use scores, masses, costs, or counts.

---

## 2. Five-Phase Learning Architecture

1. **Wonder:** An intriguing real-world scoreboard puzzle introducing the need for a single "typical value" without listing every score.
2. **Story ("Dev & Mei's Games Day Data Squad"):** 4-panel narrative introducing Dev, Mei, and Tally the Owl 🦉, explaining levelling blocks, missing values, and the "don't average the averages" caution.
3. **Simulate (4 Interactive Stations):**
   - **Station A — Level the Stacks:** Drag/adjust levelling line to discover Average = Total ÷ Count.
   - **Station B — Hit the Target Average:** 4-player score sliders to hit a target average within tolerance.
   - **Station C — Combine the Teams:** Build two squads of different sizes and averages, calculate the true weighted combined average, and avoid the trap.
   - **Station D — Spot the Slip-Up:** Error-detective mission finding the mistake in a worked solution.
4. **Practice:** 100 questions across 10 themed worlds with 4 play modes (Guided Practice, Independent Practice, Timed Challenge, Boss Battles).
5. **Reflect:** 3-question conceptual recap quiz, confidence rating, key takeaways, and star scorecard.

---

## 3. Tech Stack & Architecture

- **Framework:** React 18, Vite 5, Tailwind CSS, Framer Motion
- **Icons & Sounds:** Lucide Icons, Web Audio API tone synthesis, ElevenLabs TTS audio pipeline
- **Responsive Viewport:** `100dvh` layout with dynamic `--header-h` synchronization via `ResizeObserver`
- **Story Images:** Landscape banners at 1600 × 420 px (`src/assets/story/`)

---

## 4. Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run automated question bank QA stress test (300 sessions / 30,000 questions)
npm run test:bank

# Build for production
npm run build
```

---

## 5. Audio & Narration Pipeline

Static `.mp3` narration can be pre-generated offline using ElevenLabs:
```bash
# Set VITE_ELEVENLABS_API_KEY in .env.local
npm run generate-audio
npm run clean-audio
```
If no API key is provided, the application runs seamlessly in offline mode with full Web Audio API interaction sounds and graceful silent narration skip.
