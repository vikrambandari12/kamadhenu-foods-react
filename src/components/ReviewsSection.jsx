import React, { useState, useEffect } from 'react';
import { Star, Quote, CheckCircle, MessageSquarePlus, Send, Trash2, Sparkles } from 'lucide-react';
import { CUSTOMER_REVIEWS, MENU_ITEMS } from '../data/menuData';

const STORAGE_KEY = 'kamadhenu_user_reviews';

const RATING_LABELS = {
  5: 'Loved it! Authentic & Fresh',
  4: 'Very Good Taste',
  3: 'Good Experience',
  2: 'Okay, Could Be Better',
  1: 'Needs Improvement',
};

export default function ReviewsSection() {
  const [userReviews, setUserReviews] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [item, setItem] = useState('Besan Laddu');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [justPosted, setJustPosted] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userReviews));
    } catch (err) {
      console.error('Could not save review:', err);
    }
  }, [userReviews]);

  const allReviews = [...userReviews, ...CUSTOMER_REVIEWS];

  const handleSubmit = (e) => {
    e.preventDefault();
    const cleanName = name.trim();
    const cleanComment = comment.trim();

    if (!cleanName) {
      setError('Please enter your name.');
      return;
    }
    if (cleanComment.length < 5) {
      setError('Please share a few words about your experience.');
      return;
    }

    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-IN', {
      month: 'long',
      year: 'numeric',
    });

    const newReview = {
      id: `user-${Date.now()}`,
      name: cleanName,
      location: location.trim() || 'India',
      rating,
      date: formattedDate,
      comment: cleanComment,
      item: item || 'Kamadhenu Delicacies',
      isUserSubmitted: true,
    };

    setUserReviews((prev) => [newReview, ...prev]);
    setName('');
    setLocation('');
    setComment('');
    setRating(5);
    setError('');
    setJustPosted(true);
    setTimeout(() => setJustPosted(false), 3000);
  };

  const handleDeleteUserReview = (id) => {
    setUserReviews((prev) => prev.filter((r) => r.id !== id));
  };

  const activeStars = hoverRating || rating;

  return (
    <section id="customer-reviews" className="w-full max-w-6xl mx-auto px-3 sm:px-4 mt-10 sm:mt-16">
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
        {allReviews.map((rev) => (
          <div
            key={rev.id}
            className={`flex flex-col justify-between p-5 rounded-2xl bg-gradient-to-b from-brand-card/70 to-brand-dark/90 border shadow-lg relative group transition ${
              rev.isUserSubmitted
                ? 'border-brand-gold/70 shadow-gold-glow animate-bubble-in'
                : 'border-brand-border/60 hover:border-brand-gold/50'
            }`}
          >
            <div>
              {/* Stars & Quote */}
              <div className="flex items-center justify-between mb-3">
                <div className="flex text-amber-400">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  {rev.isUserSubmitted && (
                    <button
                      type="button"
                      onClick={() => handleDeleteUserReview(rev.id)}
                      className="text-brand-muted hover:text-red-400 p-1 rounded-lg transition"
                      title="Remove your review"
                      aria-label="Remove your review"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                  <Quote className="w-4 h-4 text-brand-gold/30 group-hover:text-brand-gold/60 transition" />
                </div>
              </div>

              {/* Text */}
              <p className="text-xs text-brand-cream/90 leading-relaxed italic">
                "{rev.comment}"
              </p>
            </div>

            {/* Author */}
            <div className="mt-4 pt-3 border-t border-brand-border/40">
              <div className="flex items-center justify-between gap-1.5">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span className="text-xs font-bold text-brand-goldLight truncate">
                    {rev.name}
                  </span>
                  <CheckCircle className="w-3 h-3 text-emerald-400 shrink-0" title="Verified Customer" />
                </div>
                {rev.isUserSubmitted && (
                  <span className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-brand-gold/20 text-brand-goldLight font-bold shrink-0">
                    New
                  </span>
                )}
              </div>
              <div className="text-[10px] text-brand-muted flex items-center justify-between gap-2 mt-0.5">
                <span className="truncate">{rev.location}</span>
                <span className="italic text-brand-gold/70 truncate">{rev.item}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Add Comment / Share Your Experience Card */}
      <div className="mt-8 p-5 sm:p-7 rounded-3xl bg-gradient-to-br from-[#3a1600]/90 via-brand-dark/95 to-[#250d00] border border-brand-gold/40 shadow-gold-glow">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-brand-gold/20 border border-brand-gold/40 flex items-center justify-center text-brand-gold shrink-0">
              <MessageSquarePlus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-playfair text-lg sm:text-xl font-bold text-brand-goldLight">
                Share Your Taste Experience
              </h3>
              <p className="text-xs text-brand-cream/75">
                Tried our sweets, snacks, pickles, or podis? Express how you felt — your comment appears right above!
              </p>
            </div>
          </div>

          {justPosted && (
            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold animate-bubble-in">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Thank you! Your comment is live.</span>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Interactive Star Picker */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-muted">
              Your Rating:
            </span>
            <div className="flex items-center gap-1" role="radiogroup" aria-label="Select star rating">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  onMouseEnter={() => setHoverRating(star)}
                  onMouseLeave={() => setHoverRating(0)}
                  aria-label={`Rate ${star} out of 5 stars`}
                  className="p-1 rounded-lg transition-transform hover:scale-110 active:scale-95"
                >
                  <Star
                    className={`w-6 h-6 transition-colors ${
                      star <= activeStars
                        ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_6px_rgba(251,191,36,0.45)]'
                        : 'text-brand-muted/50'
                    }`}
                  />
                </button>
              ))}
            </div>
            <span className="text-xs font-semibold text-brand-goldLight">
              {RATING_LABELS[activeStars]}
            </span>
          </div>

          {/* Name, City & Item */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="review-name" className="block text-[11px] font-bold text-brand-muted uppercase tracking-wider mb-1">
                Your Name *
              </label>
              <input
                id="review-name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (error) setError('');
                }}
                placeholder="e.g. Anitha Rao"
                maxLength={60}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-brand-dark/90 border border-brand-border focus:border-brand-gold text-base sm:text-sm text-brand-cream placeholder-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-gold transition"
              />
            </div>

            <div>
              <label htmlFor="review-location" className="block text-[11px] font-bold text-brand-muted uppercase tracking-wider mb-1">
                City / Location
              </label>
              <input
                id="review-location"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g. Hyderabad"
                maxLength={50}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-brand-dark/90 border border-brand-border focus:border-brand-gold text-base sm:text-sm text-brand-cream placeholder-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-gold transition"
              />
            </div>

            <div>
              <label htmlFor="review-item" className="block text-[11px] font-bold text-brand-muted uppercase tracking-wider mb-1">
                Item Ordered
              </label>
              <select
                id="review-item"
                value={item}
                onChange={(e) => setItem(e.target.value)}
                className="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl bg-brand-dark/90 border border-brand-border focus:border-brand-gold text-base sm:text-sm text-brand-cream focus:outline-none focus:ring-1 focus:ring-brand-gold transition"
              >
                {MENU_ITEMS.map((m) => (
                  <option key={m.id} value={m.name}>
                    {m.name}
                  </option>
                ))}
                <option value="Kamadhenu Delicacies">Overall Kamadhenu Experience</option>
              </select>
            </div>
          </div>

          {/* Comment Textarea */}
          <div>
            <label htmlFor="review-comment" className="block text-[11px] font-bold text-brand-muted uppercase tracking-wider mb-1">
              Your Comment / Feelings *
            </label>
            <textarea
              id="review-comment"
              rows={3}
              value={comment}
              onChange={(e) => {
                setComment(e.target.value);
                if (error) setError('');
              }}
              placeholder="Tell us how you loved the authentic taste, freshness, aroma, or packaging..."
              maxLength={350}
              className="w-full px-3.5 py-2.5 rounded-xl bg-brand-dark/90 border border-brand-border focus:border-brand-gold text-base sm:text-sm text-brand-cream placeholder-brand-muted/60 focus:outline-none focus:ring-1 focus:ring-brand-gold transition resize-y"
            />
            <div className="flex items-center justify-between mt-1">
              <span className="text-xs text-red-400">{error}</span>
              <span className="text-[11px] text-brand-muted">{comment.length}/350</span>
            </div>
          </div>

          {/* Submit */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-xl bg-gradient-to-r from-brand-gold to-amber-600 hover:from-amber-500 hover:to-brand-gold text-brand-dark font-extrabold text-xs sm:text-sm shadow-gold-glow hover:shadow-gold-glow-lg transition active:scale-95"
            >
              <Send className="w-4 h-4" />
              <span>Post Your Comment</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
