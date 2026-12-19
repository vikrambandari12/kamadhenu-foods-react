import React from 'react';
import { MessageCircle, ArrowRight, Sparkles, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PHONE_NUMBER } from '../data/menuData';

export default function FloatingCartButton() {
  const {
    totalItemsCount,
    totalAmount,
    isCartOpen,
    setIsCartOpen,
    isChatOpen,
    setIsChatOpen,
  } = useCart();

  // Hide bottom dock while Cart sheet or AI Chat sheet is open
  if (isCartOpen || isChatOpen) return null;

  return (
    <aside
      aria-label="Mobile quick actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#1a0800]/95 backdrop-blur-xl border-t border-brand-gold/35 px-3 pt-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] shadow-[0_-8px_28px_rgba(0,0,0,0.65)]"
    >
      <div className="flex items-center gap-2 max-w-lg mx-auto">
        {totalItemsCount === 0 ? (
          <a
            href={`https://wa.me/${PHONE_NUMBER}?text=Hi%20%F0%9F%91%8B,%20I%20would%20like%20to%20inquire%20about%20Kamadhenu%20Foods%20menu%20and%20place%20an%20order.`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 min-w-0 min-h-[46px] flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-[#25d366] text-black font-extrabold text-xs shadow-md active:scale-[0.98] transition"
          >
            <MessageCircle className="w-4 h-4 fill-black shrink-0" />
            <span className="truncate">Order on WhatsApp</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="flex-1 min-w-0 min-h-[46px] flex items-center justify-between gap-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-brand-gold via-amber-500 to-brand-gold text-brand-dark font-black text-xs shadow-gold-glow active:scale-[0.98] transition"
          >
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-7 h-7 rounded-full bg-brand-dark flex items-center justify-center text-brand-goldLight text-xs font-black shrink-0">
                {totalItemsCount}
              </div>
              <div className="text-left leading-tight min-w-0">
                <div className="text-[10px] uppercase tracking-wider text-black/75">
                  Cart Total
                </div>
                <div className="text-sm font-black truncate">₹{totalAmount}</div>
              </div>
            </div>

            <div className="flex items-center gap-1 bg-brand-dark text-brand-goldLight px-2.5 py-1.5 rounded-xl text-[11px] font-bold shrink-0">
              <ShoppingBag className="w-3 h-3" />
              <span>View Cart</span>
              <ArrowRight className="w-3 h-3" />
            </div>
          </button>
        )}

        <button
          type="button"
          onClick={() => setIsChatOpen(true)}
          aria-label="Open Kamadhenu AI Assistant"
          className="shrink-0 min-h-[46px] flex items-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-brand-card border border-brand-gold/70 text-brand-goldLight font-bold text-xs shadow-gold-glow active:scale-95 transition"
        >
          <Sparkles className="w-4 h-4 text-brand-gold shrink-0" />
          <span>Ask AI</span>
        </button>
      </div>
    </aside>
  );
}
