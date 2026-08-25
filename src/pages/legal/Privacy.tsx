import React from "react";
import LegalLayout, { LegalSection } from "../../components/LegalLayout";

export default function Privacy() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Privacy policy"
      updated="August 2026"
      intro="This describes what we actually collect and why, based on what the Platform's account, accreditation, and wallet features use today."
    >
      <LegalSection title="Information we collect">
        <p>When you use Retidan, we collect:</p>
        <ul className="ml-5 list-disc space-y-1.5">
          <li>Account details: name, email, phone, country, password (stored as a hash, never in plain text).</li>
          <li>Accreditation details: your qualifying method (income, net worth, or professional credentials), the figures you provide, and any supporting documents you upload.</li>
          <li>Financial details: investment amounts, wallet address, deposit/withdrawal history, and — if you link a bank account — the bank name, routing number, and the last 4 digits of your account number. We don't store your full account number.</li>
          <li>Usage data: basic activity on the Platform, for security and support purposes.</li>
        </ul>
      </LegalSection>

      <LegalSection title="How we use it">
        <ul className="ml-5 list-disc space-y-1.5">
          <li>To verify your identity and accreditation eligibility.</li>
          <li>To process investments, distributions, and withdrawals.</li>
          <li>To communicate about your account, investments, and — if you've opted in — new opportunities and product updates.</li>
          <li>To detect and prevent fraud or misuse of the Platform.</li>
        </ul>
      </LegalSection>

      <LegalSection title="What we don't do">
        <p>
          We don't sell your personal information. We don't share your financial details with
          advertisers. We don't ask other users to verify your identity — accreditation review is
          handled internally.
        </p>
      </LegalSection>

      <LegalSection title="Who we share it with">
        <p>
          Only with service providers necessary to operate the Platform (e.g., hosting,
          email delivery) and where required by law or regulation. Any future custody, payment,
          or KYC/AML partner would only receive what's necessary to perform that specific
          function.
        </p>
      </LegalSection>

      <LegalSection title="Your choices">
        <p>
          You can update your profile information and notification preferences from Settings at
          any time. You can request account closure once all investments have matured and funds
          are withdrawn.
        </p>
      </LegalSection>

      <LegalSection title="Contact">
        <p>Questions about this policy: privacy@retidan.com</p>
      </LegalSection>
    </LegalLayout>
  );
}
