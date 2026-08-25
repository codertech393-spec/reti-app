import React from "react";
import { AlertTriangle } from "lucide-react";
import { c, fontBody } from "../../lib/theme";
import LegalLayout, { LegalSection } from "../../components/LegalLayout";

export default function RiskDisclosures() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Risk disclosures"
      updated="August 2026"
      intro="Read this before you invest. Every opportunity on Retidan carries real risk, and this page exists so that isn't a surprise."
    >
      <div
        className="mb-10 flex gap-3 rounded-2xl p-5"
        style={{ background: c.brickSoft, border: "1px solid rgba(162,73,58,0.25)" }}
      >
        <AlertTriangle size={18} color={c.brick} className="mt-0.5 shrink-0" />
        <p className="text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.brick }}>
          Investing in real-estate-backed loans and private credit is not comparable to a bank
          deposit. You could lose some or all of your principal.
        </p>
      </div>

      <LegalSection title="Principal is at risk">
        <p>
          Target yield is an estimate, not a guarantee. A borrower could default, a property
          could sell for less than expected, or a project could be delayed or fail to complete.
          None of this is insured the way a bank deposit is.
        </p>
      </LegalSection>

      <LegalSection title="Not FDIC or SIPC insured">
        <p>
          Investments made through Retidan — whether funded by USDT or bank transfer — are not
          deposits and are not insured by the FDIC, SIPC, or any government agency.
        </p>
      </LegalSection>

      <LegalSection title="Illiquidity">
        <p>
          Once you fund an investment, you generally can't withdraw it before the term ends or
          the underlying loan is repaid. There's no secondary market to sell your position early.
        </p>
      </LegalSection>

      <LegalSection title="Digital asset risk">
        <p>
          If you fund an investment with USDT, that transfer relies on blockchain networks and
          third-party wallets or exchanges outside Retidan's control. Sending funds to an
          incorrect address, or delays in network confirmation, can result in loss of funds that
          Retidan cannot recover.
        </p>
      </LegalSection>

      <LegalSection title="Installment plan risk">
        <p>
          Choosing to fund an investment over time (weekly or monthly) means your capital isn't
          fully deployed until the plan is complete. A missed payment rolls into your next
          payment rather than canceling the plan — it's your responsibility to keep your USDT
          balance funded to meet each payment as it comes due.
        </p>
      </LegalSection>

      <LegalSection title="Concentration risk">
        <p>
          Putting a large share of your capital into a single opportunity, asset type, or
          geography increases your exposure to any single borrower or market downturn.
        </p>
      </LegalSection>

      <LegalSection title="Past performance">
        <p>
          A borrower's track record, or the performance of similar past investments, does not
          guarantee how a current opportunity will perform.
        </p>
      </LegalSection>

      <LegalSection title="Before you invest">
        <p>
          Read the full deal room documentation for any opportunity — the appraisal, title
          report, loan agreement, and borrower information — before committing funds. If you're
          unsure whether an investment is right for you, consult an independent financial
          adviser.
        </p>
      </LegalSection>
    </LegalLayout>
  );
}
