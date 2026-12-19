import React, { useEffect } from 'react';
import { X, Trash2, Plus, Minus, Gift, MessageCircle, ShoppingBag, Sparkles, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { FREE_SAMPLES } from '../data/menuData';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    clearCart,
    totalAmount,
    totalItemsCount,
    isEligibleForFreeSample,
    selectedSample,
    setSelectedSample,
    customerInfo,
    setCustomerInfo,
    generateWhatsAppUrl,
  } = useCart();

  // Lock background scroll on mobile/desktop while sheet is open
  useEffect(() => {
    if (!isCartOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const remainingForFreeSample = Math.max(0, 500 - totalAmount);
  const sampleProgress = Math.min(100, (totalAmount / 500) * 100);

  const handleCheckout = () => {
    if (!isEligibleForFreeSample) return;
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#d4820a', '#f5d070', '#25d366', '#ffffff'],
    });

    const url = generateWhatsAppUrl();
    window.open(url, '_blank');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end items-end sm:items-stretch overflow-hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Your Order Cart"
    >
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      />

      {/* Native Mobile Bottom Sheet / Desktop Slide-Over Panel (No w-screen overflow!) */}
      <div className="relative w-full sm:max-w-md h-[92dvh] sm:h-full rounded-t-3xl sm:rounded-none bg-gradient-to-b from-[#2a1101] via-[#1f0b00] to-[#160700] border-t sm:border-t-0 sm:border-l border-brand-gold/40 shadow-2xl flex flex-col text-brand-cream overflow-hidden overscroll-contain animate-sheet-up sm:animate-none">
        {/* Mobile Sheet Grabber */}
        <div className="sm:hidden flex justify-center pt-2.5 pb-1 shrink-0">
          <div className="w-10 h-1 rounded-full bg-brand-gold/40" />
        </div>

        {/* Header */}
        <div className="px-4 py-3 sm:px-5 sm:py-4 border-b border-brand-border/60 flex items-center justify-between bg-brand-dark/60 shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 rounded-xl bg-brand-gold/20 flex items-center justify-center text-brand-gold shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h2 className="font-playfair text-lg sm:text-xl font-bold text-brand-goldLight truncate">
                Your Order Cart
              </h2>
              <p className="text-xs text-brand-muted">
                {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} selected
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {cart.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="w-9 h-9 rounded-xl text-zinc-400 hover:text-red-400 hover:bg-brand-card/60 flex items-center justify-center transition"
                title="Clear Cart"
                aria-label="Clear Cart"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsCartOpen(false)}
              className="w-9 h-9 rounded-full bg-brand-card hover:bg-brand-cardHover flex items-center justify-center text-brand-cream/80 hover:text-white transition"
              aria-label="Close Cart"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 sm:p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-14 space-y-4">
              <div className="w-20 h-20 mx-auto rounded-full bg-brand-card flex items-center justify-center border border-brand-border">
                <ShoppingBag className="w-10 h-10 text-brand-muted" />
              </div>
              <div>
                <h3 className="font-playfair text-lg font-bold text-brand-goldLight">
                  Your Cart is Empty
                </h3>
                <p className="text-xs text-brand-muted mt-1 max-w-xs mx-auto">
                  Explore our homemade laddus, crunchy snacks, and spicy Andhra pickles to start your order!
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                className="px-6 py-3 min-h-[44px] rounded-xl bg-brand-gold hover:bg-amber-600 text-brand-dark font-bold text-xs transition shadow-gold-glow active:scale-95"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <>
              {/* Minimum Order & Free Sample Progress Bar */}
              <div className="p-3 rounded-2xl bg-brand-dark/90 border border-brand-gold/30 shadow-inner">
                <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                  <span className="font-bold flex items-center gap-1.5 text-brand-goldLight">
                    <Gift className="w-4 h-4 text-brand-gold shrink-0" />
                    <span>Min. Order ₹500+ • Free 50g Sample</span>
                  </span>
                  <span className="text-brand-muted font-semibold shrink-0">
                    {isEligibleForFreeSample ? 'UNLOCKED! 🎉' : `Add ₹${remainingForFreeSample} more`}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-brand-card overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-brand-gold to-emerald-400 transition-all duration-500 rounded-full"
                    style={{ width: `${sampleProgress}%` }}
                  />
                </div>
              </div>

              {/* Cart Items List */}
              <div className="space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Order Items:
                </div>
                {cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-brand-dark/70 border border-brand-border/60 hover:border-brand-gold/40 transition"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-14 h-14 rounded-xl object-cover border border-brand-gold/30 shrink-0"
                      onError={(e) => {
                        e.target.src = '/kamadhenu_snacks/kamadenu-bg-less.png';
                      }}
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold text-brand-cream truncate">
                        {item.name}
                      </h4>
                      <div className="text-xs text-brand-goldLight mt-0.5 truncate">
                        {item.variantLabel} • ₹{item.price} each
                      </div>
                      <div className="text-xs font-extrabold text-white mt-0.5">
                        ₹{item.price * item.quantity}
                      </div>
                    </div>

                    {/* Touch-friendly Quantity Controller */}
                    <div className="flex items-center gap-1 bg-brand-card border border-brand-border rounded-xl p-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-brand-dark text-brand-gold hover:text-white transition active:scale-95"
                        aria-label={`Decrease quantity of ${item.name}`}
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-black px-1.5 min-w-[20px] text-center">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        className="w-8 h-8 flex items-center justify-center rounded-lg bg-brand-gold text-brand-dark font-bold hover:bg-amber-600 transition active:scale-95"
                        aria-label={`Increase quantity of ${item.name}`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Free Sample Picker — Revealed ONLY when order reaches ₹500+ */}
              {isEligibleForFreeSample ? (
                <div className="p-3 rounded-2xl bg-amber-950/35 border border-brand-gold/50 animate-bubble-in">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-brand-goldLight flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold shrink-0" />
                      <span>Sample Unlocked! Select 1 Free 50g Sample (₹0)</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {FREE_SAMPLES.map((sample) => {
                      const isSelected = selectedSample === `${sample.name} (${sample.weight})`;
                      return (
                        <label
                          key={sample.id}
                          className={`flex items-center justify-between gap-2 p-2.5 min-h-[44px] rounded-xl text-xs cursor-pointer border transition ${
                            isSelected
                              ? 'bg-brand-gold/20 border-brand-gold text-brand-goldLight font-bold'
                              : 'bg-brand-dark/50 border-brand-border/40 text-brand-cream/85 hover:bg-brand-card'
                          }`}
                        >
                          <div className="flex items-center gap-2 min-w-0">
                            <input
                              type="radio"
                              name="freeSample"
                              checked={isSelected}
                              onChange={() =>
                                setSelectedSample(`${sample.name} (${sample.weight})`)
                              }
                              className="accent-brand-gold w-4 h-4 shrink-0"
                            />
                            <div className="min-w-0">
                              <span className="block truncate">{sample.name}</span>
                              <span className="block text-[10px] text-brand-muted font-normal truncate">
                                {sample.weight}
                              </span>
                            </div>
                          </div>
                          <span className="text-[10px] text-emerald-400 font-bold shrink-0">FREE</span>
                        </label>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-2xl bg-amber-950/25 border border-dashed border-brand-gold/45 space-y-2.5">
                  <div className="flex items-start gap-2.5">
                    <div className="w-8 h-8 rounded-xl bg-brand-gold/15 border border-brand-gold/40 flex items-center justify-center text-brand-gold shrink-0 mt-0.5">
                      <Lock className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-xs font-bold text-brand-goldLight">
                        Free 50g Sample Reveals at ₹500+
                      </h4>
                      <p className="text-[11px] text-brand-cream/80 mt-0.5 leading-relaxed">
                        Minimum order is <strong className="text-brand-goldLight">₹500+</strong>. You can mix & add 2–3 items together (add{' '}
                        <strong className="text-brand-goldLight">₹{remainingForFreeSample}</strong> more) to unlock ordering and reveal your complimentary 50g sample!
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsCartOpen(false)}
                    className="w-full min-h-[40px] py-2 px-3 rounded-xl bg-brand-gold/20 hover:bg-brand-gold/30 border border-brand-gold/50 text-brand-goldLight text-xs font-bold transition active:scale-95"
                  >
                    + Add More Items to Reach ₹500
                  </button>
                </div>
              )}

              {/* Customer Details Form */}
              <div className="p-3.5 rounded-2xl bg-brand-dark/80 border border-brand-border/60 space-y-2.5">
                <div className="text-xs font-bold uppercase tracking-wider text-brand-muted">
                  Delivery Address Details (Optional)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={customerInfo.name}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, name: e.target.value })
                    }
                    placeholder="Your Name (e.g. Sravanthi)"
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-brand-card border border-brand-border text-base sm:text-xs text-brand-cream placeholder-brand-muted/70 focus:outline-none focus:border-brand-gold"
                  />
                  <input
                    type="text"
                    inputMode="numeric"
                    value={customerInfo.pincode}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, pincode: e.target.value })
                    }
                    placeholder="Pincode (e.g. 500081)"
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-brand-card border border-brand-border text-base sm:text-xs text-brand-cream placeholder-brand-muted/70 focus:outline-none focus:border-brand-gold"
                  />
                </div>
                <input
                  type="text"
                  value={customerInfo.address}
                  onChange={(e) =>
                    setCustomerInfo({ ...customerInfo, address: e.target.value })
                  }
                  placeholder="Delivery Street Address / City"
                  className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-brand-card border border-brand-border text-base sm:text-xs text-brand-cream placeholder-brand-muted/70 focus:outline-none focus:border-brand-gold"
                />
              </div>
            </>
          )}
        </div>

        {/* Sticky Footer Checkout Bar */}
        {cart.length > 0 && (
          <div className="px-4 pt-3.5 pb-[calc(0.875rem+env(safe-area-inset-bottom))] sm:px-5 sm:py-4 border-t border-brand-border/60 bg-brand-dark/95 space-y-2.5 shrink-0">
            <div className="space-y-1 text-xs">
              <div className="flex justify-between text-brand-muted">
                <span>Subtotal ({totalItemsCount} items)</span>
                <span className="text-white font-bold">₹{totalAmount}</span>
              </div>
              {isEligibleForFreeSample && selectedSample && (
                <div className="flex justify-between gap-2 text-emerald-400">
                  <span className="truncate">1x {selectedSample}</span>
                  <span className="font-bold shrink-0">FREE</span>
                </div>
              )}
              <div className="flex justify-between text-brand-cream pt-1.5 border-t border-brand-border/40 font-bold text-base">
                <span>Total Amount</span>
                <span className="text-brand-goldLight font-extrabold text-xl">
                  ₹{totalAmount}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              disabled={!isEligibleForFreeSample}
              className={`w-full min-h-[48px] py-3 px-4 rounded-2xl font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 transition ${
                isEligibleForFreeSample
                  ? 'bg-gradient-to-r from-emerald-600 via-[#25d366] to-emerald-600 hover:from-emerald-500 hover:to-emerald-500 text-black shadow-[0_0_25px_rgba(37,211,102,0.4)] active:scale-[0.98]'
                  : 'bg-brand-card/80 border border-brand-border text-brand-muted cursor-not-allowed'
              }`}
            >
              <MessageCircle className={`w-5 h-5 shrink-0 ${isEligibleForFreeSample ? 'fill-black' : ''}`} />
              <span>
                {isEligibleForFreeSample
                  ? `Order on WhatsApp (₹${totalAmount})`
                  : `Add ₹${remainingForFreeSample} more (Min. Order ₹500)`}
              </span>
            </button>

            <p className="text-[11px] text-center text-brand-muted">
              {isEligibleForFreeSample
                ? '🔒 Direct WhatsApp chat with Kamadhenu Foods for instant confirmation.'
                : 'Minimum order is ₹500+ (combine any 2–3 items to place order & unlock your free sample).'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
