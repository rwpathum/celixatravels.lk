import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight, Check, Send, Loader2 } from "lucide-react";
import { base44 } from "@/api/base44Client";
import { useJourneyWizard } from "@/lib/JourneyWizardContext";
import { formatRange, calcNights, formatDisplayDate } from "@/lib/sri-lanka-holidays";
import { detectUserCountry } from "@/lib/countries-data";
import { getCurrencyForCountry } from "@/lib/currency-data";
import StepDates from "@/components/ceylon/journey-wizard/StepDates";
import StepTravellers from "@/components/ceylon/journey-wizard/StepTravellers";
import { DESTINATION_PILLS } from "@/components/ceylon/journey-wizard/wizardShared";
import StepDestinationsInterests from "@/components/ceylon/journey-wizard/StepDestinationsInterests";
import StepTravelBudget from "@/components/ceylon/journey-wizard/StepTravelBudget";
import StepContact from "@/components/ceylon/journey-wizard/StepContact";
import WizardSuccess from "@/components/ceylon/journey-wizard/WizardSuccess";
import { resetZoomState } from "@/lib/viewport-utils";

const STEPS = ["Dates", "Travellers", "Destinations", "Style", "Contact"];

const INITIAL_DATA = {
  startDate: null, endDate: null,
  adults: 2, children: 0, childAges: [],
  destinations: [], other_destination: "", additional_preferences: [], other_preference: "", travelStyle: "", other_travel_style: "", travelCategory: "", other_travel_category: "", budget: "", currency: "",
  full_name: "", country: "", phoneCode: "", phoneCountry: "", phone: "", email: "", special_requests: ""
};

export default function JourneyWizard() {
  const { isOpen, closeWizard, destination } = useJourneyWizard();
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");
  const [data, setData] = useState(INITIAL_DATA);

  useEffect(() => {
    if (isOpen) {
      resetZoomState();
      setStep(0);setSuccess(false);setError("");
      const detected = detectUserCountry();
      const baseData = {
        ...INITIAL_DATA,
        country: detected?.name || "",
        phoneCountry: detected?.code || "",
        phoneCode: detected?.callingCode || "",
        currency: detected ? getCurrencyForCountry(detected.code) : "USD"
      };
      if (destination) {
        const pillMatch = DESTINATION_PILLS.find((p) => p !== "Other" && (destination === p || destination.startsWith(p)));
        if (pillMatch) {
          setData({ ...baseData, destinations: [pillMatch] });
        } else {
          setData({ ...baseData, destinations: ["Other"], other_destination: destination });
        }
      } else {
        setData(baseData);
      }
    }
  }, [isOpen, destination]);

  useEffect(() => {
    if (!isOpen) return;
    document.body.style.overflow = "hidden";
    const onEsc = (e) => {if (e.key === "Escape") closeWizard();};
    window.addEventListener("keydown", onEsc);
    return () => {document.body.style.overflow = "";window.removeEventListener("keydown", onEsc);};
  }, [isOpen, closeWizard]);

  const update = (field, value) => setData((prev) => ({ ...prev, [field]: value }));

  const canProceed = () => {
    switch (step) {
      case 0:return data.startDate && data.endDate;
      case 1:return data.adults > 0 && data.country.trim();
      case 2:{
          const hasDest = data.destinations && data.destinations.length > 0 && (!data.destinations.includes("Other") || data.other_destination && data.other_destination.trim());
          const hasPref = data.additional_preferences && data.additional_preferences.length > 0 && (!data.additional_preferences.includes("Other") || data.other_preference && data.other_preference.trim());
          return hasDest || hasPref;
        }
      case 3:return data.travelStyle && (data.travelStyle !== "Other" || data.other_travel_style && data.other_travel_style.trim()) && data.travelCategory && (data.travelCategory !== "Other" || data.other_travel_category && data.other_travel_category.trim());
      case 4:return data.full_name.trim() && data.email.trim() && data.phone.trim();
      default:return true;
    }
  };

  const handleSubmit = async () => {
    setSubmitting(true);setError("");
    try {
      const dateRange = formatRange(data.startDate, data.endDate);
      const childAgesStr = (data.childAges || []).join(", ");
      const selectedDestinations = (data.destinations || []).filter((d) => d !== "Other");
      const otherDest = data.destinations && data.destinations.includes("Other") ? (data.other_destination || "").trim() : "";
      const destinationStr = [...selectedDestinations, ...(otherDest ? [otherDest] : [])].join(", ") || "Not specified";

      const resolvedTravelStyle = data.travelStyle === "Other" ? (data.other_travel_style || "").trim() : data.travelStyle;
      const resolvedTravelCategory = data.travelCategory === "Other" ? (data.other_travel_category || "").trim() : data.travelCategory;

      // 1. Save to database FIRST — the inquiry is always preserved.
      const inquiry = await base44.entities.Inquiry.create({
        full_name: data.full_name, email: data.email, whatsapp: `${data.phoneCode} ${data.phone}`.trim(),
        country: data.country, destination: destinationStr,
        travel_dates: dateRange, adults: Number(data.adults), children: Number(data.children),
        child_ages: childAgesStr, travel_style: resolvedTravelStyle, travel_category: resolvedTravelCategory,
        budget: data.budget, currency: data.currency, message: [data.special_requests, data.additional_preferences && data.additional_preferences.includes("Other") && data.other_preference ? `Other preferences: ${data.other_preference.trim()}` : "", data.travelStyle === "Other" && data.other_travel_style ? `Other travel style: ${data.other_travel_style.trim()}` : "", data.travelCategory === "Other" && data.other_travel_category ? `Other travel category: ${data.other_travel_category.trim()}` : ""].filter(Boolean).join("\n\n") || "", source: "Journey Wizard"
      });

      // 2. Send emails via Resend backend function — await result.
      // The built-in SendEmail only delivers to app users; Resend sends to any address.
      let emailOk = true;
      let emailError = "";
      try {
        const response = await base44.functions.invoke("sendJourneyEmails", { inquiry, additional_preferences: data.additional_preferences || [], other_preference: (data.additional_preferences || []).includes("Other") ? (data.other_preference || "").trim() : "", countryCode: data.phoneCode, phone: data.phone, currency: data.currency });
        const result = response.data || response;
        if (!result.success) {
          emailOk = false;
          emailError = "Email delivery failed. Our team has been notified.";
          console.error("[CELIXA] Email send failed:", JSON.stringify(result.results));
        }
      } catch (emailErr) {
        emailOk = false;
        emailError = "Email delivery failed. Our team has been notified.";
        console.error("[CELIXA] Email function error:", emailErr);
      }

      // 3. Reset any browser zoom state to prevent iOS/Android zoom retention.
      resetZoomState();

      // 4. Show success only after emails are sent; inquiry is saved regardless.
      if (emailOk) {
        setSuccess(true);
      } else {
        setError("Your inquiry was saved, but email notification failed. We'll still contact you shortly.");
        setSuccess(true);
      }

    } catch (err) {
      console.error("[CELIXA] Journey submission failed:", err);
      setError("Something went wrong. Please try again later.");
    } finally {
      setSubmitting(false);
    }
  };

  const stepProps = { data, update };

  return (
    <AnimatePresence>
      {isOpen &&
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-4 safe-area-inset-top safe-area-inset-bottom"
        style={{ height: "100dvh" }}>
        
          <div className="absolute inset-0 bg-[#0A0A0B]/80 backdrop-blur-sm" onClick={closeWizard} />

          <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.3 }}
          className="relative w-full max-w-2xl max-h-[90dvh] sm:max-h-[92dvh] overflow-y-auto overscroll-contain border border-[#D4AF37]/20 bg-[#0A0A0B]/95 backdrop-blur-xl shadow-2xl safe-area-inset-top safe-area-inset-bottom"
          style={{ WebkitOverflowScrolling: "touch" }}>
          
            <button
            onClick={closeWizard}
            title="Close"
            className="absolute top-1 right-1 sm:top-2 sm:right-2 z-20 w-9 h-9 rounded-full bg-[#C85C5C] flex items-center justify-center text-white shadow-lg hover:bg-[#D66A6A] hover:scale-105 active:scale-95 transition-all duration-300 text-xs">
            
              <X size={16} strokeWidth={2.5} />
            </button>

            <div className="p-4 sm:p-6 md:p-10 pb-20 sm:pb-20">
              {success ?
            <WizardSuccess onClose={closeWizard} /> :

            <>
                  {/* Progress */}
                  {!submitting &&
              <div className="flex items-center justify-between mb-8 pr-10 sm:pr-12">
                      {STEPS.map((label, i) =>
                <React.Fragment key={i}>
                          <div className="flex flex-col items-center gap-1.5">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                    i < step ? "bg-[#D4AF37] text-[#0A0A0B]" :
                    i === step ? "border-2 border-[#D4AF37] text-[#D4AF37]" :
                    "border border-[#D4AF37]/20 text-foreground/30"}`
                    }>
                              {i < step ? <Check size={14} /> : i + 1}
                            </div>
                            <span className={`text-[8px] md:text-[9px] tracking-[0.1em] uppercase transition-colors ${
                    i === step ? "text-[#D4AF37]" : "text-foreground/25"}`
                    }>{label}</span>
                          </div>
                          {i < STEPS.length - 1 &&
                  <div className={`flex-1 h-px mx-1 transition-colors duration-300 ${i < step ? "bg-[#D4AF37]" : "bg-[#D4AF37]/15"}`} />
                  }
                        </React.Fragment>
                )}
                    </div>
              }

                  <AnimatePresence mode="wait">
                    <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}>
                  
                      {step === 0 && <StepDates {...stepProps} />}
                      {step === 1 && <StepTravellers {...stepProps} />}
                      {step === 2 && <StepDestinationsInterests {...stepProps} />}
                      {step === 3 && <StepTravelBudget {...stepProps} />}
                      {step === 4 && <StepContact {...stepProps} />}
                    </motion.div>
                  </AnimatePresence>

                  {step === 2 && !canProceed() && (
                    <div className="mt-4 mb-2 py-3 px-4 border border-[#D4AF37]/20 bg-[#D4AF37]/5 rounded-[10px] text-center">
                      <p className="text-[10px] sm:text-xs text-[#D4AF37]/70 tracking-[0.05em]">Please select at least one destination or travel preference to continue.</p>
                    </div>
                  )}

                  {error && <p className="mt-4 text-xs text-red-400 text-center">{error}</p>}

                  <div className="flex items-center justify-between mt-6 sm:mt-8 pt-4 sm:pt-6 border-t border-[#D4AF37]/10 sticky bottom-0 bg-[#0A0A0B]/95 backdrop-blur-sm -mx-4 sm:-mx-6 md:-mx-10 px-4 sm:px-6 md:px-10 py-4">
                    <button
                  type="button"
                  onClick={() => { resetZoomState(); setStep((s) => Math.max(0, s - 1)); }}
                  disabled={step === 0 || submitting}
                  className={`inline-flex items-center gap-1.5 sm:gap-2 min-h-[48px] px-4 sm:px-6 py-3 sm:py-3.5 border border-[#D4AF37] text-[10px] sm:text-xs font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase transition-all duration-500 disabled:opacity-0 ${
                  step === 0 ? "invisible" : "text-[#D4AF37] hover:bg-[#D4AF37]/10"}`
                  }>
                  
                      <ArrowLeft size={12} className="sm:w-3.5 sm:h-3.5" /> Back
                    </button>

                    {step < 4 ?
                <>
                        <button
                    type="button"
                    onClick={() => { resetZoomState(); setStep((s) => s + 1); }}
                    disabled={!canProceed()}
                    className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[48px] px-6 sm:px-8 py-3 sm:py-3.5 bg-[#D4AF37] text-[#0A0A0B] text-[10px] sm:text-xs font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase hover:bg-[#c9a032] transition-all duration-500 disabled:opacity-30 disabled:cursor-not-allowed">
                    
                          Continue <ArrowRight size={12} className="sm:w-3.5 sm:h-3.5" />
                        </button>
                      </> :

                <button
                  type="button"
                  onClick={handleSubmit}
                  disabled={!canProceed() || submitting}
                  className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[48px] px-6 sm:px-8 py-3 sm:py-3.5 bg-[#D4AF37] text-[#0A0A0B] text-[10px] sm:text-xs font-bold tracking-[0.18em] sm:tracking-[0.2em] uppercase hover:bg-[#c9a032] transition-all duration-500 disabled:opacity-50">
                  
                        {submitting ? <><Loader2 size={12} className="sm:w-3.5 sm:h-3.5 animate-spin" /> Submitting...</> : <><Send size={12} className="sm:w-3.5 sm:h-3.5" /> Submit Journey</>}
                      </button>
                }
                  </div>
                </>
            }
            </div>
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}