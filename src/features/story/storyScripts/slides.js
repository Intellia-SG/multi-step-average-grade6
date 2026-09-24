// src/features/story/storyScripts/slides.js
// 4 Story panels for AverageQuest: "Dev & Mei's Games Day Data Squad"

export const STORY_SLIDES = [
  {
    title: 'The Uneven Scoreboard 📋',
    text: "Dev and Mei watch two teams argue over who won Games Day just by looking at total points, even though the teams have different numbers of players. Comparing raw totals is unfair when squad sizes differ!",
    highlight: '🤔 Comparing totals is unfair when team sizes differ — how do we find a fair typical score?',
    answer: null,
    img: 'assets/story/1.jpg',
  },
  {
    title: "Tally's Balance Trick 🦉",
    text: "Tally the Owl introduces the levelling blocks trick: stack each player's score as blocks, then redistribute until every stack is the exact same height. That equal height is the average — Total divided by Number of Items!",
    highlight: '⚖️ Average = Total ÷ Number of Items · Redistributing blocks levels the stacks!',
    answer: null,
    img: 'assets/story/2.jpg',
  },
  {
    title: 'The Missing Player & the Merged Teams 🤝',
    text: "Dev and Mei use the formula to find the missing score a teammate needs to hit their target average. Then, Tally cautions them: when merging two different-sized teams, never just average the two averages together!",
    highlight: '⚠️ Trap Alert: Never average the averages when team sizes differ! Always sum totals first!',
    answer: 'Remember: Total = Average × Number of Items!',
    img: 'assets/story/3.jpg',
  },
  {
    title: 'Fair Results, Fair Champions 🏆',
    text: "With the correct combined average calculated, the Games Day results are finally fair for everyone. Tally sends the squad off to the four Simulate missions to practice!",
    highlight: '🎯 Fair results crowned! Ready for Games Day Data Squad missions!',
    answer: null,
    img: 'assets/story/4.jpg',
  },
];
