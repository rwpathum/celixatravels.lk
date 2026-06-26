import React from "react";
import { useCarouselAutoplay } from "@/hooks/useCarouselAutoplay";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { UserCheck, Building2, Compass, Headphones } from "lucide-react";

const PILLARS = [
  {
    icon: UserCheck,
    title: "Personalised Tours",
    description: "Every itinerary is crafted exclusively for you — your pace, your passions, your preferences. No two CELIXA journeys are alike.",
  },
  {
    icon: Building2,
    title: "Luxury Accommodation",
    description: "Hand-selected five-star properties, boutique heritage hotels, and tented safari camps — only the finest in each destination.",
  },
  {
    icon: Compass,
    title: "Local Expertise",
    description: "Our specialist guides carry deep knowledge of Sri Lanka's culture, wildlife, and hidden gems that no guidebook reveals.",
  },
  {
    icon: Headphones,
    title: "24/7 Travel Assistance",
    description: "From arrival to departure, our dedicated team is always available to ensure every moment exceeds your expectations.",
  },
];

export default function WhyCelixa() {
  const { index: currentIndex, prev, next, goTo, containerProps } = useCarouselAutoplay(PILLARS.length);

  return (
    <section className="py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-10 bg-[#0B0B0B] relative overflow-hidden">
      {/* Subtle background accent */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(212,175,55,0.04)_0%,_transparent_70%)]" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#D4AF37] mb-3 sm:mb-4">
            The CELIXA Difference
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-foreground px-2">
            Why Choose <span className="italic text-[#D4AF37]">CELIXA</span>
          </h2>
          <div className="flex items-center justify-center gap-3 sm:gap-4 mt-4 sm:mt-6">
            <div className="h-px w-12 sm:w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
            <img
              src="https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/244956881_Celixa1.png"
              alt=""
              className="h-5 w-5 sm:h-6 sm:w-6 object-contain opacity-60"
            />
            <div className="h-px w-12 sm:w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
          </div>
        </motion.div>

        {/* Mobile Carousel */}
        <div className="sm:hidden" {...containerProps}>
          <div className="relative max-w-[415px] mx-auto">
            {/* Carousel Card */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.div
                  key={currentIndex}
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  style={{ willChange: "transform, opacity", backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
                  className="group relative p-6 bg-[#0B0B0B] border border-[#D4AF37]/15 hover:border-[#D4AF37]/50"
                >
                  {/* Top gold line reveal */}
                  <div className="absolute top-0 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-700" />

                  <div className="w-10 h-10 min-h-[44px] min-w-[44px] border border-[#D4AF37]/30 flex items-center justify-center mb-4 group-hover:border-[#D4AF37]/70 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-500">
                    {(() => {
                      const Icon = PILLARS[currentIndex].icon;
                      return <Icon size={18} className="text-[#D4AF37]" />;
                    })()}
                  </div>
                  <h3 className="font-display text-lg font-light text-foreground mb-2 leading-tight">
                    {PILLARS[currentIndex].title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {PILLARS[currentIndex].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Left Arrow — overlapping card edge */}
            <button
              onClick={prev}
              className="absolute top-1/2 -translate-y-1/2 -left-[12px] z-10 w-8 h-8 rounded-full bg-[#0A0A0B] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_12px_rgba(212,175,55,0.15)] hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_16px_rgba(212,175,55,0.3)] active:scale-95 transition-all duration-300"
              aria-label="Previous pillar"
            >
              <ChevronLeft size={14} className="text-[#D4AF37]" />
            </button>

            {/* Right Arrow — overlapping card edge */}
            <button
              onClick={next}
              className="absolute top-1/2 -translate-y-1/2 -right-[12px] z-10 w-8 h-8 rounded-full bg-[#0A0A0B] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_12px_rgba(212,175,55,0.15)] hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_16px_rgba(212,175,55,0.3)] active:scale-95 transition-all duration-300"
              aria-label="Next pillar"
            >
              <ChevronRight size={14} className="text-[#D4AF37]" />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6 max-w-[415px] mx-auto">
            {PILLARS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-700 ease-out ${
                  i === currentIndex ? "bg-[#D4AF37] scale-110" : "bg-[#C0C0C0]/30"
                }`}
                aria-label={`Pillar ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid - unchanged */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              className="group relative p-5 sm:p-6 lg:p-8 bg-[#0B0B0B] border border-[#D4AF37]/15 hover:border-[#D4AF37]/50 transition-all duration-700 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(212,175,55,0.08)]"
            >
              {/* Top gold line reveal */}
              <div className="absolute top-0 left-0 w-0 h-[1px] bg-[#D4AF37] group-hover:w-full transition-all duration-700" />

              <div className="w-10 h-10 sm:w-11 sm:h-11 lg:w-12 lg:h-12 min-h-[44px] min-w-[44px] border border-[#D4AF37]/30 flex items-center justify-center mb-4 sm:mb-5 lg:mb-6 group-hover:border-[#D4AF37]/70 group-hover:shadow-[0_0_20px_rgba(212,175,55,0.15)] transition-all duration-500">
                <pillar.icon size={18} className="sm:w-5 sm:h-5 text-[#D4AF37]" />
              </div>
              <h3 className="font-display text-base sm:text-lg lg:text-xl font-light text-foreground mb-2 sm:mb-3 leading-tight">
                {pillar.title}
              </h3>
              <p className="text-[11px] sm:text-sm text-muted-foreground leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}