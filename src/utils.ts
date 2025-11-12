import { type Habit } from './types';

// Calculate elapsed hours since start time
export const getElapsedHours = (startTime: number): number => {
  const now = Date.now();
  const elapsedMs = now - startTime;
  return elapsedMs / (1000 * 60 * 60); // Convert to hours
};

// Format hours to display (e.g., "5.2 hours" or "0.5 hours")
export const formatHours = (hours: number): string => {
  if (hours < 1) {
    const minutes = Math.floor(hours * 60);
    return `${minutes} minute${minutes !== 1 ? 's' : ''}`;
  }
  return `${hours.toFixed(1)} hour${hours >= 2 ? 's' : ''}`;
};

// Calculate progress percentage (0-100) based on threshold
export const getProgressPercentage = (elapsedHours: number, thresholdHours: number): number => {
  return Math.min((elapsedHours / thresholdHours) * 100, 100);
};

// Get background color based on habit type and progress
export const getBackgroundColor = (habit: Habit, elapsedHours: number): string => {
  const progress = getProgressPercentage(elapsedHours, habit.thresholdHours);

  if (habit.type === 'GOOD') {
    // GOOD: Start RED → YELLOW → GREEN
    if (progress >= 100) {
      return 'bg-gradient-to-br from-green-400 to-green-600'; // Full green
    } else if (progress >= 50) {
      return 'bg-gradient-to-br from-yellow-400 to-green-500'; // Yellow to green transition
    } else {
      return 'bg-gradient-to-br from-red-400 to-yellow-500'; // Red to yellow transition
    }
  } else {
    // BAD: Start GREEN → YELLOW → RED
    if (progress >= 100) {
      return 'bg-gradient-to-br from-red-500 to-red-700'; // Full red (critical!)
    } else if (progress >= 50) {
      return 'bg-gradient-to-br from-yellow-400 to-red-500'; // Yellow to red transition
    } else {
      return 'bg-gradient-to-br from-green-400 to-yellow-500'; // Green to yellow transition
    }
  }
};

// Get text color for contrast
export const getTextColor = (habit: Habit, elapsedHours: number): string => {
  const progress = getProgressPercentage(elapsedHours, habit.thresholdHours);

  // Use white text for darker backgrounds, dark text for lighter ones
  if (habit.type === 'GOOD') {
    return progress < 50 ? 'text-white' : 'text-white';
  } else {
    return progress >= 100 ? 'text-white' : 'text-gray-900';
  }
};

// Get status text based on habit type and progress
export const getStatusText = (habit: Habit, elapsedHours: number): string => {
  const progress = getProgressPercentage(elapsedHours, habit.thresholdHours);

  if (habit.type === 'GOOD') {
    if (progress >= 100) return 'GREAT! 🎉';
    if (progress >= 50) return 'Good progress';
    return 'Keep going...';
  } else {
    if (progress >= 100) return 'CRITICAL! ⚠️';
    if (progress >= 50) return 'Warning';
    return 'All good';
  }
};
