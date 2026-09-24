// scripts/test_question_bank.js
// Automated QA stress test for AverageQuest Question Bank
// Generates ≥300 sessions (30,000 questions) and validates mathematical & schema correctness.

import { generateSessionQuestions } from '../src/core/questions/questionBank.js';
import { fmtVal } from '../src/utils/averageMath.js';

console.log('🧪 Starting AverageQuest Question Bank Stress Test (300 sessions / 30,000 questions)...');

const SESSIONS_TO_RUN = 300;
let totalQuestionsChecked = 0;
const typeCounts = {};
const worldCounts = {};

const EXPECTED_TYPES = new Set([
  'find_average',
  'find_total_count',
  'missing_value',
  'adding_value',
  'removing_value',
  'money_rate',
  'compare_averages',
  'combine_groups',
  'multi_step_composite',
  'grand_finale_mixed',
]);

for (let s = 0; s < SESSIONS_TO_RUN; s++) {
  const session = generateSessionQuestions();

  if (!Array.isArray(session) || session.length !== 100) {
    throw new Error(`Session ${s} did not yield exactly 100 questions (got ${session?.length})`);
  }

  for (const q of session) {
    totalQuestionsChecked++;
    typeCounts[q.type] = (typeCounts[q.type] || 0) + 1;
    worldCounts[q.world] = (worldCounts[q.world] || 0) + 1;

    // 1. Schema check
    if (!q.id || typeof q.id !== 'string') throw new Error(`Missing or invalid id in question: ${JSON.stringify(q)}`);
    if (typeof q.world !== 'number' || q.world < 0 || q.world > 9) throw new Error(`Invalid world index ${q.world} in question ${q.id}`);
    if (!EXPECTED_TYPES.has(q.type)) throw new Error(`Unknown question type ${q.type} in question ${q.id}`);
    if (typeof q.difficulty !== 'number' || q.difficulty < 1 || q.difficulty > 3) throw new Error(`Invalid difficulty ${q.difficulty} in ${q.id}`);
    if (!q.questionText || typeof q.questionText !== 'string' || q.questionText.includes('undefined') || q.questionText.includes('NaN')) {
      throw new Error(`Malformed questionText in ${q.id}: ${q.questionText}`);
    }
    if (!q.explanation || typeof q.explanation !== 'string' || q.explanation.includes('undefined') || q.explanation.includes('NaN')) {
      throw new Error(`Malformed explanation in ${q.id}: ${q.explanation}`);
    }
    if (!q.hint1 || !q.hint2) throw new Error(`Missing hints in ${q.id}`);

    // 2. Options check
    if (!Array.isArray(q.options) || q.options.length !== 4) {
      throw new Error(`Question ${q.id} options length is not 4: ${JSON.stringify(q.options)}`);
    }
    const uniqueOptions = new Set(q.options);
    if (uniqueOptions.size !== 4) {
      throw new Error(`Question ${q.id} contains duplicate options: ${JSON.stringify(q.options)}`);
    }
    if (!uniqueOptions.has(q.correctAnswer)) {
      throw new Error(`Question ${q.id} correctAnswer "${q.correctAnswer}" not found in options: ${JSON.stringify(q.options)}`);
    }

    // 3. World 7 / Combine Groups Trap Distractor Hard Requirement
    if (q.type === 'combine_groups') {
      const v = q.visualData;
      if (v?.trapAvg !== undefined && v?.trapAvg !== null) {
        const expectedTrapStr = fmtVal(v.trapAvg, v.unit);
        if (!q.options.includes(expectedTrapStr)) {
          throw new Error(`Required averaging-the-averages trap distractor (${expectedTrapStr}) missing in options for ${q.id}: ${JSON.stringify(q.options)}`);
        }
      }
    }
  }
}

console.log(`✅ SUCCESS! All ${totalQuestionsChecked} questions across ${SESSIONS_TO_RUN} sessions passed validation!`);
console.log('Type breakdown:', typeCounts);
console.log('World breakdown:', worldCounts);
