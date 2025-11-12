export type HabitType = 'GOOD' | 'BAD';

export interface Habit {
  id: string;
  name: string;
  type: HabitType;
  thresholdHours: number;  // Hours before color change from yellow to green/red
  startTime: number;       // Timestamp when timer started
  isPaused: boolean;       // Whether the timer is paused
}

export interface HabitConfig {
  name: string;
  type: HabitType;
  thresholdHours: number;
}

// Default habit configurations
export const DEFAULT_HABITS: HabitConfig[] = [
  {
    name: 'No Sugar',
    type: 'GOOD',
    thresholdHours: 24,  // Green after 24 hours without sugar
  },
  {
    name: 'No Carbs',
    type: 'GOOD',
    thresholdHours: 12,  // Green after 12 hours without carbs
  },
  {
    name: 'No Food',
    type: 'BAD',
    thresholdHours: 16,  // Red after 16 hours without food (fasting limit)
  },
  {
    name: 'No Water',
    type: 'BAD',
    thresholdHours: 3,   // Red after 3 hours without water
  },
];
