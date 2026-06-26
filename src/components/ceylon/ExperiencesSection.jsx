import React from "react";
import { useCarouselAutoplay } from "@/hooks/useCarouselAutoplay";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  Binoculars, Train, Waves, Landmark, Leaf, Anchor,
  Heart, Mountain, Sparkles, Users, Crown,
} from "lucide-react";
import { EXPERIENCES } from "@/lib/destinations-data";

const ICON_MAP = {
  Binoculars, Train, Waves, Landmark, Leaf, Anchor,
  Heart, Mountain, Sparkles, Users, Crown,
};

export default function ExperiencesSection() {
  const { index: currentIndex, prev, next, goTo, containerProps } = useCarouselAutoplay(EXPERIENCES.length);

  return (
    <section className="py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-10 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12 sm:mb-16"
        >
          <p className="text-[10px] sm:text-xs font-semibold tracking-[0.22em] sm:tracking-ultra-wide uppercase text-gold mb-3 sm:mb-4">
            Extraordinary Experiences
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-foreground px-2">
            Beyond the <span className="italic text-gold">Ordinary</span>
          </h2>
          <div className="w-12 sm:w-16 h-px bg-[#D4AF37] mx-auto mt-4 sm:mt-6" />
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
                  className="group p-5 border border-[#D4AF37]/10 bg-[#0A0A0B]/50"
                >
                  <div className="w-10 h-10 min-h-[44px] min-w-[44px] flex items-center justify-center mb-4">
                    {(() => {
                      const Icon = ICON_MAP[EXPERIENCES[currentIndex].icon] || Sparkles;
                      return <Icon size={20} className="w-5 h-5 text-gold" />;
                    })()}
                  </div>
                  <h3 className="font-display text-lg font-light text-foreground mb-2 leading-tight">
                    {EXPERIENCES[currentIndex].name}
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {EXPERIENCES[currentIndex].description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Left Arrow — overlapping card edge */}
            <button
              onClick={prev}
              className="absolute top-1/2 -translate-y-1/2 -left-[12px] z-10 w-8 h-8 rounded-full bg-[#0A0A0B] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_12px_rgba(212,175,55,0.15)] hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_16px_rgba(212,175,55,0.3)] active:scale-95 transition-all duration-300"
              aria-label="Previous experience"
            >
              <ChevronLeft size={14} className="text-[#D4AF37]" />
            </button>

            {/* Right Arrow — overlapping card edge */}
            <button
              onClick={next}
              className="absolute top-1/2 -translate-y-1/2 -right-[12px] z-10 w-8 h-8 rounded-full bg-[#0A0A0B] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_12px_rgba(212,175,55,0.15)] hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_16px_rgba(212,175,55,0.3)] active:scale-95 transition-all duration-300"
              aria-label="Next experience"
            >
              <ChevronRight size={14} className="text-[#D4AF37]" />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6 max-w-[415px] mx-auto">
            {EXPERIENCES.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-700 ease-out ${
                  i === currentIndex ? "bg-[#D4AF37] scale-110" : "bg-[#C0C0C0]/30"
                }`}
                aria-label={`Experience ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop Grid - unchanged */}
        <div className="hidden sm:grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {EXPERIENCES.map((exp, i) => {
            const Icon = ICON_MAP[exp.icon] || Sparkles;
            return (
              <motion.div
                key={exp.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: i * 0.06 }}
                className="group p-5 border border-[#D4AF37]/10 hover:border-[#D4AF37]/40 bg-[#0A0A0B]/50 transition-all duration-500"
              >
                <div className="w-10 h-10 min-h-[44px] min-w-[44px] flex items-center justify-center mb-4">
                  <Icon size={20} className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-display text-lg font-light text-foreground mb-2 leading-tight">
                  {exp.name}
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {exp.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}