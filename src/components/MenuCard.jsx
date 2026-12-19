import React, { useState } from 'react';
import { Star, Plus, Minus, Check, MessageCircle, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PHONE_NUMBER } from '../data/menuData';

export default function MenuCard({ item }) {
  const { cart, addToCart, updateQuantity } = useCart();
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(0);
  const [justAdded, setJustAdded] = useState(false);

  const selectedVariant = item.variants[selectedVariantIndex] || item.variants[0];
  const cartKey = `${item.id}-${selectedVariant.label}`;
  const cartItem = cart.find((i) => i.key === cartKey);

  const handleAddToCart = () => {
    if (!item.isAvailable) return;
    addToCart(item, selectedVariant, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  const handleDirectWhatsApp = (e) => {
    e.stopPropagation();
    const msg = `Hi 👋, I would like to order *${item.name} (${selectedVariant.label}) - ₹${selectedVariant.price}* from Kamadhenu Foods. Please confirm availability! 🙏`;
    window.open(`https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <article
      className={`group relative flex flex-row sm:flex-col justify-between gap-3 sm:gap-0 p-3 sm:p-0 rounded-2xl bg-gradient-to-b from-[#3a1802] to-[#250d00] border border-brand-border/80 hover:border-brand-gold/90 sm:hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-gold-glow overflow-hidden ${
        !item.isAvailable ? 'opacity-70 grayscale-[30%] sm:hover:translate-y-0' : ''
      }`}
    >
      {/* Media Box: Compact Square on Mobile, 4:3 Banner on Tablet/Desktop */}
      <div className="relative w-28 h-28 sm:w-full sm:h-auto sm:aspect-[4/3] rounded-xl sm:rounded-none overflow-hidden bg-brand-dark shrink-0">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transform transition-transform duration-500 sm:group-hover:scale-105"
          onError={(e) => {
            e.target.src = '/kamadhenu_snacks/kamadenu-bg-less.png';
            e.target.className = 'w-full h-full object-contain p-4 bg-brand-dark';
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#250d00]/90 via-transparent to-black/30 pointer-events-none" />

        {/* Veg / Non-Veg Indicator */}
        <div className="absolute top-1.5 left-1.5 sm:top-3 sm:left-3 bg-brand-dark/85 backdrop-blur-sm p-1 sm:p-1.5 rounded-md sm:rounded-lg border border-white/10 shadow-md">
          {item.isVeg ? (
            <div
              className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-emerald-500 rounded-sm flex items-center justify-center p-0.5"
              title="100% Vegetarian"
            >
              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-emerald-500" />
            </div>
          ) : (
            <div
              className="w-3 h-3 sm:w-4 sm:h-4 border-2 border-red-500 rounded-sm flex items-center justify-center p-0.5"
              title="Non-Vegetarian"
            >
              <div className="w-0 h-0 border-l-[3px] sm:border-l-[4px] border-l-transparent border-r-[3px] sm:border-r-[4px] border-r-transparent border-b-[6px] sm:border-b-[8px] border-b-red-500" />
            </div>
          )}
        </div>

        {/* Special Tag / Bestseller (Desktop/Tablet overlay) */}
        {item.badge && item.isAvailable && (
          <span className="hidden sm:inline-block absolute top-3 right-3 bg-gradient-to-r from-brand-gold to-amber-600 text-brand-dark text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-md tracking-wider">
            {item.badge}
          </span>
        )}

        {/* Out of Stock Overlay */}
        {!item.isAvailable && (
          <span className="absolute top-1.5 right-1.5 sm:top-3 sm:right-3 bg-red-900/95 text-red-100 text-[9px] sm:text-[10px] font-black uppercase px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-red-500/50 shadow-md">
            Out of Stock
          </span>
        )}

        {/* Rating Floating Tag */}
        <div className="absolute bottom-1.5 left-1.5 sm:bottom-2 sm:left-3 flex items-center gap-1 bg-black/75 backdrop-blur-md px-1.5 sm:px-2 py-0.5 rounded-md border border-white/10 text-[10px] sm:text-xs">
          <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-amber-400 text-amber-400" />
          <span className="font-bold text-amber-300">{item.rating}</span>
          <span className="hidden sm:inline text-zinc-400 text-[10px]">({item.reviewsCount})</span>
        </div>
      </div>

      {/* Card Details */}
      <div className="flex-1 min-w-0 sm:p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-playfair text-base sm:text-lg font-bold text-brand-goldLight leading-snug">
              {item.name}
            </h3>
            {item.badge && item.isAvailable && (
              <span className="sm:hidden shrink-0 bg-brand-gold/20 border border-brand-gold/50 text-brand-goldLight text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full">
                {item.badge}
              </span>
            )}
          </div>
          <p className="text-[11px] sm:text-xs text-brand-cream/75 line-clamp-2 mt-0.5 sm:mt-1 leading-relaxed">
            {item.desc}
          </p>
        </div>

        {/* Weight Selector */}
        <div className="mt-2.5 sm:mt-4 sm:pt-3 sm:border-t sm:border-brand-border/40">
          <div className="hidden sm:block text-[11px] font-semibold text-brand-muted uppercase tracking-wider mb-1.5">
            Select Quantity / Pack:
          </div>
          <div
            className={`grid gap-1.5 ${
              item.variants.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {item.variants.map((v, idx) => (
              <button
                key={v.label}
                type="button"
                disabled={!item.isAvailable}
                onClick={() => setSelectedVariantIndex(idx)}
                className={`py-1.5 px-1 min-h-[38px] rounded-lg text-[11px] sm:text-xs font-semibold transition border text-center active:scale-95 ${
                  selectedVariantIndex === idx
                    ? 'bg-brand-gold text-brand-dark border-brand-gold font-bold shadow-sm'
                    : 'bg-brand-dark/55 hover:bg-brand-dark text-brand-cream/85 border-brand-border/60'
                }`}
              >
                <div className="leading-tight">{v.label}</div>
                <div
                  className={`text-[10px] leading-tight mt-0.5 ${
                    selectedVariantIndex === idx ? 'text-black font-bold' : 'text-brand-goldLight'
                  }`}
                >
                  ₹{v.price}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="mt-2.5 sm:mt-4 pt-2 sm:pt-3 border-t border-brand-border/30 sm:border-0 flex items-center justify-between gap-2">
          <div className="min-w-0">
            <div className="hidden sm:block text-[10px] text-brand-muted uppercase tracking-wider">
              Price
            </div>
            <div className="text-base sm:text-xl font-extrabold text-white tracking-tight">
              ₹{selectedVariant.price}
            </div>
          </div>

          {/* Action Button */}
          {item.isAvailable ? (
            cartItem ? (
              <div className="flex items-center gap-1.5 sm:gap-2 bg-brand-dark border border-brand-gold rounded-xl px-1.5 py-1 shadow-inner shrink-0">
                <button
                  type="button"
                  onClick={() => updateQuantity(cartKey, -1)}
                  aria-label={`Decrease quantity of ${item.name}`}
                  className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center rounded-lg bg-brand-card hover:bg-brand-cardHover text-brand-gold font-bold transition active:scale-95"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-extrabold text-white text-xs sm:text-sm px-1 min-w-[20px] text-center">
                  {cartItem.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => updateQuantity(cartKey, 1)}
                  aria-label={`Increase quantity of ${item.name}`}
                  className="w-8 h-8 sm:w-7 sm:h-7 flex items-center justify-center rounded-lg bg-brand-gold hover:bg-amber-600 text-brand-dark font-bold transition active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  className={`flex items-center gap-1 px-3 sm:px-3.5 min-h-[40px] rounded-xl font-bold text-xs transition active:scale-95 shadow-md whitespace-nowrap ${
                    justAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gradient-to-r from-brand-gold to-amber-600 hover:from-amber-600 hover:to-brand-gold text-brand-dark shadow-gold-glow'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  title="Direct WhatsApp Order"
                  aria-label={`Order ${item.name} directly on WhatsApp`}
                  className="w-10 h-10 flex items-center justify-center rounded-xl bg-emerald-950/75 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-400 transition active:scale-95"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            )
          ) : (
            <div className="flex items-center gap-1 text-xs text-zinc-400 italic shrink-0">
              <AlertCircle className="w-4 h-4 text-amber-500/70" />
              <span>Unavailable</span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
