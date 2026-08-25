import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Compass, Wallet, TrendingUp, ShieldCheck, FileCheck2, Eye, Lock } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono, formatPercent, formatTermMonths } from "../lib/theme";
import { Eyebrow, PillButton, Badge, DealArt, Card, dealArtVariant } from "../components/ui";
import { api } from "../lib/api";

function Hero() {
  return (
    <section className="relative overflow-hidden pt-36 pb-24 md:pt-48 md:pb-32" style={{ background: c.ink }}>
      <div
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-20 blur-3xl"
        style={{ background: c.gold }}
      />
      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:items-center md:px-10">
        <div>
          <Eyebrow dark>Real assets, funded in ETH</Eyebrow>
          <h1 className="text-[42px] leading-[1.08] font-semibold tracking-tight md:text-[62px]" style={{ ...fontDisplay, color: c.paper }}>
            Turn digital wealth into <span style={{ color: c.gold, fontStyle: "italic" }}>real-world income</span>.
          </h1>
          <p className="mt-6 max-w-lg text-[17px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
            Retidan gives you access to carefully selected real-estate-backed loans and private
            credit. Fund with ETH. Invest in real assets. Earn from real businesses.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link to="/opportunities">
              <PillButton variant="gold" className="w-full sm:w-auto">
                Explore opportunities
              </PillButton>
            </Link>
            <Link to="/signup">
              <PillButton variant="outline" icon={false} className="w-full sm:w-auto">
                Create an account
              </PillButton>
            </Link>
          </div>
          <p className="mt-6 max-w-md text-[13px] leading-relaxed" style={{ ...fontBody, color: c.mist, opacity: 0.65 }}>
            Available to investors who meet applicable eligibility requirements. Investing
            involves risk, including possible loss of principal.
          </p>
        </div>

        <Card style={{ background: c.navy, border: `1px solid ${c.lineDark}` }} className="max-w-sm justify-self-end">
          <div className="mb-5 flex items-center justify-between">
            <span className="text-[13px]" style={{ ...fontBody, color: c.mist }}>
              Austin Multifamily Loan
            </span>
            <Badge tone="amber">Funding</Badge>
          </div>
          <div className="mb-5 h-2 w-full overflow-hidden rounded-full" style={{ background: "rgba(255,255,255,0.08)" }}>
            <div className="h-full rounded-full" style={{ width: "68%", background: `linear-gradient(90deg, ${c.goldDeep}, ${c.gold})` }} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            {[
              ["Target yield", "9.8%"],
              ["Term", "12 months"],
              ["Min. investment", "$250"],
              ["Security", "First lien"],
            ].map(([k, v]) => (
              <div key={k}>
                <div className="text-[11px] uppercase tracking-wide" style={{ ...fontMono, color: c.mist }}>
                  {k}
                </div>
                <div className="text-[16px] font-semibold" style={{ ...fontMono, color: c.goldSoft }}>
                  {v}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </section>
  );
}

function Pillars() {
  const items = [
    { icon: Compass, n: "01", t: "Discover", d: "Professionally sourced real-estate and private-credit opportunities, with full deal-room documentation." },
    { icon: Wallet, n: "02", t: "Invest", d: "Fund opportunities with ETH or a linked bank account. Retidan handles conversion and settlement in USD." },
    { icon: TrendingUp, n: "03", t: "Earn", d: "Receive distributions according to the terms of the underlying investment, tracked in your dashboard." },
  ];
  return (
    <section id="how-it-works" className="py-24 md:py-32" style={{ background: c.paper }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 max-w-lg">
          <Eyebrow>How it works</Eyebrow>
          <h2 className="text-[34px] font-semibold leading-tight md:text-[44px]" style={{ ...fontDisplay, color: c.slate }}>
            Real assets. Real businesses. Real cash flow.
          </h2>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl md:grid-cols-3" style={{ background: c.line }}>
          {items.map(({ icon: Icon, n, t, d }) => (
            <div key={t} className="p-8" style={{ background: c.paperAlt }}>
              <div className="mb-6 flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-full" style={{ background: "rgba(185,121,28,0.12)" }}>
                  <Icon size={20} color={c.goldDeep} />
                </div>
                <span className="text-[13px]" style={{ ...fontMono, color: c.slate, opacity: 0.4 }}>
                  {n}
                </span>
              </div>
              <h3 className="mb-2 text-[19px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>
                {t}
              </h3>
              <p className="text-[14.5px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
                {d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedOpportunities() {
  const [opportunities, setOpportunities] = useState<any[]>([]);

  useEffect(() => {
    api
      .listOpportunities()
      .then(({ opportunities }) => setOpportunities(opportunities.slice(0, 3)))
      .catch(() => setOpportunities([]));
  }, []);

  return (
    <section className="py-24 md:py-32" style={{ background: c.paperAlt }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-14 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <Eyebrow>Open now</Eyebrow>
            <h2 className="text-[34px] font-semibold md:text-[42px]" style={{ ...fontDisplay, color: c.slate }}>
              Current opportunities.
            </h2>
          </div>
          <Link to="/opportunities" className="text-[14px] font-semibold" style={{ ...fontBody, color: c.goldDeep }}>
            View all opportunities →
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {opportunities.map((o) => (
            <Link key={o.id} to={`/opportunities/${o.slug}`}>
              <Card className="group h-full transition-transform duration-200 hover:-translate-y-1">
                <DealArt variant={dealArtVariant(o.id)} imageUrl={o.imageUrl} />
                <div className="mt-5 mb-1 flex items-center justify-between">
                  <span className="text-[12px]" style={{ ...fontMono, color: c.goldDeep }}>
                    {o.city}
                  </span>
                  <Badge tone={o.status === "PERFORMING" ? "green" : o.status === "FUNDING" ? "amber" : "steel"}>
                    {o.status.toLowerCase()}
                  </Badge>
                </div>
                <h3 className="mb-3 text-[18px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>
                  {o.name}
                </h3>
                <div className="grid grid-cols-2 gap-3 text-[13px]" style={{ ...fontMono, color: c.slate }}>
                  <div>
                    <div style={{ opacity: 0.5 }}>Target yield</div>
                    <div className="font-semibold" style={{ color: c.goldDeep }}>{formatPercent(o.targetYield)}</div>
                  </div>
                  <div>
                    <div style={{ opacity: 0.5 }}>Term</div>
                    <div className="font-semibold">{formatTermMonths(o.termMonths)}</div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
          {opportunities.length === 0 && (
            <p className="text-[14px] md:col-span-3" style={{ ...fontBody, color: c.slate, opacity: 0.5 }}>
              Opportunities will appear here once the API is connected.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

function SecuritySection() {
  const items = [
    { icon: ShieldCheck, t: "First-lien security", d: "Most opportunities are secured by a first-lien position on real property." },
    { icon: FileCheck2, t: "Full documentation", d: "Every deal room includes the appraisal, title report, and loan agreement." },
    { icon: Eye, t: "Radical transparency", d: "See exactly what you're funding \u2014 property, borrower, LTV, and risk rating." },
    { icon: Lock, t: "Regulated infrastructure", d: "ETH funding is converted and settled through licensed, regulated partners." },
  ];
  return (
    <section id="security" className="py-24 md:py-32" style={{ background: c.ink }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="mb-16 max-w-lg">
          <Eyebrow dark>Don't ask investors to trust us</Eyebrow>
          <h2 className="text-[34px] font-semibold leading-tight md:text-[44px]" style={{ ...fontDisplay, color: c.paper }}>
            Give them enough to evaluate it.
          </h2>
        </div>
        <div className="grid gap-8 md:grid-cols-4">
          {items.map(({ icon: Icon, t, d }) => (
            <div key={t}>
              <Icon size={22} color={c.gold} />
              <h3 className="mt-4 mb-2 text-[16px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
                {t}
              </h3>
              <p className="text-[14px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
                {d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 md:py-28" style={{ background: c.navy }}>
      <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
        <h2 className="text-[32px] font-semibold leading-tight md:text-[42px]" style={{ ...fontDisplay, color: c.paper }}>
          Make your digital assets work in the real world.
        </h2>
        <p className="mx-auto mt-4 max-w-lg text-[16px]" style={{ ...fontBody, color: c.mist }}>
          Connect a wallet or link a bank account — it takes a few minutes to see if you're
          eligible.
        </p>
        <Link to="/signup">
          <PillButton variant="gold" className="mx-auto mt-8">
            Get started
          </PillButton>
        </Link>
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <Hero />
      <Pillars />
      <FeaturedOpportunities />
      <SecuritySection />
      <CTA />
    </>
  );
}