import React, { useState } from 'react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { Eye, Sparkles, Check, Heart, Shield, Percent, HelpCircle } from 'lucide-react';

interface ServicesListProps {
  onServiceSelect: (service: Service) => void;
  onBookClick: () => void;
}

export default function ServicesList({ onServiceSelect, onBookClick }: ServicesListProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [cartEstimate, setCartEstimate] = useState<Service[]>([]);

  const categories = [
    { id: 'all', name: 'All Services' },
    { id: 'threading-waxing', name: 'Threading & Waxing' },
    { id: 'tinting', name: 'Tinting & Lifts' },
    { id: 'lashes', name: 'Lash Extensions' },
    { id: 'facials', name: 'Facials & Skincare' },
  ];

  const filteredServices = selectedCategory === 'all'
    ? SERVICES
    : SERVICES.filter(s => s.category === selectedCategory);

  const toggleCartEstimate = (service: Service) => {
    if (cartEstimate.some(item => item.id === service.id)) {
      setCartEstimate(cartEstimate.filter(item => item.id !== service.id));
    } else {
      setCartEstimate([...cartEstimate, service]);
    }
  };

  const totalEstimate = cartEstimate.reduce((sum, item) => sum + item.price, 0);

  return (
    <section id="services" className="py-24 bg-[#fdfaf7] text-stone-900 border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.25em] text-amber-700/80 uppercase font-medium">
            Discover Your Transformation
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-[#1c1615] mt-3">
            Premium Studio <span className="italic">Services</span>
          </h2>
          <div className="w-12 h-0.5 bg-amber-400/40 mx-auto mt-4 mb-5" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
            Delve into our hand-curated menu of luxurious, hygienic brow sculpts, long-lasting fluttery mink lashes, and radiance-boosting facials.
          </p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full font-sans text-xs uppercase tracking-widest transition-all duration-300 ${
                selectedCategory === cat.id
                  ? 'bg-[#1e1918] text-white shadow-md'
                  : 'bg-stone-100 hover:bg-stone-200/50 text-stone-700'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Services Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => {
            const isAdded = cartEstimate.some(item => item.id === service.id);
            return (
              <div
                key={service.id}
                className="group relative rounded-2xl bg-white border border-stone-200/40 p-5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Service Image banner */}
                  <div className="relative w-full h-44 rounded-xl overflow-hidden mb-5">
                    <img
                      src={service.image}
                      alt={service.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 brightness-[0.98]"
                    />
                    {service.popular && (
                      <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-[#faeae4]/90 backdrop-blur-sm border border-[#e8d2ca]/50 shadow-sm flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-amber-700 animate-spin" />
                        <span className="text-[9px] uppercase tracking-widest text-amber-800 font-semibold font-sans">
                          Most Popular
                        </span>
                      </div>
                    )}
                    <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md text-white font-mono text-xs">
                      {service.duration}
                    </div>
                  </div>

                  {/* Title & Price */}
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-serif text-lg tracking-wide text-stone-900 group-hover:text-amber-800 transition-colors">
                      {service.name}
                    </h3>
                    <div className="font-serif text-xl font-light text-[#1c1615]">
                      ${service.price}
                    </div>
                  </div>

                  {/* Description */}
                  <p className="font-sans font-light text-xs text-stone-500 leading-relaxed mb-6">
                    {service.description}
                  </p>
                </div>

                {/* Card actions */}
                <div className="flex items-center gap-2 mt-auto pt-3 border-t border-stone-100">
                  <button
                    onClick={() => toggleCartEstimate(service)}
                    className={`flex-1 py-2.5 px-4 rounded-full text-center font-sans tracking-widest text-[10px] uppercase font-medium transition-all duration-200 ${
                      isAdded
                        ? 'bg-amber-100 text-amber-900 font-semibold flex items-center justify-center gap-1.5'
                        : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border border-stone-200/30'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-3.5 h-3.5" /> Est. Added
                      </>
                    ) : (
                      '+ Add to Estimate'
                    )}
                  </button>
                  <button
                    onClick={() => {
                      onServiceSelect(service);
                      onBookClick();
                    }}
                    className="py-2.5 px-4 rounded-full bg-[#1e1918] hover:bg-stone-800 text-white font-sans text-[10px] tracking-widest uppercase font-medium transition-all duration-200"
                  >
                    Book
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* HIGH-CONVERSION INTERACTIVE COST CALCULATOR */}
        <div className="mt-20 bg-gradient-to-tr from-[#1e1716] to-[#2c2221] text-white rounded-3xl p-8 sm:p-12 relative overflow-hidden shadow-xl border border-white/5">
          <div className="absolute inset-x-0 bottom-0 top-0 bg-[radial-gradient(circle_at_top_right,rgba(245,158,11,0.05),transparent)] pointer-events-none" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7">
              <span className="text-[10px] tracking-[0.25em] text-amber-200 uppercase font-light font-sans flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400/20" /> Perfect Glow-up combo
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-wide text-stone-100 mt-2 mb-4">
                Bespoke Group Treatment Planner
              </h3>
              <p className="font-sans font-light text-xs sm:text-sm text-stone-300 leading-relaxed mb-6">
                Most gorgeous transformations combine both styling (e.g., individual lash mink extensions) and shaping (microbrow threading + custom tint). Add items using the <span className="text-amber-200 font-mono">“+ Add to Estimate”</span> buttons above to tally your custom package! We accept Apple Pay, Visa, Mastercard, and Zelle.
              </p>

              <div className="flex flex-wrap gap-2.5">
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] tracking-wider text-stone-300 uppercase">
                  <Shield className="w-3 h-3 text-amber-300" />
                  Hygienic Sterilized Tools
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] tracking-wider text-stone-300 uppercase">
                  <Percent className="w-3 h-3 text-amber-300" />
                  Combine 3+ services: Save 10%
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] tracking-wider text-stone-300 uppercase">
                  <HelpCircle className="w-3 h-3 text-amber-300" />
                  Tues-Sat 10am-6pm Only
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/5 backdrop-blur-md rounded-2xl border border-white/10 p-6 flex flex-col justify-between h-full">
              <div>
                <span className="text-[9px] uppercase tracking-widest text-[#e8d2ca] font-mono block mb-3">
                  Summary of your selections ({cartEstimate.length} items)
                </span>
                {cartEstimate.length === 0 ? (
                  <div className="text-stone-400 text-xs font-light italic py-8 text-center border-b border-white/10">
                    Your estimated package is empty. Select services above.
                  </div>
                ) : (
                  <div className="max-h-40 overflow-y-auto space-y-2 mb-4 pb-4 border-b border-white/10 pr-2">
                    {cartEstimate.map((item) => (
                      <div key={item.id} className="flex justify-between items-center text-xs">
                        <span className="text-stone-200 truncate pr-4">{item.name}</span>
                        <div className="flex items-center gap-2">
                          <span className="text-stone-300 text-[11px] font-mono">${item.price}</span>
                          <button
                            onClick={() => toggleCartEstimate(item)}
                            className="text-stone-500 hover:text-red-400 text-xs font-bold leading-none"
                            title="Remove"
                          >
                            ×
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="pt-2">
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-xs text-stone-300 uppercase font-sans font-light">Subtotal Estimated</span>
                  <span className="text-2xl font-serif text-[#e8d2ca] font-semibold">${totalEstimate}</span>
                </div>
                <button
                  id="estimate-book-btn"
                  onClick={onBookClick}
                  disabled={cartEstimate.length === 0}
                  className={`w-full py-3.5 rounded-full text-center font-sans font-semibold tracking-widest uppercase text-xs transition-all duration-300 flex items-center justify-center gap-2 ${
                    cartEstimate.length === 0
                      ? 'bg-white/10 text-stone-500 cursor-not-allowed border border-white/5'
                      : 'bg-[#e8d2ca] hover:bg-[#e2c1b7] text-stone-900 hover:shadow-lg'
                  }`}
                >
                  Book My Selected Combo
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
