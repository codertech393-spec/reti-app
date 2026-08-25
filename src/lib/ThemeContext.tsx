import React, { createContext, useContext, useEffect, useState } from "react";

/**
 * Scoped to the dashboard app deliberately. The marketing site (Home,
 * Marketplace, deal rooms) is built as an editorial piece that alternates
 * ink-navy and paper-cream sections *within a single page* on purpose —
 * that's the design, not an artifact of "light mode." Making the marketing
 * site theme-toggleable would either flatten that alternating rhythm or
 * require a second, unrelated design system. The dashboard — the part
 * people actually spend recurring time in — is where a light/dark toggle
 * is the standard, useful thing to offer.
 */

type Mode = "light" | "dark";
const STORAGE_KEY = "retidan_app_theme";

const ThemeContext = createContext<{ mode: Mode; toggle: () => void }>({
  mode: "light",
  toggle: () => {},
});

export function useAppTheme() {
  return useContext(ThemeContext);
}

export function AppThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => {
    if (typeof window === "undefined") return "light";
    return (localStorage.getItem(STORAGE_KEY) as Mode) || "light";
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, mode);
  }, [mode]);

  const toggle = () => setMode((m) => (m === "light" ? "dark" : "light"));

  return (
    <ThemeContext.Provider value={{ mode, toggle }}>
      <div data-app-theme={mode}>
        <style>{`
          [data-app-theme="light"] {
            --app-bg: #ECE5D3;
            --app-surface: #FFFFFF;
            --app-surface-alt: #ECE5D3;
            --app-border: rgba(27,37,50,0.12);
            --app-text: #1B2532;
            --app-text-muted: rgba(27,37,50,0.6);
          }
          [data-app-theme="dark"] {
            --app-bg: #06101C;
            --app-surface: #0E2A49;
            --app-surface-alt: #123457;
            --app-border: rgba(255,255,255,0.12);
            --app-text: #F6F2E9;
            --app-text-muted: rgba(246,242,233,0.65);
          }
        `}</style>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
