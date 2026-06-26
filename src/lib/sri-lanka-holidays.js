export const SRI_LANKA_HOLIDAYS = [
  { date: "2026-01-03", name: "Duruthu Full Moon Poya Day" },
  { date: "2026-01-15", name: "Tamil Thai Pongal Day" },
  { date: "2026-02-01", name: "Navam Full Moon Poya Day" },
  { date: "2026-02-04", name: "Independence Day" },
  { date: "2026-02-15", name: "Maha Sivarathri Day" },
  { date: "2026-03-02", name: "Medin Full Moon Poya Day" },
  { date: "2026-03-21", name: "Id-Ul-Fitre (Ramazan Festival Day)" },
  { date: "2026-04-01", name: "Bak Full Moon Poya Day" },
  { date: "2026-04-03", name: "Good Friday" },
  { date: "2026-04-13", name: "Day Prior to Sinhala & Tamil New Year" },
  { date: "2026-04-14", name: "Sinhala & Tamil New Year Day" },
  { date: "2026-05-01", name: "Vesak Full Moon Poya Day" },
  { date: "2026-05-01", name: "May Day" },
  { date: "2026-05-02", name: "Day Following Vesak Poya Day" },
  { date: "2026-05-28", name: "Id-Ul-Alha (Hajji Festival Day)" },
  { date: "2026-05-30", name: "Adhi Poson Full Moon Poya Day" },
  { date: "2026-06-29", name: "Poson Full Moon Poya Day" },
  { date: "2026-07-29", name: "Esala Full Moon Poya Day" },
  { date: "2026-08-26", name: "Milad-Un-Nabi (Holy Prophet's Birthday)" },
  { date: "2026-08-27", name: "Nikini Full Moon Poya Day" },
  { date: "2026-09-26", name: "Binara Full Moon Poya Day" },
  { date: "2026-10-25", name: "Vap Full Moon Poya Day" },
  { date: "2026-11-08", name: "Deepavali Festival Day" },
  { date: "2026-11-24", name: "Il Full Moon Poya Day" },
  { date: "2026-12-23", name: "Unduvap Full Moon Poya Day" },
  { date: "2026-12-25", name: "Christmas Day" }
];

export function formatDateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function getHolidaysForDate(date) {
  const key = formatDateKey(date);
  return SRI_LANKA_HOLIDAYS.filter((h) => h.date === key);
}

export function formatDisplayDate(date) {
  if (!date) return "";
  return date.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" });
}

export function formatRange(start, end) {
  if (!start) return "";
  if (!end) return formatDisplayDate(start);
  return `${formatDisplayDate(start)} — ${formatDisplayDate(end)}`;
}

export function calcNights(start, end) {
  if (!start || !end) return 0;
  return Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
}