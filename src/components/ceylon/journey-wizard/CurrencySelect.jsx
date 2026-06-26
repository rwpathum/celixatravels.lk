import React, { useState } from "react";
import { Check, ChevronsUpDown } from "lucide-react";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Command, CommandInput, CommandList, CommandEmpty, CommandGroup, CommandItem } from "@/components/ui/command";
import { CURRENCIES } from "@/lib/currency-data";

export default function CurrencySelect({ value, onSelect }) {
  const [open, setOpen] = useState(false);
  const selected = CURRENCIES.find((c) => c.code === value);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          role="combobox"
          aria-expanded={open}
          className="flex items-center gap-1.5 bg-[#0A0A0B]/50 border border-[#D4AF37]/15 px-2.5 py-2 text-xs text-foreground outline-none focus:border-[#D4AF37]/50 transition-colors whitespace-nowrap min-h-[36px] h-[36px] w-full rounded-full"
        >
          {selected ? (
            <>
              <span className="text-foreground/80">{selected.symbol}</span>
              <span className="text-foreground/80">{selected.code}</span>
            </>
          ) : (
            <span className="text-foreground/30">Currency</span>
          )}
          <ChevronsUpDown size={12} className="text-foreground/30" />
        </button>
      </PopoverTrigger>
      <PopoverContent
        className="p-0 bg-[#0A0A0B] border-[#D4AF37]/20 z-[200] w-[280px]"
        align="start"
        sideOffset={4}
      >
        <Command className="bg-transparent">
          <CommandInput
            placeholder="Search currency..."
            className="text-sm text-foreground placeholder:text-foreground/30"
          />
          <CommandList className="max-h-[220px] overflow-y-auto">
            <CommandEmpty className="text-foreground/30 text-xs py-4 text-center">
              No currency found.
            </CommandEmpty>
            <CommandGroup>
              {CURRENCIES.map((currency) => (
                <CommandItem
                  key={currency.code}
                  value={`${currency.code} ${currency.name} ${currency.symbol}`}
                  onSelect={() => {
                    onSelect(currency.code);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2.5 px-3 py-2 text-sm text-foreground/70 cursor-pointer aria-selected:bg-[#D4AF37]/10 aria-selected:text-[#D4AF37] hover:bg-[#D4AF37]/10"
                >
                  <span className="text-base w-6 text-center">{currency.symbol}</span>
                  <span className="text-foreground/80">{currency.code}</span>
                  <span className="text-xs text-foreground/40">{currency.name}</span>
                  {selected?.code === currency.code && (
                    <Check size={14} className="ml-auto text-[#D4AF37]" />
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