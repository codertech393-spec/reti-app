import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { c, fontBody, fontDisplay } from "../lib/theme";
import { Eyebrow } from "../components/ui";

const CATEGORIES = [
  {
    name: "Getting started",
    items: [
      { q: "Do I need to be accredited to browse opportunities?", a: "No \u2014 anyone can browse the marketplace and open a deal room. You only need an approved accreditation status to actually fund an investment." },
      { q: "How long does accreditation review take?", a: "It's a manual review, typically 1\u20132 business days. You'll see your status change from Pending to Approved (or Rejected, with notes) in your dashboard." },
      { q: "What if my accreditation is rejected?", a: "You can update your details and documents in Settings and resubmit." },
    ],
  },
  {
    name: "Funding & wallet",
    items: [
      { q: "How do I deposit USDT?", a: "Go to Wallet \u2192 Deposit. You'll get a deposit address and a 30-minute window to send the payment. It shows as pending until we confirm the transfer landed, then it's added to your available balance." },
      { q: "Why isn't my deposit showing in my balance yet?", a: "Deposits are confirmed manually before they count toward your balance \u2014 this protects against crediting a transfer that never actually arrived. It usually clears within a business day." },
      { q: "Can I fund an investment straight from my bank account?", a: "Yes, for a lump-sum investment. Bank transfers aren't available for installment plans, since a recurring transfer needs a stored payment method we don't have set up yet \u2014 those are USDT-balance only." },
    ],
  },
  {
    name: "Installment plans",
    items: [
      { q: "How do installment plans work?", a: "Commit to a total amount, choose a weekly or monthly plan length (capped at the project's own term), and your first payment is charged immediately. The rest come due on schedule from your USDT balance." },
      { q: "What happens if I miss a payment?", a: "It's not cancelled and there's no penalty fee \u2014 it simply rolls into your next payment. Miss a $1,000 installment, and the next one you pay is $2,000." },
      { q: "Can I pay off an installment plan early?", a: "Not directly from the interface today \u2014 reach out to support if you want to settle a plan ahead of schedule." },
    ],
  },
  {
    name: "Distributions & withdrawals",
    items: [
      { q: "When do I receive income from my investment?", a: "Once your investment is fully funded and marked performing, distributions are scheduled periodically and show up in your Distributions tab as they're scheduled, then paid." },
      { q: "What's a maturity payout?", a: "The final payment at the end of the term \u2014 your principal plus return, in one payment. It's what actually closes an investment out." },
      { q: "Can I withdraw my investment early?", a: "No \u2014 investments are illiquid for the term. See Risk Disclosures for details." },
    ],
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="py-4" style={{ borderTop: `1px solid ${c.line}` }}>
      <button className="flex w-full items-center justify-between text-left" onClick={() => setOpen((o) => !o)}>
        <span className="text-[14.5px] font-medium" style={{ ...fontBody, color: c.slate }}>{q}</span>
        <ChevronDown
          size={16}
          color={c.goldDeep}
          className="shrink-0 transition-transform duration-200"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
        />
      </button>
      {open && (
        <p className="mt-2.5 max-w-xl text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
          {a}
        </p>
      )}
    </div>
  );
}

export default function HelpCenter() {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32" style={{ background: c.paper }}>
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <Eyebrow>Help center</Eyebrow>
        <h1 className="text-[34px] font-semibold leading-tight md:text-[44px]" style={{ ...fontDisplay, color: c.slate }}>
          Common questions.
        </h1>
        <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
          Can't find what you need? Email support@retidan.com.
        </p>

        <div className="mt-12 space-y-10">
          {CATEGORIES.map((cat) => (
            <div key={cat.name}>
              <h2 className="mb-1 text-[15px] font-semibold" style={{ ...fontDisplay, color: c.goldDeep }}>{cat.name}</h2>
              <div>
                {cat.items.map((item) => (
                  <AccordionItem key={item.q} q={item.q} a={item.a} />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
