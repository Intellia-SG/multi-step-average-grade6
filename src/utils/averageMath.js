// src/utils/averageMath.js
// Domain calculation helpers for AverageQuest (Grade 6 Multi-Step Average Problems)
// Follows Singapore MOE Primary 6 syllabus and clean-number constraints.

export function roundClean(num, decimals = 1) {
  const factor = Math.pow(10, decimals);
  return Math.round(num * factor) / factor;
}

export function sum(values) {
  return roundClean(values.reduce((acc, v) => acc + v, 0), 2);
}

export function average(values) {
  if (!values || values.length === 0) return 0;
  return roundClean(sum(values) / values.length, 1);
}

export function total(avg, count) {
  return roundClean(avg * count, 1);
}

export function missingValue(avg, count, knownValues) {
  const tot = total(avg, count);
  const knownSum = sum(knownValues);
  return roundClean(tot - knownSum, 1);
}

export function combinedAverage(avgA, countA, avgB, countB) {
  const totA = total(avgA, countA);
  const totB = total(avgB, countB);
  const totalCount = countA + countB;
  return roundClean((totA + totB) / totalCount, 1);
}

// The required naive misconception trap: (avgA + avgB) / 2
export function averagingTheAveragesTrap(avgA, avgB) {
  return roundClean((avgA + avgB) / 2, 1);
}

export function newAverageAfterAdd(avg, count, newValue) {
  const tot = total(avg, count) + newValue;
  return roundClean(tot / (count + 1), 1);
}

export function newAverageAfterRemove(avg, count, removedValue) {
  const tot = total(avg, count) - removedValue;
  return roundClean(tot / (count - 1), 1);
}

// Sanity check: average must be between min and max of values (inclusive)
export function isPlausibleAverage(avg, values) {
  if (!values || values.length === 0) return true;
  const minVal = Math.min(...values);
  const maxVal = Math.max(...values);
  return avg >= minVal && avg <= maxVal;
}

// Formats a number with optional unit
export function fmtVal(val, unit = '') {
  if (typeof val === 'string') return val;
  const clean = Number.isInteger(val) ? val.toString() : val.toFixed(1);
  if (!unit) return clean;
  if (unit === '$') return `$${clean}`;
  return `${clean} ${unit}`.trim();
}

/**
 * Generates 4 unique option choices around `correctVal`,
 * optionally injecting a required `trapVal` (e.g. averaging-the-averages trap).
 */
export function numOptsAround(correctVal, step = 2, unit = '', trapVal = null) {
  const correctStr = fmtVal(correctVal, unit);
  const optsSet = new Set([correctStr]);

  if (trapVal !== null && trapVal !== undefined) {
    const trapStr = fmtVal(trapVal, unit);
    if (trapStr !== correctStr) {
      optsSet.add(trapStr);
    }
  }

  // Common distractor offsets
  const offsets = [
    step, -step,
    step * 2, -step * 2,
    step * 3, -step * 3,
    step * 0.5, -step * 0.5,
  ];

  for (const off of offsets) {
    if (optsSet.size >= 4) break;
    const cand = roundClean(correctVal + off, 1);
    if (cand > 0) {
      optsSet.add(fmtVal(cand, unit));
    }
  }

  // Safety fill if needed
  let counter = 1;
  while (optsSet.size < 4) {
    const cand = roundClean(correctVal + counter * step, 1);
    optsSet.add(fmtVal(cand, unit));
    counter++;
  }

  // Return as shuffled array of exactly 4 choices
  const arr = Array.from(optsSet).slice(0, 4);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}
