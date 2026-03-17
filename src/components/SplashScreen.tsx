import { motion } from 'motion/react';
import { ShieldAlert, AlertTriangle, StopCircle, Navigation, Info, AlertCircle } from 'lucide-react';

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  // Background icons scattered
  const bgIcons = [
    { Icon: ShieldAlert, top: '10%', left: '15%', color: 'text-red-500', size: 48 },
    { Icon: AlertTriangle, top: '25%', left: '75%', color: 'text-yellow-500', size: 64 },
    { Icon: StopCircle, top: '60%', left: '10%', color: 'text-red-600', size: 56 },
    { Icon: Navigation, top: '75%', left: '80%', color: 'text-blue-500', size: 72 },
    { Icon: Info, top: '40%', left: '85%', color: 'text-blue-400', size: 40 },
    { Icon: AlertCircle, top: '80%', left: '30%', color: 'text-yellow-400', size: 50 },
    { Icon: ShieldAlert, top: '15%', left: '50%', color: 'text-green-500', size: 44 },
  ];

  return (
    <div className="relative w-full h-screen bg-white overflow-hidden flex items-center justify-center">
      {/* Background scattered signs */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        {bgIcons.map((item, index) => (
          <motion.div
            key={index}
            className={`absolute ${item.color}`}
            style={{ top: item.top, left: item.left }}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: index * 0.1 }}
          >
            <item.Icon size={item.size} />
          </motion.div>
        ))}
      </div>

      {/* Center Card */}
      <motion.div
        className="relative z-10 bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-gray-100 flex flex-col items-center text-center max-w-sm w-[90%]"
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="bg-indigo-600 p-4 rounded-2xl mb-6 shadow-lg shadow-indigo-200"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.3 }}
        >
          <ShieldAlert size={48} className="text-white" />
        </motion.div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2 tracking-tight">SignSight</h1>
        <p className="text-gray-500 font-medium">Nhận diện biển báo thông minh</p>
        
        <motion.div 
          className="mt-8 w-12 h-1 bg-indigo-600 rounded-full"
          initial={{ width: 0 }}
          animate={{ width: 48 }}
          transition={{ duration: 1, delay: 0.8 }}
        />
      </motion.div>
    </div>
  );
}
