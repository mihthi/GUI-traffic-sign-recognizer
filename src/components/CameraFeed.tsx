import { useRef, useEffect, useState } from 'react';
import { Camera, StopCircle, VideoOff, Scan, PictureInPicture } from 'lucide-react';
import { motion } from 'motion/react';

interface CameraFeedProps {
  isActive: boolean;
  onToggle: () => void;
  onError: (msg: string) => void;
}

export default function CameraFeed({ isActive, onToggle, onError }: CameraFeedProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [isPiPSupported, setIsPiPSupported] = useState(false);

  useEffect(() => {
    if ('pictureInPictureEnabled' in document) {
      setIsPiPSupported(true);
    }
  }, []);

  useEffect(() => {
    if (isActive) {
      startCamera();
    } else {
      stopCamera();
    }
    return () => stopCamera();
  }, [isActive]);

  const startCamera = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      console.error('Error accessing camera:', err);
      onError('Không thể truy cập camera. Vui lòng kiểm tra quyền truy cập.');
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop());
      setStream(null);
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    if (document.pictureInPictureElement) {
      document.exitPictureInPicture().catch(console.error);
    }
  };

  const togglePiP = async () => {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else if (videoRef.current) {
        await videoRef.current.requestPictureInPicture();
      }
    } catch (error) {
      console.error('Failed to toggle PiP:', error);
      onError('Không thể bật chế độ Hình-trong-Hình trên thiết bị này.');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full h-full max-w-2xl mx-auto px-4 py-6">
      {/* Camera Frame */}
      <div className="relative w-full max-w-sm aspect-[3/4] sm:aspect-[4/5] bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border-[8px] border-white/80 ring-1 ring-gray-200 group">
        {isActive ? (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500 bg-slate-800">
            <VideoOff size={48} className="mb-4 opacity-50" />
            <p className="font-medium text-sm">Camera đang tắt</p>
          </div>
        )}

        {/* Scanning Overlay UI */}
        {isActive && (
          <>
            {/* Corner markers */}
            <div className="absolute top-8 left-8 w-12 h-12 border-t-4 border-l-4 border-indigo-500 rounded-tl-2xl pointer-events-none" />
            <div className="absolute top-8 right-8 w-12 h-12 border-t-4 border-r-4 border-indigo-500 rounded-tr-2xl pointer-events-none" />
            <div className="absolute bottom-8 left-8 w-12 h-12 border-b-4 border-l-4 border-indigo-500 rounded-bl-2xl pointer-events-none" />
            <div className="absolute bottom-8 right-8 w-12 h-12 border-b-4 border-r-4 border-indigo-500 rounded-br-2xl pointer-events-none" />
            
            {/* Scanning line */}
            <motion.div
              className="absolute top-0 left-0 w-full h-1 bg-indigo-500 shadow-[0_0_20px_5px_rgba(99,102,241,0.5)] pointer-events-none"
              animate={{ y: ['0%', '1000%', '0%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            />
            
            {/* Status badge */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black/50 backdrop-blur-md text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-2 pointer-events-none">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Đang nhận diện...
            </div>

            {/* PiP Button */}
            {isPiPSupported && (
              <button
                onClick={togglePiP}
                className="absolute bottom-4 right-4 bg-black/50 hover:bg-black/70 backdrop-blur-md text-white p-3 rounded-full transition-colors z-10"
                title="Thu nhỏ thành cửa sổ nổi (Picture-in-Picture)"
              >
                <PictureInPicture size={20} />
              </button>
            )}
          </>
        )}
      </div>

      {/* Control Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onToggle}
        className={`mt-8 px-8 py-4 rounded-full flex items-center gap-3 text-lg font-bold shadow-xl transition-all ${
          isActive
            ? 'bg-slate-800 hover:bg-slate-900 text-white shadow-slate-900/20'
            : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-600/30'
        }`}
      >
        {isActive ? (
          <>
            <StopCircle size={24} className="text-red-400" />
            Dừng quét
          </>
        ) : (
          <>
            <Scan size={24} />
            Bắt đầu quét
          </>
        )}
      </motion.button>
    </div>
  );
}
