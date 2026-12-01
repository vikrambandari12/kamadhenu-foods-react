import React from 'react';
import { Phone, MessageCircle, ShoppingBag } from 'lucide-react';
import { DISPLAY_PHONE, PHONE_NUMBER } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { totalItemsCount, totalAmount, setIsCartOpen } = useCart();

  return (
    <header className="relative bg-gradient-to-b from-[#401600] via-[#2d1200] to-[#1c0a00] border-b-2 border-brand-gold shadow-xl">
      {/* Sacred Top Ribbon */}
      <div className="bg-[#1b0800]/80 py-1.5 px-4 text-center border-b border-brand-gold/30">
        <span className="text-brand-goldLight tracking-[0.4em] text-sm md:text-base font-serif opacity-90 select-none">
          ॐ &nbsp; ❈ &nbsp; 卐
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-6 md:py-8 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Brand Center / Left */}
        <div className="flex flex-col sm:flex-row items-center text-center sm:text-left gap-4">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-brand-gold to-brand-goldLight rounded-full blur opacity-40 group-hover:opacity-75 transition duration-500"></div>
            <img
              src="/kamadhenu_snacks/kamadenu-bg-less.png"
              alt="Kamadhenu Foods Logo"
              className="relative w-24 h-24 md:w-28 md:h-28 object-contain drop-shadow-[0_4px_12px_rgba(212,130,10,0.5)] transform transition duration-300 group-hover:scale-105"
            />
          </div>

          <div>
            <h1 className="font-playfair text-3xl sm:text-4xl md:text-5xl font-bold text-brand-goldLight tracking-wide">
              <span className="text-brand-gold text-4xl sm:text-5xl md:text-6xl inline-block -mr-1">K</span>amadhenu Foods
            </h1>
            <p className="text-brand-cream text-sm sm:text-base italic tracking-wide mt-1 opacity-90">
              "Pure Homemade Sweets, Snacks & Pickles"
            </p>
            <div className="flex items-center justify-center sm:justify-start gap-2 mt-2">
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-brand-gold/20 text-brand-goldLight border border-brand-gold/40">
                ✨ Traditional Andhra Recipes
              </span>
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-950/50 text-emerald-400 border border-emerald-500/30">
                🌱 Pure Cold-Pressed Oil & Desi Ghee
              </span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:+${PHONE_NUMBER}`}
            className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-brand-card hover:bg-brand-cardHover border border-brand-gold/40 text-brand-cream text-xs sm:text-sm font-semibold transition shadow-md"
            title="Call Us Directly"
          >
            <Phone className="w-4 h-4 text-brand-gold" />
            <span className="hidden sm:inline">Call:</span>
            <span>{DISPLAY_PHONE}</span>
          </a>

          <button
            onClick={() => setIsCartOpen(true)}
            className="relative flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-gold to-amber-600 hover:from-amber-600 hover:to-brand-gold text-brand-dark font-bold text-sm shadow-gold-glow transition active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            {totalItemsCount > 0 && (
              <span className="bg-brand-dark text-brand-goldLight text-xs px-2 py-0.5 rounded-full font-black">
                {totalItemsCount} • ₹{totalAmount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
