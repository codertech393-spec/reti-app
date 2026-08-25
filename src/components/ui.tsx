import React from "react";
import { ArrowRight } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { BASE_URL } from "../lib/api";

export function Eyebrow({
  children,
  dark = false,
  center = false,
}: {
  children: React.ReactNode;
  dark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`flex items-center gap-3 mb-4 ${center ? "justify-center" : ""}`}>
      <span className="h-px w-8" style={{ background: dark ? c.gold : c.goldDeep }} />
      <span
        className="text-xs tracking-[0.22em] uppercase"
        style={{ ...fontMono, color: dark ? c.goldSoft : c.goldDeep }}
      >
        {children}
      </span>
    </div>
  );
}

export function PillButton({
  children,
  variant = "gold",
  icon = true,
  className = "",
  type = "button",
  onClick,
}: {
  children: React.ReactNode;
  variant?: "gold" | "outline" | "ghost" | "dark";
  icon?: boolean;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-[14.5px] font-semibold transition-all duration-200 tracking-wide disabled:opacity-50";
  const styles: Record<string, React.CSSProperties> = {
    gold: { background: c.gold, color: c.ink },
    dark: { background: c.ink, color: c.paper },
    outline: { background: "transparent", color: c.paper, border: `1.5px solid ${c.lineDark}` },
    ghost: { background: "transparent", color: c.slate, border: `1.5px solid ${c.line}` },
  };
  return (
    <button
      type={type}
      onClick={onClick}
      className={`${base} hover:-translate-y-0.5 hover:shadow-lg active:translate-y-0 ${className}`}
      style={{ ...fontBody, ...styles[variant] }}
    >
      {children}
      {icon && <ArrowRight size={15} strokeWidth={2.5} />}
    </button>
  );
}

export function Badge({ tone = "green", children }: { tone?: "green" | "amber" | "brick" | "steel"; children: React.ReactNode }) {
  const map = {
    green: { bg: c.greenSoft, fg: c.green },
    amber: { bg: c.amberSoft, fg: c.amber },
    brick: { bg: c.brickSoft, fg: c.brick },
    steel: { bg: c.steelSoft, fg: c.steel },
  } as const;
  const t = map[tone];
  return (
    <span
      className="inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wide"
      style={{ background: t.bg, color: t.fg, ...fontMono }}
    >
      {children}
    </span>
  );
}

export function StatLine({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b py-3 last:border-none" style={{ borderColor: c.line }}>
      <span className="text-[13.5px]" style={{ ...fontBody, color: c.slate, opacity: 0.65 }}>
        {label}
      </span>
      <span className="text-[13.5px] font-semibold" style={{ ...fontMono, color: c.slate }}>
        {value}
      </span>
    </div>
  );
}

export function Card({
  children,
  className = "",
  style = {},
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={`rounded-2xl p-6 ${className}`}
      style={{ background: "var(--app-surface, #FFFFFF)", border: `1px solid var(--app-border, ${c.line})`, ...style }}
    >
      {children}
    </div>
  );
}

/** Deterministically maps any opportunity id/slug to one of the 4 art gradients. */
export function dealArtVariant(id: string): "a" | "b" | "c" | "d" {
  const variants = ["a", "b", "c", "d"] as const;
  let hash = 0;
  for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
  return variants[hash % variants.length];
}

/** Resolves a deal's stored image path (e.g. /uploads/deals/x.jpg) against the API origin. */
export function dealImageSrc(imageUrl?: string | null): string | null {
  if (!imageUrl) return null;
  return imageUrl.startsWith("http") ? imageUrl : `${BASE_URL}${imageUrl}`;
}

export function DealArt({
  variant = "a",
  imageUrl,
  tall = false,
}: {
  variant?: "a" | "b" | "c" | "d";
  imageUrl?: string | null;
  tall?: boolean;
}) {
  const gradients: Record<string, string> = {
    a: `linear-gradient(135deg, ${c.ink}, ${c.navy})`,
    b: `linear-gradient(135deg, ${c.navy}, #1B4870)`,
    c: `linear-gradient(135deg, ${c.ink}, #2C1E0E)`,
    d: `linear-gradient(135deg, ${c.navySoft}, ${c.ink})`,
  };
  const heightClass = tall ? "h-72" : "h-36";
  const src = dealImageSrc(imageUrl);
  if (src) {
    return (
      <div className={`${heightClass} w-full overflow-hidden rounded-xl`} style={{ background: c.paperAlt }}>
        <img src={src} alt="" className="h-full w-full object-cover" />
      </div>
    );
  }
  return (
    <div
      className={`${heightClass} w-full rounded-xl`}
      style={{
        backgroundImage: `radial-gradient(circle at 25% 25%, ${c.gold}33, transparent 55%), ${gradients[variant]}`,
      }}
    />
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[13px] font-medium" style={{ ...fontBody, color: c.slate }}>
        {label}
      </span>
      {children}
      {hint && (
        <span className="mt-1 block text-[12px]" style={{ ...fontBody, color: c.slate, opacity: 0.55 }}>
          {hint}
        </span>
      )}
    </label>
  );
}

export const inputStyle: React.CSSProperties = {
  ...fontBody,
  background: "#FFFFFF",
  color: c.slate,
  border: `1.5px solid ${c.line}`,
};

export const inputClass =
  "h-12 w-full rounded-lg px-4 text-[14.5px] outline-none focus:border-transparent focus:ring-2 transition-all";
