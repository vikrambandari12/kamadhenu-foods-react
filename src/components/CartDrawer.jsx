import React from 'react';
import { X, Trash2, Plus, Minus, Gift, MessageCircle, ShoppingBag, Sparkles, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '../context/CartContext';
import { FREE_SAMPLES } from '../data/menuData';

export default function CartDrawer() {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    removeFromCart,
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

  if (!isCartOpen) return null;

  const remainingForFreeSample = Math.max(0, 499 - totalAmount);
  const sampleProgress = Math.min(100, (totalAmount / 499) * 100);

  const handleCheckout = () => {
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
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={() => setIsCartOpen(false)}
        className="absolute inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
      ></div>

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-4 sm:pl-10">
        <div className="w-screen max-w-md bg-gradient-to-b from-[#2a1101] via-[#1f0b00] to-[#160700] border-l border-brand-gold/40 shadow-2xl flex flex-col text-brand-cream">
          
          {/* Header */}
          <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-b border-brand-border/60 flex items-center justify-between bg-brand-dark/60 shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-brand-gold/20 flex items-center justify-center text-brand-gold">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="font-playfair text-xl font-bold text-brand-goldLight">
                  Your Order Cart
                </h2>
                <p className="text-xs text-brand-muted">
                  {totalItemsCount} {totalItemsCount === 1 ? 'item' : 'items'} selected
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {cart.length > 0 && (
                <button
                  onClick={clearCart}
                  className="text-xs text-zinc-400 hover:text-red-400 p-1.5 transition"
                  title="Clear Cart"
                  aria-label="Clear Cart"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsCartOpen(false)}
                className="w-8 h-8 rounded-full bg-brand-card hover:bg-brand-cardHover flex items-center justify-center text-brand-cream/80 hover:text-white transition"
                aria-label="Close Cart"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Cart Content */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {cart.length === 0 ? (
              <div className="text-center py-16 space-y-4">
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
                  onClick={() => setIsCartOpen(false)}
                  className="px-5 py-2.5 rounded-xl bg-brand-gold hover:bg-amber-600 text-brand-dark font-bold text-xs transition shadow-gold-glow"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                {/* Free Sample Progress Bar */}
                <div className="p-3 rounded-2xl bg-brand-dark/90 border border-brand-gold/30 shadow-inner">
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="font-bold flex items-center gap-1.5 text-brand-goldLight">
                      <Gift className="w-4 h-4 text-brand-gold" />
                      Free 50g Tasting Sample
                    </span>
                    <span className="text-brand-muted">
                      {isEligibleForFreeSample ? 'UNLOCKED! 🎉' : `Add ₹${remainingForFreeSample} more`}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-brand-card overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-brand-gold to-emerald-400 transition-all duration-500 rounded-full"
                      style={{ width: `${sampleProgress}%` }}
                    ></div>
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
                        <div className="text-xs text-brand-goldLight mt-0.5">
                          {item.variantLabel} • ₹{item.price} each
                        </div>
                        <div className="text-xs font-extrabold text-white mt-0.5">
                          ₹{item.price * item.quantity}
                        </div>
                      </div>

                      {/* Quantity Controller */}
                      <div className="flex items-center gap-1.5 bg-brand-card border border-brand-border rounded-xl p-1 shrink-0">
                        <button
                          onClick={() => updateQuantity(item.key, -1)}
                          className="w-6 h-6 flex items-center justify-center rounded-lg bg-brand-dark text-brand-gold hover:text-white transition"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-black px-1.5 min-w-[18px] text-center">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.key, 1)}
                          className="w-6 h-6 flex items-center justify-center rounded-lg bg-brand-gold text-brand-dark font-bold hover:bg-amber-600 transition"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Free Sample Picker */}
                <div className="p-3 rounded-2xl bg-amber-950/30 border border-brand-gold/40">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-brand-goldLight flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
                      Select 1 Complimentary Free Sample (₹0)
                    </span>
                  </div>

                  {!isEligibleForFreeSample && (
                    <p className="text-[11px] text-brand-muted mb-2">
                      Reach ₹499 in your cart to activate your chosen sample with your order!
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                    {FREE_SAMPLES.map((sample) => {
                      const isSelected = selectedSample === `${sample.name} (${sample.weight})`;
                      return (
                        <label
                          key={sample.id}
                          className={`flex items-center justify-between gap-1.5 p-2 rounded-xl text-xs cursor-pointer border transition ${
                            isSelected
                              ? 'bg-brand-gold/20 border-brand-gold text-brand-goldLight font-bold'
                              : 'bg-brand-dark/50 border-brand-border/40 text-brand-cream/80 hover:bg-brand-card'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 min-w-0">
                            <input
                              type="radio"
                              name="freeSample"
                              checked={isSelected}
                              onChange={() =>
                                setSelectedSample(`${sample.name} (${sample.weight})`)
                              }
                              className="accent-brand-gold w-3.5 h-3.5 shrink-0"
                            />
                            <div className="truncate">
                              <span className="block truncate">{sample.name}</span>
                              <span className="block text-[10px] text-brand-muted font-normal">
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

                {/* Customer Details Form */}
                <div className="p-3.5 rounded-2xl bg-brand-dark/80 border border-brand-border/60 space-y-2.5">
                  <div className="text-xs font-bold uppercase tracking-wider text-brand-muted flex items-center gap-1.5">
                    <span>Delivery Address Details (Optional)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={customerInfo.name}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, name: e.target.value })
                      }
                      placeholder="Your Name (e.g. Sravanthi)"
                      className="w-full px-3 py-2 rounded-xl bg-brand-card border border-brand-border text-xs text-brand-cream placeholder-brand-muted/70 focus:outline-none focus:border-brand-gold"
                    />
                    <input
                      type="text"
                      value={customerInfo.pincode}
                      onChange={(e) =>
                        setCustomerInfo({ ...customerInfo, pincode: e.target.value })
                      }
                      placeholder="Pincode (e.g. 500081)"
                      className="w-full px-3 py-2 rounded-xl bg-brand-card border border-brand-border text-xs text-brand-cream placeholder-brand-muted/70 focus:outline-none focus:border-brand-gold"
                    />
                  </div>
                  <input
                    type="text"
                    value={customerInfo.address}
                    onChange={(e) =>
                      setCustomerInfo({ ...customerInfo, address: e.target.value })
                    }
                    placeholder="Delivery Street Address / City"
                    className="w-full px-3 py-2 rounded-xl bg-brand-card border border-brand-border text-xs text-brand-cream placeholder-brand-muted/70 focus:outline-none focus:border-brand-gold"
                  />
                </div>
              </>
            )}
          </div>

          {/* Footer Checkout Bar */}
          {cart.length > 0 && (
            <div className="px-4 py-3.5 sm:px-5 sm:py-4 border-t border-brand-border/60 bg-brand-dark/95 space-y-2.5 shrink-0">
              <div className="space-y-1.5 text-xs">
                <div className="flex justify-between text-brand-muted">
                  <span>Subtotal ({totalItemsCount} items)</span>
                  <span className="text-white font-bold">₹{totalAmount}</span>
                </div>
                {isEligibleForFreeSample && selectedSample && (
                  <div className="flex justify-between text-emerald-400">
                    <span>1x {selectedSample}</span>
                    <span className="font-bold">FREE</span>
                  </div>
                )}
                <div className="flex justify-between text-brand-cream pt-2 border-t border-brand-border/40 font-bold text-base">
                  <span>Total Amount</span>
                  <span className="text-brand-goldLight font-extrabold text-xl">
                    ₹{totalAmount}
                  </span>
                </div>
              </div>

              <button
                onClick={handleCheckout}
                className="w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-[#25d366] to-emerald-600 hover:from-emerald-500 hover:to-emerald-500 text-black font-extrabold text-sm sm:text-base flex items-center justify-center gap-2.5 shadow-[0_0_25px_rgba(37,211,102,0.4)] transition active:scale-[0.98]"
              >
                <MessageCircle className="w-5 h-5 fill-black" />
                <span>Order on WhatsApp (₹{totalAmount})</span>
              </button>

              <p className="text-[11px] text-center text-brand-muted">
                🔒 Direct WhatsApp chat with Kamadhenu Foods for instant confirmation.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
