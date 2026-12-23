import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';

interface AccessibilitySettings {
  largeText: boolean;
  highContrast: boolean;
  reduceMotion: boolean;
}

interface AccessibilityContextValue {
  settings: AccessibilitySettings;
  toggleLargeText: () => void;
  toggleHighContrast: () => void;
  toggleReduceMotion: () => void;
  resetAccessibility: () => void;
}

const STORAGE_KEY = 'global-rcm-academy-a11y-v1';

const DEFAULT_SETTINGS: AccessibilitySettings = {
  largeText: false,
  highContrast: false,
  reduceMotion: false,
};

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

export function AccessibilityProvider({ children }: { children: ReactNode }) {
  const [settings, setSettings] = useState<AccessibilitySettings>(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return DEFAULT_SETTINGS;
      return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
    } catch {
      return DEFAULT_SETTINGS;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('a11y-large-text', settings.largeText);
    root.classList.toggle('a11y-high-contrast', settings.highContrast);
    root.classList.toggle('a11y-reduce-motion', settings.reduceMotion);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
    } catch {
      // Ignore storage restrictions
    }
  }, [settings]);

  const toggleLargeText = useCallback(
    () => setSettings((s) => ({ ...s, largeText: !s.largeText })),
    []
  );
  const toggleHighContrast = useCallback(
    () => setSettings((s) => ({ ...s, highContrast: !s.highContrast })),
    []
  );
  const toggleReduceMotion = useCallback(
    () => setSettings((s) => ({ ...s, reduceMotion: !s.reduceMotion })),
    []
  );
  const resetAccessibility = useCallback(() => setSettings(DEFAULT_SETTINGS), []);

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        toggleLargeText,
        toggleHighContrast,
        toggleReduceMotion,
        resetAccessibility,
      }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    throw new Error('useAccessibility must be used inside AccessibilityProvider');
  }
  return ctx;
}
