import React from 'react';
import { ShoppingBag, MessageCircle, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PHONE_NUMBER } from '../data/menuData';

export default function FloatingCartButton() {
  const { totalItemsCount, totalAmount, setIsCartOpen } = useCart();

  if (totalItemsCount === 0) {
    return (
      <aside aria-label="Quick WhatsApp order" className="fixed bottom-4 left-4 z-40 md:hidden pb-[env(safe-area-inset-bottom)]">
        <a
          href={`https://wa.me/${PHONE_NUMBER}?text=Hi%20%F0%9F%91%8B,%20I%20would%20like%20to%20inquire%20about%20Kamadhenu%20Foods%20menu%20and%20place%20an%20order.`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-4 py-3 min-h-[46px] rounded-full bg-[#25d366] text-black font-extrabold text-xs shadow-xl active:scale-95 transition"
        >
          <MessageCircle className="w-5 h-5 fill-black" />
          <span>WhatsApp Order</span>
        </a>
      </aside>
    );
  }

  return (
    <aside aria-label="Cart summary" className="fixed bottom-3 inset-x-3 z-40 md:hidden pb-[env(safe-area-inset-bottom)]">
      <button
        onClick={() => setIsCartOpen(true)}
        className="w-full flex items-center justify-between px-5 py-3.5 rounded-2xl bg-gradient-to-r from-brand-gold via-amber-500 to-brand-gold text-brand-dark font-black text-sm shadow-[0_4px_25px_rgba(212,130,10,0.55)] border border-amber-300/40 active:scale-[0.98] transition"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-brand-dark flex items-center justify-center text-brand-goldLight text-xs font-black">
            {totalItemsCount}
          </div>
          <div className="text-left leading-tight">
            <div className="text-xs uppercase tracking-wider text-black/70">Cart Total</div>
            <div className="text-base font-black">₹{totalAmount}</div>
          </div>
        </div>

        <div className="flex items-center gap-1.5 bg-brand-dark text-brand-goldLight px-3.5 py-1.5 rounded-xl text-xs font-bold">
          <span>View Cart</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </div>
      </button>
    </aside>
  );
}
