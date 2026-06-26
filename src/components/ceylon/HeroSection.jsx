import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";

const HERO_SLIDES = [
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/2789edc16_generated_a355a985.png", alt: "Sigiriya Rock Fortress", label: "Sigiriya", desktopObjectTop: true },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/103cc2e0c_generated_d85b6947.png", alt: "Ella Train Journey", label: "Ella" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/7970c1fb9_generated_image.png", alt: "Wilpattu National Park", label: "Wilpattu" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/37db082d8_generated_22d8deb7.png", alt: "Galle Fort", label: "Galle" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/a5fed2925_generated_image.png", alt: "Mirissa Whale Watching", label: "Mirissa" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/34017f8c6_generated_image.png", alt: "Minneriya Elephant Gathering", label: "Minneriya" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/a17d19f30_generated_image.png", alt: "Mannar Flamingos", label: "Mannar" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/c6cddeac9_ChatGPTImageJun22202608_53_10PM.png", alt: "Kandy Esala Perahera", label: "Kandy Perahera" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/f263a9fb0_generated_image.png", alt: "Polonnaruwa Ancient City", label: "Polonnaruwa" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/bc87776b8_generated_image.png", alt: "Dambulla Cave Temple", label: "Dambulla" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/2d35a134b_generated_image.png", alt: "Trincomalee Pigeon Island", label: "Trincomalee" },
  { image: "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/5e83978c8_generated_image.png", alt: "Kalpitiya Spinner Dolphins", label: "Kalpitiya" },
];

const LOGO = "https://media.base44.com/images/public/6a381b6a67aff0daf2d8d29e/244956881_Celixa1.png";

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 300]);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => (c + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden" style={{ height: "100dvh" }}>
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 scale-110">
        <AnimatePresence mode="sync">
          <motion.div
            key={current}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <img
              src={HERO_SLIDES[current].image}
              alt={HERO_SLIDES[current].alt}
              loading="eager"
              fetchPriority="high"
              className={`w-full h-full object-cover${HERO_SLIDES[current].desktopObjectTop ? " md:object-top" : " object-center"}`}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0B0B0B]/70 via-[#0B0B0B]/30 to-[#0B0B0B]/95" />

      {/* Logo watermark */}
      <div className="absolute inset-0 z-[1] flex items-center justify-center pointer-events-none">
        <img src={LOGO} alt="" className="w-48 sm:w-64 md:w-96 opacity-[0.03] object-contain" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 text-center safe-area-inset-top safe-area-inset-bottom">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-4 sm:mb-6"
        >
          <img src={LOGO} alt="CELIXA Ceylon" className="h-12 w-12 sm:h-16 sm:w-16 md:h-20 md:w-20 object-contain mx-auto drop-shadow-[0_0_20px_rgba(212,175,55,0.5)]" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          <p className="text-[10px] sm:text-xs md:text-sm font-body font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#D4AF37] mb-4 sm:mb-6">
            Luxury Sri Lanka Journeys
          </p>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl xl:text-8xl font-light text-foreground leading-tight max-w-5xl px-2"
        >
          Discover the Soul
          <br />
          <span className="italic text-[#D4AF37]">of Sri Lanka</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="mt-4 sm:mt-6 md:mt-8 text-xs sm:text-sm md:text-base text-foreground/70 max-w-2xl leading-relaxed font-body px-4"
        >
          Curated luxury journeys through Sri Lanka's most extraordinary destinations.
        </motion.p>

        {/* Slide Indicators */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-8 sm:mt-12 flex gap-1.5 sm:gap-3 flex-wrap justify-center"
        >
          {HERO_SLIDES.map((slide, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              className={`w-[5px] h-[5px] sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-500 ${
                i === current ? "bg-[#D4AF37] w-[6px] h-[6px]" : "bg-foreground/30 hover:bg-foreground/50"
              }`}
              aria-label={`Slide ${i + 1}: ${slide.label}`}
            />
          ))}
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-24 sm:bottom-28 left-1/2 -translate-x-1/2 z-10 safe-area-inset-bottom"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <ChevronDown size={18} className="text-[#D4AF37]" />
        </motion.div>
      </motion.div>
    </section>
  );
}