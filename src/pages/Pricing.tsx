import React from "react";
import { Link } from "react-router-dom";
import { Check, AlertCircle } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { Eyebrow, PillButton, Card } from "../components/ui";

const ITEMS = [
  { t: "Browsing opportunities", v: "Free", note: "Explore every deal room, no account required." },
  { t: "Creating an account", v: "Free", note: "Sign up and submit accreditation at no cost." },
  { t: "Funding an investment", v: "Free", note: "No charge to deposit USDT or transfer by bank." },
  { t: "Servicing fee", v: "1% of distributions", note: "Deducted from income distributions before they reach you, not from your principal." },
  { t: "Early withdrawal", v: "Not available", note: "Investments are illiquid for the term \u2014 see Risk Disclosures." },
];

export default function Pricing() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-40 md:pb-24" style={{ background: c.ink }}>
        <div className="mx-auto max-w-3xl px-6 text-center md:px-10">
          <Eyebrow dark center>Pricing</Eyebrow>
          <h1 className="text-[38px] font-semibold leading-tight md:text-[52px]" style={{ ...fontDisplay, color: c.paper }}>
            No fees to browse. No fees to invest.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-[17px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
            A single, simple servicing fee on income you actually receive \u2014 nothing charged
            up front.
          </p>
        </div>
      </section>

      <section className="py-24 md:py-32" style={{ background: c.paper }}>
        <div className="mx-auto max-w-2xl px-6 md:px-10">
          {ITEMS.map((item) => (
            <div
              key={item.t}
              className="flex items-center justify-between gap-6 py-6"
              style={{ borderBottom: `1px solid ${c.line}` }}
            >
              <div>
                <div className="flex items-center gap-2">
                  <Check size={15} color={c.goldDeep} />
                  <span className="text-[15px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>{item.t}</span>
                </div>
                <p className="mt-1 ml-6 max-w-sm text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.7 }}>
                  {item.note}
                </p>
              </div>
              <span className="shrink-0 text-[14px] font-semibold" style={{ ...fontMono, color: c.goldDeep }}>{item.v}</span>
            </div>
          ))}

          <Card className="mt-10" style={{ background: c.paperAlt }}>
            <div className="flex gap-3">
              <AlertCircle size={17} color={c.goldDeep} className="mt-0.5 shrink-0" />
              <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.8 }}>
                This is the fee structure we're building toward. Fee deduction isn't wired into
                distribution calculations in the current build yet \u2014 amounts shown in your
                dashboard today are gross figures.
              </p>
            </div>
          </Card>

          <div className="mt-14 text-center">
            <Link to="/opportunities">
              <PillButton variant="dark" className="mx-auto">Browse opportunities</PillButton>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
