import React, { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw, Calendar, CheckSquare } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface LashQuizProps {
  onSelectServiceAndBook: (service: Service) => void;
}

interface Question {
  id: number;
  question: string;
  options: { text: string; value: string; desc: string }[];
}

export default function LashQuiz({ onSelectServiceAndBook }: LashQuizProps) {
  const [step, setStep] = useState(0); // 0: Intro, 1-3: Questions, 4: Result
  const [answers, setAnswers] = useState<Record<number, string>>({});

  const questions: Question[] = [
    {
      id: 1,
      question: "What is your main lashes & brows layout goal?",
      options: [
        { text: "Flawless & Natural", value: "natural", desc: "Wispy, feathered definition for effortless daily elegance." },
        { text: "Red Carpet Drama", value: "volume", desc: "Dense, dark, fluffy volume that stands out on any zoom or selfie." },
        { text: "Bespoke Sculpting", value: "brows", desc: "Clean, geometric brow mapping, lamination, and sharp organic outlines." },
      ]
    },
    {
      id: 2,
      question: "What holds back your current natural lash routine?",
      options: [
        { text: "Mascara smudging & daily curling pain", value: "extensions", desc: "You want to wake up instantly camera-ready." },
        { text: "Sparse gaps in my brows/lashes", value: "tinting", desc: "You want rich customized dyes and filling treatments." },
        { text: "Lash hairs tend to drop or grow downwards", value: "lift", desc: "You want a powerful upward lift from root to tip." },
      ]
    },
    {
      id: 3,
      question: "What is your typical makeup style?",
      options: [
        { text: "Glossier minimal / barely-there look", value: "lite", desc: "Hydrated dewy skin, sheer lip gloss, and basic lift." },
        { text: "Soft Glam style structure", value: "medium", desc: "Defined eye crease, structured brows, premium classic lines." },
        { text: "Full Beat / Instagram-Ready aesthetic", value: "full", desc: "Long, bold fluffy dimensions, matte skin, crisp wings." },
      ]
    }
  ];

  const handleSelectOption = (questionId: number, value: string) => {
    setAnswers({ ...answers, [questionId]: value });
    if (step < questions.length) {
      setStep(step + 1);
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setStep(0);
  };

  // Logic to determine recommendations
  const getRecommendation = (): { service: Service; explanation: string } => {
    const mainGoal = answers[1];
    const routineBlock = answers[2];
    const makeupStyle = answers[3];

    let recommendedId = 'brow-shaping'; // Default fallback

    if (mainGoal === 'brows') {
      if (routineBlock === 'tinting') {
        recommendedId = 'brow-tinting';
      } else {
        recommendedId = 'brow-shaping';
      }
    } else if (mainGoal === 'volume') {
      if (makeupStyle === 'full') {
        recommendedId = 'mink-lash-full';
      } else {
        recommendedId = 'lash-individual-full';
      }
    } else { // 'natural'
      if (routineBlock === 'lift') {
        recommendedId = 'lash-individual-natural';
      } else if (makeupStyle === 'lite') {
        recommendedId = 'lash-individual-natural';
      } else {
        recommendedId = 'mink-lash-natural';
      }
    }

    const matchedService = SERVICES.find(s => s.id === recommendedId) || SERVICES[0];

    let explanation = "";
    if (recommendedId.includes('mink')) {
      explanation = "Because you love luxurious premium fluff and dramatic weightless style. The silkier texture of faux mink will hold a deep C-curl beautifully even while swimming, showering, or gym tanning.";
    } else if (recommendedId.includes('natural')) {
      explanation = "Perfect for achieving a 'woke up like this' radiant finish. We will apply classic single lash extensions to single natural lashes, matching your precise iris contouring.";
    } else if (recommendedId.includes('tint')) {
      explanation = "Ideal for saving morning styling time. Our custom tint dyes even tiny blonde peach fuzz hairs, providing up to 4 weeks of structured, dense shape without needing pomades.";
    } else {
      explanation = "This bespoke contouring removes facial shadows, lifting your entire gaze. We map your skull shape first, using sterilized soft cotton threads to thread or wax.";
    }

    return { service: matchedService, explanation };
  };

  return (
    <section id="quiz" className="py-24 bg-gradient-to-tr from-[#faf5f2] to-[#f4eae5] text-stone-900 border-b border-stone-200/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">

        {/* Intro Step */}
        {step === 0 && (
          <div className="text-center bg-white p-8 sm:p-16 rounded-3xl shadow-xl border border-stone-200/40 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Sparkles className="w-40 h-40 text-amber-900" />
            </div>

            <span className="font-sans text-[11px] tracking-[0.25em] text-amber-800 uppercase font-bold inline-flex items-center gap-1.5 mb-4">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" /> Aesthetic Style Quiz
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-light tracking-wide text-stone-900 mb-6">
              Find Your Perfect <br />
              <span className="italic">Lash & Brow Style</span>
            </h2>
            <p className="font-sans font-light text-stone-500 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed mb-10">
              Spend 45 seconds answering three custom facial cosmetic questions. Our algorithm maps your goals to recommend the exact premium lashes or brow thickness tailored for your unique bone structure.
            </p>

            <button
              onClick={() => setStep(1)}
              className="px-8 py-4 rounded-full bg-[#1e1918] text-white font-sans text-xs uppercase tracking-widest font-semibold hover:bg-stone-850 transition duration-300 shadow-md hover:shadow-lg inline-flex items-center gap-2"
            >
              Start Lash Finder Quiz
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Question Steps */}
        {step > 0 && step <= questions.length && (
          <div className="bg-white p-6 sm:p-12 rounded-3xl shadow-xl border border-stone-200/40">
            {/* Progress bar */}
            <div className="w-full h-1.5 bg-stone-100 rounded-full mb-8 overflow-hidden">
              <div
                className="h-full bg-amber-600 transition-all duration-300"
                style={{ width: `${(step / questions.length) * 100}%` }}
              />
            </div>

            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-stone-400 mb-4">
              <span>BLS Style Match Engine</span>
              <span>Step {step} of {questions.length}</span>
            </div>

            <h3 className="font-serif text-xl sm:text-2xl text-stone-900 mb-8 tracking-wide">
              {questions[step - 1].question}
            </h3>

            <div className="space-y-4">
              {questions[step - 1].options.map((option, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(step, option.value)}
                  className="w-full p-5 text-left rounded-xl border border-stone-200 hover:border-amber-600/30 hover:bg-[#faf4f2] transition-all duration-200 group flex items-start gap-4"
                >
                  <span className="w-6 h-6 rounded-full border border-stone-300 group-hover:border-amber-700 group-hover:bg-amber-100 flex items-center justify-center font-mono text-[11px] shrink-0 text-stone-500 group-hover:text-amber-900 transition-all">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <div>
                    <h4 className="font-sans font-medium text-stone-800 text-sm group-hover:text-amber-900 transition-colors">
                      {option.text}
                    </h4>
                    <p className="font-sans font-light text-xs text-stone-400 mt-1 leading-relaxed">
                      {option.desc}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="mt-8 text-stone-400 hover:text-stone-700 text-xs font-sans tracking-widest uppercase flex items-center gap-1"
              >
                ← Back
              </button>
            )}
          </div>
        )}

        {/* Result Step */}
        {step > questions.length && (() => {
          const { service, explanation } = getRecommendation();
          return (
            <div className="bg-white p-8 sm:p-16 rounded-3xl shadow-xl border border-stone-200/40 relative overflow-hidden text-center">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-amber-200 via-amber-400 to-[#e8d2ca]" />
              
              <div className="w-16 h-16 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto mb-6">
                <CheckSquare className="w-6 h-6 text-amber-700" />
              </div>

              <span className="font-sans text-[10px] tracking-[0.25em] text-amber-800 uppercase font-semibold">
                Your Bespoke Beauty Match
              </span>
              
              <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 mt-3 mb-4 tracking-wide font-normal">
                {service.name}
              </h3>

              <div className="relative max-w-sm mx-auto aspect-video rounded-xl overflow-hidden shadow mb-6">
                <img
                  src={service.image}
                  alt={service.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 right-3 px-3 py-1 rounded bg-black/40 text-white font-mono text-xs">
                  Est: ${service.price}
                </div>
              </div>

              <p className="max-w-md mx-auto font-sans font-light text-stone-500 text-xs sm:text-sm leading-relaxed mb-8">
                {explanation}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => onSelectServiceAndBook(service)}
                  className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#1e1918] hover:bg-stone-850 text-white font-sans text-xs uppercase tracking-widest font-semibold hover:shadow-lg transition flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4" />
                  Pre-Fill & Book This Service Only
                </button>
                <button
                  onClick={resetQuiz}
                  className="w-full sm:w-auto px-6 py-4 rounded-full bg-stone-50 hover:bg-stone-100 text-stone-500 hover:text-stone-700 font-sans text-xs uppercase tracking-widest font-light transition border border-stone-200/30 flex items-center justify-center gap-1.5"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Retake Quiz
                </button>
              </div>

              <div className="mt-8 pt-6 border-t border-stone-100 font-sans text-[11px] text-stone-400">
                ⭐ Recommending based on verified expert stylist formulations.
              </div>
            </div>
          );
        })()}

      </div>
    </section>
  );
}
