import { create } from "zustand";

interface Habit {
  _id: string;
  name: string;
  description?: string;
  category: string;
  frequency: "daily" | "weekly" | "monthly";
  time?: string;
  icon?: string;
  createdAt: Date;
}

interface HabitStore {
  habit: Habit | null;
  getHabit: () => Habit | null;
  setHabit: (habit: Habit) => void;
  clearHabit: () => void;
}

export const useHabitStore = create<HabitStore>((set, get) => ({
  habit: null,

  getHabit: () => get().habit,

  setHabit: (habit) => set({ habit }),

  clearHabit: () => set({ habit: null }),
}));
