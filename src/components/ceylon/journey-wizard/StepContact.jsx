import React from "react";
import PhoneInput from "./PhoneInput";

const inputClass =
  "w-full bg-[#0A0A0B]/50 border border-[#D4AF37]/15 px-3 py-2 text-sm text-foreground placeholder:text-foreground/30 outline-none focus:border-[#D4AF37]/50 focus:outline-none transition-colors";
const labelClass =
  "text-[10px] tracking-[0.2em] uppercase text-[#D4AF37]/60 font-semibold mb-2 block";

export default function StepContact({ data, update }) {
  const handlePhoneCountryChange = (country) => {
    update("phoneCountry", country.code);
    update("phoneCode", country.callingCode);
  };

  return (
    <div>
      <p className="text-[10px] sm:text-xs tracking-[0.18em] sm:tracking-[0.2em] uppercase text-[#D4AF37] font-semibold mb-2">
        Step 5
      </p>
      <h2 className="font-display text-xl sm:text-2xl md:text-3xl font-light text-foreground mb-1">
        Contact <span className="italic text-[#D4AF37]">Details</span>
      </h2>
      <p className="text-[10px] sm:text-xs text-foreground/40 mb-4 sm:mb-6">
        Where can our specialists reach you?
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-3 sm:mb-4">
        <div>
          <label className={labelClass}>Full Name *</label>
          <input
            value={data.full_name}
            onChange={(e) => update("full_name", e.target.value)}
            placeholder="Your full name"
            className={`${inputClass} rounded-full h-[40px] min-h-[40px]`}
            autoComplete="name"
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Mobile Number *</label>
          <PhoneInput
            phoneCountry={data.phoneCountry}
            phoneCode={data.phoneCode}
            phone={data.phone}
            onPhoneCountryChange={handlePhoneCountryChange}
            onPhoneChange={(val) => update("phone", val)}
          />
        </div>
        <div className="sm:col-span-2">
          <label className={labelClass}>Email Address *</label>
          <input
            type="email"
            value={data.email}
            onChange={(e) => update("email", e.target.value)}
            placeholder="you@example.com"
            className={`${inputClass} rounded-full h-[40px] min-h-[40px]`}
            autoComplete="email"
          />
        </div>
      </div>

      <div>
        <label className={labelClass}>Special Requests (Optional)</label>
        <textarea
          value={data.special_requests}
          onChange={(e) => update("special_requests", e.target.value)}
          rows={3}
          placeholder="Hotel preferences, dietary requirements, airport transfers..."
          className={`${inputClass} rounded-[10px] resize-none min-h-[64px] h-auto`}
          autoComplete="off"
        />
      </div>
    </div>
  );
}