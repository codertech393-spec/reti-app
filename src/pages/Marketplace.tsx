import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { SlidersHorizontal } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono, formatPercent, formatTermMonths } from "../lib/theme";
import { Eyebrow, Badge, DealArt, Card, dealArtVariant } from "../components/ui";
import { api, ApiClientError } from "../lib/api";

const FILTERS = [
  { label: "All", value: "all" },
  { label: "Open", value: "open" },
  { label: "Funding", value: "funding" },
  { label: "Performing", value: "performing" },
];

export default function Marketplace() {
  const [opportunities, setOpportunities] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("all");
  const [sort, setSort] = useState<"yield" | "term">("yield");

  useEffect(() => {
    api
      .listOpportunities()
      .then(({ opportunities }) => setOpportunities(opportunities))
      .catch((err) => setError(err instanceof ApiClientError ? err.message : "Couldn't load opportunities."))
      .finally(() => setLoading(false));
  }, []);

  const list = useMemo(() => {
    let arr = opportunities.filter((o) => filter === "all" || o.status.toLowerCase() === filter);
    arr = [...arr].sort((a, b) =>
      sort === "yield"
        ? b.targetYield - a.targetYield
        : a.termMonths - b.termMonths
    );
    return arr;
  }, [opportunities, filter, sort]);

  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32" style={{ background: c.paper }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Eyebrow>Opportunity marketplace</Eyebrow>
        <h1 className="text-[36px] font-semibold leading-tight md:text-[48px]" style={{ ...fontDisplay, color: c.slate }}>
          Available investments.
        </h1>
        <p className="mt-4 max-w-xl text-[16px] leading-relaxed" style={{ ...fontBody, color: c.slate, opacity: 0.75 }}>
          Every opportunity below is backed by real property. Open a deal room to see the full
          documentation before you invest.
        </p>

        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className="rounded-full px-4 py-2 text-[13px] font-medium transition-colors"
                style={{
                  ...fontBody,
                  background: filter === f.value ? c.ink : "transparent",
                  color: filter === f.value ? c.paper : c.slate,
                  border: `1px solid ${filter === f.value ? c.ink : c.line}`,
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={15} color={c.slate} style={{ opacity: 0.6 }} />
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as "yield" | "term")}
              className="rounded-full border px-4 py-2 text-[13px] outline-none"
              style={{ ...fontBody, borderColor: c.line, color: c.slate, background: "#FFFFFF" }}
            >
              <option value="yield">Sort: Highest yield</option>
              <option value="term">Sort: Shortest term</option>
            </select>
          </div>
        </div>

        {error && <p className="mt-10 text-[14px]" style={{ ...fontBody, color: c.brick }}>{error} Is the API running?</p>}
        {loading && !error && <p className="mt-10 text-[14px]" style={{ ...fontBody, color: c.slate, opacity: 0.6 }}>Loading opportunities...</p>}

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {list.map((o) => (
            <Link key={o.id} to={`/opportunities/${o.slug}`}>
              <Card className="group h-full transition-transform duration-200 hover:-translate-y-1">
                <DealArt variant={dealArtVariant(o.id)} imageUrl={o.imageUrl} />
                <div className="mt-5 mb-1 flex items-center justify-between">
                  <span className="text-[12px]" style={{ ...fontMono, color: c.goldDeep }}>
                    {o.city} · {o.assetType}
                  </span>
                  <Badge tone={o.status === "PERFORMING" ? "green" : o.status === "FUNDING" ? "amber" : "steel"}>
                    {o.status.toLowerCase()}
                  </Badge>
                </div>
                <h3 className="mb-3 text-[18px] font-semibold" style={{ ...fontDisplay, color: c.slate }}>
                  {o.name}
                </h3>
                <div className="mb-4 h-1.5 w-full overflow-hidden rounded-full" style={{ background: c.paperAlt }}>
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${o.fundedPct}%`, background: `linear-gradient(90deg, ${c.goldDeep}, ${c.gold})` }}
                  />
                </div>
                <div className="grid grid-cols-3 gap-2 text-[12.5px]" style={{ ...fontMono, color: c.slate }}>
                  <div>
                    <div style={{ opacity: 0.5 }}>Yield</div>
                    <div className="font-semibold" style={{ color: c.goldDeep }}>{formatPercent(o.targetYield)}</div>
                  </div>
                  <div>
                    <div style={{ opacity: 0.5 }}>Term</div>
                    <div className="font-semibold">{formatTermMonths(o.termMonths)}</div>
                  </div>
                  <div>
                    <div style={{ opacity: 0.5 }}>Min</div>
                    <div className="font-semibold">${o.minimum}</div>
                  </div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {!loading && !error && list.length === 0 && (
          <p className="mt-16 text-center text-[15px]" style={{ ...fontBody, color: c.slate, opacity: 0.6 }}>
            No opportunities match that filter right now.
          </p>
        )}
      </div>
    </section>
  );
}