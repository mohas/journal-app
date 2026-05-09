import React from 'react';
import { DOCTOR_INFO } from '../data/mockData';
import { useJournals } from '../context/JournalContext';
import { motion } from 'framer-motion';
import {
  BellIcon,
  PaletteIcon,
  HelpCircleIcon,
  LogOutIcon,
  TrendingUpIcon,
  CalendarIcon
} from
  'lucide-react';
export function Profile() {
  const { journals } = useJournals();
  // Calculate stats
  const totalEntries = journals.length;
  const recentEntries = journals.filter((j) => {
    const entryDate = new Date(j.date);
    const weekAgo = new Date();
    weekAgo.setDate(weekAgo.getDate() - 7);
    return entryDate >= weekAgo;
  });
  const avgMood =
    recentEntries.length > 0 ?
      (
        recentEntries.reduce((sum, j) => sum + j.mood, 0) /
        recentEntries.length).
        toFixed(1) :
      '0';
  const streak = 3; // Mock streak
  const settingsItems = [
    {
      icon: BellIcon,
      label: 'نوتیف',
      color: 'text-sage'
    },
    {
      icon: PaletteIcon,
      label: 'تم',
      color: 'text-lavender'
    },
    {
      icon: HelpCircleIcon,
      label: 'پشتیبانی',
      color: 'text-terracotta'
    },
    {
      icon: LogOutIcon,
      label: 'خروج',
      color: 'text-gray-600'
    }];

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
        <h1 className="text-3xl font-bold text-gray-900 mb-6 font-serif">
          پروفایل
        </h1>

        {/* User Info */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-200/50 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-sage to-lavender flex items-center justify-center text-white text-2xl font-bold">
              م.ح
            </div>
            <div>
              <h2 className="text-xl font-semibold text-gray-900">محمد مهدی</h2>
              <p className="text-gray-600">0910220432423</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 bg-sage/10 rounded-2xl">
              <div className="flex items-center justify-center gap-1 mb-1">
                <TrendingUpIcon className="w-4 h-4 text-sage" />
                <p className="text-2xl font-bold text-gray-900">{streak}</p>
              </div>
              <p className="text-xs text-gray-600">استریک</p>
            </div>
            <div className="text-center p-3 bg-lavender/10 rounded-2xl">
              <div className="flex items-center justify-center gap-1 mb-1">
                <CalendarIcon className="w-4 h-4 text-lavender" />
                <p className="text-2xl font-bold text-gray-900">
                  {totalEntries}
                </p>
              </div>
              <p className="text-xs text-gray-600">ژورنال ها</p>
            </div>
            <div className="text-center p-3 bg-terracotta/10 rounded-2xl">
              <p className="text-2xl font-bold text-gray-900">{avgMood}</p>
              <p className="text-xs text-gray-600">میانگین خلقی</p>
            </div>
          </div>
        </div>

        {/* Doctor Card */}
        <div className="bg-gradient-to-br from-lavender/10 to-sage/10 rounded-3xl p-6 shadow-sm border border-lavender/20 mb-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 font-serif">
            درمانگر شما
          </h3>
          <div className="flex items-start gap-4">
            <img
              src={DOCTOR_INFO.avatar}
              alt={DOCTOR_INFO.name}
              className="w-16 h-16 rounded-full object-cover" />

            <div className="flex-1">
              <h4 className="font-semibold text-gray-900">
                {DOCTOR_INFO.name}
              </h4>
              <p className="text-sm text-gray-600 mb-2">
                {DOCTOR_INFO.specialty}
              </p>
              <p className="text-xs text-gray-500">{DOCTOR_INFO.bio}</p>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="bg-white rounded-3xl shadow-sm border border-gray-200/50 overflow-hidden">
          <h3 className="text-lg font-semibold text-gray-900 p-6 pb-4 font-serif">
            تنظیمات
          </h3>
          <div className="divide-y divide-gray-200/50">
            {settingsItems.map((item, index) =>
              <button
                key={index}
                className="w-full flex items-center gap-3 px-6 py-4 hover:bg-gray-50 transition-colors text-start">

                <item.icon className={`w-5 h-5 ${item.color}`} />
                <span className="flex-1 text-gray-700">{item.label}</span>
                <svg
                  className="w-5 h-5 text-gray-400 -scale-x-100"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor">

                  {/* <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7" /> */}

                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </motion.div>);

}