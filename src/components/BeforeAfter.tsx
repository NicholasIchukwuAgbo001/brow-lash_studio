import { useState, useRef, useEffect } from "react";
import { GALLERY_ITEMS } from "../data";
import { Sparkles, Eye, ArrowRight, ArrowLeftRight } from "lucide-react";

export default function BeforeAfter() {
  const [sliderIndex, setSliderIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50); // percentage (0 - 100)
  const isDragging = useRef(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentGallery = GALLERY_ITEMS[sliderIndex];

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const position = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging.current) return;
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging.current) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };

  useEffect(() => {
    window.addEventListener("mouseup", handleMouseUp);
    window.addEventListener("touchend", handleMouseUp);
    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, []);

  return (
    <section
      id="before-after"
      className="py-24 bg-stone-50 border-b border-stone-200/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-sans text-[11px] tracking-[0.25em] text-amber-700/80 uppercase font-medium">
            Real Studio Results
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-[#1c1615] mt-3">
            Symmetric <span className="italic">Transformations</span>
          </h2>
          <div className="w-12 h-0.5 bg-amber-400/40 mx-auto mt-4 mb-5" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
            Drag the slider tool on the high-definition studio close-ups to
            reveal the dramatic results of our signature lifts, shapes, and
            curls.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Interactive Slider Container */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div
              ref={containerRef}
              className="relative w-full max-w-2xl aspect-4/3 rounded-3xl overflow-hidden shadow-xl border border-stone-300/30 select-none cursor-ew-resize bg-stone-200"
              onMouseDown={(e) => {
                e.preventDefault();
                isDragging.current = true;
                handleMove(e.clientX);
              }}
              onTouchStart={(e) => {
                isDragging.current = true;
                handleMove(e.touches[0].clientX);
              }}
              onMouseMove={(e) => handleMove(e.clientX)}
              onTouchMove={(e) => handleMove(e.touches[0].clientX)}
            >
              {/* After Image (Full width background) */}
              <img
                src={currentGallery.after}
                alt="After transformation"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              {/* Before Image (Clipped width container) */}
              {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
              <div
                className="absolute inset-0 overflow-hidden pointer-events-none"
                style={{ width: `${sliderPosition}%` }}
              >
                {/* eslint-disable-next-line jsx-a11y/no-static-element-interactions */}
                <img
                  src={currentGallery.before}
                  alt="Before transformation"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  style={{
                    width: containerRef.current?.getBoundingClientRect().width,
                  }}
                />
              </div>

              {/* Slider Slider Bar Splitter line */}
              {/* stylelint-disable-next-line */}
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-white text-white z-20"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Visual handle controller button circle */}
                <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-stone-900 border border-amber-200/50 flex items-center justify-center shadow-lg cursor-ew-resize text-white/90">
                  <ArrowLeftRight className="w-3.5 h-3.5 animate-pulse" />
                </div>
              </div>

              {/* Badges on left/right corners */}
              <div className="absolute top-4 left-4 z-30 px-3 py-1 rounded-full bg-black/40 backdrop-blur-md border border-white/5 text-[10px] uppercase font-bold text-white tracking-widest leading-none">
                Before
              </div>
              <div className="absolute top-4 right-4 z-30 px-3 py-1 rounded-full bg-[#faeae4]/85 backdrop-blur-md border border-amber-500/10 text-[10px] uppercase font-semibold text-amber-900 tracking-widest leading-none">
                After
              </div>

              {/* Highlight Service Tag in center bottom */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-30 px-4 py-1.5 rounded-full bg-stone-900/80 backdrop-blur-sm shadow border border-white/10 text-[11px] text-stone-200 uppercase tracking-wider">
                {currentGallery.title}
              </div>
            </div>

            <p className="text-stone-400 font-sans text-[11px] italic tracking-wide mt-5 flex items-center gap-1.5 justify-center">
              <Sparkles className="w-3.5 h-3.5 text-amber-500" /> Click or drag
              anywhere on the photo above to slide
            </p>
          </div>

          {/* Right Column: Mini Cards & Selectors */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-[10px] tracking-[0.25em] text-amber-800 uppercase font-medium font-sans mb-2 block">
              Active Case Studies
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-light tracking-wide text-stone-900 mb-6">
              Swipe Through <br />
              <span className="font-sans font-medium text-amber-900/80 text-lg uppercase tracking-[0.15em]">
                Signature Styles
              </span>
            </h3>

            <div className="space-y-4">
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  onClick={() => {
                    setSliderIndex(idx);
                    setSliderPosition(50);
                  }}
                  className={`w-full flex items-center gap-4 p-4 rounded-xl border text-left transition-all duration-300 ${
                    sliderIndex === idx
                      ? "bg-[#faeae4] border-amber-600/30 shadow-sm"
                      : "bg-white border-stone-200/40 hover:bg-stone-100 hover:border-stone-300/40"
                  }`}
                >
                  <div className="relative w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-stone-100">
                    <img
                      src={item.after}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm text-stone-950 font-semibold tracking-wide">
                      {item.title}
                    </h4>
                    <p className="font-sans text-[11px] text-stone-500 uppercase tracking-widest mt-1">
                      {item.service}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-8 p-5 rounded-2xl bg-white border border-stone-200/40">
              <span className="font-serif font-base italic text-stone-700 text-sm">
                "We mapping every set specifically to your natural eyelid fold,
                iris pigmentation, and eyebrow bone angle so it never looks
                fake."
              </span>
              <p className="text-[10px] font-sans text-stone-500 tracking-wider uppercase mt-3 font-semibold">
                — Nina Alvarez, Lash Architect
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
