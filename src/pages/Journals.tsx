import React from 'react';
import { useJournals } from '../context/JournalContext';
import { JournalCard } from '../components/JournalCard';
import { motion } from 'framer-motion';
import { BookOpenIcon } from 'lucide-react';
export function Journals() {
  const { journals } = useJournals();
  return (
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
          <BookOpenIcon className="w-8 h-8 text-sage" />
          <div>
            <h1 className="text-3xl font-bold text-gray-900 font-serif">
              ژورنال های من
            </h1>
            <p className="text-gray-600">{journals.length} یادداشت</p>
          </div>
        </div>

        {journals.length === 0 ?
          <div className="text-center py-12">
            <BookOpenIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">هنوز چیزی وارد نشده</p>
            <p className="text-sm text-gray-400 mt-2">
              با فشردن دکمه + در پایین شروع کنید
            </p>
          </div> :

          <div className="space-y-4">
            {journals.map((entry) =>
              <JournalCard key={entry.id} entry={entry} />
            )}
          </div>
        }
      </div>
    </motion.div>);

}