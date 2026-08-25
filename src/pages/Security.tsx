import React from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck,
  Lock,
  KeyRound,
  FileCheck2,
  Eye,
  UserCheck,
  AlertTriangle,
  ScrollText,
} from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { Eyebrow, PillButton, Card, Badge } from "../components/ui";

function Row({ icon: Icon, title, children }: { icon: React.ElementType; title: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-4 py-6" style={{ borderBottom: `1px solid ${c.line}` }}>
      <Icon size={19} color={c.goldDeep} className="mt-0.5 shrink-0" />
      <div>
        <h3 className="mb-1.5 text-[15.5px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>{title}</h3>
        <p className="max-w-xl text-[14px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
          {children}
        </p>
      </div>
    </div>
  );
}

export default function Security() {
  return (
    <>
      <section className="pt-32 pb-20 md:pt-40 md:pb-24" style={{ background: c.ink }}>
        <div className="mx-auto max-w-4xl px-6 text-center md:px-10">
          <Eyebrow dark center>Don't ask investors to trust us</Eyebrow>
          <h1 className="text-[38px] font-semibold leading-tight md:text-[52px]" style={{ ...fontDisplay, color: c.paper }}>
            Security is the product.
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-[17px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
            Here's exactly what protects your account and your money today — and, just as
            important, what still needs a regulated partner behind it before it's a real
            guarantee.
          </p>
        </div>
      </section>

      {/* What's implemented */}
      <section className="py-24 md:py-32" style={{ background: c.paper }}>
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Eyebrow>Account &amp; access</Eyebrow>
          <h2 className="mb-8 text-[28px] font-semibold md:text-[34px]" style={{ ...fontDisplay, color: c.slate }}>
            What's actually protecting your account.
          </h2>

          <div>
            <Row icon={Lock} title="Passwords are hashed, never stored in plain text">
              Every password is hashed with bcrypt before it touches the database. Nobody at
              Retidan — including admin — can see or recover your actual password.
            </Row>
            <Row icon={KeyRound} title="Short-lived, signed session tokens">
              Access to your account runs on signed tokens that expire quickly and refresh
              automatically while you're active. If a session token is somehow exposed, it's
              only valid for a short window.
            </Row>
            <Row icon={ShieldCheck} title="Investor and admin access are fully separated">
              Every admin action — reviewing accreditation, confirming deposits, managing deals —
              runs through routes that check for an admin role on the server, not just in the
              interface. An investor account, however it's used, cannot reach admin actions.
            </Row>
            <Row icon={ScrollText} title="Admin actions are logged">
              Accreditation decisions, investment status changes, and deposit confirmations are
              recorded in an audit log — who did what, and when.
            </Row>
          </div>
        </div>
      </section>

      {/* Investment safeguards */}
      <section className="py-24 md:py-32" style={{ background: c.paperAlt }}>
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <Eyebrow>Investment safeguards</Eyebrow>
          <h2 className="mb-8 text-[28px] font-semibold md:text-[34px]" style={{ ...fontDisplay, color: c.slate }}>
            Guardrails before money moves.
          </h2>

          <div>
            <Row icon={UserCheck} title="Accreditation is enforced, not just displayed">
              You can browse every opportunity without an approved account, but the server
              blocks the actual investment request until your accreditation status is
              APPROVED — this isn't just a UI restriction that a determined user could skip.
            </Row>
            <Row icon={FileCheck2} title="Balance is never trusted from the client">
              Your available balance is recalculated from the transaction ledger on every
              request, server-side. An investment can't be submitted for more than your
              confirmed balance, no matter what the app displays.
            </Row>
            <Row icon={Eye} title="Full documentation before you fund anything">
              Every deal room includes the appraisal, title report, loan agreement, inspection,
              and risk disclosures — the same philosophy as everywhere else on this platform:
              show the underlying facts, not just a summary.
            </Row>
          </div>
        </div>
      </section>

      {/* Honest gaps */}
      <section className="py-24 md:py-28" style={{ background: c.ink }}>
        <div className="mx-auto max-w-3xl px-6 md:px-10">
          <div className="mb-8 flex items-center gap-3">
            <AlertTriangle size={20} color={c.goldSoft} />
            <h2 className="text-[24px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
              What this isn't yet
            </h2>
          </div>
          <p className="mb-8 max-w-lg text-[14.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
            Consistent with everything above: we'd rather tell you plainly what still needs
            outside verification than let good design imply more than what's actually built.
          </p>

          <div className="space-y-4">
            {[
              { t: "Deposit confirmation is manual, not automated", d: "USDT deposits are confirmed by a person checking the transaction, not an automated on-chain watcher yet. A real deployment needs a custodian or blockchain-monitoring integration here." },
              { t: "No independent custody or insurance", d: "Funds aren't yet held through a regulated custodian, and nothing here is FDIC or SIPC insured. That has to come from a licensed partner, not application code." },
              { t: "No formal KYC/AML verification", d: "Accreditation review today is a manual admin decision, not an integration with an identity-verification or sanctions-screening provider." },
              { t: "No independent reserve audits, yet", d: "Regular published attestations of what's actually held versus owed are a process to put in place with an accounting partner, not a feature to ship." },
            ].map((item) => (
              <Card key={item.t} style={{ background: c.navy, border: `1px solid ${c.lineDark}` }}>
                <p className="text-[14px] font-medium" style={{ ...fontBody, color: c.paper }}>{item.t}</p>
                <p className="mt-1.5 text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>{item.d}</p>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link to="/opportunities">
              <PillButton variant="gold" className="mx-auto">Browse opportunities</PillButton>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
