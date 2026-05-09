import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MoodBar } from '../components/MoodBar';
import { MoodLevel } from '../utils/mood';
import { useJournals } from '../context/JournalContext';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
export function AddJournal() {
  const navigate = useNavigate();
  const { addJournal } = useJournals();
  const now = new Date();
  const [date, setDate] = useState(now.toISOString().split('T')[0]);
  const [time, setTime] = useState(now.toTimeString().slice(0, 5));
  const [text, setText] = useState('');
  const [mood, setMood] = useState<MoodLevel>(3);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) {
      toast.error('Please write something in your journal');
      return;
    }
    addJournal({
      date,
      time,
      text: text.trim(),
      mood
    });
    toast.success('Journal entry saved!');
    navigate('/journals');
  };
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
        <h1 className="text-3xl font-bold text-gray-900 mb-2 font-serif">
          ورودی جدید
        </h1>
        <p className="text-gray-600 mb-6">
          الان چه حالی داری؟
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="date"
                className="block text-sm font-medium text-gray-700 mb-2">

                تاریخ
              </label>
              <input
                type="date"
                id="date"
                value={date}
                lang="fa"
                onChange={(e) => setDate(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-sage focus:border-transparent" />

            </div>
            <div>
              <label
                htmlFor="time"
                className="block text-sm font-medium text-gray-700 mb-2">

                ساعت
              </label>
              <input
                type="time"
                id="time"
                lang="fa"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-sage focus:border-transparent" />

            </div>
          </div>

          <div>
            <label
              htmlFor="journal-text"
              className="block text-sm font-medium text-gray-700 mb-2">

              چی تو کلته؟
            </label>
            <textarea
              id="journal-text"
              value={text}
              onChange={(e) => setText(e.target.value)}
              rows={8}
              placeholder="هر چیزی که در سر شماست اینجا میاد"
              className="w-full px-4 py-3 rounded-2xl border border-gray-300 focus:ring-2 focus:ring-sage focus:border-transparent resize-none" />

          </div>

          <MoodBar value={mood} onChange={setMood} />

          <button
            type="submit"
            className="w-full bg-sage text-white py-4 rounded-2xl font-semibold text-lg hover:bg-sage/90 transition-colors shadow-lg">

            ذخیره و ارسال
          </button>
        </form>
      </div>
    </motion.div>);

}