import React, { useState } from 'react';
import { MEDITATIONS } from '../data/mockData';
import { MeditationModal } from '../components/MeditationModal';
import { motion } from 'framer-motion';
import { SparklesIcon, ClockIcon } from 'lucide-react';
import MEDIT_PIC from '../../public/medit-1.jpg'

export function Meditations() {
  const [selectedMeditation, setSelectedMeditation] = useState<
    (typeof MEDITATIONS)[0] | null>(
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
            <SparklesIcon className="w-8 h-8 text-lavender" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900 font-serif">
                مراقبه
              </h1>
              <p className="text-gray-600">به سکون و آرامش درونی برسید</p>
            </div>
          </div>

          <div className="space-y-4">
            {MEDITATIONS.map((meditation, index) =>
            <motion.button
              key={meditation.id}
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
              onClick={() => setSelectedMeditation(meditation)}
              className="w-full bg-white rounded-3xl overflow-hidden shadow-sm border border-lavender/20 hover:shadow-md hover:border-lavender/40 transition-all text-start">
              
                <div className="relative h-32 overflow-hidden">
                  <img
                  src={MEDIT_PIC}
                  alt={meditation.name}
                  className="w-full h-full object-cover" />
                
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-3 start-4 end-4">
                    <h3 className="text-lg font-semibold text-white mb-1">
                      {meditation.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-white/90">
                      <ClockIcon className="w-4 h-4" />
                      <span>{meditation.duration}</span>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-sm text-gray-600">
                    {meditation.description}
                  </p>
                </div>
              </motion.button>
            )}
          </div>
        </div>
      </motion.div>

      {selectedMeditation &&
      <MeditationModal
        isOpen={!!selectedMeditation}
        onClose={() => setSelectedMeditation(null)}
        meditation={selectedMeditation} />

      }
    </>);

}