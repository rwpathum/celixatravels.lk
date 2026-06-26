import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useJourneyWizard } from "@/lib/JourneyWizardContext";

export default function FloatingCTA() {
  const { openWizard } = useJourneyWizard();
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <>
      {/* Desktop: Compact floating luxury button - hidden on home page */}
      {!isHomePage && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="hidden lg:block fixed bottom-8 right-8 z-40"
        >
          <button
            type="button"
            onClick={() => openWizard()}
            className="group relative px-5 py-3.5 bg-[#0A0A0B]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-full overflow-hidden shadow-2xl shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/30 transition-all duration-500 hover:scale-105"
          >
            {/* Shimmer effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
            
            {/* Gold glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[#D4AF37]/5 rounded-full" />
            
            {/* Content */}
            <div className="relative flex items-center gap-2.5">
              <span className="text-[10px] font-bold tracking-[0.25em] uppercase text-[#D4AF37]">
                Plan My Journey
              </span>
              <ArrowRight size={14} className="text-[#D4AF37] group-hover:translate-x-1 transition-transform duration-300" />
            </div>
          </button>
        </motion.div>
      )}

      {/* Mobile: Compact floating button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="lg:hidden fixed bottom-6 right-4 z-40 safe-area-inset-bottom"
      >
        <button
          type="button"
          onClick={() => openWizard()}
          className="group relative px-4 sm:px-5 py-3 sm:py-3.5 min-h-[48px] bg-[#0A0A0B]/90 backdrop-blur-md border border-[#D4AF37]/40 rounded-full overflow-hidden shadow-2xl shadow-[#D4AF37]/10 hover:shadow-[#D4AF37]/30 transition-all duration-500 hover:scale-105 active:scale-95"
        >
          {/* Shimmer effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#D4AF37]/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          
          {/* Content */}
          <div className="relative flex items-center gap-2 sm:gap-2.5">
            <span className="text-[9px] sm:text-[10px] font-bold tracking-[0.22em] sm:tracking-[0.25em] uppercase text-[#D4AF37]">
              Plan My Journey
            </span>
            <ArrowRight size={12} className="sm:w-3.5 sm:h-3.5 text-[#D4AF37] group-hover:translate-x-1 transition-transform duration-300" />
          </div>
        </button>
      </motion.div>
    </>
  );
}