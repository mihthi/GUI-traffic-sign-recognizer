import { ShieldAlert, History, Minimize2, AlertOctagon } from 'lucide-react';

interface TopBarProps {
  onOpenHistory: () => void;
  onOpenReport: () => void;
  onMinimize?: () => void;
  unreadCount?: number;
}

export default function TopBar({ onOpenHistory, onOpenReport, onMinimize, unreadCount = 0 }: TopBarProps) {
  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white/80 backdrop-blur-md border-b border-gray-100 sticky top-0 z-40">
      <div className="flex items-center gap-2">
        <div className="bg-indigo-600 p-2 rounded-xl shadow-sm">
          <ShieldAlert size={20} className="text-white" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 tracking-tight">SignSight</h1>
      </div>
      
      <div className="flex items-center gap-1 sm:gap-2">
        <button 
          onClick={onOpenReport}
          className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          title="Báo lỗi"
        >
          <AlertOctagon size={22} />
        </button>
        {onMinimize && (
          <button 
            onClick={onMinimize}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
            title="Thu nhỏ ứng dụng"
          >
            <Minimize2 size={22} />
          </button>
        )}
        <button 
          onClick={onOpenHistory}
          className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
        >
          <History size={22} />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />
          )}
        </button>
      </div>
    </div>
  );
}

