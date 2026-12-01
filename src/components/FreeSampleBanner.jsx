import React from 'react';
import { Gift, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function FreeSampleBanner() {
  const { totalAmount, isEligibleForFreeSample, setIsCartOpen } = useCart();
  const remaining = Math.max(0, 499 - totalAmount);

  return (
    <div className="max-w-6xl mx-auto px-4 mt-6">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-900/60 via-brand-card to-amber-950/70 border-2 border-brand-gold/50 p-4 sm:p-5 shadow-gold-glow">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5 text-center sm:text-left">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-gold to-amber-700 flex items-center justify-center shrink-0 shadow-lg animate-pulse">
              <Gift className="w-6 h-6 text-brand-dark" />
            </div>
            <div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <span className="font-playfair text-lg sm:text-xl font-bold text-brand-goldLight">
                  Taste Before You Order More!
                </span>
                <span className="bg-brand-gold text-brand-dark font-black text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
                  Special Offer
                </span>
              </div>
              <p className="text-xs sm:text-sm text-brand-cream/80 mt-0.5">
                {isEligibleForFreeSample ? (
                  <span className="text-emerald-400 font-semibold">
                    🎉 You unlocked a Free 50g Tasting Sample! Pick yours inside the cart.
                  </span>
                ) : (
                  <span>
                    Add <strong className="text-brand-goldLight">₹{remaining}</strong> more to get a{' '}
                    <strong className="text-brand-goldLight">Free 50g Tasting Sample</strong> of Podi, Laddu, or Snacks with your order!
                  </span>
                )}
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsCartOpen(true)}
            className="shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-xl bg-brand-gold/20 hover:bg-brand-gold/30 border border-brand-gold text-brand-goldLight text-xs sm:text-sm font-bold transition"
          >
            <span>{isEligibleForFreeSample ? "Choose Sample" : "View Samples"}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
