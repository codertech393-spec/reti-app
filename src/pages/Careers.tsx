import React from "react";
import { c, fontBody, fontDisplay } from "../lib/theme";
import { Eyebrow } from "../components/ui";

export default function Careers() {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32" style={{ background: c.paper }}>
      <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
        <Eyebrow center>Careers</Eyebrow>
        <h1 className="text-[34px] font-semibold leading-tight md:text-[44px]" style={{ ...fontDisplay, color: c.slate }}>
          No open roles right now.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
          We're not actively hiring at the
          moment. If you want to work on the bridge between digital assets and real-world credit
          \u2014 underwriting, compliance, engineering, or otherwise \u2014 we'd still like to
          hear from you.
        </p>
        <p className="mt-6 text-[14px]" style={{ ...fontBody, color: c.goldDeep }}>
          careers@retidan.com
        </p>
      </div>
    </section>
  );
}
