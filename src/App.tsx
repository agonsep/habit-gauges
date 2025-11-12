import { useState, useEffect } from 'react';
import { type Habit, type HabitType, DEFAULT_HABITS } from './types';
import { HabitCard } from './components/HabitCard';
import { AddHabitForm } from './components/AddHabitForm';

const STORAGE_KEY = 'habit-tracker-data';

function App() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [showAddForm, setShowAddForm] = useState(false);

  // Load habits from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        setHabits(parsed);
      } catch (error) {
        console.error('Failed to load habits from storage:', error);
        initializeDefaultHabits();
      }
    } else {
      initializeDefaultHabits();
    }
  }, []);

  // Save habits to localStorage whenever they change
  useEffect(() => {
    if (habits.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
    }
  }, [habits]);

  const initializeDefaultHabits = () => {
    const defaultHabits: Habit[] = DEFAULT_HABITS.map((config, index) => ({
      id: `habit-${Date.now()}-${index}`,
      name: config.name,
      type: config.type,
      thresholdHours: config.thresholdHours,
      startTime: Date.now(),
      isPaused: false,
    }));
    setHabits(defaultHabits);
  };

  const handleAddHabit = (name: string, type: HabitType, thresholdHours: number) => {
    const newHabit: Habit = {
      id: `habit-${Date.now()}`,
      name,
      type,
      thresholdHours,
      startTime: Date.now(),
      isPaused: false,
    };
    setHabits([...habits, newHabit]);
    setShowAddForm(false);
  };

  const handleResetHabit = (id: string) => {
    setHabits(habits.map(habit =>
      habit.id === id
        ? { ...habit, startTime: Date.now() }
        : habit
    ));
  };

  const handleDeleteHabit = (id: string) => {
    setHabits(habits.filter(habit => habit.id !== id));
  };

  const handleClearAll = () => {
    if (window.confirm('Clear all habits? This will reset everything to defaults.')) {
      localStorage.removeItem(STORAGE_KEY);
      initializeDefaultHabits();
    }
  };

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2 drop-shadow-lg">
            Habit Gauges
          </h1>
          <p className="text-white/80 text-lg">
            Track your habits and see your progress in real-time
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center mb-8">
          <button
            onClick={() => setShowAddForm(true)}
            className="bg-white/90 hover:bg-white text-purple-700 font-semibold py-3 px-6 rounded-lg shadow-lg transition-all hover:scale-105 transform"
          >
            + Add New Habit
          </button>
          <button
            onClick={handleClearAll}
            className="bg-red-500/90 hover:bg-red-500 text-white font-semibold py-3 px-6 rounded-lg shadow-lg transition-all hover:scale-105 transform"
          >
            Reset to Defaults
          </button>
        </div>

        {/* Habits Grid */}
        {habits.length === 0 ? (
          <div className="text-center text-white/70 text-xl py-12">
            No habits yet. Add one to get started!
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {habits.map(habit => (
              <HabitCard
                key={habit.id}
                habit={habit}
                onReset={handleResetHabit}
                onDelete={handleDeleteHabit}
              />
            ))}
          </div>
        )}

        {/* Add Habit Modal */}
        {showAddForm && (
          <AddHabitForm
            onAdd={handleAddHabit}
            onCancel={() => setShowAddForm(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
