import React from 'react';
import { Star, Quote, CheckCircle } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/menuData';

export default function ReviewsSection() {
  return (
    <section className="max-w-6xl mx-auto px-4 mt-16">
      {/* Section Header */}
      <div className="text-center space-y-2 mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-brand-gold/20 border border-brand-gold/40 text-brand-goldLight text-xs font-bold uppercase tracking-wider">
          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
          <span>Real Customer Feedback</span>
        </div>
        <h2 className="font-playfair text-2xl sm:text-3xl font-bold text-brand-goldLight">
          Loved by 650+ Families Across India & Overseas
        </h2>
        <p className="text-xs sm:text-sm text-brand-muted max-w-lg mx-auto">
          Here is what our patrons have to say about our homemade Andhra authenticity, taste, and freshness.
        </p>
      </div>

      {/* Grid of Reviews */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {CUSTOMER_REVIEWS.map((rev) => (
          <div
            key={rev.id}
            className="flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-b from-brand-card/70 to-brand-dark/90 border border-brand-border/60 shadow-lg relative group hover:border-brand-gold/50 transition"
          >
            <div>
              {/* Stars & Quote */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <Quote className="w-4 h-4 text-brand-gold/30 group-hover:text-brand-gold/60 transition" />
              </div>

              {/* Text */}
              <p className="text-xs text-brand-cream/90 leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>

            {/* Author */}
            <div className="mt-4 pt-3 border-t border-brand-border/40">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-brand-goldLight">
                  {rev.name}
                </span>
                <CheckCircle className="w-3 h-3 text-emerald-400" title="Verified Customer" />
              </div>
              <div className="text-[10px] text-brand-muted flex items-center justify-between mt-0.5">
                <span>{rev.location}</span>
                <span className="italic text-brand-gold/70">{rev.item}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
