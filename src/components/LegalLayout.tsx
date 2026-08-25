import React from "react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { Eyebrow } from "./ui";

export function LegalSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-10">
      <h2 className="mb-3 text-[19px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>{title}</h2>
      <div className="space-y-3 text-[14.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.82 }}>
        {children}
      </div>
    </div>
  );
}

export default function LegalLayout({
  eyebrow,
  title,
  updated,
  intro,
  children,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  intro?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32" style={{ background: c.paper }}>
      <div className="mx-auto max-w-2xl px-6 md:px-10">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-[32px] font-semibold leading-tight md:text-[42px]" style={{ ...fontDisplay, color: c.slate }}>
          {title}
        </h1>
        <p className="mt-3 text-[13px]" style={{ ...fontMono, color: c.slate, opacity: 0.5 }}>
          Last updated {updated}
        </p>
        {intro && (
          <p className="mt-6 max-w-xl text-[15px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.8 }}>
            {intro}
          </p>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </section>
  );
}
