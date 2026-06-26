import React, { createContext, useContext, useState, useCallback } from "react";

const JourneyWizardContext = createContext(null);

export function JourneyWizardProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [destination, setDestination] = useState("");

  const openWizard = useCallback((dest = "") => {
    setDestination(dest);
    setIsOpen(true);
  }, []);

  const closeWizard = useCallback(() => setIsOpen(false), []);

  return (
    <JourneyWizardContext.Provider value={{ isOpen, openWizard, closeWizard, destination }}>
      {children}
    </JourneyWizardContext.Provider>
  );
}

export function useJourneyWizard() {
  const ctx = useContext(JourneyWizardContext);
  if (!ctx) throw new Error("useJourneyWizard must be used within JourneyWizardProvider");
  return ctx;
}