// store/useCompletionStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Completion } from '../types';

type CompletionStore = {
  completions: Completion[];
  addCompletion: (reminderId: string) => void;
  removeCompletion: (id: string) => void;
};

export const useCompletionStore = create<CompletionStore>()(
  persist(
    (set) => ({
      completions: [],

      addCompletion: (reminderId) => {
        const completion: Completion = {
          id: Math.random().toString(36).slice(2),
          reminderId,
          erledigtAm: new Date().toISOString(),
        };
        set((s) => ({ completions: [...s.completions, completion] }));
      },

      removeCompletion: (id) => {
        set((s) => ({ completions: s.completions.filter((c) => c.id !== id) }));
      },
    }),
    {
      name: 'remindly-completions',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
