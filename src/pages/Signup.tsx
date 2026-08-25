import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Wallet, Upload, CheckCircle2, ArrowLeft } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { PillButton, Field, inputClass, inputStyle } from "../components/ui";
import { api, setTokens, ApiClientError } from "../lib/api";

type AccMethod = "income" | "networth" | "professional" | null;

const METHOD_TO_API: Record<Exclude<AccMethod, null>, "INCOME" | "NET_WORTH" | "PROFESSIONAL"> = {
  income: "INCOME",
  networth: "NET_WORTH",
  professional: "PROFESSIONAL",
};

const STEPS = ["Account", "Eligibility", "Accreditation", "Documents", "Review"];

export default function Signup() {
  const [step, setStep] = useState(0);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const navigate = useNavigate();

  // Step 0
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Step 1
  const [investorType, setInvestorType] = useState<"individual" | "entity" | null>(null);

  // Step 2
  const [method, setMethod] = useState<AccMethod>(null);
  const [income, setIncome] = useState("");
  const [jointIncome, setJointIncome] = useState(false);
  const [netWorth, setNetWorth] = useState("");
  const [license, setLicense] = useState("");

  // Step 3
  const [fileName, setFileName] = useState("");

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  async function handleContinue() {
    setError("");

    // Step 0 -> 1: create the account for real before moving on.
    if (step === 0) {
      setSubmitting(true);
      try {
        const { accessToken, refreshToken } = await api.signup({ name, email, password });
        setTokens({ accessToken, refreshToken });
        next();
      } catch (err) {
        setError(err instanceof ApiClientError ? err.message : "Couldn't create your account. Try again.");
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Step 1 -> 2: nothing to persist yet, investorType is sent with the accreditation call.
    if (step < STEPS.length - 1) {
      next();
      return;
    }

    // Final step: submit accreditation application.
    setSubmitting(true);
    try {
      await api.submitAccreditation({
        method: METHOD_TO_API[method as Exclude<AccMethod, null>],
        incomeAmount: income ? Number(income) : undefined,
        jointIncome,
        netWorthAmount: netWorth ? Number(netWorth) : undefined,
        licenseInfo: license || undefined,
        investorType: investorType === "entity" ? "ENTITY" : "INDIVIDUAL",
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Couldn't submit your application. Try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const canContinue = () => {
    if (step === 0) return name && email && password.length >= 8;
    if (step === 1) return investorType !== null;
    if (step === 2) {
      if (!method) return false;
      if (method === "income") return income !== "";
      if (method === "networth") return netWorth !== "";
      if (method === "professional") return license !== "";
      return false;
    }
    if (step === 3) return true; // upload optional at this stage
    return true;
  };

  if (done) {
    return (
      <div className="flex min-h-screen items-center justify-center px-6" style={{ background: c.ink }}>
        <div className="max-w-sm text-center">
          <CheckCircle2 size={40} color={c.gold} className="mx-auto mb-6" />
          <h1 className="mb-3 text-[24px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
            Application submitted
          </h1>
          <p className="mb-8 text-[14.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
            We're reviewing your accreditation details. This usually takes 1–2 business days —
            we'll email you as soon as it's approved, and you can browse opportunities in the
            meantime.
          </p>
          <PillButton variant="gold" className="mx-auto" onClick={() => navigate("/app")}>
            Go to dashboard
          </PillButton>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16" style={{ background: c.ink }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');`}</style>

      <div className="w-full max-w-md">
        <Link to="/" className="mb-8 flex items-center justify-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold" style={{ background: c.gold, color: c.ink, ...fontDisplay }}>
            R
          </span>
          <span className="text-xl font-semibold" style={{ ...fontDisplay, color: c.paper }}>
            Retidan
          </span>
        </Link>

        {/* Progress */}
        <div className="mb-8 flex items-center gap-1.5">
          {STEPS.map((s, i) => (
            <div key={s} className="h-1 flex-1 rounded-full" style={{ background: i <= step ? c.gold : c.lineDark }} />
          ))}
        </div>
        <p className="mb-6 text-center text-[11px] uppercase tracking-[0.2em]" style={{ ...fontMono, color: c.mist }}>
          Step {step + 1} of {STEPS.length} · {STEPS[step]}
        </p>

        <div className="rounded-2xl p-8" style={{ background: c.navy, border: `1px solid ${c.lineDark}` }}>
          {/* Step 0: account */}
          {step === 0 && (
            <>
              <h1 className="mb-1 text-[22px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
                Create your account
              </h1>
              <p className="mb-7 text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
                Start with the basics. You can invest once your account is approved.
              </p>
              <div className="space-y-4">
                <Field label="Full name">
                  <input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} style={darkInput} placeholder="Alex Rivera" />
                </Field>
                <Field label="Email">
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputClass} style={darkInput} placeholder="you@example.com" />
                </Field>
                <Field label="Password" hint="At least 8 characters.">
                  <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} className={inputClass} style={darkInput} placeholder="••••••••" />
                </Field>
              </div>
              <div className="my-6 flex items-center gap-3">
                <span className="h-px flex-1" style={{ background: c.lineDark }} />
                <span className="text-[11px] uppercase tracking-wide" style={{ ...fontMono, color: c.mist }}>or</span>
                <span className="h-px flex-1" style={{ background: c.lineDark }} />
              </div>
              <button className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold" style={{ ...fontBody, color: c.paper, border: `1.5px solid ${c.lineDark}` }}>
                <Wallet size={16} /> Continue with wallet
              </button>
            </>
          )}

          {/* Step 1: eligibility */}
          {step === 1 && (
            <>
              <h1 className="mb-1 text-[22px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
                Who's investing?
              </h1>
              <p className="mb-7 text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
                Opportunities on Retidan are limited to eligible investors. This determines
                which accreditation path applies to you.
              </p>
              <div className="space-y-3">
                {[
                  { v: "individual", t: "An individual", d: "Investing under your own name." },
                  { v: "entity", t: "A trust, LLC, or other entity", d: "Investing through a company, trust, or IRA." },
                ].map((o) => (
                  <button
                    key={o.v}
                    onClick={() => setInvestorType(o.v as any)}
                    className="w-full rounded-xl p-4 text-left transition-colors"
                    style={{
                      background: investorType === o.v ? "rgba(240,180,41,0.1)" : "#0F1E30",
                      border: `1.5px solid ${investorType === o.v ? c.gold : c.lineDark}`,
                    }}
                  >
                    <div className="text-[14.5px] font-semibold" style={{ ...fontBody, color: c.paper }}>{o.t}</div>
                    <div className="mt-0.5 text-[13px]" style={{ ...fontBody, color: c.mist }}>{o.d}</div>
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 2: accreditation method */}
          {step === 2 && (
            <>
              <h1 className="mb-1 text-[22px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
                Verify accreditation
              </h1>
              <p className="mb-7 text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
                Choose how you qualify. We'll confirm the details during review — nothing here
                is final yet.
              </p>
              <div className="mb-5 space-y-2">
                {[
                  { v: "income", t: "Income", d: "$200K+ individual / $300K+ joint income, last 2 years." },
                  { v: "networth", t: "Net worth", d: "$1M+ net worth, excluding primary residence." },
                  { v: "professional", t: "Professional credentials", d: "Series 7, 65, or 82 license in good standing." },
                ].map((o) => (
                  <button
                    key={o.v}
                    onClick={() => setMethod(o.v as AccMethod)}
                    className="w-full rounded-xl p-4 text-left transition-colors"
                    style={{
                      background: method === o.v ? "rgba(240,180,41,0.1)" : "#0F1E30",
                      border: `1.5px solid ${method === o.v ? c.gold : c.lineDark}`,
                    }}
                  >
                    <div className="text-[14.5px] font-semibold" style={{ ...fontBody, color: c.paper }}>{o.t}</div>
                    <div className="mt-0.5 text-[13px]" style={{ ...fontBody, color: c.mist }}>{o.d}</div>
                  </button>
                ))}
              </div>

              {method === "income" && (
                <div className="space-y-3">
                  <Field label="Annual income (USD)">
                    <input value={income} onChange={(e) => setIncome(e.target.value.replace(/[^0-9]/g, ""))} className={inputClass} style={darkInput} placeholder="220000" />
                  </Field>
                  <label className="flex items-center gap-2 text-[13px]" style={{ ...fontBody, color: c.mist }}>
                    <input type="checkbox" checked={jointIncome} onChange={(e) => setJointIncome(e.target.checked)} />
                    Qualifying on joint income with a spouse or partner
                  </label>
                </div>
              )}
              {method === "networth" && (
                <Field label="Net worth, excluding primary residence (USD)">
                  <input value={netWorth} onChange={(e) => setNetWorth(e.target.value.replace(/[^0-9]/g, ""))} className={inputClass} style={darkInput} placeholder="1200000" />
                </Field>
              )}
              {method === "professional" && (
                <Field label="License type & number">
                  <input value={license} onChange={(e) => setLicense(e.target.value)} className={inputClass} style={darkInput} placeholder="Series 65 — #123456" />
                </Field>
              )}
            </>
          )}

          {/* Step 3: documents */}
          {step === 3 && (
            <>
              <h1 className="mb-1 text-[22px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
                Upload supporting documents
              </h1>
              <p className="mb-7 text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
                A recent tax return, brokerage statement, CPA letter, or license lookup helps us
                verify your accreditation faster. You can also add this later from Settings.
              </p>
              <label
                className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed py-10 text-center"
                style={{ borderColor: c.lineDark, background: "#0F1E30" }}
              >
                <Upload size={22} color={c.gold} />
                <span className="text-[13.5px] font-medium" style={{ ...fontBody, color: c.paper }}>
                  {fileName || "Click to upload, or drag a file here"}
                </span>
                <span className="text-[12px]" style={{ ...fontBody, color: c.mist }}>PDF, JPG, or PNG · up to 10MB</span>
                <input type="file" className="hidden" onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")} />
              </label>
            </>
          )}

          {/* Step 4: review */}
          {step === 4 && (
            <>
              <h1 className="mb-1 text-[22px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
                Review & submit
              </h1>
              <p className="mb-6 text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
                Confirm your details before we start reviewing your accreditation.
              </p>
              <div className="space-y-3 text-[13.5px]" style={{ ...fontBody, color: c.paper }}>
                <Row k="Name" v={name || "—"} />
                <Row k="Email" v={email || "—"} />
                <Row k="Investing as" v={investorType === "entity" ? "Trust / entity" : "Individual"} />
                <Row k="Accreditation path" v={method ? { income: "Income", networth: "Net worth", professional: "Professional credentials" }[method] : "—"} />
                <Row k="Document" v={fileName || "Not uploaded yet"} />
              </div>
              <label className="mt-6 flex items-start gap-2 text-[12.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
                <input type="checkbox" className="mt-0.5" required />
                I certify that the information above is accurate and I understand Retidan
                investments carry risk, including possible loss of principal, and are not FDIC
                or SIPC insured.
              </label>
            </>
          )}

          {error && (
            <p className="mt-4 text-[13px]" style={{ ...fontBody, color: "#E88" }}>
              {error}
            </p>
          )}

          <div className="mt-8 flex items-center justify-between">
            {step > 0 ? (
              <button onClick={back} className="flex items-center gap-1.5 text-[13.5px] font-medium" style={{ ...fontBody, color: c.mist }}>
                <ArrowLeft size={15} /> Back
              </button>
            ) : (
              <span />
            )}
            <PillButton
              variant="gold"
              icon={step < STEPS.length - 1}
              onClick={handleContinue}
              className={!canContinue() || submitting ? "pointer-events-none opacity-40" : ""}
            >
              {submitting ? "Please wait..." : step === STEPS.length - 1 ? "Submit application" : "Continue"}
            </PillButton>
          </div>
        </div>

        <p className="mt-6 text-center text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
          Already have an account?{" "}
          <Link to="/login" className="font-semibold" style={{ color: c.goldSoft }}>
            Log in
          </Link>
        </p>
      </div>
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="flex items-center justify-between border-b py-2" style={{ borderColor: c.lineDark }}>
      <span style={{ opacity: 0.6 }}>{k}</span>
      <span className="font-medium">{v}</span>
    </div>
  );
}

const darkInput: React.CSSProperties = { ...inputStyle, background: "#0F1E30", color: c.paper, border: `1.5px solid ${c.lineDark}` };
