import { Award, ShieldCheck, Sparkles, Hourglass, Heart, Users } from 'lucide-react';

export default function WhyChooseUs() {
  const points = [
    {
      icon: Award,
      title: "Certified Lash Technicians",
      description: "Our artists hold elite multi-state hygiene certifications and are heavily trained in advanced cosmetic framing techniques."
    },
    {
      icon: Sparkles,
      title: "Luxury & Organic Products Only",
      description: "We use lightweight premium faux mink hairs alongside sterile, breathable organic active dyes that prevent adhesive irritation."
    },
    {
      icon: ShieldCheck,
      title: "Hygienic & Safe Studio Standards",
      description: "100% surgical-grade autoclaved tweezers, non-toxic barriers, sanitized suites, and clean private air vents."
    },
    {
      icon: Hourglass,
      title: "Extra Long-Lasting Results",
      description: "Our signature attachment system binds seamlessly to your eyelash line, yielding up to 6 full weeks of perfect, neat wear."
    },
    {
      icon: Heart,
      title: "Personalized Visual Mapping",
      description: "We measure your unique bone angle, iris diameter, and pupil distance to sculpt lashes/brows that look uniquely natural."
    },
    {
      icon: Users,
      title: "Trusted by Hundreds of Clients",
      description: "We boast flawless 5-star ratings from local beauty advocates and cosmetic professionals."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-tr from-[#fdfaf7] to-[#fffbfc] text-stone-900 border-b border-stone-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Visual Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] shadow-2xl border border-stone-200">
              <img
                src="https://images.unsplash.com/photo-1600334089648-b0d9d3028eb2?auto=format&fit=crop&q=80&w=600"
                alt="BL Luxury Treatment Bed Suite"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover filter brightness-[0.97]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-900/40 via-transparent to-transparent" />
            </div>

            {/* Float Badge overlay */}
            <div className="absolute -bottom-6 -right-6 bg-white border border-amber-500/10 p-5 rounded-2xl shadow-xl max-w-xs hidden sm:block">
              <span className="text-[10px] tracking-widest text-stone-400 uppercase font-mono block mb-1">Clinic Vibe</span>
              <h4 className="font-serif text-sm font-semibold text-stone-900 mb-1">Private Luxury MedSpa Vibe</h4>
              <p className="font-sans font-light text-[11px] text-stone-500 leading-relaxed">
                Enjoy complimentary herbal chamomile tea, fluffy velvet blankets, soft customized ambient light, and organic aromatherapy.
              </p>
            </div>
          </div>

          {/* Right Text / List Column */}
          <div className="lg:col-span-7">
            <span className="font-sans text-[11px] tracking-[0.25em] text-amber-800 uppercase font-bold block mb-2">
              The Studio Standard
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-wide text-stone-900 mb-6 leading-tight">
              Why BL Brow & Lash Studio <span className="italic">Stands Apart</span>
            </h2>
            <div className="w-12 h-0.5 bg-amber-400/40 mb-10" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {points.map((pt, idx) => {
                const Icon = pt.icon;
                return (
                  <div key={idx} className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-[#fdf2ee] border border-[#f5ded6] flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-amber-700" />
                    </div>
                    <div>
                      <h3 className="font-sans font-semibold text-stone-900 text-sm tracking-wide mb-1.5">
                        {pt.title}
                      </h3>
                      <p className="font-sans font-light text-xs text-stone-500 leading-relaxed">
                        {pt.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
