import { create } from 'zustand';
import type { QuizAnswers, Hobby } from '../types';
import { matchHobbies } from '../constants/quiz';
import { supabase } from '../lib/supabase';

type QuizView = 'quiz' | 'loading' | 'results';

type QuizState = {
  view: QuizView;
  currentStep: number;
  answers: Partial<QuizAnswers>;
  results: Hobby[];
  setAnswer: (id: keyof QuizAnswers, value: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  computeResults: (hobbies: Hobby[]) => void;
  showResults: () => void;
  saveResults: (userId: string) => Promise<void>;
  reset: () => void;
};

export const useQuizStore = create<QuizState>((set, get) => ({
  view: 'quiz',
  currentStep: 0,
  answers: {},
  results: [],

  setAnswer: (id, value) => {
    set((s) => ({ answers: { ...s.answers, [id]: value } }));
  },

  nextStep: () => set((s) => ({ currentStep: s.currentStep + 1 })),
  prevStep: () => set((s) => ({ currentStep: Math.max(0, s.currentStep - 1) })),

  computeResults: (hobbies) => {
    const { answers } = get();
    const full = answers as QuizAnswers;
    const results = matchHobbies(full, hobbies);
    set({ results, view: 'results' });
  },

  showResults: () => set({ view: 'loading' }),

  saveResults: async (userId) => {
    const { answers, results } = get();
    const payload = {
      answers,
      matched_hobby_ids: results.map((h) => h.id),
      completed_at: new Date().toISOString(),
    };
    const { error } = await supabase
      .from('profiles')
      .update({ quiz_results: payload, onboarding_complete: true })
      .eq('id', userId);
    if (error) console.error('saveResults:', error.message);
  },

  reset: () =>
    set({ view: 'quiz', currentStep: 0, answers: {}, results: [] }),
}));
