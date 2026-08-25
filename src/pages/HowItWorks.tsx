import React from "react";
import { Link } from "react-router-dom";
import {
  Compass,
  Wallet,
  TrendingUp,
  ShieldCheck,
  Clock,
  Calendar,
  Repeat,
  AlertCircle,
  Landmark,
  FileCheck2,
} from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { Eyebrow, PillButton, Card, Badge } from "../components/ui";

function Step({
  n,
  icon: Icon,
  title,
  children,
}: {
  n: string;
  icon: React.ElementType;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex gap-5">
      <div className="flex flex-col items-center">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full" style={{ background: "rgba(185,121,28,0.12)" }}>
          <Icon size={19} color={c.goldDeep} />
        </div>
        <span className="mt-2 h-full w-px" style={{ background: c.line }} />
      </div>
      <div className="pb-10">
        <span className="text-[11px] uppercase tracking-[0.2em]" style={{ ...fontMono, color: c.goldDeep }}>{n}</span>
        <h3 className="mt-1 mb-2 text-[19px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>{title}</h3>
        <div className="max-w-lg text-[15px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.8 }}>
          {children}
        </div>
      </div>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-40 md:pb-24" style={{ background: c.ink }}>
        <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
          <Eyebrow dark center>How it actually works</Eyebrow>
          <h1 className="text-[38px] font-semibold leading-tight md:text-[52px]" style={{ ...fontDisplay, color: c.paper }}>
            From wallet to withdrawal.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
            No jargon, no black box — this is the exact mechanism behind every investment on
            Retidan, step by step.
          </p>
        </div>
      </section>

      {/* Funding */}
      <section className="py-24 md:py-32" style={{ background: c.paper }}>
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Eyebrow>Getting funded</Eyebrow>
          <h2 className="mb-12 text-[30px] font-semibold md:text-[36px]" style={{ ...fontDisplay, color: c.slate }}>
            Two ways to put money to work.
          </h2>

          <Step n="01" icon={ShieldCheck} title="Get accredited">
            Before you can fund anything, you submit an accreditation application — by income,
            net worth, or professional credentials. Admin reviews it manually; you'll see the
            status change from <em>Awaiting funds</em> to <em>Approved</em> in your dashboard.
            Nothing gets funded until this clears.
          </Step>

          <Step n="02" icon={Wallet} title="Deposit USDT, once">
            Send USDT to your deposit address. It shows as <strong>pending</strong> until admin
            confirms the transfer actually landed — usually within a business day. Once
            confirmed, it becomes your <strong>available balance</strong>. From then on, every
            USDT-funded investment is instant — no more waiting on a transfer per investment.
          </Step>

          <Step n="03" icon={Landmark} title="Or transfer by bank, per investment">
            Prefer not to hold USDT? Fund a single investment directly by bank transfer instead.
            There's no pre-funded balance for this path — each transfer is its own confirmation:
            the investment sits at <em>Awaiting funds</em> until admin verifies that specific
            transfer cleared.
          </Step>
        </div>
      </section>

      {/* Installment plans */}
      <section className="py-24 md:py-32" style={{ background: c.paperAlt }}>
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Eyebrow>Paying it off over time</Eyebrow>
          <h2 className="text-[30px] font-semibold md:text-[36px]" style={{ ...fontDisplay, color: c.slate }}>
            Commit to an amount. Pay it small-small.
          </h2>
          <p className="mt-4 max-w-lg text-[15.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.8 }}>
            You don't have to fund the full amount up front. Commit to a total, then spread it
            across installments — from your USDT balance only, since a recurring bank pull
            without a stored payment method isn't a real payment rail.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <Card>
              <div className="mb-3 flex items-center gap-2">
                <Calendar size={16} color={c.goldDeep} />
                <span className="text-[13.5px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>Weekly plans</span>
              </div>
              <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
                Choose 4, 6, 8, 10, 12 weeks or more — capped at whatever fits inside the
                project's own term. The first payment is charged the moment you commit.
              </p>
            </Card>
            <Card>
              <div className="mb-3 flex items-center gap-2">
                <Repeat size={16} color={c.goldDeep} />
                <span className="text-[13.5px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>Monthly plans</span>
              </div>
              <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
                Choose 2, 4, 6, 8, 10, or 12 months — same cap. Each installment is calculated
                so the schedule always sums to exactly your committed total.
              </p>
            </Card>
          </div>

          <Card className="mt-6" style={{ background: c.ink, border: "none" }}>
            <div className="flex gap-3">
              <AlertCircle size={18} color={c.goldSoft} className="mt-0.5 shrink-0" />
              <div>
                <p className="text-[14px] font-medium" style={{ ...fontBody, color: c.paper }}>
                  What happens if you miss a payment?
                </p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
                  It doesn't cancel your plan or charge a penalty. It simply rolls into your next
                  payment — miss a $1,000 installment, and the next one you pay is $2,000. There's
                  no separate late fee to track; it's just added to what's already coming due.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Maturity */}
      <section className="py-24 md:py-32" style={{ background: c.paper }}>
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Eyebrow>Getting paid</Eyebrow>
          <h2 className="text-[30px] font-semibold md:text-[36px]" style={{ ...fontDisplay, color: c.slate }}>
            Income during the term. Principal at the end.
          </h2>

          <div className="mt-10 space-y-5">
            <Card>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[14px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>Periodic distributions</span>
                <Badge tone="amber">Ongoing</Badge>
              </div>
              <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
                Once an investment is fully funded and marked performing, admin can schedule
                regular income payouts against it — these show up in your Distributions tab as
                they're scheduled, then paid.
              </p>
            </Card>
            <Card>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-[14px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>Maturity payout</span>
                <Badge tone="green">End of term</Badge>
              </div>
              <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
                At the end of the term, admin schedules a maturity payout — your full principal
                plus return, in one payment. Marking it paid is what actually closes the
                investment out.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Pillars recap */}
      <section className="py-24 md:py-28" style={{ background: c.ink }}>
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              { icon: Compass, t: "Discover", d: "Real property, full documentation, in a deal room built to be read before you invest." },
              { icon: Wallet, t: "Invest", d: "USDT balance for instant, repeatable funding — or bank transfer for a one-off." },
              { icon: TrendingUp, t: "Earn", d: "Distributions during the term, full return at maturity, tracked the whole way." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t}>
                <Icon size={20} color={c.gold} />
                <h3 className="mt-3 mb-1.5 text-[16px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>{t}</h3>
                <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Link to="/opportunities">
              <PillButton variant="gold" className="mx-auto">Browse opportunities</PillButton>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
