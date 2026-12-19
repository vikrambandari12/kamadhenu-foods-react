import React from 'react';
import { Phone, MessageCircle, Heart, Package, Sparkles } from 'lucide-react';
import { DISPLAY_PHONE, PHONE_NUMBER } from '../data/menuData';

export default function Footer() {
  return (
    <footer className="w-full mt-12 sm:mt-20 border-t-2 border-brand-gold/40 bg-gradient-to-b from-[#200b00] to-[#120500] text-brand-cream/80 pt-10 sm:pt-12 pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-12">
      {/* Bulk Orders Callout */}
      <div className="max-w-4xl mx-auto px-3 sm:px-4 text-center mb-10">
        <div className="p-5 sm:p-6 rounded-3xl bg-gradient-to-r from-brand-card via-amber-950/80 to-brand-card border border-brand-gold/50 shadow-gold-glow">
          <div className="w-12 h-12 mx-auto rounded-full bg-brand-gold/20 flex items-center justify-center text-brand-gold mb-3">
            <Package className="w-6 h-6" />
          </div>
          <h3 className="font-playfair text-xl sm:text-2xl font-bold text-brand-goldLight">
            📦 Bulk & Event Orders Accepted
          </h3>
          <p className="text-xs sm:text-sm text-brand-cream/90 max-w-xl mx-auto mt-2 leading-relaxed">
            Planning a Wedding, Gruhapravesam, Birthday, or Festival gathering? We specialize in large custom orders of pure ghee laddus, crunchy savories, and pickles with custom festive packaging.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/${PHONE_NUMBER}?text=Hi%20%F0%9F%91%8B,%20I%20would%20like%20to%20discuss%20a%20Bulk%20Order%20for%20an%20event.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25d366] hover:bg-[#20ba59] text-black font-extrabold text-xs transition shadow-md"
            >
              <MessageCircle className="w-4 h-4 fill-black" />
              <span>Discuss Bulk Order on WhatsApp</span>
            </a>
            <a
              href={`tel:+${PHONE_NUMBER}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-brand-dark hover:bg-black border border-brand-gold/50 text-brand-goldLight font-bold text-xs transition"
            >
              <Phone className="w-4 h-4" />
              <span>Call: {DISPLAY_PHONE}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-xs leading-relaxed border-b border-brand-border/40 pb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <img
              src="/kamadhenu_snacks/kamadenu-bg-less.png"
              alt="Logo"
              className="w-10 h-10 object-contain"
            />
            <span className="font-playfair text-lg font-bold text-brand-goldLight">
              Kamadhenu Foods
            </span>
          </div>
          <p className="text-brand-muted">
            Serving traditional Andhra homemade delicacies prepared with generational recipes, cold-pressed oils, pure desi ghee, and genuine passion.
          </p>
        </div>

        <div>
          <h4 className="font-bold text-brand-goldLight uppercase tracking-wider mb-2">
            Our Quality Promise
          </h4>
          <ul className="space-y-1.5 text-brand-cream/70">
            <li className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>100% Traditional Handcrafted Preparations</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Zero Palm Oil, Preservatives, or Artificial Colors</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Hygienic Home Kitchen Environment</span>
            </li>
            <li className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Spill-proof Food Grade Vacuum Sealed Packaging</span>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold text-brand-goldLight uppercase tracking-wider mb-2">
            Direct Contact
          </h4>
          <p className="text-brand-cream/80">
            Phone & WhatsApp: <strong>{DISPLAY_PHONE}</strong>
          </p>
          <p className="text-brand-muted mt-1">
            Orders shipped across Telangana, Andhra Pradesh, and all Indian metro hubs. International travel packaging available on request.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 mt-6 text-center text-xs text-brand-muted flex flex-col sm:flex-row items-center justify-between gap-2">
        <p>© 2026 Kamadhenu Foods • Pure • Traditional • Homemade</p>
        <p className="flex items-center gap-1">
          Handcrafted with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" /> for authentic flavor lovers
        </p>
      </div>
    </footer>
  );
}
