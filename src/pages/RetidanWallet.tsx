import React from "react";
import { Link } from "react-router-dom";
import { Wallet, ArrowDownToLine, Zap, Repeat, ShieldCheck } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { Eyebrow, PillButton, Card } from "../components/ui";

export default function RetidanWallet() {
  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-24" style={{ background: c.ink }}>
        <div
          className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-20 blur-3xl"
          style={{ background: c.gold }}
        />
        <div className="relative mx-auto grid max-w-6xl gap-12 px-6 md:grid-cols-2 md:items-center md:px-10">
          <div>
            <Eyebrow dark>Retidan Wallet</Eyebrow>
            <h1 className="text-[38px] font-semibold leading-tight md:text-[50px]" style={{ ...fontDisplay, color: c.paper }}>
              Deposit once. Invest instantly, every time after.
            </h1>
            <p className="mt-5 max-w-md text-[16px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
              Your USDT balance is the fastest way to fund an opportunity \u2014 no transfer to
              wait on for every investment, just once when you deposit.
            </p>
            <Link to="/app/wallet">
              <PillButton variant="gold" className="mt-8">Go to your wallet</PillButton>
            </Link>
          </div>
          <Card style={{ background: c.navy, border: `1px solid ${c.lineDark}` }}>
            <div className="mb-1 text-[12px] uppercase tracking-wide" style={{ ...fontMono, color: c.goldSoft }}>Available balance</div>
            <div className="text-[34px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>$12,450</div>
            <div className="text-[12.5px]" style={{ ...fontBody, color: c.mist }}>USDT, ready to invest instantly</div>
          </Card>
        </div>
      </section>

      <section className="py-24 md:py-32" style={{ background: c.paper }}>
        <div className="mx-auto max-w-6xl px-6 md:px-10">
          <div className="grid gap-8 md:grid-cols-3">
            {[
              { icon: ArrowDownToLine, t: "Deposit once", d: "Send USDT to your deposit address. It's confirmed once \u2014 usually within a business day \u2014 then it's part of your balance." },
              { icon: Zap, t: "Invest instantly", d: "Every USDT-funded investment after that is instant. No transfer, no waiting \u2014 your balance is checked and debited immediately." },
              { icon: Repeat, t: "Or pay in installments", d: "Commit to an amount, spread it weekly or monthly from your balance. A missed payment simply rolls into the next one." },
            ].map(({ icon: Icon, t, d }) => (
              <div key={t}>
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full" style={{ background: "rgba(185,121,28,0.12)" }}>
                  <Icon size={20} color={c.goldDeep} />
                </div>
                <h3 className="mb-2 text-[17px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>{t}</h3>
                <p className="text-[14px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28" style={{ background: c.paperAlt }}>
        <div className="mx-auto max-w-2xl px-6 text-center md:px-10">
          <ShieldCheck size={24} color={c.goldDeep} className="mx-auto" />
          <h2 className="mt-4 text-[26px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>
            Your balance is always recalculated from the ledger.
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
            Not a number that's just stored and trusted \u2014 every deposit, withdrawal, and
            investment is a transaction record, and your balance is the sum of that history,
            recalculated server-side on every request.
          </p>
        </div>
      </section>
    </>
  );
}
