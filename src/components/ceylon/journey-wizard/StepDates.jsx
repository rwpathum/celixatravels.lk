import React from "react";
import JourneyCalendar from "@/components/ceylon/JourneyCalendar";
import { formatRange, formatDisplayDate } from "@/lib/sri-lanka-holidays";

export default function StepDates({ data, update }) {
  return (
    <div>
      <p className="text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37] font-semibold mb-2">Step 1</p>
      <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-light text-foreground mb-1">
        Travel <span className="italic text-[#D4AF37]">Dates</span>
      </h2>
      <p className="text-[10px] sm:text-xs text-foreground/40 mb-4 sm:mb-6">Select your preferred departure and return dates.</p>

      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
        <div className="flex-1 min-w-0">
          <JourneyCalendar
            startDate={data.startDate}
            endDate={data.endDate}
            onRangeSelect={({ start, end }) => { update("startDate", start); update("endDate", end); }}
            minDate={new Date()}
          />
        </div>

        <div className="lg:w-48 space-y-2 sm:space-y-3">
          <div className="p-3 sm:p-4 border border-[#D4AF37]/15 bg-[#0A0A0B]/50">
            <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 mb-1">Departure</p>
            <p className="text-sm text-foreground/80 font-body">{data.startDate ? formatDisplayDate(data.startDate) : "—"}</p>
          </div>
          <div className="p-3 sm:p-4 border border-[#D4AF37]/15 bg-[#0A0A0B]/50">
            <p className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37]/60 mb-1">Return</p>
            <p className="text-sm text-foreground/80 font-body">{data.endDate ? formatDisplayDate(data.endDate) : "—"}</p>
          </div>
          {data.startDate && data.endDate && (
            <p className="text-[10px] sm:text-xs text-center text-foreground/40">{formatRange(data.startDate, data.endDate)}</p>
          )}
        </div>
      </div>
    </div>
  );
}