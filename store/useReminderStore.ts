// store/useReminderStore.ts
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Reminder } from '../types';
import { scheduleReminder, cancelReminder } from '../lib/notifications';

type ReminderStore = {
  reminders: Reminder[];
  addReminder: (data: Omit<Reminder, 'id' | 'erstelltAm'>) => Promise<void>;
  updateReminder: (id: string, data: Partial<Omit<Reminder, 'id' | 'erstelltAm'>>) => Promise<void>;
  deleteReminder: (id: string) => Promise<void>;
  toggleAktiv: (id: string) => Promise<void>;
};

export const useReminderStore = create<ReminderStore>()(
  persist(
    (set, get) => ({
      reminders: [],

      addReminder: async (data) => {
        const reminder: Reminder = {
          ...data,
          id: Math.random().toString(36).slice(2),
          erstelltAm: new Date().toISOString(),
        };
        set((s) => ({ reminders: [...s.reminders, reminder] }));
        await scheduleReminder(reminder);
      },

      updateReminder: async (id, data) => {
        set((s) => ({
          reminders: s.reminders.map((r) => (r.id === id ? { ...r, ...data } : r)),
        }));
        const updated = get().reminders.find((r) => r.id === id);
        if (updated) await scheduleReminder(updated);
      },

      deleteReminder: async (id) => {
        await cancelReminder(id);
        set((s) => ({ reminders: s.reminders.filter((r) => r.id !== id) }));
      },

      toggleAktiv: async (id) => {
        const reminder = get().reminders.find((r) => r.id === id);
        if (!reminder) return;
        const aktiv = !reminder.aktiv;
        set((s) => ({
          reminders: s.reminders.map((r) => (r.id === id ? { ...r, aktiv } : r)),
        }));
        const updated = get().reminders.find((r) => r.id === id)!;
        await scheduleReminder(updated);
      },
    }),
    {
      name: 'remindly-reminders',
      storage: createJSONStorage(() => AsyncStorage),
    }
  )
);
