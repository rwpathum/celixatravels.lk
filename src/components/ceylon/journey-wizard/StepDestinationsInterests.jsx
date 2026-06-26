import React from "react";
import { MultiSelectGroup, OtherTextField, DESTINATION_PILLS, ADDITIONAL_PREFERENCES } from "./wizardShared";

export default function StepDestinationsInterests({ data, update }) {
  const toggleDestination = (dest) => {
    const current = data.destinations || [];
    if (current.includes(dest)) {
      update("destinations", current.filter(d => d !== dest));
      if (dest === "Other") update("other_destination", "");
    } else {
      update("destinations", [...current, dest]);
    }
  };

  const togglePreference = (pref) => {
    const current = data.additional_preferences || [];
    if (current.includes(pref)) {
      update("additional_preferences", current.filter(p => p !== pref));
      if (pref === "Other") update("other_preference", "");
    } else {
      update("additional_preferences", [...current, pref]);
    }
  };

  return (
    <div>
      <p className="text-xs tracking-[0.2em] uppercase text-[#D4AF37] font-semibold mb-2">Step 3</p>
      <h2 className="font-display text-2xl md:text-3xl font-light text-foreground mb-1">
        Destinations <span className="italic text-[#D4AF37]">& Interests</span>
      </h2>
      <p className="text-xs text-foreground/40 mb-6">Where would you like to go, and what excites you?</p>

      <MultiSelectGroup
        label="Preferred Destinations"
        options={DESTINATION_PILLS}
        selected={data.destinations}
        onToggle={toggleDestination}
      />

      <OtherTextField
        show={data.destinations && data.destinations.includes("Other")}
        label="Preferred Destination(s)"
        value={data.other_destination}
        onChange={(val) => update("other_destination", val)}
        placeholder="e.g. Knuckles, Horton Plains, Batticaloa, Custom Itinerary..."
      />

      <MultiSelectGroup
        label="Additional Preferences"
        options={ADDITIONAL_PREFERENCES}
        selected={data.additional_preferences}
        onToggle={togglePreference}
      />

      <OtherTextField
        show={data.additional_preferences && data.additional_preferences.includes("Other")}
        label="Please tell us your preferences"
        value={data.other_preference}
        onChange={(val) => update("other_preference", val)}
        placeholder="e.g. Birdwatching, Yoga Retreats, Culinary Experiences, Golf Tours, Luxury Train Journeys..."
      />
    </div>
  );
}