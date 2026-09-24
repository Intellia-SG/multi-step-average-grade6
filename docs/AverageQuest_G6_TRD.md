# AverageQuest — Grade 6: Multi-Step Average Problems (TRD)

**Produced from:** `Intellia_Module_Blueprint_TRD.md`, using `AverageQuest_G6_PRD.md` as direct input.
**Clone-source repo for this build:** `missing-values-grade6-main` (supplied by the requester as the UI/UX, architecture, layout, and viewport reference for this build — this **overrides** the blueprint's default `G2-Money-Money-main`, which is exactly the blueprint's own allowance for "the most recently-built module... when a newer one is specified as the clone source").

---

## 1. Reference Analysis Notes

Per §1 of the TRD blueprint, the clone source was checked fresh rather than assumed. `missing-values-grade6-main` is itself a Grade 6 module (topic: "Missing Values" — solving for an unknown using inverse operations and ratio-table reasoning), which makes it an unusually close precedent — several of its question types (missing addend/factor, "find the missing value given a total") are close cousins of Average's own "find a missing value given the average" skill. Its actual architecture differs from the blueprint's assumed shape in several concrete, verified ways. These are the real findings this TRD's §2–§10 are built from — **not** the blueprint's generic assumptions:

1. **No dead/duplicate `src/features` vs `src/components` split.** The blueprint's gotcha #1 assumes an unused `src/features/*` folder duplicating a real `src/components/*`. In this repo, both folders are real and both are wired into `App.jsx`: `src/components/` holds shared, cross-phase UI (`AppHeader`, `Button`, `IntroScreen`, `FloatingSymbols`, `CoinCounter`, `HintBubble`, diagrams, etc.) and `src/features/<phase>/` holds each phase's own module (`wonder/`, `story/`, `simulate/`, `practice/`, `reflect/`). **This is the real, current architecture — clone it as-is; there is no unused folder to avoid here.**
2. **The real dead-code instance is 3 unused Simulate station files, not a features/components split.** `src/features/simulate/simulations/` ships 6 station components, but `SimulatePhase.jsx` only imports and wires in 3: `ShoppingMission`, `SpaceMission`, `BusinessMission`. `BalanceLab.jsx`, `MachineFixer.jsx`, and `PatternBuilder.jsx` are verified (via repo-wide grep) to be imported nowhere. **Do not carry these 3 unused files into the new build.** They're also a reminder that the reference itself only ships **3** wired-in stations, one short of the product's 4-station standard — AverageQuest must build and wire in the full 4 (§7).
3. **Story panel count is already generalized — the blueprint's gotcha #2 does not reproduce here.** `StoryPhase.jsx` reads `STORY_SLIDES.length` dynamically from `storyScripts/slides.js`; there is no hardcoded `>= 3` check. No generalization work is needed for this repo's pattern — just populate `slides.js` with AverageQuest's 4 panels.
4. **The viewport-clipping gotcha (#4) is confirmed present.** `globals.css` uses `height: 100vh` (not `100dvh`) combined with **multiple hardcoded `top: 100px` header offsets** (verified at 6+ separate rules) instead of a measured header height. **Proactively fix this in the new build**, per the blueprint's standing instruction: switch to `100dvh` and replace the hardcoded `100px` offsets with a CSS custom property set from a `ResizeObserver` on the header.
5. **A real asset/documentation mismatch was found (new finding, not in the blueprint's known-gotcha list — add it to the check-list going forward).** `src/assets/story/README.md` documents the story images as **1600 × 420 px landscape banners**, and `globals.css`'s `.story-image { height: 155px; object-fit: cover; }` rule confirms the CSS genuinely expects a wide landscape banner. But the 4 PNGs actually shipped in `src/assets/story/` measure **1122 × 1402 px** (portrait) — they do not match the repo's own documented spec. **For AverageQuest, follow the documented 1600×420 spec (which matches the CSS), not the mismatched shipped files** — see PRD §13.
6. **Leftover/stale strings and package cruft (gotcha #5, expanded):** `index.html`'s `<title>` and meta description, and the README, correctly describe *this* module's own topic (no stale prior-module wording found) — but `package.json` includes a dead `"api": "node api/index.js"` script and a `concurrently` dependency with **no `api/` directory anywhere in the repo**, and uses `eslint` (with `eslint.config.js`) rather than the blueprint's standard `oxlint`/`.oxlintrc.json`. **Do not carry the dead `api` script, the unused `concurrently` dependency, or the eslint setup into the new build** — use the blueprint's standard `oxlint` tooling instead.
7. **State management is NOT the blueprint's single `useReducer` with a fixed action-type list.** `App.jsx` uses plain `useState` for the top-level phase, and each feature module (`StoryPhase`, `SimulatePhase`, `PracticePhase`, `ReflectPhase`) manages its own local state independently, calling an `onComplete` callback upward. There is no `SET_PHASE`/`NEXT_STORY_PANEL`/etc. action-type list anywhere in this repo. **§3 below specs the real pattern**, not the blueprint's assumed reducer.
8. **Scoring and badge logic live inside `src/core/questions/questionBank.js`**, not in separate `utils/scoring.js` / `utils/badgeEngine.js` files (neither exists in this repo). `calcStars(correctCount, totalCount)` and a `BADGE_TESTS`-driven `checkBadges()`-equivalent are exported from there. XP amounts are applied ad hoc, inline, inside each Practice-mode component (`GuidedPractice.jsx`, `IndependentPractice.jsx`, `TimedChallenge.jsx`, `BossBattle.jsx`), reading flat constants from `XP_REWARDS` in `worlds.config.js` rather than a single shared `calcXP()` formula function.
9. **Question schema field names differ from the blueprint's assumed schema.** Real fields (verified in `questionBank.js`): `{ id, type, world, difficulty, questionText, options, correctAnswer, visual, hint1, hint2, explanation, ... }` plus visual-specific payload keys (e.g. `bond` for value-bond diagrams) rather than a single generic `visualData` object, and `world`/`districtId` is a bare number, not a `worldId` string key. §5 below specs the real field names.
10. **World object shape is leaner than assumed:** `{ id, name, emoji, accent, description, boss: { name, emoji, reward } }` — there is no `conceptFocus` field on the world objects themselves in this repo (though a `type` field on each generated question does the equivalent job). §4/§5 add `conceptFocus` back onto `WORLDS` for AverageQuest, since the PRD's world table (§9) relies on it and it's a harmless, additive field.
11. **Design-token world-accent variables are 1-indexed (`--world-1` … `--world-10`), not 0-indexed (`--world-0` … `--world-9`) as the blueprint states.** §9 below follows the repo's actual 1-indexed naming.
12. **Reflect phase draws 5 recap questions at runtime (`getReflectQuestions(5)`), not a hardcoded 3.** Per PRD §15's open item, this TRD specs the blueprint's fixed 3-question default for the new recap content (§8), but implementers should confirm against the PRD's flagged assumption before finalizing.
13. **Narration export names differ from the blueprint's assumed fixed function-name list.** Real exports in `utils/narration.js`: `introNarration()`, `wonderHookNarration(wonder)`, `storyNarrations` (an object, not a `storyNarration(panel)` function), `simulationStationNarration(stationIndex)`, `CORRECT_NARRATIONS`/`WRONG_NARRATIONS` (arrays), `bossBattleNarration()`, `bossWinNarration()`. There is no dedicated hint-narration or district/world-complete narration function. §8 below specs narration against these **real** names, extended minimally for AverageQuest's needs.
14. **Tech-stack versions in this repo are older than the blueprint's "fixed" pin list** (React 18.3.1 vs. the blueprint's 19.2.7, framer-motion 11.0.0 vs. 12.42.0, lucide-react 0.383.0 vs. 1.22.0, vite 5.3.1 vs. 8.1.0). §2 below recommends the blueprint's current pinned versions for a fresh build rather than the older versions actually shipped in this clone source, since the blueprint states these as the current product standard; flagged as a build-time decision to confirm (matching a newer sibling's versions vs. the last-known-good versions in this specific reference).

---

## 2. Tech Stack

Per the blueprint's current standard (§14 above notes this repo shipped older pins — recommend the current standard for a fresh build):
```json
{
  "dependencies": {
    "framer-motion": "^12.42.0",
    "lucide-react": "^1.22.0",
    "react": "^19.2.7",
    "react-dom": "^19.2.7"
  },
  "devDependencies": {
    "@types/react": "^19.2.17",
    "@types/react-dom": "^19.2.3",
    "@vitejs/plugin-react": "^6.0.2",
    "autoprefixer": "^10.5.2",
    "dotenv": "^17.4.2",
    "node-fetch": "^3.3.2",
    "oxlint": "^1.69.0",
    "postcss": "^8.5.16",
    "tailwindcss": "^3.4.4",
    "vite": "^8.1.0"
  },
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "generate-audio": "node scripts/generate_audio.js",
    "clean-audio": "node scripts/clean_audio.js",
    "lint": "oxlint",
    "preview": "vite preview"
  }
}
```
`vite.config.js`, `tailwind.config.js`, `postcss.config.js` reuse the reference's actual configs as-is. **Do not carry over** the reference's dead `"api"` script, its `concurrently` dependency, or its `eslint.config.js`/`eslint` devDependency (§1.6).

## 3. Folder Structure Skeleton

Based on the clone source's **actual, verified** structure (not the blueprint's generic assumption):

```
average-quest-grade6/
├── public/
│   ├── assets/{audio/}
│   ├── favicon.svg, icons.svg
├── scripts/
│   ├── generate_audio.js         # MODIFY: new `phrases` array for AverageQuest text
│   └── clean_audio.js            # reuse as-is
├── src/
│   ├── assets/story/              # 1.png … 4.png, 1600×420px landscape banners (§1.5)
│   ├── components/                 # shared, cross-phase UI — reuse as-is
│   │   ├── AppHeader.jsx/.css
│   │   ├── Button.jsx
│   │   ├── FeedbackOverlay.jsx
│   │   ├── FloatingSymbols.jsx     # or reskin the particle set for AverageQuest
│   │   ├── HintBubble.jsx
│   │   ├── IntroScreen.jsx         # MODIFY: title/copy only
│   │   ├── PhaseNav.jsx
│   │   ├── ProgressRing.jsx
│   │   ├── TopBar.jsx
│   │   ├── XPBar.jsx
│   │   ├── ValueBondDiagram.jsx    # reuse as-is — value-bond visual works unchanged for "total minus knowns = missing value" average questions
│   │   ├── RatioTableDiagram.jsx   # NOT reused — Missing Values-specific, no ratio-table questions in AverageQuest
│   │   ├── CompareMeansDiagram.jsx # reuse/extend — Missing Values already ships a "compare means" visual; directly relevant to AverageQuest's World 6/7 comparison questions, check its data contract before extending
│   │   ├── CoinCounter.jsx         # NOT reused unless a money-context world needs a coin-tile visual (optional for World 5's Bake Sale)
│   │   └── NumberPad.jsx           # reuse as-is, if any Simulate station needs numeric entry
│   ├── config/
│   │   ├── worlds.config.js        # MODIFY: 10 AverageQuest worlds + conceptFocus field (§1.10) + badges + XP_REWARDS
│   │   ├── characters.config.js    # MODIFY: Dev, Mei, Tally the Owl
│   │   └── audio.config.js         # reuse as-is
│   ├── core/
│   │   ├── hooks/useViewport.js    # reuse as-is
│   │   ├── hooks/useKeyboard.js    # reuse as-is
│   │   ├── audio/useAudio.js       # reuse as-is
│   │   └── questions/
│   │       ├── questionFactory.js  # reuse as-is (session cache/shuffle/mode-filter logic is topic-agnostic)
│   │       └── questionBank.js     # MODIFY: AverageQuest's 10 world-context tables + template generators + calcStars + checkBadges (kept in this file, per §1.8)
│   ├── features/
│   │   ├── wonder/
│   │   │   ├── WonderPhase.jsx/.css      # MODIFY: content only
│   │   │   └── wonder.constants.js       # MODIFY: AverageQuest hook copy
│   │   ├── story/
│   │   │   ├── StoryPhase.jsx            # reuse as-is — panel count already dynamic (§1.3)
│   │   │   ├── CharacterDialogue.jsx     # reuse as-is
│   │   │   └── storyScripts/slides.js    # MODIFY: 4 AverageQuest story panels
│   │   ├── simulate/
│   │   │   ├── SimulatePhase.jsx         # MODIFY: STATIONS array → the 4 new AverageQuest stations
│   │   │   └── simulations/
│   │   │       ├── LevelTheStacks.jsx        # NEW — Concept Discovery Lab
│   │   │       ├── HitTheTargetAverage.jsx   # NEW — Build-to-Target Challenge
│   │   │       ├── CombineTheTeams.jsx       # NEW — Multi-Step/Composite Construction
│   │   │       └── SpotTheSlipUp.jsx         # NEW — Error-Detective
│   │   ├── practice/
│   │   │   ├── PracticePhase.jsx         # reuse as-is
│   │   │   ├── GuidedPractice.jsx        # reuse as-is
│   │   │   ├── IndependentPractice.jsx   # reuse as-is
│   │   │   ├── TimedChallenge.jsx        # reuse as-is
│   │   │   ├── BossBattle.jsx            # reuse as-is
│   │   │   └── QuestionCard.jsx          # MODIFY only if a new `visual` type needs a render branch
│   │   └── reflect/
│   │       └── ReflectPhase.jsx          # MODIFY: recap question targeting (§8), question count per PRD §15 item 4
│   ├── styles/
│   │   ├── design-tokens.css       # MODIFY: --world-1 … --world-10 accents only (§1.11 — keep 1-indexed to match this repo)
│   │   ├── globals.css             # MODIFY: apply the 100dvh + ResizeObserver viewport fix (§1.4) — do not just copy forward
│   │   └── themes/{default.css, dyslexia.css}  # reuse as-is
│   ├── utils/
│   │   ├── audio.js                # reuse as-is
│   │   ├── audioMap.js             # auto-generated — do not hand-edit
│   │   └── narration.js            # MODIFY: bodies rewritten for AverageQuest, real export names kept (§1.13)
│   ├── App.jsx                     # reuse as-is (useState phase pattern, §1.7 — no reducer to port)
│   ├── main.jsx                    # reuse as-is
├── index.html                      # MODIFY: title/meta description for AverageQuest
├── package.json / vite.config.js / tailwind.config.js / postcss.config.js / .gitignore   # reuse as-is per §2 (drop dead api script + concurrently + eslint)
├── .oxlintrc.json                  # NEW — this repo didn't have one; add per blueprint standard (§1.6)
└── README.md                       # MODIFY: module-specific + art-brief for the 4 story images (1600×420px spec, §1.5)
```

## 4. State Management

**Do not port the blueprint's assumed `useReducer`/action-type list — it does not exist in this clone source.** Reuse the verified real pattern instead:
- `App.jsx` holds a single `phase` value via `useState`, with `PHASE_ORDER = ['intro','wonder','story','simulate','practice','reflect']` and `go`/`advance`/`goHome`/`restart` callbacks (all reused verbatim).
- Each feature phase component owns its own local state (current story slide, active Simulate station + completion set, current question index + score, etc.) and calls the `onComplete` prop upward when its phase is finished. `AverageQuest`'s new Simulate stations follow the same self-contained-state contract (§7).
- `questionFactory.js`'s module-level `_cachedSession` (`getSession()` / `resetSession()`) is reused as-is — it generates and caches the 100-question session once per play-through, independent of which UI state pattern the phases use.

## 5. Data Layer

### 5.1 `config/worlds.config.js`
Ten entries in the shape actually used by this repo, **plus** a `conceptFocus` field added for AverageQuest (per §1.10, additive and harmless):
```js
export const WORLDS = [
  { id: 0, name: 'Classroom Test Scores', emoji: '📋', accent: '#ffc107', conceptFocus: 'find_average',
    description: 'Find the average of a set of test scores',
    boss: { name: 'Report Card Boss', emoji: '📋', reward: 'Data Rookie Badge 📋' } },
  // ... ids 1–9, per PRD §9's world table
];
export const PRACTICE_MODES = [ /* reused verbatim from the reference — unchanged shape */ ];
export const BADGES = [
  { id: 'first_level_up',      name: 'First Level-Up',        icon: '⚖️', desc: 'First correct answer' },
  { id: 'balancing_act',       name: 'Balancing Act',         icon: '🔥', desc: '5 consecutive correct' },
  { id: 'level_master',        name: 'Level Master',          icon: '🌟', desc: '10 consecutive correct' },
  { id: 'data_squad_graduate', name: 'Data Squad Graduate',   icon: '🎓', desc: 'Completed all 4 Simulate stations' },
  { id: 'perfectly_balanced',  name: 'Perfectly Balanced',    icon: '⭐', desc: 'A perfect (3★) world score' },
  { id: 'boss_leveller',       name: 'Boss Leveller',         icon: '👑', desc: 'Defeated a Boss Battle' },
  { id: 'number_cruncher',     name: 'Number Cruncher',       icon: '🔢', desc: '20+ questions answered in Practice' },
  { id: 'averagequest_champion', name: 'AverageQuest Champion', icon: '🏆', desc: 'Completed every phase' },
];
export const XP_REWARDS = { CORRECT: 10, STREAK_BONUS: 15, STATION_COMPLETE: 20, WORLD_COMPLETE: 50, BOSS_WIN: 100 };
```
Note: the reference's own `BADGES` array only implements 7 of the blueprint's 8 fixed triggers (missing an explicit 10-streak badge, and folding "any world 3★" and "80%+ overall" together). AverageQuest's list above restores the full, correct 8 fixed triggers per PRD §10 / blueprint §A.2 — this is a deliberate correction, not an oversight to replicate.

### 5.2 `config/characters.config.js`
```js
export const CHARACTERS = {
  dev: { name: 'Dev', role: 'Games Day scoreboard organizer — methodical, loves exact numbers', emoji: '🧮', colour: '#29b6f6', mascotEmoji: '📊' },
  mei: { name: 'Mei', role: "Dev's friend — quick with mental-math shortcuts, spots patterns fast", emoji: '🙋‍♀️', colour: '#ec407a', mascotEmoji: '🔎' },
  owl: { name: 'Tally', role: 'Squad mascot — a wise owl who always finds the balanced, typical value', emoji: '🦉', colour: '#ffc107', mascotEmoji: '🦉' },
};
export const MASCOT = { name: 'Tally', emoji: '🦉' };
```

### 5.3 Question Bank — Procedural Generation
New `src/utils/averageMath.js` (the domain calculation-helpers file — placed in `utils/` per the blueprint's naming convention, since this repo's own domain-math logic is unusually folded directly into `questionBank.js` rather than split out; splitting it out for AverageQuest keeps the "one place for the math" rule from TRD blueprint §3.3 genuinely true and testable in isolation):
```js
// utils/averageMath.js
export function average(values) { /* Total ÷ Count, per curated precision rule */ }
export function total(avg, count) { /* Average × Count */ }
export function missingValue(avg, count, knownValues) { /* Total − sum(known) */ }
export function combinedAverage(avgA, countA, avgB, countB) { /* (totalA+totalB) / (countA+countB) */ }
export function averagingTheAveragesTrap(avgA, avgB) { /* (avgA+avgB)/2 — the required wrong-answer distractor for every combine-groups question, per PRD §14 */ }
export function newAverageAfterAdd(avg, count, newValue) { /* … */ }
export function newAverageAfterRemove(avg, count, removedValue) { /* … */ }
export function isPlausibleAverage(avg, knownValues) { /* enforces avg within [min(known), max(known)] sanity range, PRD §3 */ }
```
`questionBank.js` (extending the reference's real, verified structure — WORLD_CONTEXTS table + `genQ1…genQN` template functions per world, `numOptsAround`-style distractor spreading) is rebuilt with 10 world-context tables covering the LOs in PRD §4, calling into `averageMath.js` for every calculation so the math exists in exactly one place. `calcStars(correctCount, totalCount)` and the badge-trigger check function are kept in `questionBank.js` alongside the generator, matching this repo's actual (not the blueprint's assumed) file layout — see §1.8.

**Output schema (real field names, verified against this repo — not the blueprint's generic assumption):**
```js
{
  id: Number, type: String, world: Number, difficulty: Number, // 1–3
  questionText: String, options: [String], correctAnswer: String,
  visual: String,       // 'value_bond' | 'compare_means' | 'plain' (no ratio_table — not used by this topic)
  bond: Object,         // present when visual === 'value_bond' — { total, parts, missing }
  hint1: String, hint2: String, explanation: String,
}
```
Also export a `DISTRICTS` array (`{ id, name, icon, boss }`, derived from `WORLDS`) so `PracticePhase.jsx`'s existing import continues to work unmodified, per the blueprint's fixed instruction.

**Clean-number & precision rule (PRD §3/§14, made concrete here):**
- Whole-number contexts (test scores, counts, laps, books): averages drawn from a curated pool of whole numbers; `total = average × count` must itself be a whole number.
- Decimal contexts (mass in kg, rainfall in mm, money): averages drawn from a curated pool with **at most 1 decimal place**; same total-must-resolve-cleanly constraint.
- `isPlausibleAverage()` is called on every generated question to enforce the average-lies-within-[min,max] sanity check (PRD §3); reject and regenerate if it fails.
- **Every World 7 ("Combined Classes Challenge") and World 8/9 question that tests combining two groups must include `averagingTheAveragesTrap(avgA, avgB)` as one of its 4 MCQ options** whenever that value is distinct from the correct answer and from the other distractors — this is a hard QA-checked requirement (§9), not a suggestion.

**QA requirement (fixed):** stress-test across ≥300 randomized runs (30,000 questions); assert no duplicate options, no invalid/out-of-range inputs, no malformed/`NaN`/`undefined` fields, correct behavior of the clean-number and plausibility rules, and — AverageQuest-specific — that the trap-distractor rule above holds for 100% of applicable World 7/8/9 questions.

### 5.4 `data`/`storyScripts/slides.js`
`STORY_SLIDES` array, length 4, each object in the shape this repo's `slides.js` actually uses (`{ slide/panel index, title, text, highlight, character, characterEmoji, imageBg/imageEmoji }` — confirm exact key names against the live file when implementing, since `StoryPhase.jsx` destructures them directly), populated from PRD §8.2's 4-panel table.

## 6. New Visual Component

No new `{{Topic}}Visual.jsx` is required. The reference's existing `ValueBondDiagram.jsx` already covers "total split into known parts + one missing part," which is exactly what AverageQuest's missing-value questions need (average → total → parts), and `CompareMeansDiagram.jsx` already exists for comparing two averages — directly reusable for World 6/7. **Reuse both as-is**; extend `CompareMeansDiagram.jsx`'s prop contract only if it can't yet render a *combined*-average overlay (check its current data contract before extending — this is new, AverageQuest-specific usage, not confirmed identical to how "Missing Values" uses it). `RatioTableDiagram.jsx` and `CoinCounter.jsx` are **not** reused (no ratio-table questions in this topic; coin-tile visuals are optional, only if World 5's Bake Sale wants a money-tile aid).

## 7. Simulate Station Specs

Four new components, each following the fixed per-station contract (`<StationComponent onComplete={fn} audioEnabled={bool} />`, self-contained state, SVG visuals themed with `design-tokens.css` variables, a "Complete Station ✓" CTA, keyboard-operable +/− controls alongside any slider):

1. **`LevelTheStacks.jsx`** *(Concept Discovery Lab)* — renders 4–5 unequal block-stacks (SVG bar chart of data values). The student drags (or uses +/− buttons on) a "level" line; blocks above the line visually flow down to fill blocks below it. Completion is gated on reaching the exact equal-height state once, plus one confirmation question ("What is this equal height called?").
2. **`HitTheTargetAverage.jsx`** *(Build-to-Target Challenge)* — up to 4 sliders (each with keyboard +/− steppers) representing individual scores; a live readout shows running Total, Count, and Average, turning green within a tolerance band of the target average. "Try another round" regenerates a new target from the curated pool after each success.
3. **`CombineTheTeams.jsx`** *(Multi-Step/Composite Construction)* — the student first builds Team A (pick 3–4 member scores via tappable tiles) and Team B similarly, sees each team's own average computed live, then must select/construct the **correct combined average** of everyone from a set of candidate answers — one of which is always the "average of the averages" trap. Targets PRD LO7, the module's hardest objective.
4. **`SpotTheSlipUp.jsx`** *(Error-Detective)* — shows a fully worked solution to an average word problem with one seeded mistake (drawn from: averaging-the-averages, forgetting to multiply by count before subtracting knowns, or dividing by the wrong count). The student taps the incorrect line and picks the correct replacement value; live feedback confirms.

Wire all 4 into `SimulatePhase.jsx`'s `STATIONS` array (replacing `ShoppingMission`/`SpaceMission`/`BusinessMission`), following this repo's real `STATIONS` shape (`{ id, icon, title, subtitle, tag, tagColor, Component }`) verified in §1.2/§3 above — the sidebar, workspace layout, tab-gating, and `handleStationComplete` logic are all reused verbatim.

## 8. Audio Pipeline

Reuse `config/audio.config.js`, `utils/audio.js`, `core/audio/useAudio.js`, `utils/audioMap.js` (auto-generated) mechanics as-is. Rewrite `utils/narration.js` **bodies only**, keeping this repo's real export names (§1.13) rather than the blueprint's assumed list:
- `introNarration()`, `wonderHookNarration(wonder)`, `storyNarrations` (object keyed per slide), `simulationStationNarration(stationIndex)` (extended to cover all 4 new stations), `CORRECT_NARRATIONS`/`WRONG_NARRATIONS` arrays, `bossBattleNarration()`, `bossWinNarration()`.
- Content follows PRD §11's term list (say "average" in full, spell decimals with "point," etc.).
- `scripts/generate_audio.js`'s `phrases` array is rewritten to match. After content lock: `npm run generate-audio` then `npm run clean-audio`.

## 9. Gamification

`calcStars(correctCount, totalCount)` — reuse the reference's formula as-is (9–10=3★, 7–8=2★, 5–6=1★, below=0★, matching blueprint §A.2). Badge-trigger checking is kept alongside the question bank in `core/questions/questionBank.js` per the real file layout (§1.8) — extend its trigger set to the full, corrected 8 badges in §5.1 (the reference's own 7-badge list is a gap to fix, not a pattern to copy). XP awarding stays inline per Practice-mode component, reading the `XP_REWARDS` constants from `worlds.config.js`, matching the verified real pattern.

## 10. Design Tokens

`styles/design-tokens.css` — reuse core palette, font stack, radii, shadows, transitions as-is. Regenerate only the world-accent block, keeping this repo's actual **1-indexed** `--world-1` … `--world-10` naming (§1.11):
```css
--world-1: #ffc107;   /* Classroom Test Scores */
--world-2: #4caf50;   /* Sports Team Huddle */
--world-3: #29b6f6;   /* Weather Watch */
--world-4: #ff7043;   /* Fun Run Fitness Club */
--world-5: #8d6e63;   /* Library Reading Log */
--world-6: #ec407a;   /* Bake Sale Stall */
--world-7: #66bb6a;   /* Garden Harvest */
--world-8: #7c5cbf;   /* Combined Classes Challenge */
--world-9: #26c6da;   /* Games Day Relay */
--world-10: #ffd54f;  /* Grand Championship Finale */
```

## 11. Build & Deploy

`npm install && npm run build` from a clean extract must succeed. Fix the viewport-clipping bug proactively (§1.4): swap `100vh` → `100dvh` in `globals.css`'s top-level containers, and replace every hardcoded `top: 100px` header-offset rule with a CSS custom property (`--header-height`) set at runtime from a `ResizeObserver` on `AppHeader`. Add a `.oxlintrc.json` (missing from this clone source, §1.6) and drop the dead `api` script / `concurrently` dependency / `eslint` setup when porting `package.json`.

## 12. QA Plan

1. **Question bank stress test** — ≥300 randomized generations (30,000 questions); assert schema completeness, clean-number/precision correctness, plausibility-range correctness, and 100% presence of the averaging-the-averages trap distractor on applicable World 7/8/9 questions (§5.3).
2. **Audio parity check** — every string passed through `narration.js`'s real exported functions/objects (§8) has a match in `audioMap.js`, or is intentionally dynamic.
3. **Full user-journey walkthrough** — Wonder → Story (all 4 panels navigate correctly, confirming §1.3's dynamic-length logic still holds) → Simulate (all 4 new stations completable, sidebar tab-gating correct) → Practice (all 4 modes reachable, Boss Battle winnable, all 8 corrected badges unlock) → Reflect (new recap renders, scorecard accurate) — zero console/page errors.
4. **Production build check** — clean `npm install && npm run build`.
5. **Accessibility spot-check** — enlarged Simulate/Practice fonts and touch targets present; visual aids (value-bond, compare-means diagrams) carry text labels, not color-only; every station's slider has keyboard-operable +/− controls (§7).
6. **Viewport fix verification (new, since §1.4 is a confirmed live bug in the clone source)** — check header offset renders correctly across mobile/tablet/desktop breakpoints using `100dvh` + the `ResizeObserver`-driven header height, not the old hardcoded values.
7. **Asset spec check (new, per §1.5)** — confirm delivered story placeholder images are actually 1600×420px, not a mismatched portrait size.

## 13. Delivery Checklist

- Zip excludes `node_modules/`/`dist/`.
- Story images delivered as **1600×420px** placeholders (§1.5, §13 of the PRD) with an art-brief README describing each of the 4 panels' scene/characters/mood.
- `README.md` updated for AverageQuest (module name, topic, MOE 2021/P6 alignment note per PRD §3, quick-start instructions).
- `.env.local.example` documents `VITE_ELEVENLABS_API_KEY` with no real key committed.
- `package.json` reflects §2's clean dependency set (no dead `api` script, no `concurrently`, no `eslint`).
- `.oxlintrc.json` present (newly added, §1.6/§11).

## 14. Risks

- **Syllabus-placement risk:** if stakeholders confirm Average should still be treated as a P5-adjacent/bridging topic rather than a full P6 PSLE-year topic, the difficulty curve and boss difficulty in Worlds 7–9 may need softening (PRD §15 item 1).
- **Misconception-distractor risk:** the hard requirement that every combine-groups question include the "averaging the averages" trap distractor (§5.3) could occasionally collide with another required distractor value at generation time (e.g., the trap value equals the correct answer when group sizes happen to be equal) — the generator must detect this case and re-roll group sizes rather than silently dropping the trap option, since dropping it would undercut the entire pedagogical point of World 7.
- **Reused-component contract risk:** `CompareMeansDiagram.jsx` was built for "Missing Values," not Average — its current prop/data contract needs to be checked (§6) before assuming it can render a three-way (Group A / Group B / Combined) comparison out of the box; budget time for a small contract extension if it can't.
- **Asset-spec risk:** because the clone source itself ships story images that don't match its own documented size (§1.5), there's a real chance of the same mismatch recurring if placeholders are generated by eyeballing the shipped PNGs instead of the README spec — QA step 7 (§12) exists specifically to catch this.

---

Pair this TRD with `AverageQuest_G6_PRD.md`. Both were produced by working through the two uploaded blueprint templates against a fresh, verified read of the `missing-values-grade6-main` reference codebase (not from the blueprints' generic assumptions alone).
