import { HabitStats, HabitCompletion } from '../types/habit';

export const mockHabit = {
  id: '1',
  name: 'Morning Meditation',
  description: 'Daily 10-minute mindfulness meditation to start the day with clarity and focus',
  category: 'Mindfulness',
  frequency: 'daily' as const,
  time: '07:00',
  icon: '🧘‍♀️',
  createdAt: new Date('2024-01-01'),
  updatedAt: new Date('2024-01-15'),
};

export const mockStats: HabitStats = {
  currentStreak: 12,
  longestStreak: 28,
  totalCompletions: 142,
  completionRate: 85,
  weeklyProgress: [1, 1, 0, 1, 1, 1, 0], // Last 7 days
  monthlyProgress: [
    { month: 'Oct', completions: 24 },
    { month: 'Nov', completions: 28 },
    { month: 'Dec', completions: 31 },
    { month: 'Jan', completions: 15 },
  ],
};

export const mockCompletions: HabitCompletion[] = [
  { id: '1', habitId: '1', completedAt: new Date('2024-01-15T07:15:00'), notes: 'Great session, felt very centered' },
  { id: '2', habitId: '1', completedAt: new Date('2024-01-14T07:10:00'), notes: 'Struggled with focus today' },
  { id: '3', habitId: '1', completedAt: new Date('2024-01-13T07:05:00'), notes: 'Perfect morning routine' },
  { id: '4', habitId: '1', completedAt: new Date('2024-01-12T07:20:00') },
  { id: '5', habitId: '1', completedAt: new Date('2024-01-11T07:00:00'), notes: 'Meditated in the garden' },
  { id: '6', habitId: '1', completedAt: new Date('2024-01-10T07:15:00') },
  { id: '7', habitId: '1', completedAt: new Date('2024-01-09T07:08:00'), notes: 'Short session but effective' },
];