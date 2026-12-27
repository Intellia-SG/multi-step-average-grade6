// src/core/questions/questionBank.js
// Procedural question generator — 100 questions, 10 types × 10 worlds
// Module: AverageQuest — Grade 6 Multi-Step Average Problems (Singapore MOE Primary 6)
// Topic: Mean / Average, Total, Missing Value, Adding/Removing Data, Combining Groups

import { WORLDS, BADGES } from '../../config/worlds.config.js';
import {
  average,
  total,
  missingValue,
  combinedAverage,
  averagingTheAveragesTrap,
  newAverageAfterAdd,
  newAverageAfterRemove,
  isPlausibleAverage,
  numOptsAround,
  fmtVal,
  roundClean,
} from '../../utils/averageMath.js';

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ── World-Themed Contexts ──────────────────────────────────────────────────
const WORLD_CONTEXTS = [
  { // 0: Classroom Test Scores
    context: 'Class 6A spelling quiz',
    subjects: ['spelling', 'math quiz', 'science test', 'history review'],
    names: ['Priya', 'Marcus', 'Dev', 'Mei', 'Ahmad', 'Chloe'],
    unit: 'marks',
  },
  { // 1: Sports Team Huddle
    context: 'Games Day basketball squad',
    teams: ['Tigers', 'Falcons', 'Eagles', 'Dolphins'],
    names: ['Lucas', 'Aaliyah', 'Kai', 'Siti'],
    unit: 'points',
  },
  { // 2: Weather Watch
    context: 'School weather station',
    locations: ['North Garden', 'Courtyard', 'Sports Field', 'Rooftop Lab'],
    unit: 'mm',
  },
  { // 3: Fun Run Fitness Club
    context: 'Morning fitness club',
    activities: ['laps', 'relay circuits', 'obstacle loops'],
    names: ['Zane', 'Hana', 'Ravi', 'Nurul'],
    unit: 'laps',
  },
  { // 4: Library Reading Log
    context: 'Term reading challenge',
    genres: ['storybooks', 'graphic novels', 'science articles'],
    names: ['Elena', 'Tariq', 'Wen', 'Aisha'],
    unit: 'books',
  },
  { // 5: Bake Sale Stall
    context: 'Charity bake sale canteen',
    items: ['muffins', 'cookies', 'fruit tarts', 'cupcakes'],
    unit: '$',
  },
  { // 6: Garden Harvest
    context: 'Eco-garden plots',
    crops: ['sunflower heights', 'tomato yields', 'papaya masses'],
    units: ['cm', 'kg'],
  },
  { // 7: Combined Classes Challenge
    context: 'Inter-class math Olympiad',
    classesA: ['Class 6-Compassion', 'Class 6-Integrity', 'Team Blue'],
    classesB: ['Class 6-Wisdom', 'Class 6-Courage', 'Team Red'],
    unit: 'points',
  },
  { // 8: Games Day Relay
    context: 'Games Day multi-stage relay',
    heats: ['Heat 1', 'Heat 2', 'Heat 3', 'Finals'],
    unit: 'points',
  },
  { // 9: Grand Championship Finale
    context: 'Grand Championship Trophy',
    events: ['Decathlon', 'All-Rounder Challenge', 'Champion Standings'],
    unit: 'points',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 0: find_average (LO1) — Find Average of Given Values
// ─────────────────────────────────────────────────────────────────────────────
function genQ0(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const name = ctx.names ? pick(ctx.names) : 'Dev';
  const unit = ctx.unit || 'points';

  // 3 to 5 values that sum to a multiple of count for a clean average
  const count = diff === 1 ? 3 : diff === 2 ? 4 : 5;
  const targetAvg = randInt(70, 92);
  let values = [];

  // Generate values with known average
  let runningSum = targetAvg * count;
  for (let i = 0; i < count - 1; i++) {
    const spread = randInt(-10, 10);
    const val = targetAvg + spread;
    values.push(val);
    runningSum -= val;
  }
  values.push(runningSum);

  // If last value is out of bounds, re-adjust simply
  if (values[values.length - 1] < 40 || values[values.length - 1] > 100) {
    values = Array.from({ length: count }, (_, i) => targetAvg + (i - Math.floor(count / 2)) * 3);
  }

  const ans = average(values);
  const correctStr = fmtVal(ans, unit);
  const opts = numOptsAround(ans, 2, unit);

  return {
    id,
    type: 'find_average',
    world: worldId,
    difficulty: diff,
    questionText: `${name} scored ${values.slice(0, -1).join(', ')} and ${values[values.length - 1]} ${unit} across ${count} rounds. What is the average score?`,
    options: opts,
    correctAnswer: correctStr,
    visual: 'average_bars',
    visualData: { values, unit },
    hint1: `Add up all ${count} scores to find the total, then divide by ${count}.`,
    hint2: `Total = ${values.reduce((a, b) => a + b, 0)} ${unit}. Now calculate Total ÷ ${count}.`,
    explanation: `Average = Total ÷ Number of Items. Here, (${values.join(' + ')}) ÷ ${count} = ${values.reduce((a, b) => a + b, 0)} ÷ ${count} = ${correctStr}.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 1: find_total_count (LO2 / LO3) — Find Total or Count from Average
// ─────────────────────────────────────────────────────────────────────────────
function genQ1(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const unit = ctx.unit || 'points';
  const findCount = diff === 3 || Math.random() < 0.4;

  const count = randInt(4, 8);
  const avg = randInt(15, 45);
  const tot = total(avg, count);

  if (findCount) {
    const correctStr = `${count}`;
    const opts = numOptsAround(count, 1, '');
    return {
      id,
      type: 'find_total_count',
      world: worldId,
      difficulty: diff,
      questionText: `A squad scored a total of ${tot} ${unit}, with an average of ${avg} ${unit} per member. How many members are in the squad?`,
      options: opts,
      correctAnswer: correctStr,
      visual: 'value_bond',
      visualData: { total: `${tot} ${unit}`, parts: [`Avg: ${avg}`], missing: '? items' },
      bond: { total: `${tot} ${unit}`, parts: [`Average: ${avg}`], missing: '? members' },
      hint1: `Number of items = Total ÷ Average.`,
      hint2: `Divide ${tot} by ${avg}.`,
      explanation: `Number of members = Total ÷ Average = ${tot} ÷ ${avg} = ${count} members.`,
    };
  }

  const correctStr = fmtVal(tot, unit);
  const opts = numOptsAround(tot, avg, unit);
  return {
    id,
    type: 'find_total_count',
    world: worldId,
    difficulty: diff,
    questionText: `A team has ${count} members with an average score of ${avg} ${unit}. What is the team's total score?`,
    options: opts,
    correctAnswer: correctStr,
    visual: 'value_bond',
    visualData: { total: '? total', parts: Array(count).fill(`${avg}`) },
    bond: { total: '? total', parts: Array(count).fill(`${avg}`) },
    hint1: `Total = Average × Number of Items.`,
    hint2: `Multiply the average (${avg}) by the number of members (${count}).`,
    explanation: `Total = Average × Count = ${avg} × ${count} = ${correctStr}.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 2: missing_value (LO4) — Find Missing Value to Reach Target Average
// ─────────────────────────────────────────────────────────────────────────────
function genQ2(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const unit = ctx.unit === '$' ? '$' : ctx.unit || 'mm';
  const count = diff === 1 ? 4 : 5;
  const targetAvg = randInt(18, 35);
  const tot = total(targetAvg, count);

  // Generate count - 1 values
  const known = [];
  let currentSum = 0;
  for (let i = 0; i < count - 1; i++) {
    const val = targetAvg + randInt(-8, 8);
    known.push(val);
    currentSum += val;
  }
  const missing = tot - currentSum;

  // Ensure missing value is positive and reasonable
  if (missing <= 0 || missing > targetAvg * 2.5) {
    return genQ2(id, worldId, diff);
  }

  const correctStr = fmtVal(missing, unit);
  const opts = numOptsAround(missing, 2, unit);

  return {
    id,
    type: 'missing_value',
    world: worldId,
    difficulty: diff,
    questionText: `The average reading over ${count} events was ${targetAvg} ${unit}. The first ${count - 1} readings were ${known.join(', ')} ${unit}. What was the final reading?`,
    options: opts,
    correctAnswer: correctStr,
    visual: 'value_bond',
    visualData: { total: `${tot} ${unit}`, parts: known.map((k) => `${k}`), missing: '?' },
    bond: { total: `${tot} ${unit}`, parts: known.map((k) => `${k}`), missing: '?' },
    hint1: `First find the total needed: Average × ${count}.`,
    hint2: `Total = ${tot} ${unit}. Sum of known readings = ${currentSum} ${unit}. Subtract to find the missing value.`,
    explanation: `Total = ${targetAvg} × ${count} = ${tot} ${unit}. Missing value = ${tot} - (${known.join(' + ')}) = ${tot} - ${currentSum} = ${correctStr}.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 3: adding_value (LO5) — Effect of Adding a Value
// ─────────────────────────────────────────────────────────────────────────────
function genQ3(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const unit = ctx.unit || 'laps';
  const initialCount = randInt(3, 5);
  const initialAvg = randInt(12, 28);
  const newValue = initialAvg + pick([4, 6, 8, -4, -6]);

  const newAvg = newAverageAfterAdd(initialAvg, initialCount, newValue);
  const correctStr = fmtVal(newAvg, unit);
  const opts = numOptsAround(newAvg, 1, unit);

  return {
    id,
    type: 'adding_value',
    world: worldId,
    difficulty: diff,
    questionText: `A club of ${initialCount} runners had an average of ${initialAvg} ${unit}. When a new runner joined and completed ${newValue} ${unit}, what became the new group average?`,
    options: opts,
    correctAnswer: correctStr,
    visual: 'average_bars',
    visualData: {
      values: [...Array(initialCount).fill(initialAvg), newValue],
      labels: [...Array.from({ length: initialCount }, (_, i) => `P${i + 1}`), 'New'],
      referenceAvg: initialAvg,
      referenceLabel: 'Old Avg',
      highlightIndex: initialCount,
      highlightType: 'add',
      unit,
    },
    hint1: `Calculate the old total first: ${initialCount} × ${initialAvg}.`,
    hint2: `Add the new runner's ${newValue} ${unit} to get the new total, then divide by ${initialCount + 1}.`,
    explanation: `Old total = ${initialCount} × ${initialAvg} = ${initialCount * initialAvg}. New total = ${initialCount * initialAvg} + ${newValue} = ${initialCount * initialAvg + newValue}. New count = ${initialCount + 1}. New average = ${initialCount * initialAvg + newValue} ÷ ${initialCount + 1} = ${correctStr}.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 4: removing_value (LO6) — Effect of Removing a Value
// ─────────────────────────────────────────────────────────────────────────────
function genQ4(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const unit = ctx.unit || 'books';
  const initialCount = randInt(4, 6);
  const initialAvg = randInt(10, 24);
  const removedValue = initialAvg + pick([3, 5, -3, -5]);

  const newAvg = newAverageAfterRemove(initialAvg, initialCount, removedValue);
  const correctStr = fmtVal(newAvg, unit);
  const opts = numOptsAround(newAvg, 1, unit);

  return {
    id,
    type: 'removing_value',
    world: worldId,
    difficulty: diff,
    questionText: `A reading group of ${initialCount} students read an average of ${initialAvg} ${unit}. If one member who read ${removedValue} ${unit} moved away, what is the new average for the remaining ${initialCount - 1} students?`,
    options: opts,
    correctAnswer: correctStr,
    visual: 'average_bars',
    visualData: {
      values: [...Array(initialCount - 1).fill(initialAvg), removedValue],
      labels: [...Array.from({ length: initialCount - 1 }, (_, i) => `S${i + 1}`), 'Left'],
      referenceAvg: initialAvg,
      referenceLabel: 'Old Avg',
      highlightIndex: initialCount - 1,
      highlightType: 'remove',
      unit,
    },
    hint1: `Find the original total: ${initialCount} × ${initialAvg}.`,
    hint2: `Subtract the removed ${removedValue} ${unit}, then divide by ${initialCount - 1}.`,
    explanation: `Original total = ${initialCount} × ${initialAvg} = ${initialCount * initialAvg}. New total = ${initialCount * initialAvg} - ${removedValue} = ${initialCount * initialAvg - removedValue}. Remaining count = ${initialCount - 1}. New average = ${initialCount * initialAvg - removedValue} ÷ ${initialCount - 1} = ${correctStr}.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 5: money_rate (LO1-4 Mixed, Money/Cost Context)
// ─────────────────────────────────────────────────────────────────────────────
function genQ5(id, worldId, diff) {
  const count = randInt(3, 5);
  const avgCost = pick([2.5, 3.0, 3.5, 4.0, 4.5, 5.0]);
  const tot = total(avgCost, count);

  const correctStr = fmtVal(tot, '$');
  const opts = numOptsAround(tot, 1.5, '$');

  return {
    id,
    type: 'money_rate',
    world: worldId,
    difficulty: diff,
    questionText: `Dev bought ${count} gourmet muffins at the bake sale with an average price of $${avgCost.toFixed(2)} each. How much did Dev pay in total?`,
    options: opts,
    correctAnswer: correctStr,
    visual: 'value_bond',
    visualData: { total: '? total', parts: Array(count).fill(`$${avgCost.toFixed(2)}`) },
    bond: { total: '? total', parts: Array(count).fill(`$${avgCost.toFixed(2)}`) },
    hint1: `Total cost = Average cost × Quantity.`,
    hint2: `Multiply $${avgCost.toFixed(2)} by ${count}.`,
    explanation: `Total cost = Average × Quantity = $${avgCost.toFixed(2)} × ${count} = ${correctStr}.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 6: compare_averages (Comparative Reasoning)
// ─────────────────────────────────────────────────────────────────────────────
function genQ6(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const unit = 'cm';
  const countA = randInt(4, 6);
  const avgA = randInt(45, 60);

  const countB = randInt(4, 6);
  const diffAvg = pick([3, 4, 5, -3, -4, -5]);
  const avgB = avgA + diffAvg;

  const diffVal = Math.abs(avgA - avgB);
  const higherGroup = avgA > avgB ? 'Plot A' : 'Plot B';
  const correctStr = `${higherGroup} by ${diffVal} ${unit}`;

  const opts = [
    `${higherGroup} by ${diffVal} ${unit}`,
    `${higherGroup === 'Plot A' ? 'Plot B' : 'Plot A'} by ${diffVal} ${unit}`,
    `${higherGroup} by ${diffVal + 2} ${unit}`,
    `Both plots have equal average`,
  ];

  return {
    id,
    type: 'compare_averages',
    world: worldId,
    difficulty: diff,
    questionText: `Plot A has ${countA} plants with an average height of ${avgA} ${unit}. Plot B has ${countB} plants with an average height of ${avgB} ${unit}. Which plot has a greater average height, and by how much?`,
    options: shuffle(opts),
    correctAnswer: correctStr,
    visual: 'compare_means',
    visualData: {
      groupA: { name: 'Plot A', count: countA, avg: avgA },
      groupB: { name: 'Plot B', count: countB, avg: avgB },
      unit,
    },
    hint1: `Compare the two average heights directly: ${avgA} ${unit} vs ${avgB} ${unit}.`,
    hint2: `Find the difference: |${avgA} - ${avgB}| = ${diffVal} ${unit}.`,
    explanation: `Comparing averages: Plot A is ${avgA} ${unit} and Plot B is ${avgB} ${unit}. ${higherGroup} is taller by ${avgA > avgB ? avgA - avgB : avgB - avgA} ${unit}.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 7: combine_groups (LO7) — Combined Average of Two Groups
// HARD REQUIREMENT: MUST include averaging-the-averages trap distractor!
// ─────────────────────────────────────────────────────────────────────────────
function genQ7(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const unit = ctx.unit || 'points';

  // Group sizes must be DIFFERENT so that trap != correct answer
  const countA = pick([20, 15, 10, 12]);
  const countB = pick([30, 25, 20, 18]);
  if (countA === countB) return genQ7(id, worldId, diff);

  const avgA = pick([60, 70, 75, 80]);
  const avgB = pick([80, 85, 90, 65]);
  if (avgA === avgB) return genQ7(id, worldId, diff);

  const realCombined = combinedAverage(avgA, countA, avgB, countB);
  const trapVal = averagingTheAveragesTrap(avgA, avgB);

  // If realCombined and trapVal are equal (happens only if countA == countB), re-roll
  if (realCombined === trapVal) return genQ7(id, worldId, diff);

  const correctStr = fmtVal(realCombined, unit);
  const trapStr = fmtVal(trapVal, unit);
  const opts = numOptsAround(realCombined, 2, unit, trapVal);

  return {
    id,
    type: 'combine_groups',
    world: worldId,
    difficulty: diff,
    questionText: `Class A has ${countA} pupils with an average score of ${avgA} ${unit}. Class B has ${countB} pupils with an average score of ${avgB} ${unit}. What is the combined average score of both classes?`,
    options: opts,
    correctAnswer: correctStr,
    visual: 'compare_means',
    visualData: {
      groupA: { name: 'Class A', count: countA, avg: avgA },
      groupB: { name: 'Class B', count: countB, avg: avgB },
      showCombinedMystery: true,
      unit,
    },
    hint1: `Do NOT just average the two averages together (${avgA} + ${avgB}) ÷ 2! The classes have different sizes!`,
    hint2: `Find Total A (${countA} × ${avgA}) and Total B (${countB} × ${avgB}), then divide by total pupils (${countA + countB}).`,
    explanation: `Total A = ${countA} × ${avgA} = ${countA * avgA}. Total B = ${countB} × ${avgB} = ${countB * avgB}. Grand Total = ${countA * avgA + countB * avgB}. Total pupils = ${countA + countB}. Combined average = ${countA * avgA + countB * avgB} ÷ ${countA + countB} = ${correctStr}. Note: ${trapStr} is the naive trap (averaging the averages)!`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 8: multi_step_composite (LO8) — Composite Chained Problems
// ─────────────────────────────────────────────────────────────────────────────
function genQ8(id, worldId, diff) {
  const ctx = WORLD_CONTEXTS[worldId];
  const unit = ctx.unit || 'points';

  // "Team Red's 4 members averaged 22 points; a 5th member joins and new average is 24.
  // How many points did the 5th member score?"
  const initCount = randInt(3, 5);
  const initAvg = randInt(18, 30);
  const targetNewAvg = initAvg + randInt(1, 3);
  const newCount = initCount + 1;

  const initTot = initCount * initAvg;
  const newTot = newCount * targetNewAvg;
  const neededScore = newTot - initTot;

  const correctStr = fmtVal(neededScore, unit);
  const opts = numOptsAround(neededScore, 2, unit);

  return {
    id,
    type: 'multi_step_composite',
    world: worldId,
    difficulty: diff,
    questionText: `A relay squad of ${initCount} runners had an average score of ${initAvg} ${unit}. An anchor runner joined, bringing the squad's new average to ${targetNewAvg} ${unit} across all ${newCount} runners. How many points did the anchor runner score?`,
    options: opts,
    correctAnswer: correctStr,
    visual: 'value_bond',
    visualData: { total: `${newTot} ${unit}`, parts: [`First ${initCount}: ${initTot}`], missing: '?' },
    bond: { total: `${newTot} ${unit}`, parts: [`First ${initCount}: ${initTot}`], missing: `Anchor: ?` },
    hint1: `First find the old total (${initCount} × ${initAvg}), then find the new required total (${newCount} × ${targetNewAvg}).`,
    hint2: `Old total = ${initTot}. New total = ${newTot}. Subtract old from new to find the anchor's score.`,
    explanation: `Old total = ${initCount} × ${initAvg} = ${initTot}. New total = ${newCount} × ${targetNewAvg} = ${newTot}. Anchor score = ${newTot} - ${initTot} = ${correctStr}.`,
  };
}

// ─────────────────────────────────────────────────────────────────────────────
// TEMPLATE 9: grand_finale_mixed (Mixed Review Grand Finale)
// ─────────────────────────────────────────────────────────────────────────────
function genQ9(id, worldId, diff) {
  // Rotate through LO1, LO4, LO7, LO8 for highest stakes mixed review
  const subType = pick(['combine', 'missing', 'target_add', 'basic']);

  if (subType === 'combine') {
    return genQ7(id, worldId, diff);
  }
  if (subType === 'missing') {
    return genQ2(id, worldId, diff);
  }
  if (subType === 'target_add') {
    return genQ8(id, worldId, diff);
  }
  return genQ0(id, worldId, diff);
}

// ─────────────────────────────────────────────────────────────────────────────
// All Generator Templates Mapped to Types
// ─────────────────────────────────────────────────────────────────────────────
const TYPES = [
  ['find_average', genQ0],
  ['find_total_count', genQ1],
  ['missing_value', genQ2],
  ['adding_value', genQ3],
  ['removing_value', genQ4],
  ['money_rate', genQ5],
  ['compare_averages', genQ6],
  ['combine_groups', genQ7],
  ['multi_step_composite', genQ8],
  ['grand_finale_mixed', genQ9],
];

export function generateSessionQuestions() {
  const all = [];
  let counter = 1;

  for (let w = 0; w < 10; w++) {
    for (let t = 0; t < TYPES.length; t++) {
      const [type, genFn] = TYPES[t];
      const diff = ((w + t) % 3) + 1;
      const q = genFn(`${type}_w${w}_q${counter++}`, w, diff);
      all.push(q);
    }
  }
  return shuffle(all);
}

// Districts export for compatibility with world selectors
export const DISTRICTS = WORLDS.map((w) => ({
  id: w.id,
  name: w.name,
  icon: w.emoji,
  boss: w.boss,
}));

// Badge test definitions per PRD §10 & TRD §5.1
export const BADGE_TESTS = {
  first_level_up:        (s) => (s.totalScore > 0 || s.correctAnswers > 0),
  balancing_act:         (s) => (s.maxStreak || 0) >= 5,
  level_master:          (s) => (s.maxStreak || 0) >= 10,
  data_squad_graduate:   (s) => !!s.simulateDone,
  perfectly_balanced:    (s) => (s.worldResults || []).some((w) => w && calcStars(w.correct, w.total) === 3),
  boss_leveller:         (s) => !!s.bossWon,
  number_cruncher:       (s) => (s.practiceAnsweredCount || s.totalQuestions || 0) >= 20,
  averagequest_champion: (s) => !!s.reflectDone,
};

export function checkBadges(sessionState) {
  return BADGES.filter((b) => (BADGE_TESTS[b.id] ? BADGE_TESTS[b.id](sessionState) : false));
}

export function scoreAnswer({ isCorrect, isFirstTry, streak }) {
  if (!isCorrect) return { xp: 0, newStreak: 0 };
  let xp = isFirstTry ? 10 : 5;
  const newStreak = (streak || 0) + 1;
  if (newStreak >= 5 && newStreak % 5 === 0) xp += 5;
  return { xp, newStreak };
}

export function calcStars(correctCount, totalCount = 10) {
  const pct = totalCount > 0 ? correctCount / totalCount : 0;
  if (pct >= 0.9) return 3;
  if (pct >= 0.7) return 2;
  if (pct >= 0.5) return 1;
  return 0;
}

export function isWorldUnlocked() {
  return true;
}
