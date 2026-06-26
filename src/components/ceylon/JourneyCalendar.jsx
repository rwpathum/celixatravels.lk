import React, { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { getHolidaysForDate, SRI_LANKA_HOLIDAYS } from "@/lib/sri-lanka-holidays";

const PEAK_HOLIDAY_KEYWORDS = ["Sinhala & Tamil New Year", "Vesak", "Poson", "Christmas"];

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const WEEKDAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

function isSameDay(a, b) {
  return a && b && a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

function startOfDay(d) { const c = new Date(d); c.setHours(0, 0, 0, 0); return c; }

export default function JourneyCalendar({ startDate, endDate, onRangeSelect, minDate }) {
  const today = startOfDay(new Date());
  const effectiveMin = minDate ? startOfDay(minDate) : today;
  const [view, setView] = useState(() => new Date(effectiveMin.getFullYear(), effectiveMin.getMonth(), 1));
  const [hoverDate, setHoverDate] = useState(null);

  const days = useMemo(() => {
    const first = new Date(view.getFullYear(), view.getMonth(), 1);
    let offset = first.getDay() - 1;
    if (offset < 0) offset = 6;
    const total = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const cells = [];
    for (let i = 0; i < offset; i++) cells.push(null);
    for (let d = 1; d <= total; d++) cells.push(new Date(view.getFullYear(), view.getMonth(), d));
    return cells;
  }, [view]);

  const handleDateClick = (date) => {
    if (date < effectiveMin) return;
    if (!startDate || (startDate && endDate)) {
      onRangeSelect({ start: date, end: null });
    } else if (date < startDate) {
      onRangeSelect({ start: date, end: startDate });
    } else if (isSameDay(date, startDate)) {
      onRangeSelect({ start: date, end: date });
    } else {
      onRangeSelect({ start: startDate, end: date });
    }
  };

  const prevMonth = () => {
    const canGoBack = view.getFullYear() > effectiveMin.getFullYear() || (view.getFullYear() === effectiveMin.getFullYear() && view.getMonth() > effectiveMin.getMonth());
    if (canGoBack) setView(new Date(view.getFullYear(), view.getMonth() - 1, 1));
  };
  const nextMonth = () => setView(new Date(view.getFullYear(), view.getMonth() + 1, 1));

  const previewEnd = endDate || hoverDate;

  const monthHolidays = useMemo(() => {
    return SRI_LANKA_HOLIDAYS
      .filter((h) => {
        const [y, m] = h.date.split("-").map(Number);
        return y === view.getFullYear() && (m - 1) === view.getMonth();
      })
      .map((h) => {
        const [y, m, d] = h.date.split("-").map(Number);
        return { ...h, dateObj: new Date(y, m - 1, d) };
      })
      .sort((a, b) => a.dateObj - b.dateObj);
  }, [view]);

  return (
    <div>
      <div className="flex items-center justify-between mb-3 sm:mb-4">
        <button type="button" onClick={prevMonth} className="min-h-[44px] min-w-[44px] p-1.5 text-foreground/40 hover:text-[#D4AF37] transition-colors">
          <ChevronLeft size={16} className="sm:w-5 sm:h-5" />
        </button>
        <span className="font-display text-sm sm:text-base font-light text-foreground">
          {MONTHS[view.getMonth()]} {view.getFullYear()}
        </span>
        <button type="button" onClick={nextMonth} className="min-h-[44px] min-w-[44px] p-1.5 text-foreground/40 hover:text-[#D4AF37] transition-colors">
          <ChevronRight size={16} className="sm:w-5 sm:h-5" />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-0.5 sm:gap-1 mb-2">
        {WEEKDAYS.map((d) => (
          <div key={d} className="text-center text-[9px] sm:text-[10px] tracking-wider uppercase text-foreground/30 font-semibold py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-0.5 sm:gap-1">
        {days.map((date, i) => {
          if (!date) return <div key={i} />;
          const isPast = date < effectiveMin;
          const holidays = getHolidaysForDate(date);
          const isHoliday = holidays.length > 0;
          const isWeekend = date.getDay() === 0 || date.getDay() === 6;
          const isStart = isSameDay(date, startDate);
          const isEnd = isSameDay(date, endDate);
          const isSelected = isStart || isEnd;
          const inRange = startDate && previewEnd && !isSelected && date > startDate && date < previewEnd;
          const isToday = isSameDay(date, today);

          let cellClass = "text-[#C0C0C0] hover:bg-[#D4AF37]/10 hover:text-foreground";
          if (isPast) cellClass = "text-foreground/15 cursor-not-allowed";
          else if (isSelected) cellClass = "bg-[#D4AF37] text-[#0A0A0B] font-semibold rounded-full";
          else if (inRange) cellClass = "bg-[#0F2747]/50 text-[#C0C0C0]";
          else if (isHoliday) cellClass = "text-[#D4AF37] hover:bg-[#D4AF37]/10 font-medium";
          else if (isToday) cellClass = "text-[#D4AF37] ring-1 ring-[#D4AF37]/30 rounded-full";
          else if (isWeekend) cellClass = "text-[#D66A6A] hover:bg-[#D66A6A]/10";

          return (
            <button
              key={i}
              type="button"
              disabled={isPast}
              onMouseEnter={() => setHoverDate(date)}
              onMouseLeave={() => setHoverDate(null)}
              onClick={() => handleDateClick(date)}
              className={`relative aspect-square min-h-[40px] sm:aspect-auto sm:min-h-[44px] flex items-center justify-center text-xs transition-all duration-200 ${cellClass}`}
            >
              {date.getDate()}
              {isHoliday && !isPast && !isSelected && (
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#D4AF37]" />
              )}
            </button>
          );
        })}
      </div>

      <div className="mt-3 sm:mt-4 flex flex-wrap items-center gap-x-3 sm:gap-x-4 gap-y-2 text-[9px] sm:text-[10px] text-foreground/40">
        <div className="flex items-center gap-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
          <span>Sri Lankan Holiday</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-[#D66A6A] font-semibold">●</span>
          <span>Weekend</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 bg-[#D4AF37] rounded-full" />
          <span>Selected Date</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 bg-[#0F2747]/60 rounded-sm" />
          <span>Travel Range</span>
        </div>
      </div>

      <div className="mt-3 sm:mt-4 rounded-lg border border-[#D4AF37]/15 bg-[#0A0A0B]/80 p-2.5 sm:p-3">
        <p className="text-[9px] sm:text-[10px] font-semibold tracking-[0.13em] sm:tracking-[0.15em] uppercase text-[#D4AF37] mb-2">
          Sri Lanka Holidays This Month
        </p>
        {monthHolidays.length === 0 ? (
          <p className="text-[10px] sm:text-[11px] text-foreground/30 italic">No public holidays in {MONTHS[view.getMonth()]}.</p>
        ) : (
          <div className="space-y-1.5">
            {monthHolidays.map((h, idx) => {
              const isPeak = PEAK_HOLIDAY_KEYWORDS.some((kw) => h.name.includes(kw));
              return (
                <div key={idx} className="flex flex-col sm:flex-row sm:items-center gap-0.5 sm:gap-2">
                  <div className="flex items-center gap-2 flex-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                    <span className="text-[10px] sm:text-[11px] text-[#C0C0C0] font-body">
                      {String(h.dateObj.getDate()).padStart(2, "0")} {MONTHS[view.getMonth()].slice(0, 3)} — <span className="text-foreground/70">{h.name}</span>
                    </span>
                  </div>
                  {isPeak && (
                    <span className="text-[8px] sm:text-[9px] font-semibold tracking-wider uppercase text-[#D4AF37]/70 bg-[#D4AF37]/10 px-1.5 py-0.5 rounded sm:ml-auto self-start">
                      Peak Travel Period
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}