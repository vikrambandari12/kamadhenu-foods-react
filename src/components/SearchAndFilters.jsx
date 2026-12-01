import React from 'react';
import { Search, X, Sparkles, Candy, Cookie, UtensilsCrossed, Flame } from 'lucide-react';
import { CATEGORIES } from '../data/menuData';

const iconMap = {
  Sparkles: Sparkles,
  Candy: Candy,
  Cookie: Cookie,
  UtensilsCrossed: UtensilsCrossed,
  Flame: Flame,
};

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
    <div className="max-w-6xl mx-auto px-4 mt-8">
      {/* Search Bar + Veg Toggle */}
      <div className="flex flex-col md:flex-row items-center gap-3">
        {/* Search Input */}
        <div className="relative w-full flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-brand-muted" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items by name (e.g. Besan Laddu, Chicken Pickle, Flaxseed, Murukkulu)..."
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-brand-dark/90 border border-brand-border text-brand-cream placeholder-brand-muted/70 text-sm focus:outline-none focus:border-brand-gold focus:ring-1 focus:ring-brand-gold shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-brand-muted hover:text-brand-cream p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Veg Only Toggle */}
        <button
          onClick={() => setVegOnly(!vegOnly)}
          className={`shrink-0 flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border text-xs sm:text-sm font-semibold transition ${
            vegOnly
              ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-[0_0_15px_rgba(16,185,129,0.25)]'
              : 'bg-brand-dark/80 border-brand-border text-brand-cream/70 hover:text-brand-cream hover:border-brand-gold/50'
          }`}
        >
          <span className="w-3.5 h-3.5 rounded-sm border-2 border-emerald-500 flex items-center justify-center p-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
          </span>
          <span>100% Veg Items Only</span>
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 mt-4 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const Icon = iconMap[cat.icon] || Sparkles;
          const isActive = activeCategory === cat.id;

          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-brand-gold to-amber-600 text-brand-dark shadow-gold-glow scale-[1.02]'
                  : 'bg-brand-card/70 hover:bg-brand-card text-brand-cream/80 hover:text-brand-cream border border-brand-border/60'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Results Info */}
      <div className="flex items-center justify-between text-xs text-brand-muted mt-3 px-1">
        <span>Showing {totalResults} delicious items</span>
        {searchQuery && (
          <span>Filtering by "{searchQuery}"</span>
        )}
      </div>
    </div>
  );
}
