import { useState, FormEvent } from 'react';
import { Upload, Send, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ErrorReportProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (details: string, image: File | null) => void;
}

export default function ErrorReport({ isOpen, onClose, onSubmit }: ErrorReportProps) {
  const [details, setDetails] = useState('');
  const [image, setImage] = useState<File | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!details.trim()) return;
    onSubmit(details, image);
    setDetails('');
    setImage(null);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 right-0 sm:left-1/2 sm:-translate-x-1/2 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-md bg-white sm:rounded-3xl rounded-t-3xl z-50 p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2 text-gray-900">
                <div className="bg-orange-100 p-2 rounded-xl">
                  <AlertCircle size={20} className="text-orange-600" />
                </div>
                <h3 className="font-bold text-lg tracking-tight">Báo lỗi nhận diện</h3>
              </div>
              <button 
                onClick={onClose} 
                className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <textarea
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Mô tả chi tiết sự cố (ví dụ: nhận diện sai biển báo cấm)..."
                className="w-full p-4 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none resize-none h-32 text-sm transition-all"
                required
              />

              <div className="flex items-center gap-3">
                <label className="flex-1 flex items-center justify-center gap-2 p-3 bg-gray-50 border border-gray-200 border-dashed rounded-2xl cursor-pointer hover:bg-gray-100 transition-colors text-sm font-medium text-gray-600">
                  <Upload size={18} />
                  <span className="truncate max-w-[150px]">{image ? image.name : 'Tải ảnh lên'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => setImage(e.target.files?.[0] || null)}
                  />
                </label>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={!details.trim()}
                  className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-medium disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-indigo-600/30"
                >
                  <Send size={18} />
                  Gửi
                </motion.button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
