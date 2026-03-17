import { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ShieldAlert, AlertTriangle, StopCircle, Navigation, Info } from 'lucide-react';
import { RecognizedSign } from '../types';

interface ToastNotificationProps {
  sign: RecognizedSign | null;
  onClose: () => void;
}

const iconMap: Record<string, any> = {
  'shield-alert': ShieldAlert,
  'alert-triangle': AlertTriangle,
  'stop-circle': StopCircle,
  'navigation': Navigation,
  'info': Info,
};

export default function ToastNotification({ sign, onClose }: ToastNotificationProps) {
  useEffect(() => {
    if (sign) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [sign, onClose]);

  return (
    <AnimatePresence>
      {sign && (
        <motion.div
          initial={{ y: -100, opacity: 0, scale: 0.9 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: -100, opacity: 0, scale: 0.9 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="fixed top-4 left-4 right-4 sm:left-auto sm:right-4 sm:w-96 z-50 bg-white/90 backdrop-blur-xl p-4 rounded-3xl shadow-2xl border border-gray-100/50 flex items-center gap-4"
        >
          <div className="bg-indigo-600 p-3 rounded-2xl shadow-inner">
            {(() => {
              const Icon = iconMap[sign.iconName] || Info;
              return <Icon size={24} className="text-white" />;
            })()}
          </div>
          <div className="flex-1">
            <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">Đã nhận diện</p>
            <h3 className="font-semibold text-gray-900 leading-tight">{sign.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X size={16} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
