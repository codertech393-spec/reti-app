import React from "react";
import { Link } from "react-router-dom";
import { c, fontBody, fontDisplay } from "../lib/theme";
import { Eyebrow, PillButton } from "../components/ui";

export default function About() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-40 md:pb-24" style={{ background: c.ink }}>
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <Eyebrow dark center>About Retidan</Eyebrow>
          <h1 className="text-[36px] font-semibold leading-tight md:text-[48px]" style={{ ...fontDisplay, color: c.paper }}>
            Turn digital wealth into real-world income.
          </h1>
        </div>
      </section>

      <section className="py-24 md:py-32" style={{ background: c.paper }}>
        <div className="mx-auto max-w-2xl space-y-6 px-6 text-[16px] leading-relaxed md:px-10" style={{ ...fontBody, color: c.slate, opacity: 0.85 }}>
          <p>
            Most people holding digital assets are just holding them \u2014 waiting, watching a
            price. Retidan started from a simple question: what if that capital could do
            something instead? Not by betting on another token, but by funding real loans backed
            by real property.
          </p>
          <p>
            USDT become the payment rail, not the investment. The actual opportunity is
            access to real-estate-backed credit \u2014 the kind of deal that used to require an
            accredited-investor network and a six-figure minimum. We built the deal room so you
            can evaluate an opportunity the way an underwriter would: the appraisal, the title
            report, the loan terms, the borrower's history. Not a pitch. The paperwork.
          </p>
          <p>
            We're early. Building openly means being honest about what's built and what isn't
            yet \u2014 you'll find that same philosophy on our{" "}
            <Link to="/security" style={{ textDecoration: "underline" }}>Security</Link> page,
            not just in a mission statement.
          </p>
        </div>

        <div className="mx-auto mt-14 max-w-2xl px-6 text-center md:px-10">
          <Link to="/opportunities">
            <PillButton variant="dark" className="mx-auto">See what's open now</PillButton>
          </Link>
        </div>
      </section>
    </>
  );
}
