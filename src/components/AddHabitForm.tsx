import { useState } from 'react';
import { type HabitType } from '../types';

interface AddHabitFormProps {
  onAdd: (name: string, type: HabitType, thresholdHours: number) => void;
  onCancel: () => void;
}

export const AddHabitForm: React.FC<AddHabitFormProps> = ({ onAdd, onCancel }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<HabitType>('GOOD');
  const [thresholdHours, setThresholdHours] = useState(24);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onAdd(name.trim(), type, thresholdHours);
      setName('');
      setThresholdHours(24);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Add New Habit</h2>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2 text-gray-700">
              Habit Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800"
              placeholder="e.g., No Coffee"
              autoFocus
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-semibold mb-2 text-gray-700">
              Habit Type
            </label>
            <div className="flex gap-4">
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="GOOD"
                  checked={type === 'GOOD'}
                  onChange={(e) => setType(e.target.value as HabitType)}
                  className="mr-2"
                />
                <span className="text-gray-700">GOOD (Abstaining is positive)</span>
              </label>
              <label className="flex items-center cursor-pointer">
                <input
                  type="radio"
                  value="BAD"
                  checked={type === 'BAD'}
                  onChange={(e) => setType(e.target.value as HabitType)}
                  className="mr-2"
                />
                <span className="text-gray-700">BAD (Need to do it)</span>
              </label>
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2 text-gray-700">
              Threshold (hours)
            </label>
            <input
              type="number"
              value={thresholdHours}
              onChange={(e) => setThresholdHours(Number(e.target.value))}
              min="1"
              max="168"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 text-gray-800"
            />
            <p className="text-xs text-gray-500 mt-1">
              {type === 'GOOD'
                ? 'Hours needed to turn green (achievement)'
                : 'Hours before turning red (warning)'}
            </p>
          </div>

          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-purple-500 to-indigo-600 text-white py-3 px-4 rounded-lg font-semibold hover:from-purple-600 hover:to-indigo-700 transition-all"
            >
              Add Habit
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex-1 bg-gray-200 text-gray-700 py-3 px-4 rounded-lg font-semibold hover:bg-gray-300 transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
