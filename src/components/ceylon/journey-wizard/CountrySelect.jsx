import React, { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { COUNTRIES } from "@/lib/countries-data";

export default function CountrySelect({ value, onSelect }) {
  const [open, setOpen] = useState(false);
  const selected = COUNTRIES.find((c) => c.name === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          className="w-full flex items-center justify-between bg-[#0A0A0B]/50 border border-[#D4AF37]/15 px-3 py-2 text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-[#D4AF37]/50 focus:outline-none transition-colors rounded-full h-[40px] min-h-[40px]"
        >
          {selected ? (
            <span className="flex items-center gap-2.5">
              <span className="text-lg leading-none">{selected.flag}</span>
              <span>{selected.name}</span>
            </span>
          ) : (
            <span className="text-foreground/30">Select your country</span>
          )}
          <ChevronsUpDown size={14} className="text-foreground/30 flex-shrink-0" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="p-0 bg-[#0A0A0B] border-[#D4AF37]/20 z-[200] w-[320px]"
        align="start"
        sideOffset={4}
      >
        <Command className="bg-transparent">
          <CommandInput
            placeholder="Search country..."
            className="text-sm text-foreground placeholder:text-foreground/30"
          />
          <CommandList className="max-h-[220px] overflow-y-auto">
            <CommandEmpty className="text-foreground/30 text-xs py-4 text-center">
              No country found.
            </CommandEmpty>
            <CommandGroup>
              {COUNTRIES.map((country) => (
                <CommandItem
                  key={country.code}
                  value={`${country.name} ${country.code}`}
                  onSelect={() => {
                    onSelect(country);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground/70 cursor-pointer aria-selected:bg-[#D4AF37]/10 aria-selected:text-[#D4AF37] hover:bg-[#D4AF37]/10"
                >
                  <span className="text-lg leading-none">{country.flag}</span>
                  <span>{country.name}</span>
                  {selected?.code === country.code && (
                    <Check size={14} className="text-[#D4AF37]" />
                  )}
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}