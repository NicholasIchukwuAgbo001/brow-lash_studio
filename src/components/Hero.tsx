import { motion } from "motion/react";
import { Calendar, ChevronDown, Sparkles } from "lucide-react";

interface HeroProps {
  onBookClick: () => void;
  onViewServicesClick: () => void;
}

export default function Hero({ onBookClick, onViewServicesClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#1a1514]"
    >
      {/* Background with Ken Burns zoom effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          animate={{ scale: [1, 1.08, 1.03] }}
          transition={{
            duration: 15,
            repeat: Infinity,
            repeatType: "reverse",
            ease: "easeInOut",
          }}
          className="absolute inset-0 bg-cover bg-center w-full h-full filter brightness-75 contrast-[0.95]"
          style={{
            backgroundImage: `url('/src/assets/images/studio_interior_1779286072551.png')`,
          }}
        />
        {/* Soft, expensive luxury beige and pink gradient filters */}
        <div className="absolute inset-0 bg-linear-to-tr from-[#130f0f]/90 via-[#1e1716]/65 to-transparent z-10" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-[#100c0b]/80 z-10" />
      </div>

      {/* Hero Core Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-24 pb-16">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-md border border-white/10 mb-6"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
          <span className="font-sans text-[10px] sm:text-xs tracking-[0.25em] text-[#f7efec] uppercase font-light">
            Luxury Cosmetic Brow & Lash Experience
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="font-serif text-4xl sm:text-6xl lg:text-7xl font-light text-white tracking-wide mb-6 leading-tight"
        >
          Enhance Your <br />
          <span className="italic font-normal text-amber-100/90 font-serif">
            Natural Elegance
          </span>
        </motion.h1>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="max-w-xl mx-auto font-sans font-light text-stone-300 text-sm sm:text-base tracking-wide leading-relaxed mb-10"
        >
          Premium lash extensions, bespoke micro-threading, organic tinting, and
          facial beauty treatments hand-sculpted in a serene luxury space.
        </motion.p>

        {/* Action CTAs */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 px-4 sm:px-0"
        >
          <button
            id="hero-book-btn"
            onClick={onBookClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#e8d2ca] hover:bg-[#e2c1b7] text-stone-900 font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4 text-stone-950" />
            Book Appointment
          </button>
          <button
            id="hero-services-btn"
            onClick={onViewServicesClick}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/15 text-white border border-white/20 hover:border-white/30 font-sans text-xs uppercase tracking-[0.2em] font-light transition-all duration-300 backdrop-blur-sm"
          >
            View Services
          </button>
        </motion.div>

        {/* Brand Highlights Footer Infobar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.7 }}
          transition={{ duration: 1, delay: 1 }}
          className="hidden sm:flex items-center justify-center gap-12 mt-20 font-sans text-[10px] text-amber-50/70 tracking-[0.18em] uppercase font-light"
        >
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50" />
            Certified Technicians
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50" />
            Premium Products Only
          </div>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-500/50" />
            Hypoallergenic & Safe
          </div>
        </motion.div>

        {/* Scroll indicator */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 hidden lg:block">
          <motion.button
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            onClick={onViewServicesClick}
            className="text-stone-400 hover:text-white transition-colors p-2"
            aria-label="Scroll Down"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
