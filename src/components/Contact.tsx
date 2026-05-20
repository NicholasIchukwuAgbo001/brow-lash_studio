import React from 'react';
import { Phone, Calendar, Clock, MapPin, MessageSquare, Instagram, ExternalLink, ShieldCheck, Mail } from 'lucide-react';

export default function Contact({ onBookClick }: { onBookClick: () => void }) {
  const businessHours = [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday", hours: "10:00 am - 6:00 pm" },
    { day: "Wednesday", hours: "10:00 am - 6:00 pm" },
    { day: "Thursday", hours: "10:00 am - 6:00 pm" },
    { day: "Friday", hours: "10:00 am - 6:00 pm" },
    { day: "Saturday", hours: "10:00 am - 6:00 pm" },
    { day: "Sunday", hours: "Closed" },
  ];

  return (
    <section id="contact" className="py-24 bg-white text-stone-900 border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.25em] text-amber-700/80 uppercase font-medium">
            Plan Your Self-care Visit
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-stone-950 mt-3">
            Location & <span className="italic">Studio Hours</span>
          </h2>
          <div className="w-12 h-0.5 bg-amber-400/40 mx-auto mt-4 mb-5" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
            Nestled in a serene aesthetic space. We function strictly by scheduled appointments to preserve your peaceful private focus.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Column 1: Custom Map Simulation */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 rounded-3xl bg-gradient-to-br from-[#1e1716] to-[#241c1b] text-white">
            <div>
              <div className="flex items-center gap-2 text-[#e8d2ca] mb-5">
                <MapPin className="w-5 h-5" />
                <span className="font-sans text-xs tracking-widest uppercase font-bold">Studio Suite Location</span>
              </div>
              
              <h3 className="font-serif text-2xl font-light tracking-wide mb-3 text-stone-100">
                BL Brow & Lash
              </h3>
              
              <p className="font-sans font-light text-xs text-stone-300 leading-relaxed max-w-xs mb-8">
                1091 S University Dr, <br />
                Plantation, FL 33324 <br />
                <span className="text-[10px] text-amber-200/95 font-medium">(Salons by JC, Suite #8)</span>
              </p>

              <div className="my-6 shrink-0 aspect-video rounded-2xl overflow-hidden relative border border-stone-700 bg-stone-800">
                {/* Simulated minimal vector luxury map with line vectors */}
                <div className="absolute inset-0 opacity-40 bg-[radial-gradient(circle_at_center,#443,transparent_40%),linear-gradient(20deg,#111,#222)]" />
                <div className="absolute top-1/2 left-[40%] text-amber-500 text-sm animate-pulse flex flex-col items-center">
                  <div className="w-3 h-3 bg-amber-500 rounded-full ring-4 ring-amber-500/35" />
                  <span className="text-[10px] font-mono tracking-wider font-bold mt-1 shadow-md uppercase bg-stone-900 px-1.5 rounded">
                    BL Studio
                  </span>
                </div>
                {/* Helpful coordinates lines simulated */}
                <svg className="absolute inset-0 w-full h-full text-stone-700/60 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="50" x2="300" y2="50" stroke="currentColor" strokeWidth="1" />
                  <line x1="120" y1="0" x2="120" y2="200" stroke="currentColor" strokeWidth="1" />
                  <line x1="50" y1="120" x2="250" y2="20" stroke="currentColor" strokeWidth="1" strokeDasharray="3" />
                </svg>
              </div>
            </div>

            <div className="space-y-3.5 pt-6 border-t border-stone-800">
              <span className="text-[9px] uppercase tracking-widest text-[#e8d2ca] font-mono block">
                Instant Chat & Book
              </span>
              <a
                href="https://wa.me/17864985762"
                target="_blank"
                rel="noopener noreferrer"
                referrerPolicy="no-referrer"
                className="w-full py-3.5 rounded-full bg-[#25d366] hover:bg-[#20ba56] text-white text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 transition"
              >
                <MessageSquare className="w-4 h-4 fill-current" />
                WhatsApp Quick Chat
              </a>
              <a
                href="tel:+17864985762"
                className="w-full py-3.5 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/15 text-xs uppercase tracking-widest font-light flex items-center justify-center gap-2 transition"
              >
                <Phone className="w-4 h-4" />
                +1 (786) 498-5762
              </a>
            </div>
          </div>

          {/* Column 2: Hours table */}
          <div className="lg:col-span-4 p-8 rounded-3xl border border-stone-200 bg-stone-50/50 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-stone-700 mb-6 font-semibold uppercase tracking-wider text-xs">
                <Clock className="w-4.5 h-4.5 text-amber-700" />
                <span>Operating Schedule</span>
              </div>

              <div className="space-y-3 font-sans text-xs">
                {businessHours.map((bh, idx) => (
                  <div
                    key={idx}
                    className={`flex justify-between items-center py-2 border-b border-stone-100 ${
                      bh.hours === 'Closed' ? 'text-stone-400 italic font-light' : 'text-stone-700'
                    }`}
                  >
                    <span>{bh.day}</span>
                    <span className="font-mono text-[11px] font-medium">{bh.hours}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white p-4 rounded-2xl border border-stone-200/40 text-xs text-stone-500 font-light leading-relaxed mt-6">
              🛑 <strong className="text-stone-700 font-bold">Important Note:</strong> We operate strictly by appointment only on Tuesdays through Saturdays. Reschedules within 24 hours incur no charge.
            </div>
          </div>

          {/* Column 3: Custom form or conversion card */}
          <div className="lg:col-span-4 p-8 rounded-3xl bg-gradient-to-tr from-[#fcf5f2] to-[#faeae4] border border-[#e8d2ca]/30 flex flex-col justify-between items-center text-center">
            
            <div className="py-6 flex flex-col items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mb-6 shadow shadow-amber-900/5">
                <ShieldCheck className="w-7 h-7 text-amber-700" />
              </div>
              
              <span className="text-[10px] tracking-[0.25em] text-amber-800 uppercase font-bold block mb-2">
                Begin Glow Up
              </span>
              
              <h3 className="font-serif text-2xl font-light text-[#1e1918] mb-4">
                Ready for your symmetrical shift?
              </h3>
              
              <p className="font-sans font-light text-xs text-stone-500 leading-relaxed max-w-xs mb-8">
                Reserve your spot in under 45 seconds. Book individual classic lashes, fine microbrow mappings, or gold express facials organically.
              </p>
            </div>

            <div className="w-full space-y-3">
              <button
                id="contact-action-book"
                onClick={onBookClick}
                className="w-full py-4 rounded-full bg-[#1e1918] hover:bg-stone-850 text-white font-sans text-xs uppercase tracking-widest font-semibold transition shadow-md"
              >
                Book Appointment
              </button>
              
              <div className="flex justify-center gap-6 font-mono text-[10px] uppercase text-stone-400 mt-4 tracking-wider">
                <span className="flex items-center gap-1">★ 4.9 Rating</span>
                <span>•</span>
                <span>Verified Studio</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
