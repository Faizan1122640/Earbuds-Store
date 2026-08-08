import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  BatteryCharging,
  CheckCircle2,
  Clock,
  Sparkles,
  ShoppingBag,
  Truck,
  Star,
  ChevronRight
} from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { PRODUCT_DATA } from '../data/product';

export const HeroSection: React.FC = () => {
  const { openModal, selectedColor, setSelectedColor } = useOrder();

  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: 59, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        }
        return { hours: 4, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const activeColorObj = PRODUCT_DATA.colors.find((c) => c.id === selectedColor) || PRODUCT_DATA.colors[0];
  const [activeImage, setActiveImage] = useState<string>(activeColorObj.image);

  useEffect(() => {
    setActiveImage(activeColorObj.image);
  }, [selectedColor]);

  return (
    <section className="relative pt-28 sm:pt-36 pb-20 md:pb-28 overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[350px] h-[350px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-bold uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {PRODUCT_DATA.badge}
              </span>

              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs text-slate-300">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400" />
                  ))}
                </div>
                <span className="font-bold text-white">{PRODUCT_DATA.rating}</span>
                <span className="text-slate-400">({PRODUCT_DATA.totalReviews} Pakistani Reviews)</span>
              </div>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]">
              {PRODUCT_DATA.name} <br className="hidden sm:inline" />
              <span className="glow-cyan-text">— Silence The World. Unleash The Sound.</span>
            </h1>

            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed">
              Experience high-fidelity dynamic acoustics, 10-hour total battery life, and low-latency gaming mode. Free Express Cash on Delivery across all cities of Pakistan.
            </p>

            <div className="p-5 sm:p-6 rounded-2xl glass-panel border border-slate-800/80 max-w-lg">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-cyan-400">
                  {PRODUCT_DATA.currency}{PRODUCT_DATA.discountedPrice.toLocaleString()}
                </span>
                <span className="text-lg sm:text-xl text-slate-500 line-through font-medium">
                  {PRODUCT_DATA.currency}{PRODUCT_DATA.regularPrice.toLocaleString()}
                </span>
                <span className="px-2.5 py-1 rounded-md bg-emerald-500/20 text-emerald-400 text-xs font-extrabold">
                  SAVE 60%
                </span>
              </div>
              <p className="text-xs text-cyan-400 font-medium flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                {PRODUCT_DATA.savingsText} + FREE Express Cash on Delivery (Pakistan)
              </p>

              <div className="mt-4 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                <span className="flex items-center gap-1.5 text-amber-400 font-semibold">
                  <Clock className="w-4 h-4 animate-spin-slow" />
                  Pakistan Flash Sale Ends In:
                </span>
                <div className="flex items-center gap-1.5 font-mono text-white font-bold text-sm">
                  <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800">
                    {String(timeLeft.hours).padStart(2, '0')}h
                  </span>
                  :
                  <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800">
                    {String(timeLeft.minutes).padStart(2, '0')}m
                  </span>
                  :
                  <span className="px-2 py-1 rounded bg-slate-900 border border-slate-800">
                    {String(timeLeft.seconds).padStart(2, '0')}s
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between max-w-lg">
                <label className="text-xs uppercase tracking-wider text-slate-400 font-semibold">
                  Select Color Variant: <span className="text-white font-bold">{activeColorObj.name}</span>
                </label>
                <span className="text-[11px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  In Stock in Pakistan
                </span>
              </div>

              <div className="flex items-center gap-4">
                {PRODUCT_DATA.colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => {
                      setSelectedColor(color.id);
                      setActiveImage(color.image);
                    }}
                    className={`relative px-4 py-2.5 rounded-xl border flex items-center gap-3 transition-all ${
                      selectedColor === color.id
                        ? 'bg-slate-900 border-cyan-400 text-white shadow-lg shadow-cyan-500/20 scale-105'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    <div
                      className="w-5 h-5 rounded-full border border-slate-600 shadow-inner"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span className="text-xs font-bold">{color.name}</span>
                    {selectedColor === color.id && (
                      <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 space-y-4">
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={openModal}
                  className="glow-button w-full sm:w-auto px-8 py-4 rounded-xl text-white font-extrabold text-base flex items-center justify-center gap-3 group"
                >
                  <ShoppingBag className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  <span>Order via Cash on Delivery (Rs. 1,999)</span>
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>

                <a
                  href="#features"
                  className="w-full sm:w-auto px-6 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 font-semibold text-base flex items-center justify-center transition-colors"
                >
                  Explore Features
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400 pt-2">
                <span className="flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-cyan-400" />
                  Free 2-3 Day Pakistan Delivery
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  Pay Cash at Doorstep
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                  7-Day Checking Warranty
                </span>
              </div>
            </div>

          </div>

          <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex flex-col items-center gap-4">
            
            <div className="relative w-full max-w-md aspect-square rounded-3xl p-3 glass-panel border border-slate-700/60 shadow-2xl flex items-center justify-center group overflow-hidden">
              <img
                src={activeImage}
                alt={PRODUCT_DATA.name}
                className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute -top-3 -left-3 sm:-left-5 px-3 py-2 rounded-2xl glass-panel border border-cyan-500/30 text-white text-xs font-bold shadow-xl flex items-center gap-2 animate-float">
                <div className="w-7 h-7 rounded-xl bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <BatteryCharging className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-[9px] text-slate-400 uppercase tracking-wider">Playtime</p>
                  <p className="font-extrabold text-cyan-400 text-xs">10 Hours Battery</p>
                </div>
              </div>

              <div className="absolute bottom-4 right-4 px-3.5 py-1.5 rounded-xl bg-cyan-500 text-slate-950 text-xs font-black shadow-lg flex items-center gap-1">
                <span>Rs. 1,999 PKR</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => setActiveImage(activeColorObj.image)}
                className={`w-16 h-16 rounded-xl border p-1 bg-slate-900 transition-all ${
                  activeImage === activeColorObj.image ? 'border-cyan-400 scale-105' : 'border-slate-800 opacity-60'
                }`}
              >
                <img src={activeColorObj.image} alt="Poster view" className="w-full h-full object-cover rounded-lg" />
              </button>

              <button
                onClick={() => setActiveImage(activeColorObj.secondaryImage)}
                className={`w-16 h-16 rounded-xl border p-1 bg-slate-900 transition-all ${
                  activeImage === activeColorObj.secondaryImage ? 'border-cyan-400 scale-105' : 'border-slate-800 opacity-60'
                }`}
              >
                <img src={activeColorObj.secondaryImage} alt="Real shot view" className="w-full h-full object-cover rounded-lg" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};
