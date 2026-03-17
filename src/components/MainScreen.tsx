import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import TopBar from './TopBar';
import CameraFeed from './CameraFeed';
import ErrorReport from './ErrorReport';
import NotificationHistory from './NotificationHistory';
import ToastNotification from './ToastNotification';
import FloatingBubble from './FloatingBubble';
import { RecognizedSign, SystemNotification } from '../types';

export default function MainScreen() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isReportOpen, setIsReportOpen] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [recognizedSigns, setRecognizedSigns] = useState<RecognizedSign[]>([]);
  const [systemNotifications, setSystemNotifications] = useState<SystemNotification[]>([]);
  const [latestSign, setLatestSign] = useState<RecognizedSign | null>(null);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isMinimized, setIsMinimized] = useState(false);

  // Request Notification Permission when camera starts
  useEffect(() => {
    if (isCameraActive && 'Notification' in window) {
      if (Notification.permission !== 'granted' && Notification.permission !== 'denied') {
        Notification.requestPermission();
      }
    }
  }, [isCameraActive]);

  const speakAlert = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel(); // Cancel any ongoing speech
      const utterance = new SpeechSynthesisUtterance(`Chú ý: ${text}`);
      utterance.lang = 'vi-VN';
      utterance.rate = 1.1;
      window.speechSynthesis.speak(utterance);
    }
  };

  const pushNotification = (title: string, body: string) => {
    if ('Notification' in window && Notification.permission === 'granted') {
      new Notification(title, {
        body: body,
        icon: '/favicon.ico', // Fallback icon
      });
    }
  };

  // Simulate recognizing signs randomly when camera is active
  useEffect(() => {
    if (!isCameraActive) return;

    const signs = [
      { name: 'Cấm đi ngược chiều', iconName: 'stop-circle' },
      { name: 'Nguy hiểm phía trước', iconName: 'alert-triangle' },
      { name: 'Hướng đi bắt buộc', iconName: 'navigation' },
      { name: 'Biển báo thông tin', iconName: 'info' },
    ];

    const interval = setInterval(() => {
      // 20% chance to recognize a sign every 3 seconds
      if (Math.random() > 0.8) {
        const randomSign = signs[Math.floor(Math.random() * signs.length)];
        const newSign: RecognizedSign = {
          id: Date.now().toString(),
          name: randomSign.name,
          iconName: randomSign.iconName,
          timestamp: Date.now(),
        };

        setRecognizedSigns((prev) => [newSign, ...prev]);
        setLatestSign(newSign);
        
        // Trigger Voice and Push Notification
        speakAlert(randomSign.name);
        pushNotification('Phát hiện biển báo', randomSign.name);
        
        if (!isHistoryOpen) {
          setUnreadCount((prev) => prev + 1);
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isCameraActive, isHistoryOpen]);

  const handleCameraError = (msg: string) => {
    setIsCameraActive(false);
    setSystemNotifications((prev) => [
      { id: Date.now().toString(), message: msg, type: 'error', timestamp: Date.now() },
      ...prev,
    ]);
    if (!isHistoryOpen) {
      setUnreadCount((prev) => prev + 1);
    }
  };

  const handleErrorReport = (details: string, image: File | null) => {
    setSystemNotifications((prev) => [
      { 
        id: Date.now().toString(), 
        message: `Đã gửi báo cáo: ${details.substring(0, 20)}...`, 
        type: 'info', 
        timestamp: Date.now() 
      },
      ...prev,
    ]);
    if (!isHistoryOpen) {
      setUnreadCount((prev) => prev + 1);
    }
  };

  const handleOpenHistory = () => {
    setIsHistoryOpen(true);
    setUnreadCount(0);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col relative overflow-hidden">
      <AnimatePresence>
        {!isMinimized && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="flex-1 flex flex-col w-full h-full absolute inset-0 bg-slate-50 z-10"
          >
            <TopBar 
              onOpenHistory={handleOpenHistory} 
              onOpenReport={() => setIsReportOpen(true)}
              onMinimize={() => setIsMinimized(true)}
              unreadCount={unreadCount} 
            />
            
            <main className="flex-1 flex flex-col overflow-y-auto">
              <CameraFeed 
                isActive={isCameraActive} 
                onToggle={() => setIsCameraActive(!isCameraActive)} 
                onError={handleCameraError}
              />
            </main>
          </motion.div>
        )}
      </AnimatePresence>

      <ErrorReport 
        isOpen={isReportOpen}
        onClose={() => setIsReportOpen(false)}
        onSubmit={handleErrorReport} 
      />

      <NotificationHistory 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)} 
        recognizedSigns={recognizedSigns}
        systemNotifications={systemNotifications}
      />

      {/* Only show toast if app is not minimized */}
      {!isMinimized && (
        <ToastNotification 
          sign={latestSign} 
          onClose={() => setLatestSign(null)} 
        />
      )}

      {/* Show floating bubble if app is minimized */}
      <FloatingBubble 
        isVisible={isMinimized} 
        recognizedSigns={recognizedSigns}
        onRestoreApp={() => {
          setIsMinimized(false);
          setLatestSign(null);
        }}
      />
    </div>
  );
}
