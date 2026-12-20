import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

interface SavedToolsContextValue {
  savedSlugs: string[];
  isSaved: (slug: string) => boolean;
  toggleSaved: (slug: string) => void;
  clearSaved: () => void;
}

const SavedToolsContext = createContext<SavedToolsContextValue | undefined>(undefined);
const STORAGE_KEY = 'rajhrbox-saved-tools';

export function SavedToolsProvider({ children }: { children: React.ReactNode }) {
  const [savedSlugs, setSavedSlugs] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          return parsed.filter((s): s is string => typeof s === 'string');
        }
      }
    } catch {
      // ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedSlugs));
    } catch {
      // ignore storage errors
    }
  }, [savedSlugs]);

  const isSaved = useCallback((slug: string) => savedSlugs.includes(slug), [savedSlugs]);

  const toggleSaved = useCallback((slug: string) => {
    setSavedSlugs((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [slug, ...prev]
    );
  }, []);

  const clearSaved = useCallback(() => {
    setSavedSlugs([]);
  }, []);

  return (
    <SavedToolsContext.Provider value={{ savedSlugs, isSaved, toggleSaved, clearSaved }}>
      {children}
    </SavedToolsContext.Provider>
  );
}

export function useSavedTools() {
  const ctx = useContext(SavedToolsContext);
  if (!ctx) {
    throw new Error('useSavedTools must be used inside SavedToolsProvider');
  }
  return ctx;
}
