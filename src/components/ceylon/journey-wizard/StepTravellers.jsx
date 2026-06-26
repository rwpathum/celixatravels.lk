import React from "react";
import { Minus, Plus } from "lucide-react";
import { formatRange, calcNights } from "@/lib/sri-lanka-holidays";
import CountrySelect from "./CountrySelect";
import { getCurrencyForCountry } from "@/lib/currency-data";

function Counter({ label, value, onChange, min = 0, max = 20 }) {
  return (
    <div className="flex items-center justify-between p-3 sm:p-4 border border-[#D4AF37]/15 bg-[#0A0A0B]/50">
      <span className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-foreground/60 font-semibold">{label}</span>
      <div className="flex items-center gap-2 sm:gap-4">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="min-h-[44px] min-w-[44px] w-8 h-8 sm:w-9 sm:h-9 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors disabled:opacity-30 rounded-full" disabled={value <= min}>
          <Minus size={14} />
        </button>
        <span className="text-lg font-display text-[#D4AF37] min-w-[2ch] text-center">{value}</span>
        <button type="button" onClick={() => onChange(Math.min(max, value + 1))} className="min-h-[44px] min-w-[44px] w-8 h-8 sm:w-9 sm:h-9 border border-[#D4AF37]/20 flex items-center justify-center text-[#D4AF37] hover:bg-[#D4AF37]/10 transition-colors disabled:opacity-30 rounded-full" disabled={value >= max}>
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
}

export default function StepTravellers({ data, update }) {
  const nights = calcNights(data.startDate, data.endDate);

  const handleCountrySelect = (country) => {
    update("country", country.name);
    update("phoneCountry", country.code);
    update("phoneCode", country.callingCode);
    update("currency", getCurrencyForCountry(country.code));
  };

  const handleChildren = (newCount) => {
    update("children", newCount);
    const ages = [...(data.childAges || [])];
    while (ages.length < newCount) ages.push(5);
    ages.length = newCount;
    update("childAges", ages);
  };

  return (
    <div>
      <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-semibold mb-2">Step 2</p>
      <h2 className="font-display text-2xl md:text-3xl font-light text-foreground mb-1">
        <span className="italic text-[#D4AF37]">Travellers</span>
      </h2>
      <p className="text-xs text-foreground/40 mb-6">How many guests will be joining this journey?</p>

      <div className="mb-5 sm:mb-6">
        <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-2">Country of Residence *</p>
        <CountrySelect value={data.country} onSelect={handleCountrySelect} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        <Counter label="Adults" value={data.adults} onChange={(v) => update("adults", v)} min={1} />
        <Counter label="Children" value={data.children} onChange={handleChildren} min={0} />
      </div>

      {data.children > 0 && (
        <div className="mb-6">
          <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-3">Child Ages</p>
          <div className="flex flex-wrap gap-2 sm:gap-3">
            {Array.from({ length: data.children }).map((_, i) => (
              <div key={i} className="flex flex-col items-center gap-1">
                <select
                  value={data.childAges?.[i] ?? 5}
                  onChange={(e) => { const ages = [...(data.childAges || [])]; ages[i] = Number(e.target.value); update("childAges", ages); }}
                  className="min-h-[44px] bg-[#0A0A0B]/50 border border-[#D4AF37]/15 text-foreground text-base px-3 py-2 focus:border-[#D4AF37] focus:outline-none rounded"
                >
                  {Array.from({ length: 18 }).map((_, a) => <option key={a} value={a}>{a}</option>)}
                </select>
                <span className="text-[8px] sm:text-[9px] text-foreground/30 uppercase">Child {i + 1}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-4 sm:p-5 border border-[#D4AF37]/15 bg-[#0F2747]/20">
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          <div>
            <p className="text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-1">Travel Dates</p>
            <p className="text-xs sm:text-sm text-foreground/70">{data.startDate ? formatRange(data.startDate, data.endDate) : "Not selected"}</p>
          </div>
          <div>
            <p className="text-[9px] sm:text-[10px] tracking-[0.15em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-1">Total Nights</p>
            <p className="text-xs sm:text-sm text-foreground/70">{nights > 0 ? `${nights} ${nights === 1 ? "night" : "nights"}` : "—"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}