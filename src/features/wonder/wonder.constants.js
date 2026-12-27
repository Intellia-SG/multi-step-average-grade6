// src/features/wonder/wonder.constants.js
// 5 Rotating hook questions for AverageQuest (1:1 synced with pre-generated Alice audio)

export const WONDER_QUESTIONS = [
  {
    emoji: '📊',
    question: "Your class's Games Day team scored 18, 22, 15, and 25 points across four events. Without listing every single score, how would you find the one number that best describes how your team did overall?",
    subtext: 'The average levels all the scores out into one typical value!',
  },
  {
    emoji: '🏀',
    question: 'A basketball squad has an average score of 20 points across 5 players. What must their combined total score be?',
    subtext: 'Total points always equals the average multiplied by the number of players!',
  },
  {
    emoji: '🌦️',
    question: 'Over 5 days, the average daily rainfall was 18 mm. If you know four of the days, how do you find the missing fifth day?',
    subtext: 'Find the 5-day total first, then subtract the sum of the known days!',
  },
  {
    emoji: '🏫',
    question: 'If Class A with 20 pupils has an average score of 70, and Class B with 30 pupils has an average score of 80, can you just average 70 and 80 to get 75?',
    subtext: 'Never average the averages when class sizes are different! Total all marks first!',
  },
  {
    emoji: '⚖️',
    question: 'Can an average ever be higher than the highest score or lower than the lowest score in a data set?',
    subtext: 'An average must always fall between the smallest and largest values in the set!',
  },
];

export const WONDER_REACTIONS = [
  { id: 'wonder', icon: '🤔', label: 'I Wonder!' },
  { id: 'know',   icon: '💡', label: 'I Think I Know!' },
  { id: 'balance', icon: '⚖️', label: 'Let’s Level It!' },
];
