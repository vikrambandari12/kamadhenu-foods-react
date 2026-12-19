import React, { createContext, useContext, useState, useEffect } from 'react';
import { PHONE_NUMBER } from '../data/menuData';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('kamadhenu_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [selectedSample, setSelectedSample] = useState(() => {
    try {
      return localStorage.getItem('kamadhenu_sample') || null;
    } catch {
      return null;
    }
  });

  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    address: '',
    pincode: '',
    note: '',
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('kamadhenu_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      if (selectedSample) {
        localStorage.setItem('kamadhenu_sample', selectedSample);
      } else {
        localStorage.removeItem('kamadhenu_sample');
      }
    } catch (e) {
      console.error(e);
    }
  }, [selectedSample]);

  // Key is composite of itemId + variantLabel
  const addToCart = (item, variant, qty = 1) => {
    const key = `${item.id}-${variant.label}`;
    setCart((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + qty } : i
        );
      }
      return [
        ...prev,
        {
          key,
          id: item.id,
          name: item.name,
          category: item.category,
          variantLabel: variant.label,
          price: variant.price,
          quantity: qty,
          image: item.image,
          isVeg: item.isVeg,
        },
      ];
    });
  };

  const updateQuantity = (key, delta) => {
    setCart((prev) =>
      prev
        .map((i) => {
          if (i.key === key) {
            const nextQty = i.quantity + delta;
            return nextQty > 0 ? { ...i, quantity: nextQty } : null;
          }
          return i;
        })
        .filter(Boolean)
    );
  };

  const removeFromCart = (key) => {
    setCart((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => {
    setCart([]);
    setSelectedSample(null);
  };

  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const totalItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isEligibleForFreeSample = totalAmount >= 500;

  const generateWhatsAppUrl = () => {
    if (cart.length === 0) return `https://wa.me/${PHONE_NUMBER}`;

    const itemsText = cart
      .map(
        (i, index) =>
          `${index + 1}. *${i.name}* (${i.variantLabel}) x ${i.quantity} = ₹${i.price * i.quantity}`
      )
      .join('\n');

    let message = `*Namaste! 🙏 I would like to place an order from Kamadhenu Foods.*\n\n`;

    if (customerInfo.name.trim()) {
      message += `👤 *Customer Name:* ${customerInfo.name.trim()}\n`;
    }
    if (customerInfo.address.trim()) {
      message += `📍 *Delivery Address:* ${customerInfo.address.trim()}${
        customerInfo.pincode.trim() ? ` - PIN: ${customerInfo.pincode.trim()}` : ''
      }\n`;
    }

    message += `\n🛒 *ORDER DETAILS:*\n${itemsText}\n`;

    if (isEligibleForFreeSample && selectedSample) {
      message += `\n🎁 *Complimentary Free Taste Sample:* *${selectedSample}*\n`;
    }

    message += `\n💰 *Total Amount:* *₹${totalAmount}*\n`;

    if (customerInfo.note.trim()) {
      message += `📝 *Special Instructions:* ${customerInfo.note.trim()}\n`;
    }

    message += `\nPlease confirm order acceptance, payment details, and estimated delivery. Thank you! 🪔`;

    return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        selectedSample,
        setSelectedSample,
        customerInfo,
        setCustomerInfo,
        isCartOpen,
        setIsCartOpen,
        isChatOpen,
        setIsChatOpen,
        totalAmount,
        totalItemsCount,
        isEligibleForFreeSample,
        generateWhatsAppUrl,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
