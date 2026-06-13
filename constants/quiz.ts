import type { QuizAnswers } from '../types';

export type QuizOption = {
  label: string;
  value: string;
  icon: string;
};

export type QuizQuestion = {
  id: keyof QuizAnswers;
  question: string;
  options: QuizOption[];
};

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'budget',
    question: "What's your monthly hobby budget?",
    options: [
      { label: 'Under $20',   value: 'free', icon: 'Coins' },
      { label: '$20 – $100',  value: 'low',  icon: 'Wallet' },
      { label: '$100+',       value: 'open', icon: 'CreditCard' },
    ],
  },
  {
    id: 'time',
    question: 'How much time can you commit weekly?',
    options: [
      { label: 'Under 2 hours', value: 'casual',    icon: 'Clock' },
      { label: '2 – 5 hours',   value: 'moderate',  icon: 'Timer' },
      { label: '5+ hours',      value: 'committed', icon: 'Flame' },
    ],
  },
  {
    id: 'type',
    question: 'What kind of activity appeals to you?',
    options: [
      { label: 'Physical / Active',     value: 'physical',   icon: 'Dumbbell' },
      { label: 'Creative / Artistic',   value: 'creative',   icon: 'Palette' },
      { label: 'Analytical / Technical',value: 'analytical', icon: 'Brain' },
      { label: 'Mix of anything',       value: 'mixed',      icon: 'Shuffle' },
    ],
  },
  {
    id: 'social',
    question: 'How do you prefer to spend your hobby time?',
    options: [
      { label: 'Solo — just me',      value: 'solo',      icon: 'User' },
      { label: 'Small group (2–5)',   value: 'small',     icon: 'Users' },
      { label: 'Open community',      value: 'community', icon: 'Globe' },
    ],
  },
  {
    id: 'setting',
    question: 'Where do you prefer to be?',
    options: [
      { label: 'Indoors',       value: 'indoor',  icon: 'Home' },
      { label: 'Outdoors',      value: 'outdoor', icon: 'TreePine' },
      { label: 'Either is fine',value: 'both',    icon: 'ArrowLeftRight' },
    ],
  },
  {
    id: 'learning',
    question: 'How do you prefer to learn?',
    options: [
      { label: 'Self-taught / YouTube', value: 'self',       icon: 'BookOpen' },
      { label: 'With an instructor',    value: 'instructor', icon: 'GraduationCap' },
      { label: 'With peers / group',    value: 'peer',       icon: 'HandshakeIcon' },
    ],
  },
];

import type { Hobby } from '../types';

export function matchHobbies(answers: QuizAnswers, hobbies: Hobby[]): Hobby[] {
  return hobbies
    .filter(h => h.is_published)
    .map(h => ({ hobby: h, score: scoreHobby(h, answers) }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 8)
    .map(({ hobby }) => hobby);
}

function scoreHobby(hobby: Hobby, answers: QuizAnswers): number {
  let score = 0;

  if (answers.budget === 'free' && hobby.cost_max <= 20) score += 3;
  else if (answers.budget === 'low' && hobby.cost_max <= 100) score += 2;
  else if (answers.budget === 'open') score += 1;

  if (answers.time === 'casual' && hobby.time_min <= 2) score += 3;
  else if (answers.time === 'moderate' && hobby.time_min <= 5) score += 2;
  else if (answers.time === 'committed') score += 1;

  if (answers.type === 'physical' && hobby.is_physical) score += 3;
  else if (answers.type === 'creative' && hobby.is_creative) score += 3;
  else if (answers.type === 'analytical' && hobby.is_analytical) score += 3;
  else if (answers.type === 'mixed') score += 1;

  if (answers.social === 'solo' && hobby.is_solo) score += 2;
  else if (answers.social === 'community' && hobby.is_social) score += 2;
  else if (answers.social === 'small') score += 1;

  if (answers.setting === 'indoor' && hobby.is_indoor) score += 2;
  else if (answers.setting === 'outdoor' && hobby.is_outdoor) score += 2;
  else if (answers.setting === 'both') score += 1;

  return score;
}
