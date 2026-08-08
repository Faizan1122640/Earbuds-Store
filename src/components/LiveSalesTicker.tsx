import React, { useState, useEffect } from 'react';
import { ShoppingBag, CheckCircle2, X } from 'lucide-react';

const RECENT_PURCHASES_PAKISTAN = [
  { name: 'Muhammad Ali', city: 'Lahore', time: '2 minutes ago', color: 'Matte Black' },
  { name: 'Usman Farooq', city: 'Karachi', time: '5 minutes ago', color: 'Pearl White' },
  { name: 'Zainab Fatima', city: 'Islamabad', time: '9 minutes ago', color: 'Matte Black' },
  { name: 'Hamza Khan', city: 'Peshawar', time: '12 minutes ago', color: 'Pearl White' },
  { name: 'Bilal Chaudhry', city: 'Faisalabad', time: '15 minutes ago', color: 'Matte Black' },
  { name: 'Shahzaib Ahmed', city: 'Rawalpindi', time: '18 minutes ago', color: 'Pearl White' },
];

export const LiveSalesTicker: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const initialTimer = setTimeout(() => {
      setVisible(true);
    }, 4000);

    const interval = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % RECENT_PURCHASES_PAKISTAN.length);
        setVisible(true);
      }, 1000);
    }, 12000);

    return () => {
      clearTimeout(initialTimer);
      clearInterval(interval);
    };
  }, []);

  if (!visible) return null;

  const currentItem = RECENT_PURCHASES_PAKISTAN[currentIndex];

  return (
    <div className="fixed bottom-5 left-5 z-30 max-w-xs sm:max-w-sm p-4 rounded-2xl glass-panel border border-cyan-500/30 shadow-2xl transition-all duration-500 animate-float">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
            <ShoppingBag className="w-4 h-4" />
          </div>
          <div className="text-xs">
            <div className="flex items-center gap-1 font-bold text-white">
              <span>{currentItem.name}</span>
              <span className="text-[10px] text-slate-400 font-normal">({currentItem.city}, PK)</span>
            </div>
            <p className="text-slate-300 text-[11px] font-medium">
              Just ordered <span className="text-cyan-400 font-semibold">{currentItem.color}</span> via Cash on Delivery
            </p>
            <span className="text-[9px] text-emerald-400 font-mono flex items-center gap-0.5 mt-0.5">
              <CheckCircle2 className="w-2.5 h-2.5" /> Verified COD Order • {currentItem.time}
            </span>
          </div>
        </div>

        <button
          onClick={() => setVisible(false)}
          className="text-slate-500 hover:text-slate-300 transition-colors"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
