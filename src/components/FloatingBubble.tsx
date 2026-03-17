import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShieldAlert, AlertTriangle, StopCircle, Navigation, Info, Maximize2, X } from 'lucide-react';
import { RecognizedSign } from '../types';

interface FloatingBubbleProps {
  isVisible: boolean;
  recognizedSigns: RecognizedSign[];
  onRestoreApp: () => void;
}

const iconMap: Record<string, any> = {
  'shield-alert': ShieldAlert,
  'alert-triangle': AlertTriangle,
  'stop-circle': StopCircle,
  'navigation': Navigation,
  'info': Info,
};

export default function FloatingBubble({ isVisible, recognizedSigns, onRestoreApp }: FloatingBubbleProps) {
  const [showPanel, setShowPanel] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    const handleResize = () => setWindowSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!isVisible) return null;

  const latestSign = recognizedSigns[0] || null;
  const recentSigns = recognizedSigns.slice(0, 5);
  const Icon = latestSign ? (iconMap[latestSign.iconName] || Info) : ShieldAlert;

  const formatTime = (timestamp: number) => {
    return new Date(timestamp).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  };

  const handleClick = () => {
    if (!isDragging) {
      setShowPanel(true);
    }
  };

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {/* The Bubble (Messenger Chat Head Style) */}
      <AnimatePresence>
        {!showPanel && (
          <motion.div
            drag
            dragMomentum={false}
            dragConstraints={{ 
              left: 16, 
              right: windowSize.width - 76, 
              top: 16, 
              bottom: windowSize.height - 76 
            }}
            dragElastic={0.1}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={() => setTimeout(() => setIsDragging(false), 150)}
            initial={{ scale: 0, opacity: 0, x: windowSize.width - 80, y: 100 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            className="absolute top-0 left-0 pointer-events-auto cursor-grab active:cursor-grabbing z-50"
            onClick={handleClick}
            style={{ touchAction: 'none' }}
          >
            <div className="relative group">
              <div className="w-[60px] h-[60px] bg-white rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.15)] flex items-center justify-center border border-gray-100 overflow-hidden transition-transform group-hover:scale-105">
                <div className="w-[52px] h-[52px] bg-indigo-600 rounded-full flex items-center justify-center">
                  <Icon size={26} className="text-white" />
                </div>
              </div>
              {/* Unread Badge */}
              {latestSign && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 bg-red-500 text-white text-[11px] font-bold w-6 h-6 flex items-center justify-center rounded-full border-2 border-white shadow-sm"
                >
                  1+
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* The Messenger-like Chat Panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="absolute bottom-4 right-4 left-4 sm:left-auto sm:w-[380px] h-[65vh] sm:h-[500px] bg-white rounded-3xl shadow-2xl border border-gray-100 flex flex-col overflow-hidden pointer-events-auto z-50"
          >
            {/* Header */}
            <div className="bg-white/90 backdrop-blur-md border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center shadow-sm">
                  <ShieldAlert size={20} className="text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 leading-tight">SignSight</h3>
                  <p className="text-xs text-green-500 font-medium flex items-center gap-1">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                    Đang hoạt động
                  </p>
                </div>
              </div>
              <button 
                onClick={() => setShowPanel(false)} 
                className="p-2 bg-gray-100 rounded-full text-gray-500 hover:bg-gray-200 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            
            {/* Chat Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50">
              <div className="text-center text-xs text-gray-400 my-2 font-medium">
                Hôm nay
              </div>
              
              {recentSigns.length > 0 ? (
                recentSigns.map((sign, index) => {
                  const SignIcon = iconMap[sign.iconName] || Info;
                  return (
                    <motion.div 
                      key={sign.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-end gap-2"
                    >
                      <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center flex-shrink-0 mb-5">
                        <ShieldAlert size={14} className="text-indigo-600" />
                      </div>
                      <div className="flex flex-col gap-1 max-w-[85%]">
                        <div className="bg-white p-3 rounded-2xl rounded-bl-sm shadow-sm border border-gray-100">
                          <p className="text-sm text-gray-600 mb-2">Phát hiện biển báo mới:</p>
                          <div className="flex items-center gap-3 bg-slate-50 p-2.5 rounded-xl border border-gray-100">
                            <div className="bg-white p-2 rounded-lg shadow-sm">
                              <SignIcon size={20} className="text-indigo-600" />
                            </div>
                            <span className="font-semibold text-sm text-gray-900">{sign.name}</span>
                          </div>
                        </div>
                        <span className="text-[10px] text-gray-400 ml-1">{formatTime(sign.timestamp)}</span>
                      </div>
                    </motion.div>
                  );
                })
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-gray-400 gap-3">
                  <ShieldAlert size={40} className="opacity-20" />
                  <p className="text-sm">Chưa phát hiện biển báo nào</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 bg-white border-t border-gray-100">
              <button 
                onClick={() => {
                  setShowPanel(false);
                  onRestoreApp();
                }} 
                className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-2xl font-semibold flex items-center justify-center gap-2 transition-colors shadow-lg shadow-indigo-600/20"
              >
                <Maximize2 size={18} />
                Mở toàn màn hình
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
