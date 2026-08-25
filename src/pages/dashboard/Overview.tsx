import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Calendar } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono, statusLabel } from "../../lib/theme";
import { at } from "../../lib/appTheme";
import { Card, Badge, PillButton } from "../../components/ui";
import { api } from "../../lib/api";

function StatCard({ label, value, sub }: { label: string; value: string; sub?: string }) {
  return (
    <Card>
      <div className="text-[12.5px] uppercase tracking-wide" style={{ ...fontMono, color: c.goldDeep }}>
        {label}
      </div>
      <div className="mt-2 text-[28px] font-semibold" style={{ ...fontDisplay, color: at.text }}>
        {value}
      </div>
      {sub && (
        <div className="mt-1 text-[13px]" style={{ ...fontBody, color: c.green }}>
          {sub}
        </div>
      )}
    </Card>
  );
}

export default function Overview() {
  const [name, setName] = useState("");
  const [investments, setInvestments] = useState<any[]>([]);
  const [distributions, setDistributions] = useState<any[]>([]);
  const [wallet, setWallet] = useState<{ walletAddress: string | null; balance: number } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.me().catch(() => null),
      api.listInvestments().catch(() => ({ investments: [] })),
      api.listDistributions().catch(() => ({ distributions: [] })),
      api.getWallet().catch(() => null),
    ]).then(([me, inv, dist, w]) => {
      if (me) setName(me.user.name.split(" ")[0]);
      setInvestments(inv.investments);
      setDistributions(dist.distributions);
      setWallet(w);
      setLoading(false);
    });
  }, []);

  const totalInvested = investments.reduce((sum, i) => sum + i.amount, 0);
  const totalDistributed = distributions
    .filter((d) => d.status === "PAID")
    .reduce((sum, d) => sum + d.amount, 0);
  const monthlyIncome = distributions
    .filter((d) => {
      const d0 = new Date(d.scheduledDate);
      const now = new Date();
      return d0.getMonth() === now.getMonth() && d0.getFullYear() === now.getFullYear();
    })
    .reduce((sum, d) => sum + d.amount, 0);
  const nextDistribution = distributions
    .filter((d) => d.status === "SCHEDULED")
    .sort((a, b) => new Date(a.scheduledDate).getTime() - new Date(b.scheduledDate).getTime())[0];

  return (
    <div>
      <h1 className="text-[28px] font-semibold" style={{ ...fontDisplay, color: at.text }}>
        {name ? `Good morning, ${name}` : "Good morning"}
      </h1>
      <p className="mt-1 text-[14.5px]" style={{ ...fontBody, color: at.text, opacity: 0.7 }}>
        Here's where your portfolio stands today.
      </p>

      {loading ? (
        <p className="mt-8 text-[14px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>Loading your portfolio...</p>
      ) : (
        <>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <StatCard label="Portfolio value" value={`$${totalInvested.toLocaleString()}`} sub={`+ $${totalDistributed.toLocaleString()} in distributions`} />
            <StatCard label="Active investments" value={String(investments.length)} />
            <StatCard label="Monthly income" value={`$${monthlyIncome.toLocaleString()}`} />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
            <Card>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>
                  Your investments
                </h2>
                <Link to="/app/investments" className="text-[13px] font-semibold" style={{ ...fontBody, color: c.goldDeep }}>
                  View all
                </Link>
              </div>
              <div className="space-y-1">
                {investments.slice(0, 5).map((inv) => (
                  <div key={inv.id} className="flex items-center justify-between rounded-lg px-2 py-3" style={{ borderBottom: `1px solid ${at.border}` }}>
                    <div>
                      <div className="text-[14px] font-medium" style={{ ...fontBody, color: at.text }}>{inv.opportunity.name}</div>
                      <div className="text-[12.5px]" style={{ ...fontMono, color: at.text, opacity: 0.5 }}>${inv.amount.toLocaleString()}</div>
                    </div>
                    <Badge tone={inv.status === "PERFORMING" ? "green" : inv.status === "PENDING" ? "amber" : "steel"}>{statusLabel(inv.status)}</Badge>
                  </div>
                ))}
                {investments.length === 0 && (
                  <p className="py-6 text-[13.5px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>
                    No investments yet.{" "}
                    <Link to="/opportunities" style={{ color: c.goldDeep }}>Browse opportunities →</Link>
                  </p>
                )}
              </div>
            </Card>

            <div className="space-y-6">
              <Card style={{ background: c.ink, border: `1px solid ${c.lineDark}` }}>
                <div className="mb-3 flex items-center gap-2">
                  <Calendar size={16} color={c.gold} />
                  <span className="text-[13px]" style={{ ...fontBody, color: c.mist }}>Next distribution</span>
                </div>
                {nextDistribution ? (
                  <>
                    <div className="text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
                      {new Date(nextDistribution.scheduledDate).toLocaleDateString(undefined, { month: "long", day: "numeric" })}
                    </div>
                    <div className="mt-1 text-[26px] font-semibold" style={{ ...fontMono, color: c.goldSoft }}>
                      ${nextDistribution.amount.toLocaleString()}
                    </div>
                  </>
                ) : (
                  <p className="text-[13px]" style={{ ...fontBody, color: c.mist }}>Nothing scheduled yet.</p>
                )}
              </Card>

              <Card>
                <h3 className="mb-3 text-[14px] font-semibold" style={{ ...fontDisplay, color: at.text }}>
                  Wallet balance
                </h3>
                <div className="text-[22px] font-semibold" style={{ ...fontMono, color: at.text }}>
                  ${(wallet?.balance ?? 0).toLocaleString()}
                </div>
                <div className="text-[12.5px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>
                  {wallet?.walletAddress ? "USDT, ready to invest instantly" : "No wallet connected yet"}
                </div>
                <Link to="/app/wallet">
                  <PillButton variant="ghost" className="mt-4 w-full justify-center !py-2.5 !text-[13px]">
                    Manage wallet
                  </PillButton>
                </Link>
              </Card>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
