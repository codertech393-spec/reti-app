import React from "react";
import { c, fontBody, fontDisplay } from "../lib/theme";
import { Eyebrow, Card } from "../components/ui";

export default function Press() {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32" style={{ background: c.paper }}>
      <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
        <Eyebrow center>Press</Eyebrow>
        <h1 className="text-[34px] font-semibold leading-tight md:text-[44px]" style={{ ...fontDisplay, color: c.slate }}>
          For media &amp; press inquiries.
        </h1>
        <p className="mx-auto mt-5 max-w-md text-[15.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
          We're a pre-launch platform, so there's no press coverage to share yet. If you're
          working on a story about real-world assets, digital-asset payment rails, or
          fractional real-estate credit, reach out.
        </p>

        <Card className="mt-10 text-left">
          <h2 className="mb-3 text-[15px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>Press kit</h2>
          <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.7 }}>
            Logo assets, brand guidelines, and founder bios are available on request \u2014
            email us and we'll get them over to you.
          </p>
        </Card>

        <p className="mt-8 text-[14px]" style={{ ...fontBody, color: c.goldDeep }}>
          press@retidan.com
        </p>
      </div>
    </section>
  );
}
