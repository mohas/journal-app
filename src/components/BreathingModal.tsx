import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, PlayIcon, PauseIcon } from 'lucide-react';
import { BreathingExercise } from '../data/mockData';
interface BreathingModalProps {
  isOpen: boolean;
  onClose: () => void;
  exercise: BreathingExercise;
}
export function BreathingModal({
  isOpen,
  onClose,
  exercise
}: BreathingModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<'inhale' | 'hold1' | 'exhale' | 'hold2'>(
    'inhale'
  );
  const [cycleCount, setCycleCount] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0);
  const pattern = exercise.pattern;
  const totalCycleTime =
    pattern.inhale + (
      pattern.hold1 || 0) +
    pattern.exhale + (
      pattern.hold2 || 0);
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 0) {
          // Move to next phase
          if (phase === 'inhale') {
            if (pattern.hold1) {
              setPhase('hold1');
              return pattern.hold1;
            } else {
              setPhase('exhale');
              return pattern.exhale;
            }
          } else if (phase === 'hold1') {
            setPhase('exhale');
            return pattern.exhale;
          } else if (phase === 'exhale') {
            if (pattern.hold2) {
              setPhase('hold2');
              return pattern.hold2;
            } else {
              setPhase('inhale');
              setCycleCount((c) => c + 1);
              return pattern.inhale;
            }
          } else if (phase === 'hold2') {
            setPhase('inhale');
            setCycleCount((c) => c + 1);
            return pattern.inhale;
          }
        }
        return prev - 0.1;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isPlaying, phase, pattern]);
  const handleStart = () => {
    setIsPlaying(true);
    setPhase('inhale');
    setTimeLeft(pattern.inhale);
    setCycleCount(0);
  };
  const handlePause = () => {
    setIsPlaying(false);
  };
  const getPhaseLabel = () => {
    switch (phase) {
      case 'inhale':
        return 'دم عمیق و آرام';
      case 'hold1':
      case 'hold2':
        return 'وقفه';
      case 'exhale':
        return 'بازدم عمیق و آرام';
    }
  };
  const getCircleScale = () => {
    if (phase === 'inhale') return 1.5;
    if (phase === 'exhale') return 0.7;
    return 1.2;
  };
  return (
    <AnimatePresence>
      {isOpen &&
        <>
          <motion.div
            initial={{
              opacity: 0
            }}
            animate={{
              opacity: 1
            }}
            exit={{
              opacity: 0
            }}
            className="fixed inset-0 bg-black/50 z-40"
            onClick={onClose} />

          <motion.div
            initial={{
              opacity: 0,
              scale: 0.2,

            }}
            animate={{
              opacity: 1,
              scale: 1,
              translateY: '-50%',
            }}
            exit={{
              opacity: 0,
              scale: 0.2
            }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 bg-gradient-to-br from-sage/10 to-lavender/10 backdrop-blur-sm rounded-3xl shadow-2xl z-50 max-w-md mx-auto overflow-hidden">

            <div className="bg-white/90 p-6">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 font-serif">
                    {exercise.name}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {exercise.description}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Close">

                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="flex flex-col items-center justify-center py-12">
                <motion.div
                  className="w-48 h-48 rounded-full bg-gradient-to-br from-sage to-sage/60 shadow-lg flex items-center justify-center"
                  animate={{
                    scale: isPlaying ? getCircleScale() : 1
                  }}
                  transition={{
                    duration: timeLeft > 0 ? timeLeft : totalCycleTime / 4,
                    ease: 'easeInOut'
                  }}>

                  <div className="text-center text-white">
                    <p className="text-2xl font-semibold mb-2">
                      {getPhaseLabel()}
                    </p>
                    <p className="text-4xl font-bold">{Math.ceil(timeLeft)}</p>
                  </div>
                </motion.div>

                <div className="mt-8 text-center">
                  <p className="text-sm text-gray-600">Cycle {cycleCount}</p>
                </div>
              </div>

              <div className="flex gap-3">
                {!isPlaying ?
                  <button
                    onClick={handleStart}
                    className="flex-1 bg-sage text-white py-3 rounded-2xl font-medium hover:bg-sage/90 transition-colors flex items-center justify-center gap-2">

                    <PlayIcon className="w-5 h-5" />
                    شروع
                  </button> :

                  <button
                    onClick={handlePause}
                    className="flex-1 bg-terracotta text-white py-3 rounded-2xl font-medium hover:bg-terracotta/90 transition-colors flex items-center justify-center gap-2">

                    <PauseIcon className="w-5 h-5" />
                    توقف
                  </button>
                }
                <button
                  onClick={onClose}
                  className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-2xl font-medium hover:bg-gray-300 transition-colors">

                  بستن
                </button>
              </div>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}