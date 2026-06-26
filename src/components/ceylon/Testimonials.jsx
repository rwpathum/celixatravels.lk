import React from "react";
import { useCarouselAutoplay } from "@/hooks/useCarouselAutoplay";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Sophie & James Hartwell",
    country: "United Kingdom",
    flag: "🇬🇧",
    rating: 5,
    text: "CELIXA transformed our honeymoon into something truly magical. Every hotel was world-class, every meal was extraordinary, and our guide's knowledge of Sri Lanka was unparalleled. We have travelled extensively, and this ranked among our very finest experiences.",
    package: "Honeymoon in Paradise",
  },
  {
    name: "Henrik Andersen",
    country: "Denmark",
    flag: "🇩🇰",
    rating: 5,
    text: "As a seasoned traveller who has visited over 60 countries, I can say without hesitation that CELIXA delivered one of the most seamlessly executed and genuinely luxurious tours I have ever experienced. Sri Lanka is a stunning country — CELIXA shows you its absolute best.",
    package: "10 Days Luxury Escape",
  },
  {
    name: "The Nakamura Family",
    country: "Japan",
    flag: "🇯🇵",
    rating: 5,
    text: "We were nervous about travelling to Sri Lanka with our three children, but CELIXA handled every detail perfectly. The private guide was wonderful with the kids, the leopard safari in Yala was breathtaking, and the beach finale at Mirissa was pure paradise.",
    package: "Wildlife Adventure Tour",
  },
  {
    name: "Isabelle Dubois",
    country: "France",
    flag: "🇫🇷",
    rating: 5,
    text: "CELIXA curated a 7-day cultural journey that exceeded every expectation. The access to private temple ceremonies, the quality of accommodation, and the thoughtfulness in each itinerary choice revealed a profound understanding of what truly discerning travellers seek.",
    package: "7 Days Cultural Journey",
  },
  {
    name: "Marcus & Elena Schreiber",
    country: "Germany",
    flag: "🇩🇪",
    rating: 5,
    text: "From first contact to final farewell, CELIXA was impeccable. The 24/7 support was genuinely reassuring, and every recommendation — from the Heritance Tea Factory to Wild Coast Tented Lodge — was exceptional. Sri Lanka via CELIXA is simply unforgettable.",
    package: "10 Days Luxury Escape",
  },
];

export default function Testimonials() {
  const { index: current, prev, next, goTo, containerProps } = useCarouselAutoplay(REVIEWS.length);
  const review = REVIEWS[current];

  return (
    <section className="py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-10 bg-[#0B0B0B] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(15,39,71,0.3)_0%,_transparent_70%)]" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10 sm:mb-14 lg:mb-16"
        >
          <p className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] sm:tracking-[0.3em] uppercase text-[#D4AF37] mb-3 sm:mb-4">
            Guest Experiences
          </p>
          <h2 className="font-display text-2xl sm:text-3xl md:text-5xl lg:text-6xl font-light text-foreground px-2">
            What Our <span className="italic text-[#D4AF37]">Guests Say</span>
          </h2>
          <div className="w-12 sm:w-16 h-px bg-[#D4AF37] mx-auto mt-4 sm:mt-6" />
        </motion.div>

        {/* Mobile Carousel */}
        <div className="sm:hidden" {...containerProps}>
          <div className="relative max-w-[415px] mx-auto">
            {/* Carousel Card */}
            <div className="overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                  className="border border-[#D4AF37]/15 bg-[#0F2747]/20 p-6 relative"
                >
                  {/* Quote icon */}
                  <Quote size={24} className="text-[#D4AF37]/20 absolute top-4 right-4" />

                  {/* Stars */}
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: review.rating }).map((_, i) => (
                      <Star key={i} size={12} className="w-3 h-3 text-[#D4AF37] fill-current" />
                    ))}
                  </div>

                  <p className="font-display text-base font-light text-foreground/90 leading-relaxed mb-6 italic">
                    "{review.text}"
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-3">
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        {review.flag} {review.name}
                      </p>
                      <p className="text-[10px] text-[#C0C0C0] mt-0.5">{review.country}</p>
                    </div>
                    <span className="text-[9px] text-[#D4AF37] tracking-[0.18em] uppercase border border-[#D4AF37]/30 px-2.5 py-1 flex items-center">
                      {review.package}
                    </span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Left Arrow — overlapping card edge */}
            <button
              onClick={prev}
              className="absolute top-1/2 -translate-y-1/2 -left-[12px] z-10 w-8 h-8 rounded-full bg-[#0A0A0B] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_12px_rgba(212,175,55,0.15)] hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_16px_rgba(212,175,55,0.3)] active:scale-95 transition-all duration-300"
              aria-label="Previous review"
            >
              <ChevronLeft size={14} className="text-[#D4AF37]" />
            </button>

            {/* Right Arrow — overlapping card edge */}
            <button
              onClick={next}
              className="absolute top-1/2 -translate-y-1/2 -right-[12px] z-10 w-8 h-8 rounded-full bg-[#0A0A0B] border border-[#D4AF37]/50 flex items-center justify-center text-[#D4AF37] shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_12px_rgba(212,175,55,0.15)] hover:border-[#D4AF37] hover:shadow-[0_4px_20px_rgba(0,0,0,0.6),0_0_16px_rgba(212,175,55,0.3)] active:scale-95 transition-all duration-300"
              aria-label="Next review"
            >
              <ChevronRight size={14} className="text-[#D4AF37]" />
            </button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6 max-w-[415px] mx-auto">
            {REVIEWS.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-500 ${
                  i === current ? "bg-[#D4AF37] scale-110" : "bg-[#C0C0C0]/30"
                }`}
                aria-label={`Review ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop - unchanged */}
        <div className="hidden sm:block">
          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
                className="border border-[#D4AF37]/15 bg-[#0F2747]/20 p-4 sm:p-6 lg:p-8 xl:p-12 relative"
              >
                {/* Quote icon */}
                <Quote size={28} className="sm:w-8 sm:h-8 lg:w-9 lg:h-9 text-[#D4AF37]/20 absolute top-4 right-4 sm:top-6 sm:right-6 lg:top-8 lg:right-8" />

                {/* Stars */}
                <div className="flex gap-1 mb-4 sm:mb-5 lg:mb-6">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={12} className="sm:w-3.5 sm:h-3.5 text-[#D4AF37] fill-current" />
                  ))}
                </div>

                <p className="font-display text-base sm:text-lg lg:text-xl font-light text-foreground/90 leading-relaxed mb-6 sm:mb-8 italic">
                  "{review.text}"
                </p>

                <div className="flex items-center justify-between flex-wrap gap-3 sm:gap-4">
                  <div>
                    <p className="text-[13px] sm:text-sm font-semibold text-foreground">
                      {review.flag} {review.name}
                    </p>
                    <p className="text-[10px] sm:text-xs text-[#C0C0C0] mt-0.5">{review.country}</p>
                  </div>
                  <span className="text-[9px] sm:text-[10px] text-[#D4AF37] tracking-[0.18em] sm:tracking-[0.2em] uppercase border border-[#D4AF37]/30 px-2.5 sm:px-3 py-1 min-h-[32px] sm:min-h-[36px] flex items-center">
                    {review.package}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6 sm:mt-8">
              <div className="flex gap-2">
                {REVIEWS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i)}
                    className={`h-[1px] transition-all duration-500 ${
                      i === current ? "w-3.5 sm:w-5 bg-[#D4AF37]" : "w-2 sm:w-2.5 bg-[#C0C0C0]/20"
                    }`}
                    aria-label={`Review ${i + 1}`}
                  />
                ))}
              </div>
              <div className="flex gap-2 sm:gap-3">
                <button
                  onClick={prev}
                  className="w-9 h-9 sm:w-10 sm:h-10 min-h-[44px] min-w-[44px] border border-[#D4AF37]/20 hover:border-[#D4AF37] text-[#C0C0C0] hover:text-[#D4AF37] flex items-center justify-center transition-all duration-300"
                  aria-label="Previous"
                >
                  <ChevronLeft size={14} className="sm:w-4 sm:h-4" />
                </button>
                <button
                  onClick={next}
                  className="w-9 h-9 sm:w-10 sm:h-10 min-h-[44px] min-w-[44px] border border-[#D4AF37]/20 hover:border-[#D4AF37] text-[#C0C0C0] hover:text-[#D4AF37] flex items-center justify-center transition-all duration-300"
                  aria-label="Next"
                >
                  <ChevronRight size={14} className="sm:w-4 sm:h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}