import React, { useEffect, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono, GLOBAL_FONT_IMPORT } from "../lib/theme";
import { PillButton } from "./ui";

function Logo({ light = true }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-2">
      <span
        className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold"
        style={{ background: c.gold, color: c.ink, ...fontDisplay }}
      >
        R
      </span>
      <span className="text-xl font-semibold tracking-tight" style={{ ...fontDisplay, color: light ? c.paper : c.slate }}>
        Retidan
      </span>
    </Link>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { label: "Opportunities", to: "/opportunities" },
    { label: "How it works", to: "/how-it-works" },
    { label: "Security", to: "/security" },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(6,16,28,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(10px)" : "none",
        borderBottom: scrolled ? `1px solid ${c.lineDark}` : "1px solid transparent",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10">
        <Logo />
        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <Link key={l.label} to={l.to} className="text-[14px] font-medium" style={{ ...fontBody, color: c.mist }}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <Link to="/login" className="text-[14px] font-medium" style={{ ...fontBody, color: c.paper }}>
            Log in
          </Link>
          <Link to="/signup">
            <PillButton variant="gold" icon={false} className="!px-5 !py-2.5 !text-[13px]">
              Get started
            </PillButton>
          </Link>
        </div>
        <button className="md:hidden" onClick={() => setOpen((o) => !o)} aria-label="Toggle menu">
          {open ? <X color={c.paper} /> : <Menu color={c.paper} />}
        </button>
      </div>
      {open && (
        <div className="border-t px-6 py-6 md:hidden" style={{ borderColor: c.lineDark, background: c.ink }}>
          <div className="flex flex-col gap-5">
            {links.map((l) => (
              <Link key={l.label} to={l.to} className="text-[15px]" style={{ ...fontBody, color: c.paper }}>
                {l.label}
              </Link>
            ))}
            <Link to="/login" className="text-[15px]" style={{ ...fontBody, color: c.paper }}>
              Log in
            </Link>
            <Link to="/signup">
              <PillButton variant="gold" className="w-full">
                Get started
              </PillButton>
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const cols = [
    { h: "Product", items: ["Opportunities", "How it works", "Pricing", "Retidan Wallet"] },
    { h: "Company", items: ["About", "Careers", "Press"] },
    { h: "Resources", items: ["Help center", "Security", "Investor education"] },
    { h: "Legal", items: ["Terms of service", "Privacy policy", "Risk disclosures", "Form ADV / offering docs"] },
  ];
  return (
    <footer className="pt-20 pb-10" style={{ background: c.navy }}>
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(4,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-[13.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
              Retidan gives investors access to real-estate-backed credit, funded with USDT and
              other supported payment methods, settled in USD.
            </p>
          </div>
          {cols.map((col) => (
            <div key={col.h}>
              <h4 className="mb-4 text-[12px] font-semibold uppercase tracking-wider" style={{ ...fontMono, color: c.goldSoft }}>
                {col.h}
              </h4>
              <ul className="space-y-3">
                {col.items.map((it) => {
                  const linkMap: Record<string, string> = {
                    "How it works": "/how-it-works",
                    Security: "/security",
                    Opportunities: "/opportunities",
                    Pricing: "/pricing",
                    "Retidan Wallet": "/wallet",
                    About: "/about",
                    Careers: "/careers",
                    Press: "/press",
                    "Help center": "/help",
                    "Investor education": "/investor-education",
                    "Terms of service": "/terms",
                    "Privacy policy": "/privacy",
                    "Risk disclosures": "/risk-disclosures",
                    "Form ADV / offering docs": "/form-adv",
                  };
                  const to = linkMap[it];
                  return (
                    <li key={it}>
                      {to ? (
                        <Link to={to} className="text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
                          {it}
                        </Link>
                      ) : (
                        <span className="text-[13.5px]" style={{ ...fontBody, color: c.mist }}>
                          {it}
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
        <div
          className="mt-16 flex flex-col gap-4 border-t pt-8 text-[12px] md:flex-row md:items-start md:justify-between"
          style={{ borderColor: c.lineDark, ...fontBody, color: c.mist, opacity: 0.75 }}
        >
          <p>© {new Date().getFullYear()} Retidan Financial, Inc. All rights reserved.</p>
          <p className="max-w-2xl leading-relaxed">
            Investing in real-estate-backed loans and private credit involves substantial risk,
            including possible loss of principal, and is generally limited to investors who meet
            applicable eligibility requirements. Target returns are estimates, not guarantees.
            Past performance does not indicate future results. Retidan is not a bank; USDT and
            other digital assets are not FDIC or SIPC insured. This site does not constitute an
            offer to sell or a solicitation of an offer to buy any security, which will only be
            made through applicable offering documents.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function MarketingLayout() {
  return (
    <div style={{ background: c.paper }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        html { scroll-behavior: smooth; }
        ::selection { background: ${c.gold}; color: ${c.ink}; }
      `}</style>
      <Nav />
      <main>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
