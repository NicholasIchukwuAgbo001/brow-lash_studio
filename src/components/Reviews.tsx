import React, { useState } from 'react';
import { TESTIMONIALS } from '../data';
import { Star, Quote, ArrowLeft, ArrowRight, Sparkles } from 'lucide-react';

export default function Reviews() {
  const [activeIndex, setActiveIndex] = useState(0);

  const prevReview = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="reviews" className="py-24 bg-gradient-to-tr from-[#fffbfc] to-[#fbf7f4] text-stone-900 border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.25em] text-amber-700/80 uppercase font-medium">
            Client Selfies & Stories
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-[#1c1615] mt-3">
            Trusted by Modern <span className="italic">Glow-getters</span>
          </h2>
          <div className="w-12 h-0.5 bg-amber-400/40 mx-auto mt-4 mb-5" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
            Read real feedback from our high-profile beauty advocates who rely on BL Brow & Lash Studio in their pristine everyday profiles.
          </p>
        </div>

        <div className="max-w-4xl mx-auto relative px-4">
          
          {/* Main active reviews slider display */}
          <div className="relative bg-white border border-stone-200/40 rounded-3xl p-8 sm:p-14 shadow-lg flex flex-col sm:flex-row items-center gap-8 duration-300">
            
            {/* Left side: quote icon, image */}
            <div className="relative shrink-0 text-center">
              <div className="w-24 h-24 rounded-full overflow-hidden shadow-md mx-auto border-2 border-[#fff0eb]">
                <img
                  src={TESTIMONIALS[activeIndex].image}
                  alt={TESTIMONIALS[activeIndex].name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Stars ratings */}
              <div className="flex items-center justify-center gap-0.5 mt-4 text-[#e0a618]">
                {[...Array(TESTIMONIALS[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              
              <Quote className="absolute -top-3 -left-3 w-8 h-8 text-[#faeae4] -z-0 transform -scale-x-100" />
            </div>

            {/* Right side: text and references */}
            <div className="flex-1 text-center sm:text-left">
              <span className="font-sans text-[10px] uppercase font-mono tracking-widest text-[#cca022] bg-[#fcf5f1] px-2.5 py-1 rounded inline-block mb-3">
                Verified Appointment Review
              </span>
              <p className="font-serif text-md sm:text-lg font-light text-stone-800 leading-relaxed italic mb-6">
                "{TESTIMONIALS[activeIndex].text}"
              </p>
              
              <div>
                <h4 className="font-sans font-bold text-sm tracking-wide text-stone-900">
                  {TESTIMONIALS[activeIndex].name}
                </h4>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2.5 mt-1">
                  <span className="font-sans text-[11px] text-stone-400 font-light leading-none">
                    Session: {TESTIMONIALS[activeIndex].service}
                  </span>
                  <span className="hidden sm:inline text-stone-300">•</span>
                  <span className="font-mono text-[10px] text-stone-400">
                    {TESTIMONIALS[activeIndex].date}
                  </span>
                </div>
              </div>
            </div>

          </div>

          {/* Slider control buttons */}
          <div className="flex justify-center items-center gap-5 mt-10">
            <button
              onClick={prevReview}
              className="w-11 h-11 rounded-full bg-white border border-stone-200/55 flex items-center justify-center hover:bg-stone-50 hover:border-stone-300 text-stone-700 hover:text-stone-950 transition-all shadow-sm shrink-0"
              aria-label="Previous Review"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            
            <div className="text-stone-400 font-mono text-[11px]">
              {activeIndex + 1} / {TESTIMONIALS.length}
            </div>

            <button
              onClick={nextReview}
              className="w-11 h-11 rounded-full bg-white border border-stone-200/55 flex items-center justify-center hover:bg-stone-50 hover:border-stone-300 text-stone-700 hover:text-stone-950 transition-all shadow-sm shrink-0"
              aria-label="Next Review"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Floating review count footer line badge */}
        <div className="mt-16 text-center max-w-sm mx-auto p-4 bg-white/40 rounded-2xl border border-stone-200/20 text-xs text-stone-500 font-mono tracking-wide flex items-center justify-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Google Review Profile: <strong>4.9 / 5.0 (460+ Verified Bookings)</strong></span>
        </div>

      </div>
    </section>
  );
}
