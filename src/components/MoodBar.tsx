import React from 'react';
import { MoodLevel, MOOD_CONFIGS } from '../utils/mood';
import { motion } from 'framer-motion';
interface MoodBarProps {
  value: MoodLevel;
  onChange: (mood: MoodLevel) => void;
}
export function MoodBar({ value, onChange }: MoodBarProps) {
  const moods: MoodLevel[] = [1, 2, 3, 4, 5];
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        حالت چطووره؟
      </label>
      <div className="flex items-center justify-between gap-2">
        {moods.map((mood) => {
          const config = MOOD_CONFIGS[mood];
          const isSelected = value === mood;
          return (
            <button
              key={mood}
              type="button"
              onClick={() => onChange(mood)}
              className="flex flex-col items-center gap-2 flex-1 focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2 rounded-2xl p-2"
              aria-label={config.label}
              aria-pressed={isSelected}>
              
              <motion.div
                className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl transition-all ${isSelected ? 'ring-4 ring-offset-2' : 'opacity-60'}`}
                style={{
                  backgroundColor: config.color,
                  // ringColor: config.color
                }}
                whileTap={{
                  scale: 0.9
                }}
                animate={{
                  scale: isSelected ? 1.1 : 1
                }}>
                
                {config.emoji}
              </motion.div>
              <span
                className={`text-xs font-medium ${isSelected ? 'text-gray-900' : 'text-gray-500'}`}>
                
                {config.label}
              </span>
            </button>);

        })}
      </div>
    </div>);

}