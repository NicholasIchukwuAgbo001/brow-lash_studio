import { Instagram, MapPin, Phone, Mail, MessageSquare, Sparkles } from 'lucide-react';
import { Service } from '../types';

interface FooterProps {
  onBookClick: () => void;
}

export default function Footer({ onBookClick }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#171312] text-stone-400 py-16 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main top grid block */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 border-b border-stone-800">
          
          {/* Brand Col */}
          <div className="md:col-span-1 space-y-4">
            <div className="flex items-center space-x-2 text-white">
              <div className="relative flex items-center justify-center w-8 h-8 rounded-full bg-amber-50 shadow-inner">
                <Sparkles className="w-4.5 h-4.5 text-amber-700" />
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-sm font-bold tracking-widest uppercase text-white leading-none">
                  BL
                </span>
                <span className="font-sans text-[8px] tracking-widest text-amber-400 uppercase font-semibold">
                  Brow & Lash Studio
                </span>
              </div>
            </div>
            
            <p className="font-sans font-light text-xs text-stone-400 leading-relaxed">
              Bespoke luxury eyelash extensions, symmetry-guided brow architectures, and facial skincare designed to enhance your physical natural features organically.
            </p>
          </div>

          {/* Quick link Col */}
          <div>
            <h4 className="font-serif text-white text-xs uppercase tracking-widest mb-4">Treatment Menu</h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#services" className="hover:text-amber-300">Lash Extensions</a></li>
              <li><a href="#services" className="hover:text-amber-300">Threading & Waxing</a></li>
              <li><a href="#services" className="hover:text-amber-300">Brow Tinting & Henna</a></li>
              <li><a href="#services" className="hover:text-amber-300">Lash Lift & Perms</a></li>
              <li><a href="#services" className="hover:text-amber-300">Gold Glow Facials</a></li>
            </ul>
          </div>

          {/* Guidelines Col */}
          <div>
            <h4 className="font-serif text-white text-xs uppercase tracking-widest mb-4">Care & Rules</h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#faq" className="hover:text-amber-300">Appointment Policy</a></li>
              <li><a href="#faq" className="hover:text-amber-300">Lash Extensions Aftercare</a></li>
              <li><a href="#faq" className="hover:text-amber-300">Cancellation Policy</a></li>
              <li><a href="#contact" className="hover:text-amber-300">Walk-ins Schedule</a></li>
              <li><a href="#quiz" className="hover:text-amber-300">Lash Set Selection Quiz</a></li>
            </ul>
          </div>

          {/* Actions Column */}
          <div className="space-y-4 flex flex-col justify-between">
            <div>
              <h4 className="font-serif text-white text-xs uppercase tracking-widest mb-4 font-normal">Secure A Spot</h4>
              <button
                onClick={onBookClick}
                className="w-full py-3 rounded-full bg-[#faeae4]/10 hover:bg-[#faeae4]/15 hover:text-white border border-stone-800 hover:border-amber-300/30 font-sans text-[10px] uppercase tracking-widest transition duration-300"
              >
                Book Appointment
              </button>
            </div>

            {/* Social handles */}
            <div className="flex items-center gap-4">
              <a href="https://www.instagram.com/_browlashstudio_/" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="p-2 rounded-full bg-stone-900 border border-stone-800 text-stone-400 hover:text-amber-400 hover:border-amber-400/10 transition" title="Follow @_browlashstudio_">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://wa.me/17864985762" target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" className="p-2 rounded-full bg-stone-900 border border-stone-800 text-stone-400 hover:text-green-400 hover:border-green-400/10 transition" title="Consult on WhatsApp">
                <MessageSquare className="w-4 h-4" />
              </a>
            </div>
          </div>

        </div>

        {/* Bottom micro bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono font-light text-stone-500">
          <p>© {currentYear} BL Brow & Lash Studio. Crafted for modern beauty standards. All rights reserved.</p>
          
          {/* Accepted credit cards logo block as per input_file_1 flyer! */}
          <div className="flex items-center gap-2 mt-4 sm:mt-0 opacity-45 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="text-[9px] uppercase tracking-wider font-sans pr-1">WE ACCEPT:</span>
            <span className="font-sans font-bold text-white bg-blue-600 px-1.5 py-0.5 rounded text-[8px] leading-none">VISA</span>
            <span className="font-sans font-bold text-white bg-red-600 px-1.5 py-0.5 rounded text-[8px] leading-none">MC</span>
            <span className="font-sans font-bold text-stone-950 bg-amber-500 px-1.5 py-0.5 rounded text-[8px] leading-none">AMEX</span>
            <span className="font-sans font-bold text-slate-900 bg-white px-1.5 py-0.5 rounded text-[8px] leading-none">APPLE PAY</span>
            <span className="font-sans font-bold text-purple-600 bg-purple-100 px-1.5 py-0.5 rounded text-[8px] leading-none">ZELLE</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
