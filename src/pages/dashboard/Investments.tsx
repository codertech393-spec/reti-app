import React, { useEffect, useState } from "react";
import { ChevronDown, AlertCircle } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono, statusLabel, formatPercent, formatTermMonths } from "../../lib/theme";
import { at } from "../../lib/appTheme";
import { Card, Badge, PillButton } from "../../components/ui";
import { api, ApiClientError } from "../../lib/api";

const TABS = ["All", "Performing", "Funding", "Closed"] as const;

const STATUS_MAP: Record<string, string> = {
  PENDING: "funding",
  ACTIVE: "funding",
  PERFORMING: "performing",
  CLOSED: "closed",
  DEFAULTED: "closed",
};

function fmtDate(d: string) {
  return new Date(d).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

function installmentStatus(inst: { paidDate: string | null; dueDate: string }) {
  if (inst.paidDate) return "paid";
  return new Date(inst.dueDate) <= new Date() ? "late" : "upcoming";
}

function planLabel(inv: any) {
  if (!inv.planFrequency) return "Paid in full";
  return `${inv.planLength} ${inv.planFrequency === "WEEKLY" ? "weekly" : "monthly"} payments`;
}

export default function Investments() {
  const [tab, setTab] = useState<(typeof TABS)[number]>("All");
  const [investments, setInvestments] = useState<any[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [paying, setPaying] = useState<string | null>(null);
  const [payError, setPayError] = useState<{ id: string; message: string } | null>(null);

  function load() {
    setLoading(true);
    api
      .listInvestments()
      .then(({ investments }) => setInvestments(investments))
      .catch(() => setError("Couldn't load your investments."))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  const rows = investments.filter((i) => tab === "All" || STATUS_MAP[i.status] === tab.toLowerCase());

  async function payNext(id: string) {
    setPaying(id);
    setPayError(null);
    try {
      await api.payInstallment(id);
      load();
    } catch (err) {
      setPayError({ id, message: err instanceof ApiClientError ? err.message : "Couldn't process that payment." });
    } finally {
      setPaying(null);
    }
  }

  return (
    <div>
      <h1 className="text-[28px] font-semibold" style={{ ...fontDisplay, color: at.text }}>
        Investments
      </h1>
      <p className="mt-1 text-[14.5px]" style={{ ...fontBody, color: at.text, opacity: 0.7 }}>
        Everything you've funded, in one place.
      </p>

      <div className="mt-6 flex gap-2">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className="rounded-full px-4 py-2 text-[13px] font-medium"
            style={{
              ...fontBody,
              background: tab === t ? c.ink : "transparent",
              color: tab === t ? c.paper : at.text,
              border: `1px solid ${tab === t ? c.ink : at.border}`,
            }}
          >
            {t}
          </button>
        ))}
      </div>

      {loading && <p className="mt-8 text-[14px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>Loading...</p>}
      {error && <p className="mt-8 text-[14px]" style={{ ...fontBody, color: c.brick }}>{error}</p>}

      <div className="mt-6 space-y-4">
        {!loading &&
          !error &&
          rows.map((r) => {
            const installments = r.installments ?? [];
            const paidInstallments = installments.filter((i: any) => i.paidDate);
            const paidCount = paidInstallments.length;
            const totalCount = installments.length;
            const paidAmount = paidInstallments.reduce((s: number, i: any) => s + i.amount, 0);
            const isPlan = !!r.planFrequency;
            const owed = installments.filter((i: any) => installmentStatus(i) === "late");
            const amountOwed = owed.reduce((s: number, i: any) => s + i.amount, 0);
            const nextUpcoming = installments.find((i: any) => installmentStatus(i) === "upcoming");
            const fullyPaid = totalCount > 0 && paidCount === totalCount;
            const isExpanded = expanded === r.id;

            return (
              <Card key={r.id} className="!p-0 overflow-hidden">
                <div className="p-6">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="text-[15px] font-semibold" style={{ ...fontDisplay, color: at.text }}>{r.opportunity.name}</div>
                      <div className="mt-0.5 text-[12.5px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>
                        {planLabel(r)} · ${r.amount.toLocaleString()} total
                      </div>
                    </div>
                    <Badge tone={r.status === "PERFORMING" ? "green" : r.status === "PENDING" ? "amber" : "steel"}>
                      {statusLabel(r.status)}
                    </Badge>
                  </div>

                  <div className="mt-4 grid grid-cols-3 gap-4 text-[12.5px]" style={{ ...fontMono, color: at.text }}>
                    <div>
                      <div style={{ opacity: 0.5 }}>Target yield</div>
                      <div className="font-semibold" style={{ color: c.goldDeep }}>{formatPercent(r.opportunity.targetYield)}</div>
                    </div>
                    <div>
                      <div style={{ opacity: 0.5 }}>Term</div>
                      <div className="font-semibold">{formatTermMonths(r.opportunity.termMonths)}</div>
                    </div>
                    <div>
                      <div style={{ opacity: 0.5 }}>Started</div>
                      <div className="font-semibold">{fmtDate(r.fundedAt)}</div>
                    </div>
                  </div>

                  {isPlan && (
                    <div className="mt-5">
                      <div className="mb-1.5 flex items-center justify-between text-[12px]" style={{ ...fontMono, color: at.text, opacity: 0.6 }}>
                        <span>{paidCount} of {totalCount} payments made</span>
                        <span>${paidAmount.toLocaleString()} / ${r.amount.toLocaleString()}</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full" style={{ background: at.surfaceAlt }}>
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${totalCount ? (paidCount / totalCount) * 100 : 0}%`, background: `linear-gradient(90deg, ${c.goldDeep}, ${c.gold})` }}
                        />
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        {fullyPaid ? (
                          <p className="text-[13px]" style={{ ...fontBody, color: c.green }}>
                            Fully funded — awaiting maturity payout.
                          </p>
                        ) : amountOwed > 0 ? (
                          <p className="text-[13px] font-medium" style={{ ...fontBody, color: c.brick }}>
                            ${amountOwed.toLocaleString()} due now{owed.length > 1 ? ` (includes ${owed.length - 1} missed payment${owed.length > 2 ? "s" : ""})` : ""}
                          </p>
                        ) : nextUpcoming ? (
                          <p className="text-[13px]" style={{ ...fontBody, color: at.text, opacity: 0.7 }}>
                            Next payment ${nextUpcoming.amount.toLocaleString()} due {fmtDate(nextUpcoming.dueDate)}
                          </p>
                        ) : null}

                        {!fullyPaid && amountOwed > 0 && (
                          <PillButton
                            variant="gold"
                            icon={false}
                            className="!px-4 !py-2 !text-[12.5px]"
                            onClick={() => payNext(r.id)}
                          >
                            {paying === r.id ? "Paying..." : `Pay $${amountOwed.toLocaleString()}`}
                          </PillButton>
                        )}
                      </div>

                      {payError && payError.id === r.id && (
                        <p className="mt-2 flex items-center gap-1.5 text-[12.5px]" style={{ ...fontBody, color: c.brick }}>
                          <AlertCircle size={13} /> {payError.message}
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {totalCount > 0 && (
                  <button
                    onClick={() => setExpanded(isExpanded ? null : r.id)}
                    className="flex w-full items-center justify-between border-t px-6 py-3 text-[12.5px] font-medium"
                    style={{ ...fontBody, borderColor: at.border, color: at.text, opacity: 0.7 }}
                  >
                    {isExpanded ? "Hide schedule" : "View payment schedule"}
                    <ChevronDown size={14} style={{ transform: isExpanded ? "rotate(180deg)" : "none", transition: "transform 0.15s" }} />
                  </button>
                )}

                {isExpanded && (
                  <div style={{ borderTop: `1px solid ${at.border}`, background: at.surfaceAlt }}>
                    {installments.map((inst: any) => {
                      const st = installmentStatus(inst);
                      return (
                        <div
                          key={inst.id}
                          className="flex items-center justify-between px-6 py-2.5 text-[12.5px]"
                          style={{ borderTop: `1px solid ${at.border}` }}
                        >
                          <span style={{ ...fontBody, color: at.text, opacity: 0.7 }}>
                            #{inst.sequence} · {fmtDate(inst.dueDate)}
                          </span>
                          <span className="font-semibold" style={{ ...fontMono, color: at.text }}>${inst.amount.toLocaleString()}</span>
                          <Badge tone={st === "paid" ? "green" : st === "late" ? "brick" : "steel"}>{st}</Badge>
                        </div>
                      );
                    })}
                  </div>
                )}
              </Card>
            );
          })}

        {!loading && !error && rows.length === 0 && (
          <p className="py-10 text-center text-[14px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>
            No investments in this category yet.
          </p>
        )}
      </div>
    </div>
  );
}