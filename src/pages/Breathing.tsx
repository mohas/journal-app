import React, { useState } from 'react';
import { BREATHING_EXERCISES } from '../data/mockData';
import { BreathingModal } from '../components/BreathingModal';
import { motion } from 'framer-motion';
import { WindIcon, ClockIcon } from 'lucide-react';
export function Breathing() {
  const [selectedExercise, setSelectedExercise] = useState<
    (typeof BREATHING_EXERCISES)[0] | null>(
    null);
  return (
    <>
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        className="flex-1 overflow-y-auto pb-24 px-4 pt-6">
        
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <WindIcon className="w-8 h-8 text-sage" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 font-serif">
                تنفس
              </h1>
              <p className="text-gray-600">با تنفس به آرامش برسید</p>
            </div>
          </div>

          <div className="space-y-3">
            {BREATHING_EXERCISES.map((exercise, index) =>
            <motion.button
              key={exercise.id}
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              transition={{
                delay: index * 0.1
              }}
              onClick={() => setSelectedExercise(exercise)}
              className="w-full bg-white rounded-3xl p-5 shadow-sm border border-sage/20 hover:shadow-md hover:border-sage/40 transition-all text-start">
              
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-1">
                      {exercise.name}
                    </h3>
                    <p className="text-sm text-gray-600 mb-3">
                      {exercise.description}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-sage">
                      <ClockIcon className="w-4 h-4" />
                      <span>{exercise.duration}</span>
                    </div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-sage/10 flex items-center justify-center ml-4">
                    <WindIcon className="w-6 h-6 text-sage" />
                  </div>
                </div>
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>

      {selectedExercise &&
      <BreathingModal
        isOpen={!!selectedExercise}
        onClose={() => setSelectedExercise(null)}
        exercise={selectedExercise} />

      }
    </>);

}