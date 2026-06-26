import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export const DESTINATION_PILLS = [
  "Sigiriya", "Kandy", "Dambulla", "Ancient Kingdoms",
  "Wilpattu", "Yala", "Udawalawe", "Trincomalee",
  "Hiriketiya", "Arugam Bay", "Ella", "Lipton's Seat",
  "Jaffna", "Mannar", "Mirissa", "Kalpitiya",
  "Galle", "Nuwara Eliya", "Other"
];

export const ADDITIONAL_PREFERENCES = [
  "Wildlife Safaris", "Cultural Experiences", "Beach Escapes",
  "Whale Watching", "Dolphin Watching", "Luxury Travel",
  "Adventure Activities", "Photography Tours", "Wellness & Relaxation", "Other"
];

export const TRAVEL_STYLES = ["Budget", "Standard", "Luxury", "Premium Luxury", "Adventure", "Backpacking", "Other"];
export const CATEGORIES = ["Honeymoon", "Family", "Couple", "Solo Traveller", "Friends", "Group Tour", "Photography", "Other"];

export const OTHER_INPUT_CLASS = "w-full min-h-[36px] h-[36px] bg-[#0A0A0B]/50 border border-[#D4AF37]/15 text-foreground text-sm px-3 py-2 placeholder:text-foreground/30 focus:border-[#D4AF37]/50 focus:outline-none rounded-full transition-colors";
export const OTHER_LABEL_CLASS = "text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-2";

export function PillGroup({ label, options, value, onSelect }) {
  return (
    <div className="mb-5 sm:mb-6">
      <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-2 sm:mb-3">{label}</p>
      <div className="flex flex-wrap gap-1.5 sm:gap-2">
        {options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => onSelect(opt)}
            className={`min-h-[44px] px-3 sm:px-4 py-2.5 text-[10px] sm:text-[11px] tracking-[0.04em] sm:tracking-[0.05em] border rounded-full transition-all duration-300 ${
              value === opt
                ? "border-[#D4AF37] bg-[#D4AF37]/15 text-[#D4AF37]"
                : "border-[#D4AF37]/15 text-foreground/50 hover:border-[#D4AF37]/40 hover:text-foreground/70"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

export function MultiSelectGroup({ label, options, selected, onToggle }) {
  return (
    <div className="mb-5 sm:mb-6">
      <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-2 sm:mb-3">{label}</p>
      {selected && selected.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {selected.map((item) => (
            <span key={item} className="inline-flex items-center gap-1.5 bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[10px] sm:text-xs px-2.5 py-1 rounded-full">
              {item}
              <button type="button" onClick={() => onToggle(item)} className="hover:text-white transition-colors">
                <X size={11} />
              </button>
            </span>
          ))}
        </div>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 sm:gap-2">
        {options.map((opt) => {
          const isSelected = selected && selected.includes(opt);
          return (
            <button
              key={opt}
              type="button"
              onClick={() => onToggle(opt)}
              className={`text-[9px] sm:text-[10px] px-2 py-2 border transition-all duration-300 rounded-full text-center min-h-[36px] ${
                isSelected
                  ? "bg-[#D4AF37]/15 border-[#D4AF37] text-[#D4AF37]"
                  : "border-[#D4AF37]/15 text-foreground/50 hover:border-[#D4AF37]/40 hover:text-foreground/70"
              }`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

export function OtherTextField({ show, label, value, onChange, placeholder }) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className="overflow-hidden mb-5 sm:mb-6"
        >
          <p className={OTHER_LABEL_CLASS}>{label}</p>
          <input
            type="text"
            value={value || ""}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            className={OTHER_INPUT_CLASS}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}