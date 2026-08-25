import React from "react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { Eyebrow, Card } from "../components/ui";

const TERMS = [
  { t: "LTV (Loan-to-Value)", d: "The loan amount divided by the property's value. A 62% LTV means the loan is 62% of what the property is worth \u2014 lower LTV generally means more equity cushion protecting the lender if the property has to be sold." },
  { t: "First lien", d: "The senior claim on a property if a borrower defaults. A first-lien lender gets paid before any other creditor from the sale of the property \u2014 it's the strongest security position available." },
  { t: "Target yield", d: "The return an opportunity is expected to produce, based on the loan's interest rate and terms. It's an estimate, not a promise \u2014 actual results depend on the borrower actually performing." },
  { t: "Term", d: "How long the loan is expected to run, from funding to the maturity payout. Shorter terms return capital sooner but you'll need to re-invest more often to stay deployed." },
  { t: "Bridge loan", d: "Short-term financing, often used while a property is being renovated, sold, or refinanced \u2014 typically higher yield, shorter term, and higher LTV than a term loan." },
  { t: "Distribution", d: "A payment of income to investors during the loan's term, separate from the final return of principal at maturity." },
  { t: "Maturity payout", d: "The final payment at the end of a loan's term \u2014 principal plus any remaining return, paid in one lump sum." },
  { t: "Accredited investor", d: "An eligibility status based on income, net worth, or professional credentials, generally required to access private investment opportunities like the ones on Retidan." },
];

export default function InvestorEducation() {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32" style={{ background: c.paper }}>
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Eyebrow>Investor education</Eyebrow>
        <h1 className="text-[34px] font-semibold leading-tight md:text-[44px]" style={{ ...fontDisplay, color: c.slate }}>
          The terms worth knowing.
        </h1>
        <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
          Every one of these shows up in a deal room somewhere \u2014 here's what they actually
          mean before you rely on them.
        </p>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {TERMS.map((term) => (
            <Card key={term.t}>
              <h3 className="mb-2 text-[14.5px] font-semibold" style={{ ...fontMono, color: c.goldDeep }}>{term.t}</h3>
              <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.78 }}>{term.d}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
