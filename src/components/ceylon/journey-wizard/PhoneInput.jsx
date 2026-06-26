import React, { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { COUNTRIES } from "@/lib/countries-data";

export default function PhoneInput({ phoneCountry, phoneCode, phone, onPhoneCountryChange, onPhoneChange }) {
  const [open, setOpen] = useState(false);
  const selected = COUNTRIES.find((c) => c.code === phoneCountry) || COUNTRIES.find((c) => c.callingCode === phoneCode);

  const inputClass =
    "w-full bg-[#0A0A0B]/50 border border-[#D4AF37]/15 px-3 py-2 text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-[#D4AF37]/50 focus:outline-none transition-colors rounded-full h-[40px] min-h-[40px]";

  return (
    <div className="flex gap-2">
      {/* Country code selector */}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <button
            type="button"
            role="combobox"
            aria-expanded={open}
            className="flex items-center gap-1.5 bg-[#0A0A0B]/50 border border-[#D4AF37]/15 px-3 py-2 text-sm text-foreground outline-none focus:border-[#D4AF37]/50 focus:outline-none transition-colors whitespace-nowrap rounded-full h-[40px] min-h-[40px]"
          >
            {selected ? (
              <>
                <span className="text-lg leading-none">{selected.flag}</span>
                <span className="text-foreground/80">{selected.callingCode}</span>
              </>
            ) : (
              <span className="text-foreground/30">Code</span>
            )}
            <ChevronsUpDown size={12} className="text-foreground/30" />
          </button>
        </PopoverTrigger>
        <PopoverContent
          className="p-0 bg-[#0A0A0B] border-[#D4AF37]/20 z-[200] w-[300px]"
          align="start"
          sideOffset={4}
        >
          <Command className="bg-transparent">
            <CommandInput
              placeholder="Search code or country..."
              className="text-sm text-foreground placeholder:text-foreground/30"
            />
            <CommandList className="max-h-[220px] overflow-y-auto">
              <CommandEmpty className="text-foreground/30 text-xs py-4 text-center">
                Not found.
              </CommandEmpty>
              <CommandGroup>
                {COUNTRIES.map((country) => (
                  <CommandItem
                    key={country.code}
                    value={`${country.callingCode} ${country.name} ${country.code}`}
                    onSelect={() => {
                      onPhoneCountryChange(country);
                      setOpen(false);
                    }}
                    className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground/70 cursor-pointer aria-selected:bg-[#D4AF37]/10 aria-selected:text-[#D4AF37] hover:bg-[#D4AF37]/10"
                  >
                    <span className="text-lg leading-none">{country.flag}</span>
                    <span className="text-foreground/80">{country.callingCode}</span>
                    <span className="text-xs text-foreground/40">{country.name}</span>
                    {selected?.code === country.code && (
                      <Check size={14} className="ml-auto text-[#D4AF37]" />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>

      {/* Phone number input */}
      <input
        type="tel"
        value={phone}
        onChange={(e) => onPhoneChange(e.target.value)}
        placeholder="Phone number"
        className={`${inputClass} flex-1`}
      />
    </div>
  );
}