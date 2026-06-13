import { create } from 'zustand';
import type { Session } from '@supabase/supabase-js';
import type { Profile } from '../types';
import { supabase } from '../lib/supabase';

type AuthState = {
  session: Session | null;
  profile: Profile | null;
  loading: boolean;
  initialized: boolean;
  setSession: (session: Session | null) => void;
  fetchProfile: (userId: string) => Promise<void>;
  signOut: () => Promise<void>;
  initialize: () => Promise<() => void>;
  setMockUser: () => void;
};

export const useAuthStore = create<AuthState>((set) => ({
  session: null,
  profile: null,
  loading: false,
  initialized: false,

  setSession: (session) => set({ session }),

  fetchProfile: async (userId) => {
    set({ loading: true });
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('fetchProfile error:', error.message);
      set({ loading: false });
      return;
    }
    set({ profile: data as Profile, loading: false });
  },

  signOut: async () => {
    set({ loading: true });
    const { error } = await supabase.auth.signOut();
    if (error) console.error('signOut error:', error.message);
    set({ session: null, profile: null, loading: false });
  },

  setMockUser: () => {
    const mockSession = {
      access_token: 'mock-token',
      token_type: 'bearer',
      expires_in: 3600,
      refresh_token: 'mock-refresh',
      user: { id: 'mock-user-id', email: 'dev@hobbymaxxer.com', aud: 'authenticated', role: 'authenticated', created_at: '' },
    } as unknown as Session;
    const mockProfile: Profile = {
      id: 'mock-user-id',
      display_name: 'Dev User',
      avatar_url: null,
      quiz_results: null,
      onboarding_complete: false,
    };
    set({ session: mockSession, profile: mockProfile, initialized: true });
  },

  initialize: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    set({ session, initialized: true });

    if (session?.user) {
      const { data } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', session.user.id)
        .single();
      if (data) set({ profile: data as Profile });
    }

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (_event, newSession) => {
        set({ session: newSession });
        if (newSession?.user) {
          const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', newSession.user.id)
            .single();
          if (data) set({ profile: data as Profile });
        } else {
          set({ profile: null });
        }
      }
    );

    return () => subscription.unsubscribe();
  },
}));
