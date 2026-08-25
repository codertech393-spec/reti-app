import React from "react";
import LegalLayout, { LegalSection } from "../../components/LegalLayout";

export default function Terms() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Terms of service"
      updated="August 2026"
      intro="This is a placeholder terms of service for a pre-launch platform, not a substitute for review by qualified securities counsel. Don't treat this as the real agreement investors rely on until it's been reviewed and finalized."
    >
      <LegalSection title="1. Who this agreement is between">
        <p>
          These terms govern your use of Retidan's website, investor dashboard, and related
          services (together, the "Platform"), operated by Retidan Financial, Inc. ("Retidan,"
          "we," "us"). By creating an account, you agree to these terms.
        </p>
      </LegalSection>

      <LegalSection title="2. Eligibility">
        <p>
          The Platform is limited to investors who meet applicable eligibility requirements,
          verified through the accreditation process in your account. We may suspend or decline
          access to anyone who doesn't meet these requirements, provides false information during
          accreditation, or violates these terms.
        </p>
      </LegalSection>

      <LegalSection title="3. Your account">
        <p>
          You're responsible for keeping your login credentials confidential and for all activity
          under your account. Tell us immediately if you believe your account has been accessed
          without authorization.
        </p>
      </LegalSection>

      <LegalSection title="4. Investments are not guaranteed">
        <p>
          Every opportunity on the Platform involves risk, including possible loss of principal.
          Target yields are estimates, not promises. Past performance of any borrower or similar
          investment does not indicate future results. See our{" "}
          <a href="/risk-disclosures" style={{ textDecoration: "underline" }}>Risk Disclosures</a>{" "}
          for more detail.
        </p>
      </LegalSection>

      <LegalSection title="5. Funding and settlement">
        <p>
          USDT deposits and bank transfers are confirmed manually before funds count toward your
          balance or a specific investment. We're not responsible for delays caused by network
          congestion, incorrect transfer details, or third-party payment providers.
        </p>
      </LegalSection>

      <LegalSection title="6. Fees">
        <p>
          Applicable fees are described on our <a href="/pricing" style={{ textDecoration: "underline" }}>Pricing</a> page
          and may be updated from time to time. We'll provide notice before any fee change
          affecting an investment you already hold.
        </p>
      </LegalSection>

      <LegalSection title="7. Termination">
        <p>
          You may close your account at any time once all investments have matured and funds are
          withdrawn. We may suspend or terminate accounts that violate these terms, misuse the
          Platform, or where we're required to do so by law.
        </p>
      </LegalSection>

      <LegalSection title="8. Limitation of liability">
        <p>
          To the fullest extent permitted by law, Retidan isn't liable for indirect, incidental,
          or consequential damages arising from your use of the Platform, including investment
          losses.
        </p>
      </LegalSection>

      <LegalSection title="9. Changes to these terms">
        <p>
          We may update these terms as the Platform evolves. Material changes will be
          communicated before they take effect.
        </p>
      </LegalSection>

      <LegalSection title="10. Contact">
        <p>Questions about these terms: legal@retidan.com</p>
      </LegalSection>
    </LegalLayout>
  );
}
