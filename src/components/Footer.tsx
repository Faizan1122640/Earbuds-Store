import React from 'react';
import { Headphones, ShieldCheck, Banknote, Truck, ArrowUp } from 'lucide-react';
import { useOrder } from '../context/OrderContext';

export const Footer: React.FC = () => {
  const { openModal } = useOrder();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-white shadow-lg">
                <Headphones className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Earbuds Pro <span className="text-cyan-400">2</span>
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              Official store for Earbuds Pro 2 (Second Generation). Delivering high-fidelity active noise-cancelling acoustics with nationwide Cash on Delivery and 7-day inspection warranty.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                onClick={openModal}
                className="glow-button px-5 py-2.5 rounded-xl text-white text-xs font-bold flex items-center gap-2"
              >
                <Banknote className="w-4 h-4" />
                <span>Order via Cash on Delivery</span>
              </button>
            </div>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs uppercase font-bold text-white tracking-wider">Quick Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#features" className="hover:text-cyan-400 transition-colors">Acoustic Features</a></li>
              <li><a href="#specs" className="hover:text-cyan-400 transition-colors">Specifications Sheet</a></li>
              <li><a href="#reviews" className="hover:text-cyan-400 transition-colors">Customer Reviews (2,450)</a></li>
              <li><a href="#faq" className="hover:text-cyan-400 transition-colors">Cash on Delivery FAQ</a></li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs uppercase font-bold text-white tracking-wider">Store Guarantees</h4>
            <div className="space-y-2 text-xs">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
                <Banknote className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>100% Cash on Delivery — No Risk</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
                <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Free Express Shipping (2-3 Days)</span>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>7-Day Inspection & Replacement</span>
              </div>
            </div>
          </div>

        </div>

        <div className="pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Earbuds Pro 2 Audio Inc. All rights reserved.</p>

          <button
            onClick={scrollToTop}
            className="px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-cyan-400 transition-colors flex items-center gap-1.5"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
};
