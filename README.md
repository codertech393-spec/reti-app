# Retidan — real-world investing, redesigned

Rebuild of Retidan as a real-estate-backed credit marketplace funded with USDT.
Digital assets in, real-world income out: `USDT → Retidan → Investment → Cash flow → Investor`.

## What's in this pass

**Marketing site**
- `/` — Home. Rewritten positioning ("turn digital wealth into real-world income"), the three
  pillars (Discover / Invest / Earn), featured opportunities, and a security/trust section.
- `/opportunities` — Marketplace. Filterable, sortable grid of open deals.
- `/opportunities/:id` — Deal room. Full underwriting detail (property, loan terms, borrower,
  documents), a risk-disclosure callout, and a funding widget (USDT or bank transfer).

**Auth**
- `/login`
- `/signup` — 5-step flow: account → investor type → accreditation method (income / net worth /
  professional credentials) → document upload → review & submit. UI only — wire the actual
  verification and storage to your backend/KYC provider.

**Dashboard** (`/app/*`)
- `Overview` — portfolio value, active investments, monthly income, next distribution, wallet
  snapshot.
- `Investments` — full holdings table with status filters.
- `Distributions` — income history with per-payment statements.
- `Wallet` — USDT wallet connection + balance, linked bank accounts, funding activity log.
- `Settings` — tabbed: Profile, Security (password, 2FA, sessions), Funding & payment,
  Notifications, Tax documents (+ accreditation document re-upload, account closure).

## Design system

Same visual identity as the flagship homepage, extended with two new tones for portfolio states:
`green` (performing), `amber` (funding/pending), plus `brick` for risk callouts. Tokens live in
`src/lib/theme.ts` — palette, fonts, and the shared `OPPORTUNITIES` seed data (Austin, Phoenix,
Dallas, Houston, matching the brief).

- Display: Fraunces · Body: Inter · Numbers: IBM Plex Mono (every stat, yield, and balance)
- Shared primitives in `src/components/ui.tsx` (`PillButton`, `Badge`, `Card`, `Field`, etc.)

## Setup

```bash
npm create vite@latest retidan-app -- --template react-ts
cd retidan-app
npm install react-router-dom lucide-react
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

Copy `src/` from this delivery into your project, add Tailwind's base directives to your CSS
entrypoint, and run `npm run dev`.

## Before this goes live — read this

The brief this was built from is explicit about this, and it's not optional:

> If Retidan is going to sell fractional interests in real-estate loans, private companies,
> funds, or similar investments to U.S. customers, don't build the investment-taking
> functionality first and figure out compliance later.

Before any real money or real deals touch this UI, you need securities counsel and regulated
partners to determine: offering structure, investor eligibility verification, custody, money
transmission, KYC/AML, disclosures, state/federal registration or exemptions, tax reporting, and
how USDT payments are actually converted and settled. The accreditation flow, funding widget, and
distribution numbers here are all placeholder UI — they don't verify, move, or custody anything.

Language to keep avoiding everywhere new copy gets added: "guaranteed income," "earn X% safely,"
"principal protected." Stick to "target yield," "historical performance," and explicit risk
disclosures, the way it's done in the deal room and footer here.

## Next steps (not built yet)

- Backend: auth, KYC/accreditation verification, deal data, investment/funding transactions,
  USDT↔USD settlement, distribution scheduling, document generation (tax forms, statements).
- Admin app: deal sourcing/underwriting entry, investor accreditation review queue, funding
  reconciliation, distribution runs, document management.

Say the word and we'll move to either of those next.
