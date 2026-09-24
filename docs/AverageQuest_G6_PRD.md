# AverageQuest — Grade 6: Multi-Step Average Problems (PRD)

**Produced from:** `Intellia_Module_Blueprint_PRD.md`
**Grade:** 6 (Singapore MOE Primary 6)
**Topic:** Multi-Step Average Problems
**Reference codebase used for UI/UX/architecture:** `missing-values-grade6-main` (provided as the clone source for this build — see the companion TRD's Reference Analysis Notes for how this differs from the blueprint's default `G2-Money-Money-main`)
**Special instructions supplied:** none — all defaults below follow the blueprint.

---

## 1. Overview

AverageQuest is a Grade 6 math module that teaches students to find, use, and reason about the **average (mean)** of a set of values, and to solve **multi-step word problems** that chain the average formula together with other operations — finding a missing value, seeing how adding/removing a value shifts the average, and combining two groups into one overall average. It follows Intellia Global's standard five-phase learning architecture (Wonder → Story → Simulate → Practice → Reflect), gamification system, and audio pipeline, delivered as a self-contained React/Vite app matching the established visual design system.

## 2. Background

Under Singapore's updated (2021 syllabus, fully rolled out to P6 for the 2026 PSLE cohort) MOE Primary Mathematics syllabus, **Average moved from P5 to P6** — it is now taught in the PSLE year itself, closer to the exam, alongside Ratio and (newly-introduced) basic Algebra. This is a deliberate syllabus change: MOE wants less time between learning Average and being tested on it. At the same time, **Speed was removed from the primary syllabus entirely** (pushed to Secondary 1), so this module must not lean on "average speed" as a context — every world below uses average **score, mass, cost, count, or reading**, never distance-over-time.

At P6, Average is no longer tested as a simple "add up and divide" skill in isolation — PSLE-style questions chain it into **multi-step problem sums**: find a missing data point that hits a target average, work out what happens to the average when a value joins or leaves a group, or combine two groups' averages into one (a step where students very commonly make the mistake of just averaging the two averages together, which is only valid when the groups are the same size). This module is built around exactly those multi-step patterns.

## 3. Standards Alignment

**Learning objectives in scope** (Statistics strand, Average sub-topic, Singapore MOE 2021 syllabus, P6):
1. Find the average (mean) of a set of given values.
2. Find the total of a set of values, given the average and the number of items.
3. Find the number of items, given the average and the total.
4. Find a missing value in a set, given the average and the other values.
5. Determine how the average changes when a value is added to or removed from a set.
6. Find the combined average of two (or more) groups, given each group's average and size.
7. Solve real-world multi-step word problems that chain two or more of the above in a single question.

**Adjacent/prerequisite skills treated as narrative bridge only, not tested in the question bank:**
- **Median and mode** — mentioned only if it helps contrast "average" as one specific measure of a typical value; never appears as a bank question, mirroring how CircleQuest treated circumference as a bridge into area, not a tested skill.
- **Average speed** — explicitly **excluded**. Speed was removed from the MOE primary syllabus in the 2021 update, so no world, question, or Simulate station in this module frames "average" as distance ÷ time. All rate-flavoured contexts use price-per-item, score-per-round, or similar non-speed rates.

**Domain-specific conventions (Standards Alignment call-outs — confirm with stakeholders):**
- **Answer precision:** PSLE-style average answers are typically whole numbers or values to one decimal place (e.g. "2.7 kg"), never long unrounded decimals. The question bank's "clean number" rule (§8 below) enforces this.
- **Sanity range:** an average must always fall between the smallest and largest value in its data set — the generator enforces this as a hard constraint, and the Reflect-phase recap explicitly teaches it as a self-check habit (this is the single most commonly cited real-world check students are taught to use).
- **⚠️ Open standards question:** the current 2021/2026 syllabus places Average at **P6**; older material (and the provided reference module's own README/CCSS tags) may still reflect the pre-2021 placement at P5. This PRD assumes the **current (2026) P6 placement** is correct for "Grade 6" — flagged in §14 for stakeholder confirmation.

## 4. Learning Objectives

By the end of this module, a student should be able to:
1. Calculate the average of a set of given values (Total ÷ Number of Items).
2. Calculate the total of a set of values, given the average and the count (Average × Number of Items).
3. Calculate the number of items in a set, given the total and the average.
4. Find a single missing value in a set when the average and all other values are known.
5. Explain and calculate how an average changes when one more value is added to a set.
6. Explain and calculate how an average changes when one value is removed from a set.
7. Find the combined average of two groups given each group's average and size, without falling into the "average of the averages" shortcut.
8. Solve a multi-step real-world word problem that combines two or more of the above skills in a single question (e.g. find a missing score to reach a target combined average).

This ordering (recall → single-step application → comparison/reasoning → composite/multi-step → real-world word problems) drives the world sequencing in §9.

## 5. Inherited Standards (Section A — fixed, copied as-is from the product architecture)

### 5.1 Five-Phase Learning Architecture
**Wonder → Story → Simulate → Practice (labelled "Practice" in-UI) → Reflect.**
- **Wonder:** a hook screen posing an intriguing, concrete question that requires the average skill to answer.
- **Story:** a 4-panel narrative teaching the concept through two named characters and a mascot (see §7).
- **Simulate:** 4 hands-on interactive stations building experiential understanding before formal practice (see §8).
- **Practice:** the 100-question bank across 10 worlds, in 4 selectable modes.
- **Reflect:** a short conceptual recap quiz, a results/scorecard summary, and an optional reflection prompt.

### 5.2 Gamification System
- **XP** per question, based on attempt count, hints used, and current streak.
- **Stars:** 0–3 per world (9–10 correct = 3★, 7–8 = 2★, 5–6 = 1★, below = 0★).
- **Streaks:** tracked continuously, feeding XP and badge unlocks.
- **Badges:** 8 fixed trigger conditions, relabelled per module theme (§10).
- **Boss Battles:** 5 questions, 3 lives, one per world (10 total), themed boss name + reward badge.

### 5.3 Practice Modes (unchanged)
| Mode | Questions | Hints | Timed | Lives |
|---|---|---|---|---|
| Guided Practice | 5 | Yes | No | No |
| Independent Practice | 10 | No | No | No |
| Timed Challenge | 8 | No | Yes (60s) | No |
| Boss Battle | 5 | No | No | Yes (3) |

### 5.4 Audio & Narration Pipeline
ElevenLabs-only narration per the standing spec: Alice voice (`Xb7hH8MSUJpSbSDYk0k2`), model `eleven_multilingual_v2`, 6 emotional style presets. Pre-generated static `.mp3`s for known text; dynamic generation only for procedurally-varying question text. No Web Speech API fallback — narration silently skips if audio is unavailable. Strict 1:1 spoken/on-screen parity. Every symbol/abbreviation is spoken in full (module-specific term list in §11).

### 5.5 Question Bank Shape
10 themed worlds × 10 questions = 100 total, procedurally generated from templates, QA stress-tested (≥300 randomized generations, zero malformed outputs). World 9 is always the mixed-review/grand-finale world with the hardest boss.

### 5.6 Enforced Product Standards
React / Vite / Tailwind / Framer Motion stack, pixel-faithful reuse of the existing visual design system (dark glass-morphism, `design-tokens.css` palette, Fredoka/Nunito fonts). Enlarged fonts/touch targets in Simulate and Practice, calibrated for Grade 6 (age ~11–12 — more restrained than a lower-grade module, but still fully accessible). Surgical implementation: reuse every reference file that isn't topic-specific, verbatim. Delivered as a zip excluding `node_modules`/`dist`, with placeholder story images plus an art-brief README.

## 6. Explicit Enhancement Requests

None beyond the blueprint defaults — `{{SPECIAL_INSTRUCTIONS}}` was not supplied for this build, so all decisions below (mascot, character names, panel count, station count) follow Section A/B defaults.

## 7. Module Identity

- **Module name:** **AverageQuest** (follows the established `{Topic}Quest` naming convention — precedent: MoneyQuest, DivisionQuest, MultiplyQuest, DecimalQuest, LineQuest, DataQuest, RatioCraft).
- **Story theme/setting:** **Inter-Class Games Day** — Grade 6 age supports a slightly more project-based setting than a younger module; a whole-school sports/games day naturally produces every average scenario needed (team scores, event tallies, combined-class results) without ever needing a distance/time "speed" framing.
- **Characters (Singaporean-multicultural naming, first names only):**
  - **Dev** — organizes the Games Day scoreboard, methodical, loves getting numbers exactly right.
  - **Mei** — Dev's friend, quick with mental math shortcuts, spots patterns in the team standings.
- **Mascot:** **Tally the Owl 🦉** (default — kept as-is; averaging-as-"finding the typical/wise value" fits the owl's established wisdom framing well, and no theme-specific override is strongly motivated here, unlike a market-weighing or speed module).

## 8. Five-Phase Journey Detail

### 8.1 Wonder
Single hook screen: *"Your class's Games Day team scored 18, 22, 15, and 25 points across four events. Without listing out every single score, how would you find the one number that best describes how your team did overall?"* Framed as a concrete puzzle that only the average skill unlocks.

### 8.2 Story — "Dev & Mei's Games Day Data Squad" (4 panels)
| # | Title | Concept delivered | Narrative beat |
|---|---|---|---|
| 1 | The Uneven Scoreboard | Concrete hook — comparing teams by raw totals is unfair when team sizes differ | Dev & Mei watch two teams argue over who "won" Games Day just by looking at total points, even though the teams have different numbers of players |
| 2 | Tally's Balance Trick | Concept & vocabulary — average = "sharing out equally"; formula Average = Total ÷ Number of Items | Tally the Owl shows the "levelling blocks" trick: stack each player's score as blocks, then redistribute until every stack is the same height — that height is the average |
| 3 | The Missing Player & the Merged Teams | Formal rule applied, then extended — finding a missing value to hit a target average, and the "don't average the averages" caution when merging two teams | Dev & Mei use the formula to find what score a missing teammate needs, then discover combining two teams' averages isn't as simple as adding the two averages and halving |
| 4 | Fair Results, Fair Champions | Celebration & recap, transition to Simulate | With the correct combined average, the Games Day results are finally fair; Tally sends the squad off to the Simulate missions to practice |

**Panel count:** 4 (blueprint default — no reason found to exceed it; the concept doesn't require extra staged build-up beyond what fits in 4 panels).

### 8.3 Simulate — Four Stations (see full specs in the companion TRD §7)
1. **Level the Stacks** *(Concept Discovery Lab)* — drag/slider redistribution of unequal block-stacks (data values) until all stacks are equal height, visually deriving *why* Average = Total ÷ Count.
2. **Hit the Target Average** *(Build-to-Target Challenge)* — adjust up to 4 score sliders so the live-calculated average lands exactly on a target value, with a tolerance band and "try another round."
3. **Combine the Teams** *(Multi-Step/Composite Construction)* — build two groups (each with its own average + size), then construct the correct combined average of everyone together — directly targets learning objective 7, the module's hardest skill.
4. **Spot the Slip-Up** *(Error-Detective)* — a worked "solution" with one seeded mistake (most often the "average of the averages" shortcut, or forgetting to find the total first) that the student must locate and correct.

### 8.4 Practice
Standard 4 modes (§5.3) across the 10-world, 100-question bank (§9).

### 8.5 Reflect
3-question conceptual recap targeting the module's most-misunderstood concept — combining two groups' averages correctly (the same concept the Error-Detective station targets) — plus a results/scorecard summary and an optional reflection prompt.

## 9. World & Question Bank Table

Ordering follows the learning-objective progression (§4): recall → single-step application → comparison/reasoning → composite/multi-step → real-world word problems, with World 9 as the mixed-review grand finale.

| # | World | Emoji | Concept Focus (LO) | Description | Boss (reward) |
|---|---|---|---|---|---|
| 0 | Classroom Test Scores | 📋 | LO1: Find the average | Find the average of a set of test scores | Report Card Boss 📋 (Data Rookie Badge) |
| 1 | Sports Team Huddle | 🏀 | LO2/LO3: Find total / find count | Work out a team's total points or squad size from its average | Captain Boss 🏅 (Team Ace Badge) |
| 2 | Weather Watch | 🌦️ | LO4: Missing value | Find a missing day's rainfall reading from the week's average | Storm Boss ⛈️ (Forecast Badge) |
| 3 | Fun Run Fitness Club | 🏃 | LO5: Adding a value | See how the average lap count changes when a new runner joins | Finish-Line Boss 🏁 (Club Star Badge) |
| 4 | Library Reading Log | 📚 | LO6: Removing a value | See how the average books-read changes when a member's record is dropped | Bookworm Boss 📖 (Reading Star Badge) |
| 5 | Bake Sale Stall | 🧁 | LO1–4 mixed, money context | Average cost per item and missing prices at the canteen bake sale | Head Chef Boss 👨‍🍳 (Bake Star Badge) |
| 6 | Garden Harvest | 🌻 | Comparative averages | Compare two plots' average plant heights / fruit masses to see which did better | Harvest Boss 🌾 (Green Thumb Badge) |
| 7 | Combined Classes Challenge | 🏫 | LO7: Combining two groups | Find the correct combined average of two classes' scores (the "don't average the averages" skill) | Principal Boss 🏫 (Combiner Badge) |
| 8 | Games Day Relay | 🎽 | LO8: Multi-step composite | Chain a missing-value step with a combine-groups step in one problem | Relay Boss 🎽 (Relay Ace Badge) |
| 9 | Grand Championship Finale | 🏆 | Mixed review — every LO | The hardest, highest-stakes world, blending every question type above | Champion Boss 🏆 (AverageQuest Champion Badge) |

**Sample questions (illustrative, not the full 100):**

- **World 0 (Classroom Test Scores):** *"Priya scored 78, 85, 82, and 91 in four spelling tests. What is her average score?"* → 84 (options include 84, 85 [added wrong count], 83.5 [arithmetic slip], 336 [forgot to divide]).
- **World 2 (Weather Watch):** *"The average rainfall over 5 days was 18 mm. Four of the days recorded 15 mm, 22 mm, 12 mm, and 20 mm. What was the rainfall on the fifth day?"* → 21 mm (distractors reflect: forgetting to multiply by 5, subtracting one fewer known value, or dividing instead of subtracting).
- **World 7 (Combined Classes Challenge):** *"Class A has 20 pupils with an average score of 70. Class B has 30 pupils with an average score of 80. What is the combined average score of both classes?"* → 76 (the required "averaging the averages" **trap distractor**, 75, is always included as one of the 4 options here — see §14 clean-number rule).
- **World 9 (Grand Championship Finale):** a blended two-part question, e.g. *"Team Red's 4 members averaged 22 points; a 5th member joins and the new average is 24. How many points did the 5th member score?"* → 34 (chains LO5's "adding a value" logic with LO2's total-from-average step).

## 10. Gamification Naming

| Trigger (fixed) | Badge name |
|---|---|
| First correct answer | First Level-Up ⚖️ |
| 5-answer streak | Balancing Act 🔥 |
| 10-answer streak | Level Master 🌟 |
| All 4 Simulate stations complete | Data Squad Graduate 🎓 |
| Any world scores 3 stars | Perfectly Balanced ⭐ |
| Any Boss Battle won | Boss Leveller 👑 |
| 20+ questions answered in Practice | Number Cruncher 🔢 |
| Full 5-phase journey complete | AverageQuest Champion 🏆 |

## 11. Audio & Narration Content Rules

Topic-specific terms that must always be spoken in full (never as symbols/digits-only), per the universal narration rule:
- "average" — always said as a full word, never abbreviated ("avg").
- "total," never "∑" or "sum" shorthand.
- Operators spoken in full: "divided by" (never "÷"), "multiplied by" or "times" (never "×"), "equals" (never "=").
- Decimals spoken digit-by-digit with "point" — e.g. 2.7 kg → "two point seven kilograms," never "2.7 kg."
- "kilogram(s)," never "kg"; "millimetre(s)," never "mm"; "dollars and cents" spoken in full for money values.
- "number of items" / "number of pupils" / "number of days," never a bare variable letter (n) spoken as a letter.
- The phrase "average of the averages" is spoken out in full whenever the Error-Detective station or a combine-groups question refers to the trap, so the misconception is named clearly, not abbreviated.

## 12. Accessibility

Enlarged fonts and touch targets in Simulate and Practice, calibrated for Grade 6 (age ~11–12): slightly more restrained sizing than a lower-grade module, but every interactive control still meets the product's minimum touch-target size. Every Simulate-station slider (Level the Stacks, Hit the Target Average) exposes explicit +/− keyboard-operable buttons alongside the drag interaction. Visual aids (value bonds, bar/block diagrams) carry text labels, never color-only encoding.

## 13. Assets Required

- **4 story banner images** (matching the 4-panel Story phase), delivered as placeholders at **1600 × 420 px** (landscape banner, ~3.8:1), PNG, named `1.png`–`4.png`. *(See the companion TRD's Reference Analysis Notes: the provided reference package's own shipped PNGs do not actually match its own documented 1600×420 spec — this is a known asset bug in the reference, not a spec to copy. The new build's art-brief README must state 1600×420 and its placeholder images must actually be delivered at that size.)*
- Art-brief README describing each panel's required scene, characters (Dev, Mei, Tally the Owl), and mood, in the same format as the reference's story art-brief.

## 14. Success Metrics / Acceptance Criteria

In addition to the fixed criteria (question-bank stress test, audio parity, clean build, full-journey walkthrough):
- Every generated average in the question bank resolves to a whole number or a value to at most one decimal place (§3's precision convention), and always falls within the [min, max] range of that question's known values.
- Every World 7 "combine two groups" question includes the naive "average of the averages" result as one of its 4 MCQ options, so the common misconception is always directly testable, not just avoidable by luck.
- All 4 Simulate stations are genuinely interactive (live-updating visuals), not static reveal-and-answer screens.
- No question in the bank frames "average" using a distance/time (speed) context.

## 15. Assumptions & Open Questions

1. **Standards-convention assumption to confirm:** this PRD assumes the current (2021 syllabus, fully in effect for P6 from 2026) MOE placement of Average at **P6**, not the older pre-2021 P5 placement. The provided reference module cites CCSS codes (6.EE/6.RP) rather than Singapore MOE codes for its own "Missing Values" topic — confirm with stakeholders whether AverageQuest should cite MOE codes only, CCSS only, or both.
2. **Character/mascot approval:** Dev, Mei, and Tally the Owl (default mascot, kept as-is) are proposed defaults, not yet confirmed.
3. **Wonder-phase format:** the blueprint's Section A specifies a single hook screen; the provided reference codebase actually implements a richer 5-question hook carousel with an "I Wonder! / I Think I Know! / Wow!" reaction row. This PRD specs the blueprint-fixed single-hook version (§8.1); flagging the reference's richer pattern as an available enhancement to confirm.
4. **Reflect-phase question count:** the blueprint's Section A specifies 3 recap questions; the provided reference module actually implements 5. This PRD follows the blueprint's fixed 3-question spec (§8.5) — confirm whether to match the more recent reference's 5 instead, for consistency with the immediate precedent module.
5. **Topic-adjacent skills scoped out (future-module candidates):** median and mode (other measures of central tendency) are mentioned only as narrative contrast, never tested; average speed is excluded entirely per the syllabus change noted in §3.

---

Pair this PRD with the companion TRD (`AverageQuest_G6_TRD.md`), produced from `Intellia_Module_Blueprint_TRD.md` using this PRD's content decisions as direct inputs.
