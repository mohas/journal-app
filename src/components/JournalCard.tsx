import React, { useState } from 'react';
import { JournalEntry } from '../data/mockData';
import { getMoodConfig } from '../utils/mood';
import {
  ClockIcon,
  CalendarIcon,
  MessageCircleIcon,
  CheckCircleIcon,
  ClockIcon as PendingIcon } from
'lucide-react';
import { DoctorCommentModal } from './DoctorCommentModal';
import { motion } from 'framer-motion';
interface JournalCardProps {
  entry: JournalEntry;
}
export function JournalCard({ entry }: JournalCardProps) {
  const [showComments, setShowComments] = useState(false);
  const moodConfig = getMoodConfig(entry.mood);
  const getStatusBadge = () => {
    switch (entry.reviewStatus) {
      case 'pending':
        return (
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <PendingIcon className="w-3 h-3" />
            <span>مشاهده نشده</span>
          </div>);

      case 'reviewed':
        return (
          <div className="flex items-center gap-1 text-xs text-green-600">
            <CheckCircleIcon className="w-3 h-3" />
            <span>مشاهده شده</span>
          </div>);

      case 'has-comments':
        return (
          <button
            onClick={() => setShowComments(true)}
            className="flex items-center gap-1 text-xs text-lavender hover:text-lavender/80 font-medium transition-colors">
            
            <MessageCircleIcon className="w-3 h-3" />
            <span>دیدن توضیحات درمانگر</span>
          </button>);

    }
  };
  return (
    <>
      <motion.div
        initial={{
          opacity: 0,
          y: 20
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        className={`rounded-3xl p-4 shadow-sm border border-gray-200/50 ${moodConfig.bgColor}`}>
        
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
              style={{
                backgroundColor: moodConfig.color
              }}>
              
              {moodConfig.emoji}
            </div>
            <div>
              <div className="flex items-center gap-2 text-sm text-gray-600">
                <CalendarIcon className="w-4 h-4" />
                <span>
                  {new Date(entry.date).toLocaleDateString('fa-IR', {
                    month: 'short',
                    day: 'numeric',
                    year: 'numeric'
                  })}
                </span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <ClockIcon className="w-4 h-4" />
                <span>{entry.time}</span>
              </div>
            </div>
          </div>
        </div>

        <p className="text-gray-700 text-sm leading-relaxed mb-3 line-clamp-3">
          {entry.text}
        </p>

        <div className="flex items-center justify-between pt-3 border-t border-gray-200/50">
          <span className="text-xs text-gray-500">{moodConfig.label}</span>
          {getStatusBadge()}
        </div>
      </motion.div>

      {entry.doctorComment &&
      <DoctorCommentModal
        isOpen={showComments}
        onClose={() => setShowComments(false)}
        comment={entry.doctorComment} />

      }
    </>);

}