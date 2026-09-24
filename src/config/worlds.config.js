// src/config/worlds.config.js
// 10 Themed Worlds, Practice Modes, Gamification Badges, and XP Rewards for AverageQuest
// Grade 6: Multi-Step Average Problems (Singapore MOE Primary 6)

export const WORLDS = [
  {
    id: 0,
    name: 'Classroom Test Scores',
    emoji: '📋',
    accent: '#ffc107',
    conceptFocus: 'find_average',
    description: 'Find the average of a set of test scores',
    boss: { name: 'Report Card Boss', emoji: '📋', reward: 'Data Rookie Badge 📋' },
  },
  {
    id: 1,
    name: 'Sports Team Huddle',
    emoji: '🏀',
    accent: '#4caf50',
    conceptFocus: 'find_total_count',
    description: 'Work out a team’s total points or squad size from its average',
    boss: { name: 'Captain Boss', emoji: '🏅', reward: 'Team Ace Badge 🏅' },
  },
  {
    id: 2,
    name: 'Weather Watch',
    emoji: '🌦️',
    accent: '#29b6f6',
    conceptFocus: 'missing_value',
    description: 'Find a missing day’s rainfall reading from the week’s average',
    boss: { name: 'Storm Boss', emoji: '⛈️', reward: 'Forecast Badge ⛈️' },
  },
  {
    id: 3,
    name: 'Fun Run Fitness Club',
    emoji: '🏃',
    accent: '#ff7043',
    conceptFocus: 'adding_value',
    description: 'See how the average lap count changes when a new runner joins',
    boss: { name: 'Finish-Line Boss', emoji: '🏁', reward: 'Club Star Badge 🏁' },
  },
  {
    id: 4,
    name: 'Library Reading Log',
    emoji: '📚',
    accent: '#8d6e63',
    conceptFocus: 'removing_value',
    description: 'See how the average books-read changes when a member’s record is dropped',
    boss: { name: 'Bookworm Boss', emoji: '📖', reward: 'Reading Star Badge 📖' },
  },
  {
    id: 5,
    name: 'Bake Sale Stall',
    emoji: '🧁',
    accent: '#ec407a',
    conceptFocus: 'money_rate',
    description: 'Average cost per item and missing prices at the canteen bake sale',
    boss: { name: 'Head Chef Boss', emoji: '👨‍🍳', reward: 'Bake Star Badge 👨‍🍳' },
  },
  {
    id: 6,
    name: 'Garden Harvest',
    emoji: '🌻',
    accent: '#66bb6a',
    conceptFocus: 'compare_averages',
    description: 'Compare two plots’ average plant heights or fruit masses to see which did better',
    boss: { name: 'Harvest Boss', emoji: '🌾', reward: 'Green Thumb Badge 🌾' },
  },
  {
    id: 7,
    name: 'Combined Classes Challenge',
    emoji: '🏫',
    accent: '#7c5cbf',
    conceptFocus: 'combine_groups',
    description: 'Find the correct combined average of two classes (avoid the average-of-averages trap!)',
    boss: { name: 'Principal Boss', emoji: '🏫', reward: 'Combiner Badge 🏫' },
  },
  {
    id: 8,
    name: 'Games Day Relay',
    emoji: '🎽',
    accent: '#26c6da',
    conceptFocus: 'multi_step_composite',
    description: 'Chain a missing-value step with a combine-groups step in one problem',
    boss: { name: 'Relay Boss', emoji: '🎽', reward: 'Relay Ace Badge 🎽' },
  },
  {
    id: 9,
    name: 'Grand Championship Finale',
    emoji: '🏆',
    accent: '#ffd54f',
    conceptFocus: 'mixed_review',
    description: 'The ultimate average challenge blending every skill from across Games Day',
    boss: { name: 'Champion Boss', emoji: '🏆', reward: 'AverageQuest Champion Badge 🏆' },
  },
];

export const PRACTICE_MODES = [
  { id: 'guided',      name: 'Guided Practice',      icon: '💡', desc: '5 questions with hints enabled' },
  { id: 'independent', name: 'Independent Practice', icon: '🎯', desc: '10 questions, test yourself' },
  { id: 'timed',        name: 'Timed Challenge',      icon: '⚡', desc: '8 questions, 60 seconds clock' },
  { id: 'boss',         name: 'Boss Battle',          icon: '👑', desc: '5 questions, 3 lives, defeat the boss!' },
];

export const BADGES = [
  { id: 'first_level_up',        name: 'First Level-Up',        icon: '⚖️', desc: 'First correct answer' },
  { id: 'balancing_act',         name: 'Balancing Act',         icon: '🔥', desc: '5 consecutive correct' },
  { id: 'level_master',          name: 'Level Master',          icon: '🌟', desc: '10 consecutive correct' },
  { id: 'data_squad_graduate',   name: 'Data Squad Graduate',   icon: '🎓', desc: 'Completed all 4 Simulate stations' },
  { id: 'perfectly_balanced',    name: 'Perfectly Balanced',    icon: '⭐', desc: 'A perfect (3★) world score' },
  { id: 'boss_leveller',         name: 'Boss Leveller',         icon: '👑', desc: 'Defeated a Boss Battle' },
  { id: 'number_cruncher',       name: 'Number Cruncher',       icon: '🔢', desc: '20+ questions answered in Practice' },
  { id: 'averagequest_champion', name: 'AverageQuest Champion', icon: '🏆', desc: 'Completed every phase of the quest' },
];

export const XP_REWARDS = {
  CORRECT: 10,
  STREAK_BONUS: 15,
  STATION_COMPLETE: 20,
  WORLD_COMPLETE: 50,
  BOSS_WIN: 100,
};
