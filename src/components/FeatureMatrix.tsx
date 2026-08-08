import React, { useState } from 'react';
import {
  VolumeX,
  Radio,
  Gamepad2,
  BatteryCharging,
  Zap,
  Droplets,
  Sliders,
  Check,
  Sparkles,
  Headphones,
  SlidersHorizontal
} from 'lucide-react';
import { PRODUCT_DATA } from '../data/product';

const iconMap: Record<string, React.ReactNode> = {
  VolumeX: <VolumeX className="w-6 h-6 text-cyan-400" />,
  Radio: <Radio className="w-6 h-6 text-cyan-400" />,
  Gamepad2: <Gamepad2 className="w-6 h-6 text-cyan-400" />,
  BatteryCharging: <BatteryCharging className="w-6 h-6 text-cyan-400" />,
  Zap: <Zap className="w-6 h-6 text-cyan-400" />,
  Droplets: <Droplets className="w-6 h-6 text-cyan-400" />,
};

export const FeatureMatrix: React.FC = () => {
  const [activeSoundMode, setActiveSoundMode] = useState<'anc' | 'transparency' | 'normal'>('anc');

  return (
    <section id="features" className="py-20 md:py-28 relative bg-slate-950/60 border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Architected for Perfection</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Next-Gen Audio Features Built for <span className="glow-cyan-text">Pure Clarity</span>
          </h2>
          <p className="text-slate-400 text-base sm:text-lg">
            From active acoustic isolation to ultra-responsive touch feedback, every millimeter of Earbuds Pro 2 is engineered for uncompromised sound.
          </p>
        </div>

        <div className="mb-16 p-6 sm:p-8 rounded-3xl glass-panel border border-cyan-500/30 relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-cyan-400">
                <SlidersHorizontal className="w-4 h-4" />
                <span>Interactive Acoustic Demo</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Experience Acoustic Isolation in Real-Time
              </h3>
              <p className="text-slate-300 text-sm sm:text-base">
                Toggle between ANC Active mode and Ambient Transparency to hear how our proprietary dual-microphones reshape ambient soundwaves.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => setActiveSoundMode('anc')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                    activeSoundMode === 'anc'
                      ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/30 font-extrabold scale-105'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <VolumeX className="w-4 h-4" />
                  <span>Adaptive ANC Active</span>
                </button>

                <button
                  onClick={() => setActiveSoundMode('transparency')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                    activeSoundMode === 'transparency'
                      ? 'bg-blue-500 text-white shadow-lg shadow-blue-500/30 font-extrabold scale-105'
                      : 'bg-slate-900 border border-slate-800 text-slate-300 hover:text-white'
                  }`}
                >
                  <Radio className="w-4 h-4" />
                  <span>Transparency Mode</span>
                </button>

                <button
                  onClick={() => setActiveSoundMode('normal')}
                  className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                    activeSoundMode === 'normal'
                      ? 'bg-slate-700 text-white font-extrabold'
                      : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <Sliders className="w-4 h-4" />
                  <span>Off (Pass-Through)</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-950/80 border border-slate-800 relative">
              <div className="flex items-center justify-between mb-4 text-xs font-semibold text-slate-400">
                <span className="flex items-center gap-2 text-white">
                  <Headphones className="w-4 h-4 text-cyan-400" />
                  Simulation Status:
                </span>
                <span className="text-cyan-400 uppercase font-mono font-bold">
                  {activeSoundMode === 'anc' && '100% Ambient Noise Filtered'}
                  {activeSoundMode === 'transparency' && 'AI Speech Enhancement Active'}
                  {activeSoundMode === 'normal' && 'Standard Passive Isolation'}
                </span>
              </div>

              <div className="h-32 flex items-center justify-center gap-1.5 px-4 rounded-xl bg-slate-900/60 border border-slate-800/80">
                {[...Array(24)].map((_, i) => {
                  let heightClass = 'h-4';
                  let colorClass = 'bg-slate-700';

                  if (activeSoundMode === 'anc') {
                    heightClass = i % 4 === 0 ? 'h-3' : 'h-1.5';
                    colorClass = 'bg-cyan-500/40';
                  } else if (activeSoundMode === 'transparency') {
                    heightClass = i % 2 === 0 ? 'h-16' : 'h-8';
                    colorClass = 'bg-blue-400 animate-pulse';
                  } else {
                    heightClass = i % 3 === 0 ? 'h-12' : 'h-6';
                    colorClass = 'bg-slate-500';
                  }

                  return (
                    <div
                      key={i}
                      className={`w-1.5 rounded-full transition-all duration-500 ${heightClass} ${colorClass}`}
                    />
                  );
                })}
              </div>

              <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                <span>External Traffic & Noise</span>
                <span className="text-white font-mono font-bold">
                  {activeSoundMode === 'anc' ? 'Noise Isolation Active' : 'Original Ambient Level'}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCT_DATA.features.map((feature) => (
            <div
              key={feature.id}
              className="glass-card p-6 rounded-2xl border border-slate-800 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {iconMap[feature.icon] || <Sparkles className="w-6 h-6 text-cyan-400" />}
                  </div>
                  <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md bg-slate-900 text-cyan-400 border border-slate-800">
                    {feature.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>

                <p className="text-slate-400 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>

              <div className="pt-4 mt-4 border-t border-slate-800/60 flex items-center gap-2 text-xs font-semibold text-slate-300">
                <Check className="w-4 h-4 text-cyan-400" />
                <span>Verified Gen-2 Hardware</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
