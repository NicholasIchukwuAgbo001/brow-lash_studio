import React, { useState, useEffect } from 'react';
import { Menu, X, Sparkles, Phone, ArrowRight } from 'lucide-react';

interface NavbarProps {
  onBookClick: () => void;
  activeSection: string;
}

export default function Navbar({ onBookClick, activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: 'Home' },
    { href: '#services', label: 'Services' },
    { href: '#quiz', label: 'Lash Finder Quiz' },
    { href: '#before-after', label: 'Before & After' },
    { href: '#pricing', label: 'Pricing' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#about', label: 'About' },
    { href: '#contact', label: 'Contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-stone-50/90 backdrop-blur-md border-b border-stone-200/40 py-3 shadow-sm'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Brand Title */}
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center space-x-2 text-stone-900 group"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-amber-50 border border-amber-200/50 shadow-inner group-hover:scale-105 transition-transform duration-300">
              <Sparkles className="w-5 h-5 text-amber-600/80 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-md font-bold tracking-widest text-[#2c2523] uppercase leading-tight">
                BL
              </span>
              <span className="font-sans text-[10px] tracking-widest text-[#d4af37] uppercase font-semibold">
                Brow & Lash Studio
              </span>
            </div>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href.substring(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`font-sans text-xs tracking-widest uppercase transition-colors duration-200 hover:text-amber-700 ${
                    isActive
                      ? 'text-amber-800 font-medium border-b border-amber-600/30 pb-0.5'
                      : 'text-stone-700 font-light'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Action Call for Appointment */}
          <div className="hidden sm:flex items-center space-x-4">
            <a
              href="tel:+17864985762"
              className="text-stone-600 hover:text-amber-800 flex items-center gap-1.5 text-xs tracking-wider"
              title="Call Studio"
            >
              <Phone className="w-3.5 h-3.5" />
              <span className="font-mono text-[11px]">Tues - Sat</span>
            </a>
            <button
              id="nav-book-btn"
              onClick={onBookClick}
              className="relative px-5 py-2.5 overflow-hidden group rounded-full bg-[#1e1918] hover:bg-stone-800 text-white text-xs uppercase tracking-widest font-medium transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              <span className="relative z-10 flex items-center gap-2">
                Book Now
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden">
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-stone-800 hover:text-amber-800 p-2 rounded-full hover:bg-stone-100 transition-colors"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden absolute top-full left-0 right-0 bg-stone-50/95 backdrop-blur-lg border-b border-stone-200/50 shadow-lg py-5 px-4 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className="font-sans text-sm tracking-widest uppercase font-light text-stone-700 hover:text-amber-700 px-4 py-2 hover:bg-stone-200/20 rounded-md transition-all"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-4 border-t border-stone-200/50 px-4 flex flex-col gap-3">
              <span className="text-[10px] text-stone-500 font-mono flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-amber-500" />
                Tue-Sat 10:00am - 6:00pm
              </span>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onBookClick();
                }}
                className="w-full py-3 rounded-full bg-[#1e1918] text-white text-xs uppercase tracking-widest font-medium text-center shadow hover:bg-stone-800 transition-all duration-200"
              >
                Book Appointment
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
