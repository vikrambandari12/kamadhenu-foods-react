import React from 'react';
import { Star, ShieldCheck, HeartHandshake, Sparkles, Truck } from 'lucide-react';

export default function TrustBar() {
  return (
    <div className="w-full bg-gradient-to-r from-[#200b00] via-[#351400] to-[#200b00] border-b border-brand-gold/30 py-2.5 sm:py-3 px-3 sm:px-4 shadow-inner">
      <div className="max-w-6xl mx-auto grid grid-cols-2 lg:flex lg:flex-wrap items-center justify-between gap-2 sm:gap-4 text-[11px] sm:text-xs md:text-sm text-brand-cream/90">
        {/* Rating Block */}
        <div className="col-span-2 lg:col-span-1 flex items-center justify-center lg:justify-start gap-2 bg-brand-dark/55 px-3 py-1.5 rounded-xl border border-brand-gold/25">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="font-bold text-brand-goldLight">4.9 / 5.0</span>
          <span className="text-brand-muted text-[11px] sm:text-xs">
            (650+ Happy Families)
          </span>
        </div>

        {/* 100% Homemade */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-brand-dark/30 lg:bg-transparent px-2.5 py-1.5 lg:p-0 rounded-lg">
          <HeartHandshake className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-gold shrink-0" />
          <span className="font-medium truncate">100% Homemade</span>
        </div>

        {/* No Preservatives */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-brand-dark/30 lg:bg-transparent px-2.5 py-1.5 lg:p-0 rounded-lg">
          <ShieldCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
          <span className="font-medium truncate">Zero Preservatives</span>
        </div>

        {/* Made Fresh */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-brand-dark/30 lg:bg-transparent px-2.5 py-1.5 lg:p-0 rounded-lg">
          <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
          <span className="font-medium truncate">Fresh on Order</span>
        </div>

        {/* Safe Packaging */}
        <div className="flex items-center gap-1.5 sm:gap-2 bg-brand-dark/30 lg:bg-transparent px-2.5 py-1.5 lg:p-0 rounded-lg">
          <Truck className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-goldLight shrink-0" />
          <span className="font-medium truncate">Safe Packaging</span>
        </div>
      </div>
    </div>
  );
}
