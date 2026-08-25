/**
 * ------------------------------------------------------------------
 * Retidan design tokens
 * Rebrand: "Real-world investing, redesigned." Real-estate-backed
 * credit, funded with ETH, settled in USD.
 *
 * Palette
 *   ink       #06101C  near-black navy — primary dark ground
 *   navy      #0E2A49  secondary dark panel
 *   paper     #F6F2E9  warm paper — primary light ground
 *   paperAlt  #ECE5D3  deeper cream — alt light panel
 *   gold      #F0B429  signature accent (ETH funding / highlight)
 *   goldDeep  #B9791C  accent text on light ground
 *   steel     #5B85AC  secondary accent, links, ETH/wallet UI
 *   slate     #1B2532  body text on light
 *   mist      #93A7C2  muted text on dark
 *   green     #3C8B6B  performing / positive
 *   amber     #C08A2E  in progress / pending
 *   brick     #A2493A  risk / warning
 * Type
 *   Display — Fraunces
 *   Body    — Inter
 *   Mono    — IBM Plex Mono (every number, every deal stat)
 * ------------------------------------------------------------------
 */

export const c = {
  ink: "#06101C",
  navy: "#0E2A49",
  navySoft: "#123457",
  paper: "#F6F2E9",
  paperAlt: "#ECE5D3",
  gold: "#F0B429",
  goldDeep: "#B9791C",
  goldSoft: "#F8D77E",
  steel: "#5B85AC",
  steelSoft: "#DCE7F1",
  slate: "#1B2532",
  mist: "#93A7C2",
  green: "#3C8B6B",
  greenSoft: "#E4F1EA",
  amber: "#C08A2E",
  amberSoft: "#FBF0DC",
  brick: "#A2493A",
  brickSoft: "#F5E4E1",
  line: "rgba(27,37,50,0.12)",
  lineDark: "rgba(255,255,255,0.12)",
} as const;

export const fontDisplay: React.CSSProperties = { fontFamily: "'Fraunces', serif" };
export const fontBody: React.CSSProperties = { fontFamily: "'Inter', sans-serif" };
export const fontMono: React.CSSProperties = { fontFamily: "'IBM Plex Mono', monospace" };

export const GLOBAL_FONT_IMPORT = `@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');`;

// The platform's USDT deposit address. In a real integration this would be
// generated per-deposit (or per-user) by a custodian/payment processor, not
// a single fixed address — this is a placeholder for local development.
export const USDT_DEPOSIT_ADDRESS = "TXk9CjB4aHU7Ny2v3xL8sZQe1WmR6oPfGd";
export const USDT_NETWORK = "USDT (TRC20)";

/** Human-readable label for an Investment.status value from the API. */
export function statusLabel(status: string): string {
  const map: Record<string, string> = {
    PENDING: "Awaiting funds",
    ACTIVE: "Funds confirmed",
    PERFORMING: "Performing",
    CLOSED: "Closed",
    DEFAULTED: "Defaulted",
  };
  return map[status] ?? status;
}

export type DealStatus = "open" | "funding" | "performing" | "closed";

/** Formats a stored numeric percentage (e.g. 62) as a display string ("62%"). */
export function formatPercent(n: number): string {
  return `${n}%`;
}

/** Formats a term length in months as a display string ("12 months", "1 month"). */
export function formatTermMonths(months: number): string {
  return `${months} month${months === 1 ? "" : "s"}`;
}

export interface Opportunity {
  id: string;
  name: string;
  city: string;
  assetType: string;
  image: string; // gradient key, see Card art in ui.tsx
  targetYield: string;
  term: string;
  minimum: string;
  lien: string;
  ltv: string;
  propertyValue: string;
  loanAmount: string;
  status: DealStatus;
  funded: number; // 0-100
  summary: string;
}

export const OPPORTUNITIES: Opportunity[] = [
  {
    id: "austin-multifamily",
    name: "Austin Multifamily Loan",
    city: "Austin, TX",
    assetType: "12-unit multifamily",
    image: "a",
    targetYield: "9.8%",
    term: "12 months",
    minimum: "$250",
    lien: "First lien",
    ltv: "62%",
    propertyValue: "$2,100,000",
    loanAmount: "$1,302,000",
    status: "funding",
    funded: 68,
    summary:
      "Bridge loan secured by a stabilized 12-unit multifamily property near downtown Austin, refinancing existing debt ahead of a planned 2027 sale.",
  },
  {
    id: "phoenix-bridge",
    name: "Phoenix Residential Bridge",
    city: "Phoenix, AZ",
    assetType: "Single-family bridge",
    image: "b",
    targetYield: "10.5%",
    term: "9 months",
    minimum: "$500",
    lien: "First lien",
    ltv: "68%",
    propertyValue: "$540,000",
    loanAmount: "$367,200",
    status: "funding",
    funded: 41,
    summary:
      "Short-term bridge loan on a renovated single-family home in a growing Phoenix suburb, held for a planned resale within nine months.",
  },
  {
    id: "dallas-industrial",
    name: "Dallas Industrial Property",
    city: "Dallas, TX",
    assetType: "Industrial / flex",
    image: "c",
    targetYield: "8.7%",
    term: "24 months",
    minimum: "$1,000",
    lien: "First lien",
    ltv: "58%",
    propertyValue: "$4,800,000",
    loanAmount: "$2,784,000",
    status: "open",
    funded: 12,
    summary:
      "Term loan secured by a leased industrial/flex building in the Dallas–Fort Worth corridor, backed by in-place tenant cash flow.",
  },
  {
    id: "houston-development",
    name: "Houston Development",
    city: "Houston, TX",
    assetType: "Ground-up construction",
    image: "d",
    targetYield: "12.4%",
    term: "18 months",
    minimum: "$1,000",
    lien: "First lien",
    ltv: "68%",
    propertyValue: "$3,529,000",
    loanAmount: "$2,400,000",
    status: "performing",
    funded: 100,
    summary:
      "Construction loan for a 24-unit townhome development in a high-growth Houston submarket, disbursed in draws against completed work.",
  },
];