import React from 'react';
import { Star, ShieldCheck, Banknote, Truck, Award, CheckCircle2 } from 'lucide-react';
import { PRODUCT_DATA } from '../data/product';
import { useOrder } from '../context/OrderContext';

const iconMap: Record<string, React.ReactNode> = {
  Banknote: <Banknote className="w-7 h-7 text-cyan-400" />,
  Truck: <Truck className="w-7 h-7 text-cyan-400" />,
  ShieldCheck: <ShieldCheck className="w-7 h-7 text-cyan-400" />,
  Award: <Award className="w-7 h-7 text-cyan-400" />,
};

export const TrustAndSocialProof: React.FC = () => {
  const { openModal } = useOrder();

  return (
    <section id="reviews" className="py-20 md:py-28 relative bg-slate-950/80 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="mb-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {PRODUCT_DATA.trustBadges.map((badge) => (
            <div
              key={badge.id}
              className="p-6 rounded-2xl glass-panel border border-slate-800/80 hover:border-cyan-500/40 transition-colors flex flex-col items-start gap-4"
            >
              <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                {iconMap[badge.icon]}
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-bold text-white">{badge.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{badge.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-bold uppercase tracking-wider">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>Verified Customer Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            Loved by 2,400+ <span className="glow-cyan-text">Pakistani Customers</span>
          </h2>
          
          <div className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl bg-slate-900 border border-slate-800">
            <div className="text-3xl font-black text-white">{PRODUCT_DATA.rating}</div>
            <div className="flex flex-col text-left">
              <div className="flex text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-xs text-slate-400 font-medium">Based on 2,450 verified buyer ratings</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PRODUCT_DATA.reviews.map((rev) => (
            <div
              key={rev.id}
              className="glass-card p-6 sm:p-7 rounded-2xl border border-slate-800 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex text-amber-400">
                    {[...Array(rev.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400" />
                    ))}
                  </div>
                  <span className="text-[11px] font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 rounded-full flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" />
                    Verified COD Buyer
                  </span>
                </div>

                <h3 className="text-base font-bold text-white">"{rev.title}"</h3>
                <p className="text-sm text-slate-300 leading-relaxed">"{rev.comment}"</p>
              </div>

              <div className="pt-4 border-t border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={rev.avatar}
                    alt={rev.author}
                    className="w-10 h-10 rounded-full object-cover border border-slate-700"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white">{rev.author}</h4>
                    <p className="text-[11px] text-slate-400">{rev.location}</p>
                  </div>
                </div>
                <span className="text-[11px] text-slate-500 font-mono">{rev.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 p-8 rounded-3xl glass-panel border border-cyan-500/30 text-center space-y-4 max-w-4xl mx-auto">
          <h3 className="text-2xl font-black text-white">Ready to Upgrade Your Audio Experience?</h3>
          <p className="text-slate-300 text-sm max-w-xl mx-auto">
            Try Earbuds Pro 2 today with 0 risk. Pay cash when the delivery agent delivers your package to your doorstep.
          </p>
          <button
            onClick={openModal}
            className="glow-button px-8 py-3.5 rounded-xl text-white font-extrabold text-sm inline-flex items-center gap-2"
          >
            <Banknote className="w-4 h-4" />
            <span>Order Now — Cash on Delivery (Rs. 1,999)</span>
          </button>
        </div>

      </div>
    </section>
  );
};
