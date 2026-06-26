import React from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";

export default function WizardSuccess({ onClose }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }} className="text-center py-6 px-4">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="w-20 h-20 mx-auto mb-8 border border-[#D4AF37] rounded-full flex items-center justify-center"
      >
        <Check size={36} className="text-[#D4AF37]" />
      </motion.div>
      <h3 className="font-display text-2xl md:text-3xl font-light text-foreground mb-4">
        Journey Request <span className="italic text-[#D4AF37]">Successfully Received</span>
      </h3>
      <div className="text-sm text-foreground/60 max-w-md mx-auto leading-relaxed mb-6 space-y-3">
        <p>Thank you for choosing CELIXA Travels.</p>
        <p>Your inquiry has been successfully received and is now being reviewed by our travel specialists.</p>
        <p>We will carefully craft recommendations based on your preferences and contact you shortly with personalized travel options.</p>
      </div>
      <div className="max-w-md mx-auto mb-8 pt-6 border-t border-[#D4AF37]/15">
        <p className="text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-3">
          Need immediate assistance?
        </p>
        <a
          href="https://wa.me/94767175566"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block text-sm text-[#D4AF37] hover:text-[#c9a032] transition-colors duration-300 underline decoration-[#D4AF37]/30 hover:decoration-[#D4AF37] underline-offset-4"
        >
          📱 WhatsApp: +94 76 717 5566
        </a>
        <p className="text-xs text-foreground/40 mt-2">
          For urgent travel inquiries, our team is available to assist you directly via WhatsApp.
        </p>
      </div>
      <button
        type="button"
        onClick={onClose}
        className="px-10 py-3.5 bg-[#D4AF37] text-[#0A0A0B] text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#c9a032] transition-all duration-500"
      >
        Close
      </button>
    </motion.div>
  );
}