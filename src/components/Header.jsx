import React from 'react';
import { Phone, ShoppingBag, Sparkles } from 'lucide-react';
import { DISPLAY_PHONE, PHONE_NUMBER } from '../data/menuData';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { totalItemsCount, totalAmount, setIsCartOpen, setIsChatOpen } = useCart();

  return (
    <>
      {/* Sticky Native-App Top Bar */}
      <nav
        aria-label="Primary navigation"
        className="sticky top-0 z-40 w-full bg-[#1a0800]/95 backdrop-blur-xl border-b border-brand-gold/30 shadow-lg"
      >
        <div className="max-w-6xl mx-auto px-3 sm:px-4 h-14 sm:h-16 flex items-center justify-between gap-2">
          {/* Compact Brand */}
          <a
            href="#top"
            className="flex items-center gap-2 min-w-0 shrink"
          >
            <img
              src="/kamadhenu_snacks/kamadenu-bg-less.png"
              alt="Kamadhenu Foods"
              className="w-8 h-8 sm:w-10 sm:h-10 object-contain shrink-0"
            />
            <div className="min-w-0 leading-tight">
              <span className="block font-playfair text-sm sm:text-lg font-bold text-brand-goldLight truncate">
                <span className="sm:hidden">Kamadhenu</span>
                <span className="hidden sm:inline">Kamadhenu Foods</span>
              </span>
              <span className="hidden sm:block text-[10px] text-brand-muted truncate">
                Pure Homemade • 4.9 ★ (650+ Families)
              </span>
            </div>
          </a>

          {/* Compact Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsChatOpen(true)}
              className="flex items-center gap-1.5 px-2.5 sm:px-3.5 min-h-[40px] rounded-xl bg-brand-card/90 hover:bg-brand-cardHover border border-brand-gold/50 text-brand-goldLight text-xs font-bold whitespace-nowrap transition active:scale-95 shadow-gold-glow"
              aria-label="Ask Kamadhenu AI"
            >
              <Sparkles className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span className="sm:hidden">AI</span>
              <span className="hidden sm:inline">Ask AI</span>
            </button>

            <a
              href={`tel:+${PHONE_NUMBER}`}
              className="flex items-center justify-center gap-1.5 px-2.5 sm:px-3.5 min-h-[40px] min-w-[40px] rounded-xl bg-brand-card/80 hover:bg-brand-cardHover border border-brand-gold/35 text-brand-cream text-xs font-semibold whitespace-nowrap transition active:scale-95"
              title={`Call ${DISPLAY_PHONE}`}
              aria-label={`Call ${DISPLAY_PHONE}`}
            >
              <Phone className="w-3.5 h-3.5 text-brand-gold shrink-0" />
              <span className="hidden md:inline">{DISPLAY_PHONE}</span>
            </a>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-1.5 px-3 sm:px-4 min-h-[40px] rounded-xl bg-gradient-to-r from-brand-gold to-amber-600 hover:from-amber-500 hover:to-brand-gold text-brand-dark font-extrabold text-xs sm:text-sm whitespace-nowrap shadow-gold-glow transition active:scale-95"
              aria-label="Open Cart"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span className="hidden sm:inline">Cart</span>
              {totalItemsCount > 0 && (
                <span className="bg-brand-dark text-brand-goldLight text-[11px] px-1.5 py-0.5 rounded-full font-black">
                  {totalItemsCount} • ₹{totalAmount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Brand Banner */}
      <header
        id="top"
        className="w-full relative overflow-hidden bg-gradient-to-b from-[#401600] via-[#2d1200] to-[#1c0a00] border-b-2 border-brand-gold/80"
      >
        {/* Sacred Top Ribbon */}
        <div className="bg-[#1b0800]/70 py-1 px-4 text-center border-b border-brand-gold/25">
          <span className="text-brand-goldLight tracking-[0.3em] text-xs sm:text-sm font-serif opacity-90 select-none">
            ॐ &nbsp; ❈ &nbsp; 卐
          </span>
        </div>

        <div className="max-w-6xl mx-auto px-3 sm:px-4 py-4 sm:py-7 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-3 sm:gap-6">
          <div className="flex flex-row items-center text-left gap-3 sm:gap-5 w-full sm:w-auto justify-center sm:justify-start">
            <div className="relative shrink-0">
              <div className="absolute inset-0 bg-brand-gold/30 rounded-full blur-md"></div>
              <img
                src="/kamadhenu_snacks/kamadenu-bg-less.png"
                alt="Kamadhenu Foods Logo"
                className="relative w-16 h-16 sm:w-24 sm:h-24 object-contain drop-shadow-[0_4px_12px_rgba(212,130,10,0.5)]"
              />
            </div>

            <div className="min-w-0">
              <h1 className="font-playfair text-2xl sm:text-4xl font-bold text-brand-goldLight tracking-wide leading-tight">
                <span className="text-brand-gold text-3xl sm:text-5xl inline-block -mr-0.5">K</span>amadhenu Foods
              </h1>
              <p className="text-brand-cream text-xs sm:text-base italic tracking-wide mt-0.5 opacity-90">
                "Pure Homemade Sweets, Snacks & Pickles"
              </p>
              <div className="flex flex-wrap items-center gap-1.5 mt-2">
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-brand-gold/20 text-brand-goldLight border border-brand-gold/40">
                  ✨ Traditional Andhra Recipes
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold bg-emerald-950/60 text-emerald-300 border border-emerald-500/30">
                  🌱 Cold-Pressed Oil & Desi Ghee
                </span>
              </div>
            </div>
          </div>

          <div className="hidden sm:flex flex-col items-end text-right shrink-0">
            <span className="text-[11px] uppercase tracking-wider text-brand-muted font-bold">
              Direct Kitchen Line
            </span>
            <a
              href={`tel:+${PHONE_NUMBER}`}
              className="text-base font-extrabold text-brand-goldLight hover:text-white transition mt-0.5"
            >
              {DISPLAY_PHONE}
            </a>
            <span className="text-[11px] text-emerald-400 mt-0.5">
              Freshly prepared on every order
            </span>
          </div>
        </div>
      </header>
    </>
  );
}
