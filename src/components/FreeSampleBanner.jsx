import React from 'react';
import { Gift, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FreeSampleBanner() {
  const { totalAmount, isEligibleForFreeSample, setIsCartOpen } = useCart();
  const remaining = Math.max(0, 500 - totalAmount);
  const progress = Math.min(100, (totalAmount / 500) * 100);

  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-4 mt-4 sm:mt-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-900/60 via-brand-card to-amber-950/70 border border-brand-gold/50 p-3.5 sm:p-5 shadow-gold-glow">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-brand-gold to-amber-700 flex items-center justify-center shrink-0 shadow-lg">
              <Gift className="w-5 h-5 sm:w-6 sm:h-6 text-brand-dark" />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="font-playfair text-sm sm:text-xl font-bold text-brand-goldLight">
                  Free 50g Taste Sample
                </span>
                <span className="bg-brand-gold text-brand-dark font-black text-[9px] sm:text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0">
                  Min. Order ₹500+
                </span>
              </div>
              <p className="text-[11px] sm:text-sm text-brand-cream/85 mt-0.5 leading-snug">
                {isEligibleForFreeSample ? (
                  <span className="text-emerald-400 font-semibold">
                    🎉 ₹500+ unlocked! Your Free 50g Taste Samples are revealed inside the cart.
                  </span>
                ) : (
                  <span>
                    Minimum order <strong className="text-brand-goldLight">₹500+</strong> (mix any 2–3 items!) — add{' '}
                    <strong className="text-brand-goldLight">₹{remaining}</strong> more to reveal & select your Free 50g Sample!
                  </span>
                )}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="shrink-0 flex items-center gap-1 px-3 py-2 min-h-[40px] rounded-xl bg-brand-gold/20 hover:bg-brand-gold/30 border border-brand-gold text-brand-goldLight text-xs font-bold whitespace-nowrap transition active:scale-95"
          >
            <span>{isEligibleForFreeSample ? 'Pick Sample' : 'View Cart'}</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Sleek slim progress bar */}
        <div className="mt-2.5 w-full h-1.5 rounded-full bg-brand-dark/70 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-brand-gold to-emerald-400 transition-all duration-500 rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
