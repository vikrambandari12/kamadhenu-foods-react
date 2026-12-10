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
    <div
      className={`group relative flex flex-col justify-between rounded-2xl bg-gradient-to-b from-[#3a1802] to-[#250d00] border border-brand-border/80 hover:border-brand-gold/90 hover:-translate-y-1 transition-all duration-300 shadow-lg hover:shadow-gold-glow overflow-hidden ${
        !item.isAvailable ? 'opacity-70 grayscale-[30%] hover:translate-y-0' : ''
      }`}
    >
      {/* Top Media & Badges */}
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-brand-dark">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.target.src = '/kamadhenu_snacks/kamadenu-bg-less.png';
            e.target.className = 'w-full h-full object-contain p-6 bg-brand-dark';
          }}
        />

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#250d00] via-transparent to-black/40"></div>

        {/* Veg / Non-Veg Indicator */}
        <div className="absolute top-3 left-3 bg-brand-dark/80 backdrop-blur-sm p-1.5 rounded-lg border border-white/10 shadow-md">
          {item.isVeg ? (
            <div className="w-4 h-4 border-2 border-emerald-500 rounded-sm flex items-center justify-center p-0.5" title="100% Vegetarian">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
            </div>
          ) : (
            <div className="w-4 h-4 border-2 border-red-500 rounded-sm flex items-center justify-center p-0.5" title="Non-Vegetarian">
              <div className="w-0 h-0 border-l-[4px] border-l-transparent border-r-[4px] border-r-transparent border-b-[8px] border-b-red-500"></div>
            </div>
          )}
        </div>

        {/* Special Tag / Bestseller */}
        {item.badge && item.isAvailable && (
          <span className="absolute top-3 right-3 bg-gradient-to-r from-brand-gold to-amber-600 text-brand-dark text-[10px] font-black uppercase px-2.5 py-1 rounded-full shadow-md tracking-wider">
            {item.badge}
          </span>
        )}

        {/* Out of Stock Overlay */}
        {!item.isAvailable && (
          <span className="absolute top-3 right-3 bg-red-900/90 text-red-200 text-[10px] font-black uppercase px-2.5 py-1 rounded-full border border-red-500/50 shadow-md">
            Out of Stock
          </span>
        )}

        {/* Rating Floating Tag */}
        <div className="absolute bottom-2 left-3 flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 py-0.5 rounded-md border border-white/10 text-xs">
          <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
          <span className="font-bold text-amber-300">{item.rating}</span>
          <span className="text-zinc-400 text-[10px]">({item.reviewsCount})</span>
        </div>
      </div>

      {/* Card Details */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <h3 className="font-playfair text-lg font-bold text-brand-goldLight tracking-wide">
            {item.name}
          </h3>
          <p className="text-xs text-brand-cream/70 line-clamp-2 mt-1 leading-relaxed">
            {item.desc}
          </p>
        </div>

        {/* Weight Selector */}
        <div className="mt-4 pt-3 border-t border-brand-border/40">
          <div className="text-[11px] font-semibold text-brand-muted uppercase tracking-wider mb-1.5">
            Select Quantity / Pack:
          </div>
          <div className="grid grid-cols-3 gap-1.5">
            {item.variants.map((v, idx) => (
              <button
                key={v.label}
                disabled={!item.isAvailable}
                onClick={() => setSelectedVariantIndex(idx)}
                className={`py-1.5 px-1 rounded-lg text-xs font-semibold transition border text-center ${
                  selectedVariantIndex === idx
                    ? 'bg-brand-gold text-brand-dark border-brand-gold font-bold shadow-sm'
                    : 'bg-brand-dark/50 hover:bg-brand-dark text-brand-cream/80 border-brand-border/60'
                }`}
              >
                <div>{v.label}</div>
                <div className={`text-[10px] ${selectedVariantIndex === idx ? 'text-black' : 'text-brand-goldLight'}`}>
                  ₹{v.price}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Price & Action Row */}
        <div className="mt-4 pt-3 flex items-center justify-between gap-2">
          <div>
            <div className="text-[10px] text-brand-muted uppercase tracking-wider">Price</div>
            <div className="text-xl font-extrabold text-white tracking-tight">
              ₹{selectedVariant.price}
            </div>
          </div>

          {/* Action Button */}
          {item.isAvailable ? (
            cartItem ? (
              <div className="flex items-center gap-2 bg-brand-dark border border-brand-gold rounded-xl px-2 py-1 shadow-inner">
                <button
                  onClick={() => updateQuantity(cartKey, -1)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-brand-card hover:bg-brand-cardHover text-brand-gold font-bold transition active:scale-95"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="font-extrabold text-white text-sm px-1.5 min-w-[20px] text-center">
                  {cartItem.quantity}
                </span>
                <button
                  onClick={() => updateQuantity(cartKey, 1)}
                  className="w-7 h-7 flex items-center justify-center rounded-lg bg-brand-gold hover:bg-amber-600 text-brand-dark font-bold transition active:scale-95"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleAddToCart}
                  className={`flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl font-bold text-xs transition active:scale-95 shadow-md ${
                    justAdded
                      ? 'bg-emerald-600 text-white'
                      : 'bg-gradient-to-r from-brand-gold to-amber-600 hover:from-amber-600 hover:to-brand-gold text-brand-dark shadow-gold-glow'
                  }`}
                >
                  {justAdded ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleDirectWhatsApp}
                  title="Direct WhatsApp Order"
                  className="p-2.5 rounded-xl bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-400 transition"
                >
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            )
          ) : (
            <div className="flex items-center gap-1 text-xs text-zinc-400 italic">
              <AlertCircle className="w-4 h-4 text-amber-500/70" />
              <span>Unavailable</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
