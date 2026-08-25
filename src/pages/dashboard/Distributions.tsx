import React, { useEffect, useMemo, useState } from "react";
import { Download } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../../lib/theme";
import { at } from "../../lib/appTheme";
import { Card } from "../../components/ui";
import { api } from "../../lib/api";

export default function Distributions() {
  const [distributions, setDistributions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    api
      .listDistributions()
      .then(({ distributions }) => setDistributions(distributions))
      .catch(() => setError("Couldn't load your distributions."))
      .finally(() => setLoading(false));
  }, []);

  const { totalReceived, thisMonth, next } = useMemo(() => {
    const paid = distributions.filter((d) => d.status === "PAID");
    const totalReceived = paid.reduce((sum, d) => sum + d.amount, 0);
    const now = new Date();
    const thisMonth = paid
      .filter((d) => {
        const dt = new Date(d.paidDate ?? d.scheduledDate);
        return dt.getMonth() === now.getMonth() && dt.getFullYear() === now.getFullYear();
      })
      .reduce((sum, d) => sum + d.amount, 0);
    const next = distributions
      .filter((d) => d.status === "SCHEDULED")
      .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())[0];
    return { totalReceived, thisMonth, next };
  }, [distributions]);

  return (
    <div>
      <h1 className="text-[28px] font-semibold" style={{ ...fontDisplay, color: at.text }}>
        Distributions
      </h1>
      <p className="mt-1 text-[14.5px]" style={{ ...fontBody, color: at.text, opacity: 0.7 }}>
        Income received from your investments.
      </p>

      <div className="mt-6 grid gap-5 sm:grid-cols-3">
        <Card>
          <div className="text-[12px] uppercase tracking-wide" style={{ ...fontMono, color: c.goldDeep }}>Total received</div>
          <div className="mt-2 text-[24px] font-semibold" style={{ ...fontDisplay, color: at.text }}>${totalReceived.toLocaleString()}</div>
        </Card>
        <Card>
          <div className="text-[12px] uppercase tracking-wide" style={{ ...fontMono, color: c.goldDeep }}>This month</div>
          <div className="mt-2 text-[24px] font-semibold" style={{ ...fontDisplay, color: at.text }}>${thisMonth.toLocaleString()}</div>
        </Card>
        <Card>
          <div className="text-[12px] uppercase tracking-wide" style={{ ...fontMono, color: c.goldDeep }}>Next payout</div>
          <div className="mt-2 text-[24px] font-semibold" style={{ ...fontDisplay, color: at.text }}>
            {next ? new Date(next.scheduledDate).toLocaleDateString(undefined, { month: "short", day: "numeric" }) : "—"}
          </div>
        </Card>
      </div>

      <Card className="mt-6 !p-0 overflow-hidden">
        <div className="grid grid-cols-[1fr_2fr_1fr_1fr_auto] gap-3 px-6 py-3 text-[11px] uppercase tracking-wide" style={{ ...fontMono, color: at.text, opacity: 0.5, background: at.surfaceAlt }}>
          <span>Date</span>
          <span>Source</span>
          <span>Amount</span>
          <span>Method</span>
          <span></span>
        </div>

        {loading && <p className="px-6 py-8 text-[13.5px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>Loading...</p>}
        {error && <p className="px-6 py-8 text-[13.5px]" style={{ ...fontBody, color: c.brick }}>{error}</p>}

        {!loading &&
          !error &&
          distributions.map((d) => (
            <div key={d.id} className="grid grid-cols-[1fr_2fr_1fr_1fr_auto] items-center gap-3 px-6 py-4" style={{ borderTop: `1px solid ${at.border}` }}>
              <span className="text-[13px]" style={{ ...fontMono, color: at.text, opacity: 0.7 }}>
                {new Date(d.paidDate ?? d.scheduledDate).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" })}
              </span>
              <span className="text-[14px] font-medium" style={{ ...fontBody, color: at.text }}>{d.investment.opportunity.name}</span>
              <span className="text-[13.5px] font-semibold" style={{ ...fontMono, color: d.status === "PAID" ? c.green : c.amber }}>
                ${d.amount.toLocaleString()}
              </span>
              <span className="text-[13px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>
                {d.method === "USDT" ? "USDT wallet" : "Bank transfer"}
              </span>
              <button className="justify-self-end" title="Download statement" disabled={d.status !== "PAID"}>
                <Download size={15} color={at.text} style={{ opacity: d.status === "PAID" ? 0.5 : 0.2 }} />
              </button>
            </div>
          ))}

        {!loading && !error && distributions.length === 0 && (
          <p className="px-6 py-10 text-center text-[14px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>
            No distributions yet — they'll show up here once your investments start paying out.
          </p>
        )}
      </Card>
    </div>
  );
}
