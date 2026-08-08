import React, { useState } from 'react';
import { Cpu, CheckCircle2, Zap } from 'lucide-react';
import { PRODUCT_DATA } from '../data/product';

export const SpecsGrid: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <section id="specs" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-bold uppercase tracking-wider">
            <Cpu className="w-3.5 h-3.5" />
            <span>Technical Engineering</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Full Specification <span className="glow-cyan-text">Matrix</span>
          </h2>
          <p className="text-slate-400 text-base">
            Detailed hardware capabilities across acoustic drivers, chipsets, battery power, and water protection ratings.
          </p>
        </div>

        <div className="flex justify-center mb-10 overflow-x-auto pb-2 scrollbar-none">
          <div className="inline-flex p-1.5 rounded-2xl bg-slate-900 border border-slate-800 gap-2">
            {PRODUCT_DATA.specCategories.map((cat, idx) => (
              <button
                key={cat.category}
                onClick={() => setActiveTab(idx)}
                className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all ${
                  activeTab === idx
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/20'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                {cat.category}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {PRODUCT_DATA.specCategories[activeTab].specs.map((spec, i) => (
            <div
              key={i}
              className="glass-panel p-6 rounded-2xl border border-slate-800 flex items-start justify-between gap-4 hover:border-cyan-500/40 transition-colors"
            >
              <div className="space-y-1">
                <span className="text-xs uppercase font-bold tracking-wider text-slate-400">
                  {spec.label}
                </span>
                <p className="text-lg font-extrabold text-white">
                  {spec.value}
                </p>
                {spec.subtext && (
                  <p className="text-xs text-slate-400">
                    {spec.subtext}
                  </p>
                )}
              </div>
              <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 max-w-5xl mx-auto p-6 rounded-2xl glass-card border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <h4 className="text-base font-bold text-white">Need custom driver specs or compatibility questions?</h4>
              <p className="text-xs text-slate-400">Our customer support team is available 24/7 via live WhatsApp support.</p>
            </div>
          </div>
          <a
            href="#faq"
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs font-bold text-slate-200 hover:text-white hover:border-cyan-400 transition-colors shrink-0"
          >
            Read FAQs
          </a>
        </div>

      </div>
    </section>
  );
};
