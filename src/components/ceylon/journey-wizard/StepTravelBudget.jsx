import React from "react";
import { PillGroup, OtherTextField, TRAVEL_STYLES, CATEGORIES } from "./wizardShared";
import CurrencySelect from "./CurrencySelect";

export default function StepTravelBudget({ data, update }) {
  const handleTravelStyleSelect = (v) => {
    update("travelStyle", v);
    if (v !== "Other") update("other_travel_style", "");
  };

  const handleTravelCategorySelect = (v) => {
    update("travelCategory", v);
    if (v !== "Other") update("other_travel_category", "");
  };

  return (
    <div>
      <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-semibold mb-2">Step 4</p>
      <h2 className="font-display text-2xl md:text-3xl font-light text-foreground mb-1">
        Travel Style <span className="italic text-[#D4AF37]">& Budget</span>
      </h2>
      <p className="text-xs text-foreground/40 mb-6">Define your travel personality and budget expectations.</p>

      <PillGroup label="Travel Style" options={TRAVEL_STYLES} value={data.travelStyle} onSelect={handleTravelStyleSelect} />

      <OtherTextField
        show={data.travelStyle === "Other"}
        label="Please specify your travel style"
        value={data.other_travel_style}
        onChange={(val) => update("other_travel_style", val)}
        placeholder="e.g. Wellness Retreat, Slow Travel, Digital Nomad, Luxury Train Journey, Private Expedition"
      />

      <PillGroup label="Travel Category" options={CATEGORIES} value={data.travelCategory} onSelect={handleTravelCategorySelect} />

      <OtherTextField
        show={data.travelCategory === "Other"}
        label="Please specify your travel category"
        value={data.other_travel_category}
        onChange={(val) => update("other_travel_category", val)}
        placeholder="e.g. Anniversary Trip, Corporate Retreat, Educational Tour, Volunteer Travel"
      />

      {/* Expected Budget — Currency + Amount */}
      <div className="mb-5 sm:mb-6">
        <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-2 sm:mb-3">Expected Budget</p>
        <div className="flex gap-1.5 sm:gap-2 items-stretch">
          <div className="w-[80px] sm:w-[88px] shrink-0">
            <CurrencySelect value={data.currency} onSelect={(c) => update("currency", c)} />
          </div>
          <input
            type="number"
            value={data.budget || ""}
            onChange={(e) => update("budget", e.target.value)}
            placeholder="Amount"
            className="flex-1 w-full bg-[#0A0A0B]/50 border border-[#D4AF37]/15 px-3 py-2 text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-[#D4AF37]/50 transition-colors min-h-[36px] h-[36px] rounded-full"
          />
        </div>
      </div>
    </div>
  );
}