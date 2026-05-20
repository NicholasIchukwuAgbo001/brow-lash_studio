import React, { useState } from "react";
import { FAQS } from "../data";
import { HelpCircle, ChevronDown, ChevronUp } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <section
      id="faq"
      className="py-24 bg-linear-to-tr from-[#faf8f7] to-[#fffbfc] text-stone-900 border-b border-stone-200/50"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <HelpCircle className="w-8 h-8 text-amber-700/80 mx-auto mb-3" />
          <span className="text-[11px] tracking-[0.25em] text-stone-500 uppercase font-mono block">
            Got Questions?
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-stone-900 mt-2">
            Polite Care <span className="italic">Guidelines</span>
          </h2>
          <div className="w-12 h-0.5 bg-amber-400/40 mx-auto mt-4 mb-5" />
          <p className="font-sans text-xs sm:text-sm text-stone-500 font-light leading-relaxed">
            Read through our verified lash aftercare directives, appointment
            holding strategies, and studio policies.
          </p>
        </div>

        {/* Accordion container */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-stone-200/40 rounded-2xl overflow-hidden transition-all duration-300 shadow-sm"
              >
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left p-6 flex justify-between items-center hover:bg-stone-50 transition duration-200"
                >
                  <div className="pr-4 flex items-start gap-3">
                    <span className="font-mono text-xs text-amber-700 font-bold shrink-0 mt-0.5">
                      Q{idx + 1}.
                    </span>
                    <span className="font-serif text-sm sm:text-base font-normal text-stone-900">
                      {faq.question}
                    </span>
                  </div>
                  <div className="shrink-0 text-stone-400">
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-amber-800" />
                    ) : (
                      <ChevronDown className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Answer body wrapper */}
                {isOpen && (
                  <div className="p-6 pt-0 border-t border-stone-100 font-sans text-xs sm:text-sm font-light text-stone-500 leading-relaxed bg-[#fdfaf8]">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Aftercare quick reminder tip */}
        <div className="mt-12 p-6 rounded-2xl bg-amber-50 border border-amber-100 text-center text-xs leading-relaxed text-amber-900 font-sans font-light">
          💅 Have specific questions about micro-threading or mink hair
          allergies? No worries! Tap the{" "}
          <strong className="text-amber-950 font-semibold">
            WhatsApp quick chat button
          </strong>{" "}
          below to instantly consult with Nina!
        </div>
      </div>
    </section>
  );
}
