// src/features/story/storyScripts/slides.js
// EXACTLY 3 Sections (Part A, Part B, Part C) aligned 1-to-1 with Simulation Stations A, B, and C.

export const STORY_SLIDES = [
  {
    panel: 1,
    section: 'Part A',
    title: "Part A: Uneven Scoreboards & Tally's Levelling Trick",
    text: "Dev and Mei spot Team Blue (3 players, 60 total points) and Team Red (5 players, 160 total points) arguing over who won Games Day. Comparing raw totals is unfair when team sizes differ! Tally the Owl shows them the levelling trick: stack each player's score as blocks, then share blocks from tall stacks to short stacks until every player has the exact same height. That equal height is the Average = Total ÷ Number of Items!",
    highlight: 'Average = Total ÷ Number of Items · Team Blue avg = 60 ÷ 3 = 20 | Team Red avg = 160 ÷ 5 = 32!',
    character: 'Tally the Owl',
    characterEmoji: '🦉',
    image: '/assets/story/story_1.jpg',
    imageBg: '#2d1b6b',
    imageEmoji: '⚖️',
    bubble: 'Sharing blocks equally keeps the total the same and shows each player’s fair average!',
  },
  {
    panel: 2,
    section: 'Part B',
    title: 'Part B: Reversing the Formula & Finding the Missing Score',
    text: "Next, Dev and Mei's 4-player squad aims for a target average of 25 points. By reversing the average formula (Total = Average × Number of Items), they calculate they need 25 × 4 = 100 points altogether. Knowing three teammates scored 22, 28, and 19 (sum = 69), they subtract 100 − 69 = 31 to find the missing score! And remember: adding a score higher than 25 pulls the team average up, while adding a lower score pulls it down.",
    highlight: 'Total = Average × Count · Missing Value = Target Total − Sum of Known Values!',
    character: 'Dev',
    characterEmoji: '🧮',
    image: '/assets/story/story_2.jpg',
    imageBg: '#1a0f4e',
    imageEmoji: '🎯',
    bubble: 'Need 25 across 4 players? Multiply 25 × 4 = 100 total first, then subtract 22 + 28 + 19!',
  },
  {
    panel: 3,
    section: 'Part C',
    title: 'Part C: Merging Different-Sized Teams (Avoid the Trap!)',
    text: "For the Grand Championship, Class 6A (20 pupils, average 70) and Class 6B (30 pupils, average 80) combine their scores. Mei spots a dangerous trap: you CANNOT just average 70 and 80 to get 75! Why? Because Class 6B has more pupils (30 vs 20), so it pulls the combined average closer to 80. Always find each group's total first (1,400 + 2,400 = 3,800), add the pupil counts (20 + 30 = 50), and divide: 3,800 ÷ 50 = 76 points!",
    highlight: 'Never average two averages! Always compute Grand Total ÷ Total Count!',
    character: 'Mei',
    characterEmoji: '🙋‍♀️',
    image: '/assets/story/story_3.jpg',
    imageBg: '#160b36',
    imageEmoji: '🤝',
    bubble: 'Larger groups have more weight! Always sum all totals first before dividing by total count!',
  },
];
