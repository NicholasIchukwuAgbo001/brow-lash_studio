import React, { useState } from 'react';
import { SERVICES } from '../data';
import { Service } from '../types';
import { Sparkles, ArrowRight, Heart, Calendar, Gift, CheckCircle2 } from 'lucide-react';

interface PricingProps {
  onBookClick: () => void;
  onSelectServiceAndBook: (service: Service) => void;
}

export default function Pricing({ onBookClick, onSelectServiceAndBook }: PricingProps) {
  const [activeCategoryTab, setActiveCategoryTab] = useState<'all' | 'lashes' | 'brows' | 'facials'>('all');

  // Elite pre-packed combinations for luxury feel and high conversion
  const luxuryPackages = [
    {
      title: "The Signature Glow-Up",
      subtitle: "Most Popular Transformation",
      price: 49,
      regularPrice: 57,
      popular: true,
      services: [
        "Brow Shaping & Mapping Threading ($10 value)",
        "Organic Brow Custom Tinting ($12 value)",
        "Individual Lash Extensions Natural Set ($22 value)",
        "Free Post-Care Spooley & Lash Cleansing brush ($13 value)"
      ],
      description: "Our #1 most-requested look. Specially orchestrated to frame your eyes, giving deep dramatic lashes paired with symmetric defined brow arches.",
      matchedServiceId: 'lash-individual-natural'
    },
    {
      title: "Mink Royal Extension Set",
      subtitle: "The Red Carpet Standard",
      price: 110,
      regularPrice: 137,
      popular: false,
      services: [
        "Mink Luxe Extensions Full Set ($90 value)",
        "Symmetric Brow Shaping / Threading ($10 value)",
        "Hydrating Collagen Eye Lip Jelly Masks ($22 value)",
        "Organic Brow Custom Tinting ($12 value)"
      ],
      description: "Ultimate weightless volume and symmetry. Replicates natural fluffy eyelashes with premium silk mink extensions that stay flawless for 6 full weeks.",
      matchedServiceId: 'mink-exclusive-fullset'
    },
    {
      title: "Lash Lift & Facial Radiance",
      subtitle: "The Bare-Faced Refresh",
      price: 60,
      regularPrice: 70,
      popular: false,
      services: [
        "Lash Lift or Individual Natural ($22 value)",
        "Aroma Express Skin Facials ($25 value)",
        "Custom Brow Tinting Dye ($12 value)",
        "Infographic Lash Hydration Guide"
      ],
      description: "Ideal for a clean, elegant, summer spa glowing look. Nourishes deep skin barriers while curling natural lashes upwards.",
      matchedServiceId: 'facial-express'
    }
  ];

  const categories = [
    { id: 'all', title: "Full Menu Highlight" },
    { id: 'threading-waxing', title: "Threading / Waxing" },
    { id: 'tinting', title: "Tinting & Lifts" },
    { id: 'lashes', title: "Lash Extensions" },
    { id: 'facials', title: "Facials Menu" },
    { id: 'body-wax', title: "Body Waxing" }
  ];

  const getFilteredServices = (catId: string) => {
    if (catId === 'all') {
      return SERVICES.filter(s => s.popular);
    }
    return SERVICES.filter(s => s.category === catId);
  };

  const handlePackageBooking = (pkg: typeof luxuryPackages[0]) => {
    const service = SERVICES.find(s => s.id === pkg.matchedServiceId);
    if (service) {
      onSelectServiceAndBook({
        ...service,
        name: `${pkg.title} Pack`,
        price: pkg.price
      });
    } else {
      onBookClick();
    }
  };

  return (
    <section id="pricing" className="py-24 bg-[#fffefe] text-stone-900 border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.25em] text-amber-700/80 uppercase font-medium">
            Signature Bundles & Price Sheet
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-[#1c1615] mt-3">
            Luxury Packages & <span className="italic">Pricing</span>
          </h2>
          <div className="w-12 h-0.5 bg-amber-400/40 mx-auto mt-4 mb-5" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
            Invest in long-lasting, wake-up-gorgeous symmetry. Browse our high-value bundled sets or consult our full à la carte beauty menu.
          </p>
        </div>

        {/* LUXURY COMBINATION PACKAGES (HIGH-CONVERSION SHIELDS) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {luxuryPackages.map((pkg, idx) => (
            <div
              key={idx}
              className={`relative rounded-3xl p-8 flex flex-col justify-between border transition-all duration-300 shadow-sm ${
                pkg.popular
                  ? 'bg-gradient-to-b from-[#fdf6f3] to-white border-amber-600/20 scale-105 lg:scale-105 z-10 shadow-md ring-1 ring-amber-500/15'
                  : 'bg-white border-stone-200/40 hover:border-stone-300'
              }`}
            >
              {pkg.popular && (
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 px-4 py-1.5 rounded-full bg-[#1e1918] text-white flex items-center gap-1.5 shadow">
                  <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
                  <span className="text-[9px] uppercase tracking-widest font-bold">Recommended Pack</span>
                </div>
              )}

              <div>
                <span className="text-[10px] uppercase tracking-widest text-amber-800 font-mono font-medium block mb-1">
                  {pkg.subtitle}
                </span>
                <h3 className="font-serif text-xl font-normal text-stone-900 mb-4 tracking-wide">
                  {pkg.title}
                </h3>
                <p className="font-sans font-light text-xs text-stone-500 leading-relaxed mb-6">
                  {pkg.description}
                </p>

                <div className="flex items-baseline gap-2 mb-6 pb-6 border-b border-stone-100">
                  <span className="font-serif text-3xl sm:text-4xl font-semibold text-stone-950">${pkg.price}</span>
                  {pkg.regularPrice && (
                    <span className="text-stone-400 text-sm line-through font-mono font-light">${pkg.regularPrice}</span>
                  )}
                  <span className="text-stone-400 text-[10px] tracking-wider uppercase font-sans">/ Session</span>
                </div>

                <ul className="space-y-3 mb-8">
                  {pkg.services.map((svc, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-2 text-xs font-sans text-stone-600 font-light">
                      <CheckCircle2 className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <span>{svc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handlePackageBooking(pkg)}
                className={`w-full py-3 rounded-full text-center font-sans font-semibold tracking-widest text-[11px] uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                  pkg.popular
                    ? 'bg-[#1e1918] hover:bg-stone-850 text-white hover:shadow-lg'
                    : 'bg-stone-50 hover:bg-stone-100 text-stone-800 border border-stone-200'
                }`}
              >
                <span>Book This Package</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        {/* FULL À LA CARTE TREATMENT MENU */}
        <div className="bg-[#faf7f4] rounded-3xl p-8 sm:p-12 border border-stone-200/50">
          <div className="max-w-3xl mx-auto">
            
            <div className="text-center mb-10">
              <span className="text-[10px] tracking-[0.25em] text-stone-500 uppercase font-mono mb-2 block">
                À La Carte Brochure
              </span>
              <h3 className="font-serif text-2xl font-light text-stone-950">
                Explore Full Studio Treatment Offerings
              </h3>
            </div>

            {/* Menu categories tabs slider inside the container */}
            <div className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-stone-200/45 pb-6">
              {categories.map((catTab) => (
                <button
                  key={catTab.id}
                  onClick={() => setActiveCategoryTab(catTab.id as any)}
                  className={`px-4 py-2 font-sans text-[11px] uppercase tracking-widest transition-colors duration-200 ${
                    activeCategoryTab === catTab.id
                      ? 'text-amber-800 font-bold border-b border-amber-600/50 pb-1.5'
                      : 'text-stone-500 font-light hover:text-stone-800'
                  }`}
                >
                  {catTab.title}
                </button>
              ))}
            </div>

            {/* Price list grid */}
            <div className="space-y-4">
              {getFilteredServices(activeCategoryTab).map((svc) => (
                <div
                  key={svc.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-xl hover:bg-white transition-all duration-200 group border border-transparent hover:border-stone-100"
                >
                  <div className="pr-4 mb-2 sm:mb-0">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-sm font-semibold text-stone-900 group-hover:text-amber-800 transition-colors">
                        {svc.name}
                      </span>
                      {svc.popular && (
                        <span className="px-2 py-0.5 rounded-full bg-amber-100 text-[8px] text-amber-900 uppercase font-bold tracking-widest shrink-0">
                          Popular
                        </span>
                      )}
                    </div>
                    <span className="font-sans text-xs text-stone-500 font-light mt-0.5 leading-relaxed block max-w-xl">
                      {svc.description}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 shrink-0 sm:self-center">
                    <span className="font-mono text-xs text-stone-400 uppercase tracking-wider">{svc.duration}</span>
                    <span className="font-serif text-base font-semibold text-stone-900">${svc.price}</span>
                    <button
                      onClick={() => onSelectServiceAndBook(svc)}
                      className="px-3.5 py-1.5 rounded-full bg-white group-hover:bg-[#1e1918] text-stone-700 group-hover:text-white border border-stone-200 group-hover:border-transparent font-sans text-[9px] tracking-widest uppercase font-medium transition-all duration-200"
                    >
                      Book
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Note on payments below menu */}
            <div className="mt-12 pt-8 border-t border-stone-200/40 text-center flex flex-col items-center justify-center">
              <Gift className="w-5 h-5 text-amber-700 mb-2" />
              <p className="font-sans text-[11px] text-stone-500 font-light tracking-wide max-w-md">
                Gift cards available for all treatments. We accept Apple Pay, Zelle, Visa, Mastercard, and American Express. Walk-ins subject to availability.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
