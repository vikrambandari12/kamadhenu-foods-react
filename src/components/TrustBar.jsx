import React from 'react';
import { Star, ShieldCheck, HeartHandshake, Sparkles, Truck } from 'lucide-react';

export default function TrustBar() {
  return (
    <div className="bg-gradient-to-r from-[#200b00] via-[#351400] to-[#200b00] border-y border-brand-gold/30 py-3.5 px-4 shadow-inner">
      <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-around gap-4 text-xs md:text-sm text-brand-cream/90">
        
        {/* Rating Block */}
        <div className="flex items-center gap-2 bg-brand-dark/50 px-3 py-1.5 rounded-lg border border-brand-gold/20">
          <div className="flex text-amber-400">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            ))}
          </div>
          <span className="font-bold text-brand-goldLight">4.9 / 5.0</span>
          <span className="text-brand-muted text-xs hidden sm:inline">
            (650+ Happy Families)
          </span>
        </div>

        {/* 100% Homemade */}
        <div className="flex items-center gap-2">
          <HeartHandshake className="w-4 h-4 text-brand-gold" />
          <span className="font-medium">100% Pure Homemade</span>
        </div>

        {/* No Preservatives */}
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          <span className="font-medium">Zero Artificial Preservatives</span>
        </div>

        {/* Made Fresh */}
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span className="font-medium">Freshly Made on Order</span>
        </div>

        {/* Pan-India Delivery */}
        <div className="flex items-center gap-2 hidden lg:flex">
          <Truck className="w-4 h-4 text-brand-goldLight" />
          <span className="font-medium">Carefully Sealed Packaging</span>
        </div>

      </div>
    </div>
  );
}
