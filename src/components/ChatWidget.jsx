import React, { useState, useRef, useEffect } from 'react';
import {
  Bot,
  Sparkles,
  Send,
  X,
  RotateCcw,
  ShoppingBag,
  Plus,
  Check,
  MessageSquareHeart,
  Loader2,
} from 'lucide-react';
import { useCart } from '../context/CartContext';
import { MENU_ITEMS } from '../data/menuData';

const QUICK_PROMPTS = [
  'Price of 750g Besan Laddu?',
  'Half kg Chicken Pickle Boneless',
  'Is Lemon Pickle available?',
  'Free 50g taste sample info',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  role: 'assistant',
  text: 'Namaste! 🙏 I am the **Kamadhenu AI Assistant**. Ask me about live product stock, exact prices for **250g, 500g, half kg, 750g, or 1kg**, free 50g taste samples, or bulk orders!',
  suggestedActions: [],
};

function renderInlineBold(text) {
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return (
        <strong key={idx} className="font-bold text-brand-goldLight">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={idx}>{part}</React.Fragment>;
  });
}

function FormattedMessage({ text }) {
  const lines = String(text || '').split('\n');
  return (
    <div className="space-y-1.5 leading-relaxed">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        const isBullet = /^[•*-]\s+/.test(trimmed);
        const content = isBullet ? trimmed.replace(/^[•*-]\s+/, '') : trimmed;
        return (
          <div key={i} className={isBullet ? 'flex items-start gap-1.5 pl-1' : ''}>
            {isBullet && <span className="text-brand-gold mt-0.5 shrink-0">•</span>}
            <span>{renderInlineBold(content)}</span>
          </div>
        );
      })}
    </div>
  );
}

export default function ChatWidget() {
  const {
    cart,
    totalAmount,
    totalItemsCount,
    selectedSample,
    addToCart,
    setIsCartOpen,
    isCartOpen,
    isChatOpen,
    setIsChatOpen,
  } = useCart();

  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [addedActionKeys, setAddedActionKeys] = useState({});
  const scrollEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isChatOpen) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => inputRef.current?.focus(), 220);
      return () => clearTimeout(timer);
    }
  }, [isChatOpen, messages, isLoading]);

  const sendMessage = async (rawText) => {
    const trimmed = String(rawText ?? input).trim();
    if (!trimmed || isLoading) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const nextHistory = [...messages, userMsg]
      .filter((m) => m.id !== 'welcome')
      .slice(-6)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory.slice(0, -1),
          cart: {
            items: cart.map((i) => ({
              id: i.id,
              name: i.name,
              variantLabel: i.variantLabel,
              price: i.price,
              quantity: i.quantity,
            })),
            totalAmount,
            selectedSample,
          },
        }),
      });

      const data = await response.json();
      if (!response.ok || !data?.reply) {
        throw new Error(data?.error || 'Gemini AI did not return a response.');
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: data.reply,
          model: data.model,
          source: data.source,
          suggestedActions: Array.isArray(data?.suggestedActions)
            ? data.suggestedActions
            : [],
        },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${Date.now()}`,
          role: 'assistant',
          text: `Unable to reach Gemini AI right now (${err.message || 'network error'}). Please try again in a moment!`,
          suggestedActions: [],
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleActionAddToCart = (action, msgId, idx) => {
    const item = MENU_ITEMS.find((m) => m.id === action.itemId && m.isAvailable);
    if (!item || !Array.isArray(action.packs)) return;

    for (const pack of action.packs) {
      const variant = item.variants.find((v) => v.label === pack.label);
      if (variant) {
        addToCart(item, variant, pack.count || 1);
      }
    }

    const actionKey = `${msgId}-${idx}`;
    setAddedActionKeys((prev) => ({ ...prev, [actionKey]: true }));
    setTimeout(() => {
      setAddedActionKeys((prev) => ({ ...prev, [actionKey]: false }));
    }, 1800);
  };

  const handleReset = () => {
    setMessages([INITIAL_MESSAGE]);
    setAddedActionKeys({});
  };

  // Avoid overlapping mobile FloatingCartButton: sit opposite WhatsApp pill when cart is empty, or above full-width Cart pill when cart has items
  const mobileBottomOffset = totalItemsCount > 0 ? 'bottom-[88px]' : 'bottom-4';

  return (
    <>
      {/* Floating AI Assistant Launcher */}
      {!isChatOpen && !isCartOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          aria-label="Open Kamadhenu AI Assistant"
          className={`fixed ${mobileBottomOffset} md:bottom-6 right-4 md:right-6 z-40 group flex items-center gap-2.5 px-4 py-3 min-h-[46px] rounded-full bg-gradient-to-r from-[#2d1200] via-[#4a1d00] to-[#2d1200] border border-brand-gold text-brand-goldLight shadow-gold-glow-lg animate-glow-pulse hover:scale-105 active:scale-95 transition-all duration-300`}
        >
          <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-br from-brand-gold to-amber-500 text-brand-dark shadow-md">
            <Sparkles className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
            <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#2d1200]" />
          </span>
          <div className="text-left leading-tight pr-0.5">
            <span className="block text-xs sm:text-sm font-extrabold tracking-wide text-brand-cream">
              Kamadhenu AI
            </span>
            <span className="hidden sm:block text-[10px] text-brand-goldLight/90 font-medium">
              Ask prices & stock
            </span>
          </div>
        </button>
      )}

      {/* Interactive Chat Panel */}
      {isChatOpen && (
        <div
          className="fixed inset-0 sm:inset-auto sm:bottom-6 sm:right-6 z-50 flex items-end sm:items-stretch justify-center sm:justify-end p-2 sm:p-0 pointer-events-none"
          role="dialog"
          aria-label="Kamadhenu AI Assistant"
        >
          {/* Mobile backdrop */}
          <div
            onClick={() => setIsChatOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px] sm:hidden pointer-events-auto"
          />

          <div className="relative pointer-events-auto w-full sm:w-[410px] max-w-md h-[84dvh] sm:h-[600px] max-h-[calc(100dvh-1rem)] sm:max-h-[calc(100dvh-3rem)] flex flex-col rounded-3xl bg-gradient-to-b from-[#2b1001]/95 via-[#1d0a00]/98 to-[#140600] backdrop-blur-xl border border-brand-gold/50 shadow-[0_20px_60px_rgba(0,0,0,0.8)] overflow-hidden animate-panel-in">
            {/* Chat Header */}
            <div className="px-4 py-3.5 bg-gradient-to-r from-[#3a1600] via-[#2b1001] to-[#3a1600] border-b border-brand-gold/30 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-2xl bg-gradient-to-br from-brand-gold via-amber-500 to-amber-700 flex items-center justify-center text-brand-dark shadow-gold-glow">
                  <Bot className="w-5 h-5" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#2b1001]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-playfair text-base font-bold text-brand-goldLight">
                      Kamadhenu AI
                    </h2>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-goldLight font-bold">
                      Live
                    </span>
                  </div>
                  <p className="text-[11px] text-brand-cream/70">
                    Powered by Gemini AI • Live Stock & Prices
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleReset}
                  className="w-9 h-9 rounded-xl bg-brand-card/70 hover:bg-brand-card text-brand-cream/80 hover:text-brand-goldLight flex items-center justify-center transition"
                  title="Reset chat"
                  aria-label="Reset chat"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsChatOpen(false)}
                  className="w-9 h-9 rounded-xl bg-brand-card/70 hover:bg-brand-card text-brand-cream/80 hover:text-white flex items-center justify-center transition"
                  title="Close chat"
                  aria-label="Close chat"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Suggestion Chips */}
            <div className="px-3.5 py-2.5 bg-[#1b0900]/80 border-b border-brand-border/40 flex items-center gap-1.5 overflow-x-auto scrollbar-none shrink-0">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  disabled={isLoading}
                  onClick={() => sendMessage(prompt)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-brand-card/80 hover:bg-brand-gold hover:text-brand-dark border border-brand-gold/30 text-[11px] font-semibold text-brand-goldLight transition active:scale-95 disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Message Feed */}
            <div className="flex-1 overflow-y-auto px-3.5 py-4 space-y-3.5">
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      isUser ? 'items-end' : 'items-start'
                    } animate-bubble-in`}
                  >
                    <div
                      className={`flex items-end gap-2 max-w-[88%] ${
                        isUser ? 'flex-row-reverse' : 'flex-row'
                      }`}
                    >
                      {!isUser && (
                        <div className="w-7 h-7 rounded-xl bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center text-brand-gold shrink-0 mb-0.5">
                          <MessageSquareHeart className="w-3.5 h-3.5" />
                        </div>
                      )}

                      <div
                        className={`px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] shadow-md ${
                          isUser
                            ? 'bg-gradient-to-br from-brand-gold to-amber-600 text-brand-dark font-semibold rounded-br-sm'
                            : 'bg-brand-card/85 border border-brand-gold/25 text-brand-cream rounded-bl-sm'
                        }`}
                      >
                        <FormattedMessage text={msg.text} />
                        {!isUser && msg.source === 'gemini' && (
                          <div className="mt-1.5 pt-1 border-t border-brand-border/30 flex items-center gap-1 text-[10px] text-brand-muted">
                            <Sparkles className="w-2.5 h-2.5 text-brand-gold" />
                            <span>Gemini AI{msg.model ? ` (${msg.model})` : ''}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Interactive Cart Action Buttons for verified available items */}
                    {!isUser &&
                      Array.isArray(msg.suggestedActions) &&
                      msg.suggestedActions.length > 0 && (
                        <div className="mt-2 ml-9 flex flex-wrap gap-1.5 max-w-[85%]">
                          {msg.suggestedActions.map((action, idx) => {
                            const isAdded = addedActionKeys[`${msg.id}-${idx}`];
                            return (
                              <button
                                key={`${msg.id}-act-${idx}`}
                                onClick={() => handleActionAddToCart(action, msg.id, idx)}
                                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-bold transition active:scale-95 shadow-sm ${
                                  isAdded
                                    ? 'bg-emerald-600 text-white'
                                    : 'bg-brand-gold/20 hover:bg-brand-gold text-brand-goldLight hover:text-brand-dark border border-brand-gold/50'
                                }`}
                              >
                                {isAdded ? (
                                  <>
                                    <Check className="w-3.5 h-3.5" />
                                    <span>Added to Cart</span>
                                  </>
                                ) : (
                                  <>
                                    <Plus className="w-3.5 h-3.5" />
                                    <span>{action.label}</span>
                                  </>
                                )}
                              </button>
                            );
                          })}

                          {totalItemsCount > 0 && (
                            <button
                              onClick={() => {
                                setIsChatOpen(false);
                                setIsCartOpen(true);
                              }}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-bold bg-emerald-950/70 hover:bg-emerald-900 border border-emerald-500/40 text-emerald-300 transition"
                            >
                              <ShoppingBag className="w-3 h-3" />
                              <span>View Cart ({totalItemsCount})</span>
                            </button>
                          )}
                        </div>
                      )}
                  </div>
                );
              })}

              {/* Typing Indicator + Shimmer Loader */}
              {isLoading && (
                <div className="flex items-end gap-2 animate-bubble-in">
                  <div className="w-7 h-7 rounded-xl bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center text-brand-gold shrink-0">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-brand-card/90 border border-brand-gold/30 space-y-2 min-w-[190px]">
                    <div className="flex items-center gap-1.5">
                      <span
                        className="w-2 h-2 rounded-full bg-brand-goldLight animate-typing-dot"
                        style={{ animationDelay: '0ms' }}
                      />
                      <span
                        className="w-2 h-2 rounded-full bg-brand-gold animate-typing-dot"
                        style={{ animationDelay: '160ms' }}
                      />
                      <span
                        className="w-2 h-2 rounded-full bg-amber-500 animate-typing-dot"
                        style={{ animationDelay: '320ms' }}
                      />
                      <span className="text-[11px] text-brand-goldLight/90 font-medium ml-1">
                        Checking live kitchen stock...
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full ai-shimmer-bar" />
                  </div>
                </div>
              )}

              <div ref={scrollEndRef} />
            </div>

            {/* Composer Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 bg-brand-dark/95 border-t border-brand-border/60 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shrink-0"
            >
              <div className="flex items-center gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask e.g. 750g Besan Laddu, Lemon Pickle..."
                  disabled={isLoading}
                  className="flex-1 min-h-[44px] px-3.5 py-2.5 rounded-2xl bg-brand-card/90 border border-brand-border focus:border-brand-gold text-base sm:text-sm text-brand-cream placeholder-brand-muted/70 focus:outline-none focus:ring-1 focus:ring-brand-gold transition"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  aria-label="Send message"
                  className="min-w-[44px] min-h-[44px] rounded-2xl bg-gradient-to-r from-brand-gold to-amber-600 hover:from-amber-500 hover:to-brand-gold text-brand-dark font-bold flex items-center justify-center shadow-gold-glow transition active:scale-95 disabled:opacity-45 disabled:cursor-not-allowed shrink-0"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
