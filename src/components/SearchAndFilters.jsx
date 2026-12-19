import React from 'react';
import { Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/menuData';

export default function SearchAndFilters({
  searchQuery,
  setSearchQuery,
  activeCategory,
  setActiveCategory,
  vegOnly,
  setVegOnly,
  totalResults,
}) {
  return (
    <div className="w-full max-w-6xl mx-auto px-3 sm:px-4 mt-4 sm:mt-6">
      {/* Search Bar + Veg Toggle on Single Responsive Row */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-0">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search sweets, snacks, pickles, podi..."
            aria-label="Search menu items"
            className="w-full min-h-[44px] pl-10 pr-9 py-2.5 rounded-2xl bg-brand-dark/90 border border-brand-border text-base sm:text-sm text-brand-cream placeholder-brand-muted/70 focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold shadow-inner"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-cream p-1.5"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Veg Only Toggle */}
        <button
          type="button"
          onClick={() => setVegOnly(!vegOnly)}
          aria-pressed={vegOnly}
          className={`shrink-0 flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 min-h-[44px] rounded-2xl border text-xs sm:text-sm font-semibold whitespace-nowrap transition active:scale-95 ${
            vegOnly
              ? 'bg-emerald-950/85 border-emerald-500 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
              : 'bg-brand-dark/80 border-brand-border text-brand-cream/80 hover:text-brand-cream hover:border-brand-gold/50'
          }`}
        >
          <span className="w-3.5 h-3.5 rounded-sm border-2 border-emerald-500 flex items-center justify-center p-0.5 shrink-0">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          </span>
          <span className="sm:hidden">Veg</span>
          <span className="hidden sm:inline">Veg Only</span>
        </button>
      </div>

      {/* Sticky Category Tabs on Mobile */}
      <div className="sticky top-14 sm:static z-30 bg-brand-bg/95 sm:bg-transparent backdrop-blur-md sm:backdrop-blur-none -mx-3 px-3 sm:mx-0 sm:px-0 py-2.5 sm:py-0 sm:mt-4 border-b border-brand-border/30 sm:border-0">
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none snap-x">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`snap-start shrink-0 flex items-center gap-1.5 px-3.5 sm:px-4 min-h-[40px] rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 active:scale-95 ${
                  isActive
                    ? 'bg-gradient-to-r from-brand-gold to-amber-600 text-brand-dark shadow-gold-glow'
                    : 'bg-brand-card/75 hover:bg-brand-card text-brand-cream/85 hover:text-brand-cream border border-brand-border/60'
                }`}
              >
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between text-[11px] sm:text-xs text-brand-muted mt-2.5 px-0.5">
        <span>Showing {totalResults} delicious items</span>
        {searchQuery && <span className="truncate max-w-[55%]">Filtering by "{searchQuery}"</span>}
      </div>
    </div>
  );
}
