import React, { createContext, useContext, useEffect, useState } from 'react';
import { getCountryBySlug, type CountryProfile, type CountrySlug } from '../data/countries';

interface CountryContextValue {
  selectedCountry: CountryProfile | null;
  selectedCountrySlug: CountrySlug | null;
  setCountrySlug: (slug: CountrySlug | null) => void;
}

const CountryContext = createContext<CountryContextValue | undefined>(undefined);
const STORAGE_KEY = 'rajhrbox-country';

export function CountryProvider({ children }: { children: React.ReactNode }) {
  const [selectedCountrySlug, setSelectedCountrySlugState] = useState<CountrySlug | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && getCountryBySlug(saved)) {
        return saved as CountrySlug;
      }
    } catch {
      // ignore storage errors
    }
    return null;
  });

  useEffect(() => {
    try {
      if (selectedCountrySlug) {
        window.localStorage.setItem(STORAGE_KEY, selectedCountrySlug);
      } else {
        window.localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [selectedCountrySlug]);

  const selectedCountry = selectedCountrySlug ? getCountryBySlug(selectedCountrySlug) ?? null : null;

  return (
    <CountryContext.Provider
      value={{
        selectedCountry,
        selectedCountrySlug,
        setCountrySlug: setSelectedCountrySlugState,
      }}
    >
      {children}
    </CountryContext.Provider>
  );
}

export function useCountry() {
  const ctx = useContext(CountryContext);
  if (!ctx) {
    throw new Error('useCountry must be used inside CountryProvider');
  }
  return ctx;
}
