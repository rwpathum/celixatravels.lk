import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

export default function FloatingBackButton() {
  return (
    <Link to="/destinations">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="fixed bottom-6 left-4 md:bottom-auto md:left-6 md:top-1/2 md:-translate-y-1/2 z-40 safe-area-inset-bottom"
      >
        <motion.button
          whileHover={{ scale: 1.1, boxShadow: "0 0 20px rgba(212, 175, 55, 0.4)" }}
          className="group w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#0A0A0B]/90 backdrop-blur-sm border border-[#D4AF37]/40 hover:border-[#D4AF37] shadow-lg flex items-center justify-center transition-all duration-300"
          title="Back to Destinations"
        >
          <ArrowLeft
            size={20}
            className="text-[#D4AF37] group-hover:-translate-x-0.5 transition-transform duration-300"
          />
        </motion.button>
      </motion.div>
    </Link>
  );
}