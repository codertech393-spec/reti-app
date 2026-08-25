import React from "react";
import { FileText } from "lucide-react";
import { c, fontBody, fontMono } from "../../lib/theme";
import LegalLayout, { LegalSection } from "../../components/LegalLayout";

const DOCS = [
  { name: "Form ADV Part 2A (Firm Brochure)", status: "Not yet filed" },
  { name: "Regulation A / D offering circular", status: "Not yet filed" },
  { name: "State blue-sky filings", status: "Not yet filed" },
  { name: "Independent reserve attestation", status: "Not yet published" },
];

export default function FormADV() {
  return (
    <LegalLayout
      eyebrow="Legal"
      title="Form ADV & offering documents"
      updated="August 2026"
      intro="Where the formal regulatory filings behind any real offering would live once they exist."
    >
      <LegalSection title="Where things actually stand">
        <p>
          Retidan is a pre-launch platform. Before any opportunity here is offered to real
          investors for real money, it requires securities counsel to determine the correct
          offering structure (e.g., Regulation D, Regulation A, or another exemption), and the
          filings that go with it. None of that has happened yet — this page is here so that's
          never ambiguous.
        </p>
      </LegalSection>

      <LegalSection title="Documents">
        <div className="space-y-1">
          {DOCS.map((d) => (
            <div
              key={d.name}
              className="flex items-center justify-between rounded-lg px-4 py-3.5"
              style={{ background: c.paperAlt }}
            >
              <div className="flex items-center gap-3">
                <FileText size={16} color={c.slate} style={{ opacity: 0.4 }} />
                <span className="text-[14px]" style={{ ...fontBody, color: c.slate }}>{d.name}</span>
              </div>
              <span className="text-[12px] uppercase tracking-wide" style={{ ...fontMono, color: c.brick }}>
                {d.status}
              </span>
            </div>
          ))}
        </div>
      </LegalSection>

      <LegalSection title="What this means for you">
        <p>
          Nothing on this Platform currently constitutes an offer to sell, or a solicitation of
          an offer to buy, any security. When real offering documents exist for a specific
          opportunity, they'll be linked from that opportunity's deal room and from this page.
        </p>
      </LegalSection>

      <LegalSection title="Questions">
        <p>compliance@retidan.com</p>
      </LegalSection>
    </LegalLayout>
  );
}
