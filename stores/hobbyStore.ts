import { create } from 'zustand';
import type { Hobby, Category, SavedHobby } from '../types';
import { supabase, isPlaceholder } from '../lib/supabase';
import { MOCK_HOBBIES, MOCK_CATEGORIES } from '../constants/mockData';

export type SortBy = 'cost' | 'barrier' | 'name';

type HobbyState = {
  hobbies: Hobby[];
  categories: Category[];
  savedHobbies: SavedHobby[];
  sortBy: SortBy;
  loading: boolean;
  fetchHobbies: () => Promise<void>;
  fetchCategories: () => Promise<void>;
  fetchSavedHobbies: (userId: string) => Promise<void>;
  setSortBy: (sort: SortBy) => void;
  saveHobby: (userId: string, hobbyId: string) => Promise<void>;
  updateHobbyStatus: (savedHobbyId: string, status: SavedHobby['status']) => Promise<void>;
};

function sortHobbies(hobbies: Hobby[], sortBy: SortBy): Hobby[] {
  return [...hobbies].sort((a, b) => {
    if (sortBy === 'cost') return a.cost_min - b.cost_min;
    if (sortBy === 'barrier') return a.barrier_level - b.barrier_level;
    return a.name.localeCompare(b.name);
  });
}

export const useHobbyStore = create<HobbyState>((set, get) => ({
  hobbies: [],
  categories: [],
  savedHobbies: [],
  sortBy: 'barrier',
  loading: false,

  fetchHobbies: async () => {
    set({ loading: true });

    if (isPlaceholder) {
      const sorted = sortHobbies(MOCK_HOBBIES, get().sortBy);
      set({ hobbies: sorted, loading: false });
      return;
    }

    const { sortBy } = get();
    const orderColumn =
      sortBy === 'cost' ? 'cost_min' : sortBy === 'barrier' ? 'barrier_level' : 'name';

    const { data, error } = await supabase
      .from('hobbies')
      .select('*, category:categories(*)')
      .eq('is_published', true)
      .order(orderColumn, { ascending: true });

    if (error) {
      console.error('fetchHobbies:', error.message);
      set({ loading: false });
      return;
    }
    set({ hobbies: (data ?? []) as Hobby[], loading: false });
  },

  fetchCategories: async () => {
    if (isPlaceholder) {
      const sorted = [...MOCK_CATEGORIES].sort((a, b) => a.name.localeCompare(b.name));
      set({ categories: sorted });
      return;
    }

    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name', { ascending: true });

    if (error) {
      console.error('fetchCategories:', error.message);
      return;
    }
    set({ categories: (data ?? []) as Category[] });
  },

  fetchSavedHobbies: async (userId) => {
    if (isPlaceholder) {
      // In mock mode, savedHobbies are already in local state — no DB to query
      return;
    }

    const { data, error } = await supabase
      .from('saved_hobbies')
      .select('*, hobby:hobbies(*, category:categories(*))')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('fetchSavedHobbies:', error.message);
      return;
    }
    set({ savedHobbies: (data ?? []) as SavedHobby[] });
  },

  setSortBy: (sort) => {
    set({ sortBy: sort });
    if (isPlaceholder) {
      set((state) => ({ hobbies: sortHobbies(state.hobbies, sort) }));
    } else {
      get().fetchHobbies();
    }
  },

  saveHobby: async (userId, hobbyId) => {
    if (isPlaceholder) {
      const hobby = MOCK_HOBBIES.find((h) => h.id === hobbyId);
      const already = get().savedHobbies.some((s) => s.hobby_id === hobbyId);
      if (already || !hobby) return;
      const newEntry: SavedHobby = {
        id: `mock-saved-${hobbyId}`,
        user_id: userId,
        hobby_id: hobbyId,
        status: 'saved',
        started_at: null,
        notes: null,
        created_at: new Date().toISOString(),
        hobby,
      };
      set((state) => ({ savedHobbies: [newEntry, ...state.savedHobbies] }));
      return;
    }

    const { error } = await supabase
      .from('saved_hobbies')
      .insert({ user_id: userId, hobby_id: hobbyId });

    if (error) {
      console.error('saveHobby:', error.message);
      return;
    }
    get().fetchSavedHobbies(userId);
  },

  updateHobbyStatus: async (savedHobbyId, status) => {
    if (isPlaceholder) {
      set((state) => ({
        savedHobbies: state.savedHobbies.map((s) =>
          s.id === savedHobbyId
            ? { ...s, status, started_at: status === 'started' ? new Date().toISOString() : s.started_at }
            : s
        ),
      }));
      return;
    }

    const updates: Record<string, string> = { status };
    if (status === 'started') updates.started_at = new Date().toISOString();

    const { error } = await supabase
      .from('saved_hobbies')
      .update(updates)
      .eq('id', savedHobbyId);

    if (error) console.error('updateHobbyStatus:', error.message);
  },
}));
