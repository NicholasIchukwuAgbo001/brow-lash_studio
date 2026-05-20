/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ServicesList from "./components/ServicesList";
import BeforeAfter from "./components/BeforeAfter";
import LashQuiz from "./components/LashQuiz";
import Pricing from "./components/Pricing";
import WhyChooseUs from "./components/WhyChooseUs";
import Reviews from "./components/Reviews";
import InstagramFeed from "./components/InstagramFeed";
import BookingWidget from "./components/BookingWidget";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { Service } from "./types";
import {
  MessageCircle,
  Calendar,
  Sparkles,
  X,
  ChevronUp,
  Bell,
} from "lucide-react";

export default function App() {
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [selectedServiceForBooking, setSelectedServiceForBooking] =
    useState<Service | null>(null);
  const [activeSection, setActiveSection] = useState("home");
  const [isScrollToTopVisible, setIsScrollToTopVisible] = useState(false);
  const [showNotificationBadge, setShowNotificationBadge] = useState(true);

  // Monitor scrolling to highlight correct navbar items
  useEffect(() => {
    const handleScroll = () => {
      // Show/hide scroll to top buttons
      if (window.scrollY > 400) {
        setIsScrollToTopVisible(true);
      } else {
        setIsScrollToTopVisible(false);
      }

      // Detection
      const sections = [
        "home",
        "services",
        "quiz",
        "before-after",
        "pricing",
        "reviews",
        "about",
        "contact",
      ];
      const scrollPosition = window.scrollY + 180;

      for (const sect of sections) {
        const el = document.getElementById(sect);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sect);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openGeneralBooking = () => {
    setSelectedServiceForBooking(null);
    setIsBookingOpen(true);
  };

  const openServiceBooking = (service: Service) => {
    setSelectedServiceForBooking(service);
    setIsBookingOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen bg-stone-50 text-stone-900 scroll-smooth selection:bg-[#faeae4] selection:text-stone-800">
      {/* Dynamic Urgency / Sparkle top Banner */}
      <div className="bg-[#1e1918] text-amber-50 py-2.5 px-4 text-center text-xs tracking-widest uppercase font-sans font-light flex items-center justify-center gap-2 relative z-50">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
        <span>
          Tues-Sat 10:00am - 6:00pm • By Appointment Only • Pre-book online
        </span>
        <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
      </div>

      {/* Sticky Premium Navbar */}
      <Navbar onBookClick={openGeneralBooking} activeSection={activeSection} />

      {/* Hero Section */}
      <Hero
        onBookClick={openGeneralBooking}
        onViewServicesClick={() => scrollToSection("services")}
      />

      {/* Services List and Cost Calculator */}
      <ServicesList
        onServiceSelect={openServiceBooking}
        onBookClick={openGeneralBooking}
      />

      {/* Interactive Look-Quiz */}
      <LashQuiz onSelectServiceAndBook={openServiceBooking} />

      {/* Physical Before vs After Slider Comparisons Slider */}
      <BeforeAfter />

      {/* Visual why choose us standard clinic banner */}
      <WhyChooseUs />

      {/* Full packages combination & full menus */}
      <Pricing
        onBookClick={openGeneralBooking}
        onSelectServiceAndBook={openServiceBooking}
      />

      {/* Feedback & Comments Slider */}
      <Reviews />

      {/* Instagram Feed Integration Grid */}
      <InstagramFeed />

      {/* Help accordions and directions */}
      <FAQ />

      {/* Satellite styled location hours map */}
      <Contact onBookClick={openGeneralBooking} />

      {/* Substantial footer */}
      <Footer onBookClick={openGeneralBooking} />

      {/* Floating appointment notification alert bottom left */}
      {showNotificationBadge && (
        <div className="fixed bottom-24 left-6 z-40 bg-white border border-stone-200 p-4 rounded-2xl shadow-xl max-w-xs animate-in slide-in-from-left-4 duration-300 hidden md:block">
          <button
            onClick={() => setShowNotificationBadge(false)}
            className="absolute top-2 right-2 p-1 text-stone-300 hover:text-stone-600 transition"
            aria-label="Close Note"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex gap-3 items-start">
            <div className="p-2 rounded-full bg-amber-50 text-amber-800 border border-amber-200 font-bold shrink-0">
              <Bell className="w-4 h-4 text-amber-700 animate-bounce" />
            </div>
            <div>
              <h5 className="font-sans font-bold text-xs text-stone-900 tracking-wide uppercase">
                ⚡ High Demand Alert
              </h5>
              <p className="font-sans font-light text-[11px] text-stone-500 mt-1 leading-normal">
                Slots for this Thursday and Saturday are already{" "}
                <strong className="text-amber-900">92% booked</strong>. Secure
                your appointment early!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* MULTIPLE CONVERSION SHORTCUT FLOATING CONTROLS (Right Corner) */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-3">
        {/* Scroll To Top button */}
        {isScrollToTopVisible && (
          <button
            onClick={scrollToTop}
            className="p-3.5 rounded-full bg-white text-stone-700 border border-stone-200/50 shadow-lg hover:shadow-xl hover:bg-stone-50 transition duration-200"
            aria-label="Scroll to Top"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
        )}

        {/* WhatsApp Floating link button (Floating left side equivalent or grouped) */}
        <a
          href="https://wa.me/17864985762"
          target="_blank"
          rel="noopener noreferrer"
          referrerPolicy="no-referrer"
          className="p-4 rounded-full bg-[#25d366] text-white shadow-lg hover:shadow-xl hover:scale-105 transition duration-200 flex items-center justify-center border border-green-400/20"
          title="WhatsApp Quick consultation"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
        </a>

        {/* Unified Booking Quick action trigger */}
        <button
          onClick={openGeneralBooking}
          className="py-3.5 px-6 rounded-full bg-[#1e1918] hover:bg-stone-850 text-white font-sans text-xs uppercase tracking-widest font-semibold shadow-lg hover:shadow-xl hover:scale-110 flex items-center gap-2 transition duration-200 border border-white/5"
          title="Instant Scheduler widget"
        >
          <Calendar className="w-4 h-4 text-amber-300" />
          Book Slot
        </button>
      </div>

      {/* Full custom Calendly booking frame modal wrapper */}
      {isBookingOpen && (
        <BookingWidget
          preSelectedService={selectedServiceForBooking}
          onClose={() => {
            setIsBookingOpen(false);
            setSelectedServiceForBooking(null);
          }}
        />
      )}
    </div>
  );
}
