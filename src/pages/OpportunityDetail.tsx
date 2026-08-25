import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FileText, Download, Wallet, Landmark, AlertTriangle, CheckCircle2 } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono, formatPercent, formatTermMonths } from "../lib/theme";
import { Eyebrow, Badge, DealArt, Card, StatLine, PillButton, dealArtVariant, dealImageSrc } from "../components/ui";
import { api, ApiClientError, isAuthed } from "../lib/api";
import { weeklyPlanOptions, monthlyPlanOptions, previewSchedule } from "../lib/installments";

const DOCS = [
  { name: "Appraisal report", size: "2.4 MB" },
  { name: "Title report", size: "1.1 MB" },
  { name: "Loan agreement", size: "640 KB" },
  { name: "Property inspection", size: "3.8 MB" },
  { name: "Borrower financials", size: "410 KB" },
  { name: "Risk disclosures", size: "220 KB" },
];

export default function OpportunityDetail() {
  const { id } = useParams(); // route param is the slug
  const navigate = useNavigate();
  const [deal, setDeal] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [amount, setAmount] = useState("1000");
  const [method, setMethod] = useState<"usdt" | "bank">("usdt");
  const [payoff, setPayoff] = useState<"full" | "WEEKLY" | "MONTHLY">("full");
  const [planLength, setPlanLength] = useState<number | null>(null);
  const [balance, setBalance] = useState<number | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [investError, setInvestError] = useState("");
  const [invested, setInvested] = useState(false);

  useEffect(() => {
    if (!id) return;
    api
      .getOpportunity(id)
      .then(({ opportunity }) => setDeal(opportunity))
      .catch((err) => setError(err instanceof ApiClientError ? err.message : "Couldn't load this opportunity."))
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    if (!isAuthed()) return;
    api.getWallet().then(({ balance }) => setBalance(balance)).catch(() => {});
  }, []);

  const weeklyOptions = useMemo(() => (deal ? weeklyPlanOptions(deal.termMonths) : []), [deal]);
  const monthlyOptions = useMemo(() => (deal ? monthlyPlanOptions(deal.termMonths) : []), [deal]);
  const schedule = useMemo(() => {
    if (payoff === "full" || !planLength) return [];
    return previewSchedule(Number(amount || 0), payoff, planLength);
  }, [payoff, planLength, amount]);
  const firstPaymentDue = schedule[0]?.amount ?? Number(amount || 0);

  async function fund() {
    setInvestError("");
    if (!isAuthed()) {
      navigate("/login");
      return;
    }
    setSubmitting(true);
    try {
      await api.createInvestment({
        opportunityId: deal.id,
        amount: Number(amount),
        method: method === "usdt" ? "USDT" : "BANK",
        plan: payoff !== "full" && planLength ? { frequency: payoff, length: planLength } : undefined,
      });
      setInvested(true);
    } catch (err) {
      setInvestError(
        err instanceof ApiClientError
          ? err.message
          : "Couldn't process that investment. Try again."
      );
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return (
      <section className="pt-40 pb-24 text-center" style={{ background: c.paper }}>
        <p style={{ ...fontBody, color: c.slate, opacity: 0.6 }}>Loading opportunity...</p>
      </section>
    );
  }

  if (error || !deal) {
    return (
      <section className="pt-40 pb-24 text-center" style={{ background: c.paper }}>
        <p style={{ ...fontBody, color: c.brick }}>{error || "Opportunity not found."}</p>
        <Link to="/opportunities" className="mt-4 inline-block text-[13px]" style={{ color: c.goldDeep }}>
          ← Back to marketplace
        </Link>
      </section>
    );
  }

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32" style={{ background: c.paper }}>
      <div className="mx-auto max-w-6xl px-6 md:px-10">
        <Link to="/opportunities" className="text-[13px]" style={{ ...fontBody, color: c.slate, opacity: 0.6 }}>
          ← All opportunities
        </Link>

        <div className="mt-6 flex flex-wrap items-start justify-between gap-6">
          <div>
            <Eyebrow>{deal.city} · {deal.assetType}</Eyebrow>
            <h1 className="text-[32px] font-semibold leading-tight md:text-[42px]" style={{ ...fontDisplay, color: c.slate }}>
              {deal.name}
            </h1>
          </div>
          <Badge tone={deal.status === "PERFORMING" ? "green" : deal.status === "FUNDING" ? "amber" : "steel"}>
            {deal.status.toLowerCase()}
          </Badge>
        </div>

        <p className="mt-4 max-w-2xl text-[16px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.8 }}>
          {deal.summary}
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.5fr_1fr]">
          {/* Left: deal room detail */}
          <div className="space-y-8">
            <DealArt variant={dealArtVariant(deal.id)} imageUrl={deal.imageUrl} tall />

            <Card>
              <h2 className="mb-1 text-[15px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>
                The deal
              </h2>
              <p className="mb-4 text-[13px]" style={{ ...fontBody, color: c.slate, opacity: 0.6 }}>
                Everything you need to evaluate this opportunity.
              </p>
              <StatLine label="Property value" value={`$${deal.propertyValue.toLocaleString()}`} />
              <StatLine label="Loan amount" value={`$${deal.loanAmount.toLocaleString()}`} />
              <StatLine label="Loan-to-value (LTV)" value={formatPercent(deal.ltv)} />
              <StatLine label="Security position" value={deal.lien} />
              <StatLine label="Term" value={formatTermMonths(deal.termMonths)} />
              <StatLine label="Target yield" value={formatPercent(deal.targetYield)} />
              <StatLine label="Funded to date" value={`${deal.fundedPct}%`} />
            </Card>

            <Card>
              <h2 className="mb-1 text-[15px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>
                Borrower
              </h2>
              <p className="mb-4 text-[13px]" style={{ ...fontBody, color: c.slate, opacity: 0.6 }}>
                Background on who you're lending to.
              </p>
              <StatLine label="Experience" value="7 completed projects" />
              <StatLine label="Credit profile" value="Reviewed, on file" />
              <StatLine label="Previous Retidan loans" value="2, both repaid on schedule" />
            </Card>

            <Card>
              <h2 className="mb-1 text-[15px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>
                Documents
              </h2>
              <p className="mb-4 text-[13px]" style={{ ...fontBody, color: c.slate, opacity: 0.6 }}>
                {deal.documents?.length
                  ? "Review the underlying paperwork before you invest."
                  : "Standard underwriting package for this asset class."}
              </p>
              <div className="space-y-1">
                {(deal.documents?.length ? deal.documents : DOCS).map((d: any, i: number) => {
                  const href = d.url ? dealImageSrc(d.url) : null;
                  const size = d.sizeBytes
                    ? d.sizeBytes < 1024 * 1024
                      ? `${(d.sizeBytes / 1024).toFixed(0)} KB`
                      : `${(d.sizeBytes / 1024 / 1024).toFixed(1)} MB`
                    : d.size ?? "";

                  const row = (
                    <>
                      <div className="flex items-center gap-3">
                        <FileText size={16} color={c.goldDeep} />
                        <span className="text-[13.5px]" style={{ ...fontBody, color: c.slate }}>
                          {d.name}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-[12px]" style={{ ...fontMono, color: c.slate, opacity: 0.5 }}>
                          {size}
                        </span>
                        <Download size={15} color={href ? c.goldDeep : c.slate} style={{ opacity: href ? 1 : 0.5 }} />
                      </div>
                    </>
                  );

                  return href ? (
                    <a
                      key={d.id ?? d.name ?? i}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="flex items-center justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-black/5"
                    >
                      {row}
                    </a>
                  ) : (
                    <div
                      key={d.name ?? i}
                      className="flex items-center justify-between rounded-lg px-3 py-2.5"
                      style={{ opacity: 0.9 }}
                    >
                      {row}
                    </div>
                  );
                })}
              </div>
            </Card>

            <div
              className="flex gap-3 rounded-2xl p-5"
              style={{ background: c.brickSoft, border: `1px solid rgba(162,73,58,0.25)` }}
            >
              <AlertTriangle size={18} color={c.brick} className="mt-0.5 shrink-0" />
              <p className="text-[13px] leading-relaxed" style={{ ...fontBody, color: c.brick }}>
                Target yield is an estimate, not a guarantee. This investment is not FDIC or
                SIPC insured, principal is at risk, and past performance of the borrower or
                similar loans does not indicate future results. Read the full risk disclosures
                before investing.
              </p>
            </div>
          </div>

          {/* Right: funding widget */}
          <div>
            <div className="sticky top-28">
              <Card style={{ background: c.ink, border: `1px solid ${c.lineDark}` }}>
                {invested ? (
                  <div className="text-center py-4">
                    <CheckCircle2 size={32} color={c.gold} className="mx-auto mb-4" />
                    <h3 className="mb-2 text-[16px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
                      Investment submitted
                    </h3>
                    <p className="mb-6 text-[13px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
                      It'll show up in your dashboard as pending while funds settle.
                    </p>
                    <PillButton variant="gold" className="w-full justify-center" onClick={() => navigate("/app/investments")}>
                      View in dashboard
                    </PillButton>
                  </div>
                ) : (
                  <>
                    <h3 className="mb-1 text-[15px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
                      Fund this opportunity
                    </h3>
                    <p className="mb-6 text-[13px]" style={{ ...fontBody, color: c.mist }}>
                      Minimum ${deal.minimum}. Investment is denominated in USD.
                    </p>

                    <label className="mb-2 block text-[12.5px] font-medium" style={{ ...fontBody, color: c.mist }}>
                      Amount (USD)
                    </label>
                    <div className="mb-5 flex items-center rounded-lg" style={{ background: "#0F1E30", border: `1.5px solid ${c.lineDark}` }}>
                      <span className="pl-4 text-[15px]" style={{ ...fontMono, color: c.mist }}>$</span>
                      <input
                        value={amount}
                        onChange={(e) => setAmount(e.target.value.replace(/[^0-9]/g, ""))}
                        className="h-12 w-full border-0 bg-transparent px-2 text-[15px] outline-none"
                        style={{ ...fontMono, color: c.paper }}
                      />
                    </div>

                    <div className="mb-6 grid grid-cols-2 gap-2">
                      <button
                        onClick={() => setMethod("usdt")}
                        className="flex items-center justify-center gap-2 rounded-lg py-3 text-[13.5px] font-medium transition-colors"
                        style={{
                          ...fontBody,
                          background: method === "usdt" ? c.gold : "transparent",
                          color: method === "usdt" ? c.ink : c.mist,
                          border: `1.5px solid ${method === "usdt" ? c.gold : c.lineDark}`,
                        }}
                      >
                        <Wallet size={15} /> Pay with USDT
                      </button>
                      <button
                        onClick={() => {
                          setMethod("bank");
                          setPayoff("full");
                        }}
                        className="flex items-center justify-center gap-2 rounded-lg py-3 text-[13.5px] font-medium transition-colors"
                        style={{
                          ...fontBody,
                          background: method === "bank" ? c.gold : "transparent",
                          color: method === "bank" ? c.ink : c.mist,
                          border: `1.5px solid ${method === "bank" ? c.gold : c.lineDark}`,
                        }}
                      >
                        <Landmark size={15} /> Bank transfer
                      </button>
                    </div>

                    {method === "usdt" && (
                      <div className="mb-6">
                        <label className="mb-2 block text-[12.5px] font-medium" style={{ ...fontBody, color: c.mist }}>
                          Payment plan
                        </label>
                        <div className="grid grid-cols-3 gap-2">
                          {[
                            { v: "full", label: "Pay in full" },
                            { v: "MONTHLY", label: "Monthly" },
                            { v: "WEEKLY", label: "Weekly" },
                          ].map((o) => (
                            <button
                              key={o.v}
                              onClick={() => {
                                setPayoff(o.v as any);
                                setPlanLength(null);
                              }}
                              className="rounded-lg py-2.5 text-[12.5px] font-medium transition-colors"
                              style={{
                                ...fontBody,
                                background: payoff === o.v ? "rgba(240,180,41,0.15)" : "transparent",
                                color: payoff === o.v ? c.goldSoft : c.mist,
                                border: `1.5px solid ${payoff === o.v ? c.gold : c.lineDark}`,
                              }}
                            >
                              {o.label}
                            </button>
                          ))}
                        </div>

                        {(payoff === "WEEKLY" || payoff === "MONTHLY") && (
                          <select
                            value={planLength ?? ""}
                            onChange={(e) => setPlanLength(Number(e.target.value))}
                            className="mt-3 h-11 w-full rounded-lg px-3 text-[13.5px] outline-none"
                            style={{ ...fontBody, background: "#0F1E30", color: c.paper, border: `1.5px solid ${c.lineDark}` }}
                          >
                            <option value="">
                              Choose a {payoff === "WEEKLY" ? "weekly" : "monthly"} plan length
                            </option>
                            {(payoff === "WEEKLY" ? weeklyOptions : monthlyOptions).map((n) => (
                              <option key={n} value={n}>
                                {n} {payoff === "WEEKLY" ? "weeks" : "months"} — $
                                {Math.round(Number(amount || 0) / n).toLocaleString()}/{payoff === "WEEKLY" ? "wk" : "mo"}
                              </option>
                            ))}
                          </select>
                        )}
                      </div>
                    )}

                    {method === "usdt" && (
                      <div className="mb-6 space-y-2 rounded-lg p-3 text-[12.5px] leading-relaxed" style={{ background: "#0F1E30", ...fontBody, color: c.mist }}>
                        <div className="flex items-center justify-between">
                          <span>{payoff === "full" ? "Wallet balance" : "First payment due today"}</span>
                          <span style={{ ...fontMono, color: balance !== null && balance < firstPaymentDue ? "#E88" : c.goldSoft }}>
                            {payoff === "full"
                              ? balance !== null ? `$${balance.toLocaleString()}` : "—"
                              : `$${firstPaymentDue.toLocaleString()}`}
                          </span>
                        </div>
                        {balance !== null && balance < firstPaymentDue && (
                          <p>
                            Not enough balance for this payment.{" "}
                            <Link to="/app/wallet" style={{ color: c.goldSoft, textDecoration: "underline" }}>
                              Deposit USDT first →
                            </Link>
                          </p>
                        )}
                        {payoff === "full" ? (
                          <p style={{ opacity: 0.8 }}>
                            Funded instantly from your Retidan wallet balance — deposit USDT once,
                            then invest without waiting on a transfer each time.
                          </p>
                        ) : planLength ? (
                          <p style={{ opacity: 0.8 }}>
                            {planLength} {payoff === "WEEKLY" ? "weekly" : "monthly"} payments of ~$
                            {Math.round(Number(amount || 0) / planLength).toLocaleString()}, starting today. A
                            missed payment simply rolls into whatever's paid next — full return withdrawable
                            once the plan and the project term complete.
                          </p>
                        ) : (
                          <p style={{ opacity: 0.8 }}>Choose a plan length above.</p>
                        )}
                      </div>
                    )}

                    {investError && (
                      <p className="mb-4 text-[12.5px]" style={{ ...fontBody, color: "#E88" }}>
                        {investError}
                      </p>
                    )}

                    <PillButton
                      variant="gold"
                      className={`w-full justify-center ${payoff !== "full" && !planLength ? "pointer-events-none opacity-40" : ""}`}
                      onClick={fund}
                    >
                      {submitting ? "Submitting..." : isAuthed() ? "Review investment" : "Log in to invest"}
                    </PillButton>
                    <p className="mt-4 text-center text-[11.5px] leading-relaxed" style={{ ...fontBody, color: c.mist, opacity: 0.7 }}>
                      Requires an approved, accredited account. You won't be charged until your
                      accreditation is verified.
                    </p>
                  </>
                )}
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}