import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { XIcon, PlayIcon, PauseIcon } from 'lucide-react';
import { Meditation } from '../data/mockData';

interface MeditationModalProps {
  isOpen: boolean;
  onClose: () => void;
  meditation: Meditation;
}

export function MeditationModal({
  isOpen,
  onClose,
  meditation
}: MeditationModalProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const totalSeconds = parseInt(meditation.duration) * 60;
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setElapsed((prev) => {
        if (prev >= totalSeconds) {
          setIsPlaying(false);
          return totalSeconds;
        }
        return prev + 1;
      });
    }, 1000);
    return () => clearInterval(interval);
  }, [isPlaying, totalSeconds]);
  const handleStart = () => {
    setIsPlaying(true);
    if (elapsed >= totalSeconds) {
      setElapsed(0);
    }
  };
  const handlePause = () => {
    setIsPlaying(false);
  };
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  const progress = elapsed / totalSeconds * 100;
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
              scale: 0.2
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
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl z-50 max-w-md mx-auto overflow-hidden">

            <div className="relative h-48 overflow-hidden">
              <img
                src={meditation.imageUrl}
                alt={meditation.name}
                className="w-full h-full object-cover" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-4 end-4 p-2 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-full transition-colors"
                aria-label="Close">

                <XIcon className="w-5 h-5 text-white" />
              </button>
              <div className="absolute bottom-4 start-4 end-4">
                <h3 className="text-2xl font-semibold text-white font-serif mb-1">
                  {meditation.name}
                </h3>
                <p className="text-sm text-white/90">
                  {meditation.description}
                </p>
              </div>
            </div>

            <div className="p-6">
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative w-64 h-64 flex items-center justify-center">
                  {/* Rotating concentric rings */}
                  <motion.div
                    className="absolute w-64 h-64 rounded-full border-4 border-lavender/30"
                    animate={{
                      rotate: isPlaying ? 360 : 0
                    }}
                    transition={{
                      duration: 20,
                      repeat: Infinity,
                      ease: 'linear'
                    }} />

                  <motion.div
                    className="absolute w-48 h-48 rounded-full border-4 border-terracotta/30"
                    animate={{
                      rotate: isPlaying ? -360 : 0
                    }}
                    transition={{
                      duration: 15,
                      repeat: Infinity,
                      ease: 'linear'
                    }} />

                  <motion.div
                    className="absolute w-32 h-32 rounded-full border-4 border-sage/30"
                    animate={{
                      rotate: isPlaying ? 360 : 0
                    }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: 'linear'
                    }} />


                  {/* Center pulsing orb */}
                  <motion.div
                    className="w-24 h-24 rounded-full bg-gradient-to-br from-lavender to-sage shadow-lg flex items-center justify-center"
                    animate={{
                      scale: isPlaying ? [1, 1.1, 1] : 1
                    }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      ease: 'easeInOut'
                    }}>

                    <div className="text-center text-white">
                      <p className="text-2xl font-bold">
                        {formatTime(elapsed)}
                      </p>
                      <p className="text-xs">/ {meditation.duration}</p>
                    </div>
                  </motion.div>
                </div>

                <div className="w-full mt-6">
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-lavender to-sage"
                      initial={{
                        width: 0
                      }}
                      animate={{
                        width: `${progress}%`
                      }}
                      transition={{
                        duration: 0.3
                      }} />

                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                {!isPlaying ?
                  <button
                    onClick={handleStart}
                    className="flex-1 bg-lavender text-white py-3 rounded-2xl font-medium hover:bg-lavender/90 transition-colors flex items-center justify-center gap-2">

                    <PlayIcon className="w-5 h-5" />
                    {elapsed > 0 ? 'ادامه' : 'شروع'}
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