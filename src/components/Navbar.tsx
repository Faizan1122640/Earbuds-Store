import React, { useState, useEffect } from 'react';
import { Headphones, ShoppingBag, ShieldCheck, Flame } from 'lucide-react';
import { useOrder } from '../context/OrderContext';
import { PRODUCT_DATA } from '../data/product';

export const Navbar: React.FC = () => {
  const { openModal } = useOrder();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-slate-950/85 backdrop-blur-xl border-b border-slate-800/80 py-3 shadow-2xl' : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform">
              <Headphones className="w-5 h-5 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-bold tracking-tight text-white flex items-center gap-1.5">
                Earbuds Pro <span className="text-cyan-400 font-extrabold">2</span>
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-medium">Gen 2 Edition</span>
            </div>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
            <a href="#features" className="hover:text-cyan-400 transition-colors">Features</a>
            <a href="#specs" className="hover:text-cyan-400 transition-colors">Specs Matrix</a>
            <a href="#reviews" className="hover:text-cyan-400 transition-colors">Reviews</a>
            <a href="#faq" className="hover:text-cyan-400 transition-colors">FAQ</a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-semibold">
              <Flame className="w-3.5 h-3.5 animate-bounce" />
              <span>Only {PRODUCT_DATA.stockLeft} units left</span>
            </div>

            <div className="hidden sm:flex items-center gap-1 text-slate-400 text-xs px-2.5 py-1 rounded-lg bg-slate-900/60 border border-slate-800">
              <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
              <span>COD Available</span>
            </div>

            <button
              onClick={openModal}
              className="glow-button px-4 sm:px-5 py-2.5 rounded-xl text-white text-xs sm:text-sm font-bold flex items-center gap-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Order COD</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
