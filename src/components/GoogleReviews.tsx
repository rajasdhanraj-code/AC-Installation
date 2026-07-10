import React, { useState, useEffect, useRef } from 'react';
import { REVIEWS } from '../data';
import { Star, ChevronLeft, ChevronRight, CheckCircle2, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function GoogleReviews() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const autoPlayRef = useRef<(() => void) | null>(null);

  const handlePrev = () => {
    setCurrentIndex(prev => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex(prev => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  // Implement auto sliding carousel
  autoPlayRef.current = handleNext;

  useEffect(() => {
    const play = () => {
      if (autoPlayRef.current) {
        autoPlayRef.current();
      }
    };
    const interval = setInterval(play, 5000);
    return () => clearInterval(interval);
  }, []);

  const currentReview = REVIEWS[currentIndex];

  return (
    <section className="py-24 bg-slate-300 overflow-hidden border-y border-slate-400/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Google Ratings Trust Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Summary and badges */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 bg-amber-50 border border-amber-100/60 px-3.5 py-1.5 rounded-full"
            >
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-600">
                Pune's Top-Rated AC Service
              </span>
            </motion.div>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
              Over 63+ Verified 5-Star Google Reviews
            </h2>
            
            <p className="text-slate-500 text-sm sm:text-base leading-relaxed">
              We take extreme pride in maintaining comfortable, energy-efficient cooling environments. Read some of our real, verified customer feedback from Google Business Profile.
            </p>

            {/* Google Ratings Summary Box with soft neumorphic feel */}
            <div className="flex items-center space-x-4 bg-white p-6 rounded-2xl border border-slate-200/50 shadow-lg shadow-slate-100/50 max-w-xs">
              {/* Google G Logo Badge */}
              <div className="flex items-center justify-center w-12 h-12 bg-slate-50 rounded-xl text-slate-800 font-black text-2xl border border-slate-200/40">
                G
              </div>
              <div>
                <div className="flex items-center space-x-0.5 text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4.5 h-4.5 fill-current" />
                  ))}
                </div>
                <div className="text-sm font-black text-slate-950 mt-1">5.0 Star Rating</div>
                <div className="text-xs text-slate-400 font-medium">63 Verified reviews</div>
              </div>
            </div>
          </div>

          {/* Right Column: Premium Review Card with Quote, Glassmorphism and Auto sliding */}
          <div className="lg:col-span-7 relative flex flex-col items-center">
            
            {/* Background design elements */}
            <div className="absolute w-[400px] h-[400px] rounded-full bg-blue-50/50 -z-10 blur-3xl" />

            <div className="w-full relative bg-white/90 backdrop-blur-xl border border-slate-200/60 p-8 sm:p-12 rounded-[2rem] shadow-2xl shadow-slate-100/80 overflow-hidden">
              {/* Decorative Large Quotation Mark */}
              <div className="absolute top-6 right-8 text-slate-100 pointer-events-none -z-0 select-none">
                <Quote className="w-24 h-24 stroke-[0.5]" />
              </div>

              <div className="relative z-10 space-y-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentIndex}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="space-y-6"
                  >
                    {/* Stars indicator */}
                    <div className="flex items-center space-x-1 text-amber-500">
                      {[...Array(currentReview.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" />
                      ))}
                    </div>

                    {/* Review text block */}
                    <blockquote className="text-base sm:text-lg text-slate-800 font-medium leading-relaxed italic">
                      "{currentReview.text}"
                    </blockquote>

                    {/* Author & verification details */}
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-slate-100">
                      <div className="flex items-center space-x-3.5">
                        <img
                          src={currentReview.avatarUrl}
                          alt={`${currentReview.author} in Pune`}
                          referrerPolicy="no-referrer"
                          className="w-12 h-12 rounded-full object-cover border border-slate-200"
                        />
                        <div>
                          <h4 className="text-sm font-bold text-slate-900">{currentReview.author}</h4>
                          <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider mt-0.5">Verified Local Guide</p>
                        </div>
                      </div>

                      {/* Google Verified Badge */}
                      <div className="flex items-center space-x-1.5 text-[10px] font-extrabold tracking-widest uppercase text-emerald-600 bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-full">
                        <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                        <span>Google Business Review</span>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Slider Controls */}
                <div className="flex items-center justify-between pt-6 border-t border-slate-100">
                  <span className="text-xs text-slate-400 font-bold tracking-widest uppercase">
                    0{currentIndex + 1} / 0{REVIEWS.length}
                  </span>
                  
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={handlePrev}
                      className="p-3 bg-slate-50 border border-slate-200/60 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-full transition-all cursor-pointer shadow-sm active:scale-95"
                      aria-label="Previous Review"
                    >
                      <ChevronLeft className="w-4.5 h-4.5" />
                    </button>
                    <button
                      onClick={handleNext}
                      className="p-3 bg-slate-50 border border-slate-200/60 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-full transition-all cursor-pointer shadow-sm active:scale-95"
                      aria-label="Next Review"
                    >
                      <ChevronRight className="w-4.5 h-4.5" />
                    </button>
                  </div>
                </div>

              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
