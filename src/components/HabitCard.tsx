import { useState, useEffect } from 'react';
import { type Habit } from '../types';
import {
  getElapsedHours,
  formatHours,
  getBackgroundColor,
  getTextColor,
  getStatusText,
} from '../utils';

interface HabitCardProps {
  habit: Habit;
  onReset: (id: string) => void;
  onDelete: (id: string) => void;
}

export const HabitCard: React.FC<HabitCardProps> = ({ habit, onReset, onDelete }) => {
  const [elapsedHours, setElapsedHours] = useState(0);

  useEffect(() => {
    // Update elapsed time every second
    const interval = setInterval(() => {
      if (!habit.isPaused) {
        setElapsedHours(getElapsedHours(habit.startTime));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [habit.startTime, habit.isPaused]);

  const handleReset = () => {
    if (window.confirm(`Reset "${habit.name}"? This will restart the timer.`)) {
      onReset(habit.id);
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Delete "${habit.name}"? This cannot be undone.`)) {
      onDelete(habit.id);
    }
  };

  const bgColor = getBackgroundColor(habit, elapsedHours);
  const textColor = getTextColor(habit, elapsedHours);
  const statusText = getStatusText(habit, elapsedHours);

  return (
    <div
      className={`${bgColor} ${textColor} rounded-2xl shadow-xl p-6 transition-all duration-500 hover:scale-105 transform`}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold mb-1">{habit.name}</h2>
          <span className="text-sm opacity-80 font-semibold">{statusText}</span>
        </div>
        <button
          onClick={handleDelete}
          className="opacity-60 hover:opacity-100 transition-opacity text-xl"
          title="Delete habit"
        >
          ×
        </button>
      </div>

      <div className="mb-6">
        <div className="text-5xl font-bold mb-2">
          {formatHours(elapsedHours)}
        </div>
        <div className="text-sm opacity-75">
          Threshold: {habit.thresholdHours} hours
        </div>
      </div>

      <button
        onClick={handleReset}
        className={`w-full py-3 px-4 rounded-lg font-semibold transition-all
          ${habit.type === 'GOOD'
            ? 'bg-white/20 hover:bg-white/30'
            : 'bg-black/20 hover:bg-black/30'
          } backdrop-blur-sm`}
      >
        Reset Timer
      </button>
    </div>
  );
};
