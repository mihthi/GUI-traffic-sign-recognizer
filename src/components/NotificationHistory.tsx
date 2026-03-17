import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, AlertTriangle, ShieldAlert, StopCircle, Navigation, Info } from 'lucide-react';
import { RecognizedSign, SystemNotification } from '../types';

interface NotificationHistoryProps {
  isOpen: boolean;
  onClose: () => void;
  recognizedSigns: RecognizedSign[];
  systemNotifications: SystemNotification[];
}

const iconMap: Record<string, any> = {
  'shield-alert': ShieldAlert,
  'alert-triangle': AlertTriangle,
  'stop-circle': StopCircle,
  'navigation': Navigation,
  'info': Info,
};

export default function NotificationHistory({ isOpen, onClose, recognizedSigns, systemNotifications }: NotificationHistoryProps) {
  const [activeTab, setActiveTab] = useState<'recognition' | 'system'>('recognition');

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-96 bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-gray-100">
              <h2 className="text-xl font-bold text-gray-900">Lịch sử & Thông báo</h2>
              <button onClick={onClose} className="p-2 bg-gray-100 rounded-full text-gray-600 hover:bg-gray-200 transition-colors">
                <X size={20} />
              </button>
            </div>

            <div className="flex border-b border-gray-100">
              <button
                className={`flex-1 py-4 text-sm font-semibold transition-colors ${activeTab === 'recognition' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('recognition')}
              >
                Lịch sử nhận diện
              </button>
              <button
                className={`flex-1 py-4 text-sm font-semibold transition-colors ${activeTab === 'system' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-gray-500 hover:text-gray-700'}`}
                onClick={() => setActiveTab('system')}
              >
                Thông báo hệ thống
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
              {activeTab === 'recognition' ? (
                recognizedSigns.length > 0 ? (
                  recognizedSigns.map((sign) => {
                    const Icon = iconMap[sign.iconName] || Info;
                    return (
                      <div key={sign.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="bg-indigo-50 p-3 rounded-xl">
                          <Icon size={24} className="text-indigo-600" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold text-gray-900">{sign.name}</h3>
                          <div className="flex items-center text-xs text-gray-500 mt-1">
                            <Clock size={12} className="mr-1" />
                            {formatTime(sign.timestamp)}
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <div className="text-center text-gray-500 mt-10">Chưa có biển báo nào được nhận diện.</div>
                )
              ) : (
                systemNotifications.length > 0 ? (
                  systemNotifications.map((notif) => (
                    <div key={notif.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-start gap-4">
                      <div className={`p-3 rounded-xl ${notif.type === 'error' ? 'bg-red-50 text-red-600' : notif.type === 'warning' ? 'bg-yellow-50 text-yellow-600' : 'bg-blue-50 text-blue-600'}`}>
                        <AlertTriangle size={24} />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{notif.message}</p>
                        <div className="flex items-center text-xs text-gray-500 mt-2">
                          <Clock size={12} className="mr-1" />
                          {formatTime(notif.timestamp)}
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center text-gray-500 mt-10">Không có thông báo hệ thống.</div>
                )
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
