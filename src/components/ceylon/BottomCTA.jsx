import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useJourneyWizard } from "@/lib/JourneyWizardContext";

export default function BottomCTA() {
  const { openWizard } = useJourneyWizard();
  return (
    <section
      id="bottom-cta-section"
      className="py-16 sm:py-20 lg:py-32 px-4 sm:px-6 lg:px-10 bg-[#0F172A] relative overflow-hidden">
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px golden-thread opacity-40" />
      <div className="absolute bottom-0 left-0 right-0 h-px golden-thread opacity-40" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}>
          
          <p className="text-[10px] sm:text-xs font-semibold tracking-[0.2em] sm:tracking-ultra-wide uppercase text-gold mb-4 sm:mb-6">
            Your Journey Awaits
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-light text-foreground mb-4 sm:mb-6 px-2">
            Ready to <span className="italic text-gold">Begin?</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground max-w-xl mx-auto leading-relaxed mb-8 sm:mb-10 px-4">
            Let our travel specialists craft your perfect Sri Lanka experience.
            Every detail, every moment, designed exclusively for you.
          </p>
          






          
        </motion.div>
      </div>
    </section>);

}