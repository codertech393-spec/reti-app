/**
 * Theme tokens for the authenticated dashboard app only — the marketing
 * site keeps its fixed editorial navy/cream palette regardless of this
 * toggle (see the note in ThemeContext.tsx for why).
 *
 * Every value is a CSS variable with a fallback equal to the current
 * (light-mode) hex value, so anything using these tokens looks identical
 * to before if rendered outside the dashboard's themed scope — the
 * variables are only ever defined inside DashboardLayout.
 */
export const at = {
  bg: "var(--app-bg, #ECE5D3)",
  surface: "var(--app-surface, #FFFFFF)",
  surfaceAlt: "var(--app-surface-alt, #ECE5D3)",
  border: "var(--app-border, rgba(27,37,50,0.12))",
  text: "var(--app-text, #1B2532)",
  textMuted: "var(--app-text-muted, rgba(27,37,50,0.6))",
} as const;
