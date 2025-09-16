import { Types } from 'mongoose';

export interface IHabit extends Document {
  user: Types.ObjectId;
  name: string;
  description?: string;
  category: string;
  frequency: Frequency;
  time?: string;
  icon?: string;
  createdAt: Date;
  updatedAt: Date;
}

export type Frequency = 'daily' | 'weekly' | 'monthly';

export interface HabitCompletion {
  id: string;
  habitId: string;
  completedAt: Date;
  notes?: string;
}

export interface HabitStats {
  currentStreak: number;
  longestStreak: number;
  totalCompletions: number;
  completionRate: number;
  weeklyProgress: number[];
  monthlyProgress: { month: string; completions: number }[];
}