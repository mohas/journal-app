import { motion, AnimatePresence } from 'framer-motion';
import { XIcon } from 'lucide-react';
interface DoctorComment {
  text: string;
  doctorName: string;
  doctorAvatar: string;
  timestamp: string;
}
interface DoctorCommentModalProps {
  isOpen: boolean;
  onClose: () => void;
  comment: DoctorComment;
}
export function DoctorCommentModal({
  isOpen,
  onClose,
  comment
}: DoctorCommentModalProps) {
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
              scale: 0.9,
              y: 20
            }}
            animate={{
              opacity: 1,
              scale: 1,
              y: '-100%'
            }}
            exit={{
              opacity: 0,
              scale: 0.9,
              y: 20
            }}
            className="fixed inset-x-4 top-1/2 -translate-y-1/2 bg-white rounded-3xl shadow-2xl z-50 max-w-md mx-auto overflow-hidden">

            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900 font-serif">
                  توضیحات درمانگر
                </h3>
                <button
                  onClick={onClose}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                  aria-label="Close">

                  <XIcon className="w-5 h-5" />
                </button>
              </div>

              <div className="flex items-center gap-3 mb-4">
                <img
                  src={comment.doctorAvatar}
                  alt={comment.doctorName}
                  className="w-12 h-12 rounded-full object-cover" />

                <div>
                  <p className="font-medium text-gray-900">
                    {comment.doctorName}
                  </p>
                  <p className="text-sm text-gray-500">{new Date(comment.timestamp).toLocaleString('fa-IR')}</p>
                </div>
              </div>

              <div className="bg-lavender/10 rounded-2xl p-4">
                <p className="text-gray-700 leading-relaxed">{comment.text}</p>
              </div>

              <button
                onClick={onClose}
                className="w-full mt-6 bg-sage text-white py-3 rounded-2xl font-medium hover:bg-sage/90 transition-colors">

                بستن
              </button>
            </div>
          </motion.div>
        </>
      }
    </AnimatePresence>);

}