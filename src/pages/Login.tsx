import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Wallet } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { PillButton, Field, inputClass, inputStyle } from "../components/ui";
import { api, setTokens, ApiClientError } from "../lib/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const { accessToken, refreshToken } = await api.login(email, password);
      setTokens({ accessToken, refreshToken });
      navigate("/app");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Couldn't reach the server. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center px-6 py-16" style={{ background: c.ink }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700&family=Inter:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');`}</style>

      <div className="w-full max-w-sm">
        <Link to="/" className="mb-10 flex items-center justify-center gap-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold" style={{ background: c.gold, color: c.ink, ...fontDisplay }}>
            R
          </span>
          <span className="text-xl font-semibold" style={{ ...fontDisplay, color: c.paper }}>
            Retidan
          </span>
        </Link>

        <div className="rounded-2xl p-8" style={{ background: c.navy, border: `1px solid ${c.lineDark}` }}>
          <h1 className="mb-1 text-[22px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
            Welcome back
          </h1>
          <p className="mb-7 text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
            Log in to your Retidan account.
          </p>

          <form className="space-y-4" onSubmit={submit}>
            <Field label="Email">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={inputClass}
                style={{ ...inputStyle, background: "#0F1E30", color: c.paper, border: `1.5px solid ${c.lineDark}` }}
              />
            </Field>
            <Field label="Password">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={inputClass}
                style={{ ...inputStyle, background: "#0F1E30", color: c.paper, border: `1.5px solid ${c.lineDark}` }}
              />
            </Field>

            {error && (
              <p className="text-[13px]" style={{ ...fontBody, color: "#E88" }}>
                {error}
              </p>
            )}

            <div className="flex items-center justify-between text-[13px]">
              <label className="flex items-center gap-2" style={{ ...fontBody, color: c.mist }}>
                <input type="checkbox" className="rounded" />
                Remember me
              </label>
              <a href="#" style={{ ...fontBody, color: c.goldSoft }}>
                Forgot password?
              </a>
            </div>

            <PillButton variant="gold" type="submit" className="w-full justify-center">
              {loading ? "Logging in..." : "Log in"}
            </PillButton>
          </form>

          <div className="my-6 flex items-center gap-3">
            <span className="h-px flex-1" style={{ background: c.lineDark }} />
            <span className="text-[11px] uppercase tracking-wide" style={{ ...fontMono, color: c.mist }}>or</span>
            <span className="h-px flex-1" style={{ background: c.lineDark }} />
          </div>

          <button
            className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold"
            style={{ ...fontBody, color: c.paper, border: `1.5px solid ${c.lineDark}` }}
          >
            <Wallet size={16} /> Continue with wallet
          </button>
        </div>

        <p className="mt-6 text-center text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold" style={{ color: c.goldSoft }}>
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
}
