import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Search, MapPin, ArrowRight } from "lucide-react";
import { DESTINATIONS } from "@/lib/destinations-data";

export default function DestinationSearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const containerRef = useRef(null);

  const filtered = query
    ? DESTINATIONS.filter(
        (d) =>
          d.name.toLowerCase().includes(query.toLowerCase()) ||
          d.region.toLowerCase().includes(query.toLowerCase())
      )
    : DESTINATIONS.slice(0, 6);

  useEffect(() => {
    const handleClick = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleSelect = (slug) => {
    navigate(`/destinations/${slug}`);
    setQuery("");
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative">
      <div className="flex items-center gap-3 bg-[#0B0B0B]/60 backdrop-blur-xl border border-[#D4AF37]/30 px-6 py-4 transition-all duration-300 focus-within:border-[#D4AF37]/60 focus-within:shadow-[0_0_30px_rgba(212,175,55,0.1)]">
        <Search size={18} className="text-[#D4AF37] flex-shrink-0" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Where in Sri Lanka would you like to explore?"
          className="flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground/40 outline-none font-body"
        />
        <button
          onClick={() => filtered.length > 0 && handleSelect(filtered[0].slug)}
          className="text-[#D4AF37] hover:text-[#0B0B0B] hover:bg-[#D4AF37] w-8 h-8 flex items-center justify-center transition-all duration-300"
          aria-label="Search destinations"
        >
          <ArrowRight size={16} />
        </button>
      </div>

      {isOpen && filtered.length > 0 && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-[#0B0B0B]/95 backdrop-blur-2xl border border-[#D4AF37]/20 shadow-2xl max-h-72 overflow-y-auto z-50">
          {filtered.map((dest) => (
            <button
              key={dest.slug}
              onClick={() => handleSelect(dest.slug)}
              className="w-full flex items-center gap-3 px-6 py-3 hover:bg-[#D4AF37]/10 transition-colors text-left group"
            >
              <MapPin size={14} className="text-[#D4AF37] flex-shrink-0" />
              <div className="flex-1">
                <p className="text-sm text-foreground font-body">{dest.name}</p>
                <p className="text-xs text-foreground/40">{dest.region}</p>
              </div>
              <span className="text-[10px] text-[#D4AF37]/0 group-hover:text-[#D4AF37] transition-colors tracking-wide uppercase">
                Explore →
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}