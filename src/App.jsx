import React, { useState, useMemo } from 'react';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import TrustBar from './components/TrustBar';
import FreeSampleBanner from './components/FreeSampleBanner';
import SearchAndFilters from './components/SearchAndFilters';
import MenuCard from './components/MenuCard';
import CartDrawer from './components/CartDrawer';
import FloatingCartButton from './components/FloatingCartButton';
import ChatWidget from './components/ChatWidget';
import ReviewsSection from './components/ReviewsSection';
import Footer from './components/Footer';
import { MENU_ITEMS, CATEGORIES } from './data/menuData';

function MenuApp() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);

  // Filter items
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // Category filter
      if (activeCategory !== 'all' && item.category !== activeCategory) {
        return false;
      }
      // Veg only filter
      if (vegOnly && !item.isVeg) {
        return false;
      }
      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchName = item.name.toLowerCase().includes(q);
        const matchDesc = item.desc.toLowerCase().includes(q);
        const matchCategory = item.category.toLowerCase().includes(q);
        if (!matchName && !matchDesc && !matchCategory) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, searchQuery, vegOnly]);

  // Group by category if viewing 'all' and no search query active
  const shouldGroup = activeCategory === 'all' && !searchQuery.trim() && !vegOnly;

  return (
    <div className="min-h-[100dvh] w-full max-w-full overflow-x-clip bg-brand-bg text-brand-cream flex flex-col">
      <Header />
      <TrustBar />
      <FreeSampleBanner />

      <SearchAndFilters
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        vegOnly={vegOnly}
        setVegOnly={setVegOnly}
        totalResults={filteredItems.length}
      />

      <main className="max-w-6xl mx-auto px-3 sm:px-4 mt-5 sm:mt-6 flex-1 w-full">
        {filteredItems.length === 0 ? (
          <div className="text-center py-14 bg-brand-card/40 rounded-3xl border border-brand-border/60 p-6 sm:p-8 mt-4">
            <div className="text-4xl mb-3">🔍</div>
            <h3 className="font-playfair text-xl font-bold text-brand-goldLight">
              No matching delicacies found
            </h3>
            <p className="text-xs sm:text-sm text-brand-muted mt-1 max-w-sm mx-auto">
              We couldn't find anything matching your search. Try adjusting the spelling or clearing filters!
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('all');
                setVegOnly(false);
              }}
              className="mt-4 px-5 py-2.5 min-h-[44px] rounded-xl bg-brand-gold text-brand-dark font-bold text-xs active:scale-95 transition"
            >
              Reset All Filters
            </button>
          </div>
        ) : shouldGroup ? (
          <div className="space-y-8 sm:space-y-12">
            {CATEGORIES.filter((c) => c.id !== 'all').map((category) => {
              const items = filteredItems.filter((i) => i.category === category.id);
              if (items.length === 0) return null;

              return (
                <section key={category.id} className="space-y-3 sm:space-y-4">
                  <div className="flex items-center justify-between gap-3 border-b border-brand-border/60 pb-2.5">
                    <h2 className="font-playfair text-xl sm:text-2xl font-bold text-brand-goldLight tracking-wide">
                      {category.label}
                    </h2>
                    <span className="text-[11px] bg-brand-card border border-brand-border px-2.5 py-0.5 rounded-full text-brand-muted font-bold shrink-0">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
                    {items.map((item) => (
                      <MenuCard key={item.id} item={item} />
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-5">
            {filteredItems.map((item) => (
              <MenuCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </main>

      <ReviewsSection />
      <Footer />

      {/* Cart Drawer, AI Assistant & Floating Cart Mobile Pill */}
      <CartDrawer />
      <ChatWidget />
      <FloatingCartButton />
    </div>
  );
}

export default function App() {
  return (
    <CartProvider>
      <MenuApp />
    </CartProvider>
  );
}
