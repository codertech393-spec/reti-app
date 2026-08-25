import React, { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutGrid,
  Landmark,
  ArrowLeftRight,
  Wallet as WalletIcon,
  Settings as SettingsIcon,
  Menu,
  X,
  Bell,
  Search,
  LogOut,
  Sun,
  Moon,
} from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../lib/theme";
import { at } from "../lib/appTheme";
import { AppThemeProvider, useAppTheme } from "../lib/ThemeContext";
import { api, clearTokens, isAuthed } from "../lib/api";

const NAV = [
  { label: "Overview", to: "/app", icon: LayoutGrid, end: true },
  { label: "Investments", to: "/app/investments", icon: Landmark },
  { label: "Distributions", to: "/app/distributions", icon: ArrowLeftRight },
  { label: "Wallet", to: "/app/wallet", icon: WalletIcon },
  { label: "Settings", to: "/app/settings", icon: SettingsIcon },
];

function SidebarLink({ item }: { item: (typeof NAV)[number] }) {
  const Icon = item.icon;
  return (
    <NavLink
      to={item.to}
      end={item.end}
      className={({ isActive }) =>
        `flex items-center gap-3 rounded-lg px-4 py-2.5 text-[14px] font-medium transition-colors ${
          isActive ? "" : "hover:opacity-100"
        }`
      }
      style={({ isActive }) => ({
        ...fontBody,
        color: isActive ? c.ink : c.mist,
        background: isActive ? c.gold : "transparent",
        opacity: isActive ? 1 : 0.85,
      })}
    >
      <Icon size={17} />
      {item.label}
    </NavLink>
  );
}

function Sidebar({ onClose, accreditationStatus }: { onClose?: () => void; accreditationStatus?: string }) {
  const navigate = useNavigate();
  const statusCopy: Record<string, string> = {
    UNSUBMITTED: "Finish your accreditation application to start investing.",
    PENDING: "Accreditation review in progress. We'll email you once it's approved.",
    REJECTED: "Your accreditation application needs another look. Check Settings for details.",
    APPROVED: "You're an approved, accredited investor.",
  };
  return (
    <div className="flex h-full flex-col justify-between px-5 py-6">
      <div>
        <div className="mb-10 flex items-center justify-between px-1">
          <Link to="/" className="flex items-center gap-2">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold"
              style={{ background: c.gold, color: c.ink, ...fontDisplay }}
            >
              R
            </span>
            <span className="text-lg font-semibold" style={{ ...fontDisplay, color: c.paper }}>
              Retidan
            </span>
          </Link>
          {onClose && (
            <button onClick={onClose} className="md:hidden">
              <X size={20} color={c.paper} />
            </button>
          )}
        </div>
        <nav className="space-y-1">
          {NAV.map((item) => (
            <SidebarLink key={item.label} item={item} />
          ))}
        </nav>
      </div>

      <div>
        <div className="mb-4 rounded-xl p-4" style={{ background: c.navy, border: `1px solid ${c.lineDark}` }}>
          <p className="text-[12.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
            {statusCopy[accreditationStatus ?? "UNSUBMITTED"]}
          </p>
        </div>
        <button
          onClick={() => {
            clearTokens();
            navigate("/login");
          }}
          className="flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-[14px] font-medium"
          style={{ ...fontBody, color: c.mist }}
        >
          <LogOut size={17} />
          Log out
        </button>
      </div>
    </div>
  );
}

function ThemeToggle() {
  const { mode, toggle } = useAppTheme();
  return (
    <button
      onClick={toggle}
      aria-label="Toggle light/dark mode"
      className="flex h-9 w-9 items-center justify-center rounded-full transition-colors"
      style={{ border: `1px solid ${at.border}` }}
    >
      {mode === "light" ? <Moon size={16} color={at.text} /> : <Sun size={16} color={at.text} />}
    </button>
  );
}

export default function DashboardLayout() {
  return (
    <AppThemeProvider>
      <DashboardShell />
    </AppThemeProvider>
  );
}

function DashboardShell() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [accreditationStatus, setAccreditationStatus] = useState<string>("UNSUBMITTED");
  const [userInitial, setUserInitial] = useState("A");
  const { mode } = useAppTheme();

  useEffect(() => {
    api.getAccreditation().then(({ accreditation }) => {
      if (accreditation) setAccreditationStatus(accreditation.status);
    }).catch(() => {});
    api.me().then(({ user }) => {
      if (user?.name) setUserInitial(user.name.charAt(0).toUpperCase());
    }).catch(() => {});
  }, []);

  if (!isAuthed()) return <Navigate to="/login" replace />;

  return (
    <div className="min-h-screen" style={{ background: at.bg }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        * { box-sizing: border-box; }
        ::selection { background: ${c.gold}; color: ${c.ink}; }
      `}</style>

      <div className="flex">
        {/* Desktop sidebar — stays dark navy in both modes, a fixed brand chrome */}
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 md:block" style={{ background: c.ink }}>
          <Sidebar accreditationStatus={accreditationStatus} />
        </aside>

        {/* Mobile sidebar */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
            <aside className="relative h-full w-72" style={{ background: c.ink }}>
              <Sidebar onClose={() => setMobileOpen(false)} accreditationStatus={accreditationStatus} />
            </aside>
          </div>
        )}

        <div className="min-w-0 flex-1">
          {/* Topbar */}
          <div
            className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b px-6 py-4"
            style={{
              background: mode === "light" ? "rgba(246,242,233,0.9)" : "rgba(6,16,28,0.9)",
              backdropFilter: "blur(8px)",
              borderColor: at.border,
            }}
          >
            <div className="flex items-center gap-4">
              <button className="md:hidden" onClick={() => setMobileOpen(true)}>
                <Menu size={22} color={at.text} />
              </button>
              <div
                className="hidden items-center gap-2 rounded-full px-4 py-2 md:flex"
                style={{ background: at.surface, border: `1px solid ${at.border}` }}
              >
                <Search size={15} color={at.text} style={{ opacity: 0.5 }} />
                <input
                  placeholder="Search investments..."
                  className="w-56 border-0 bg-transparent text-[13.5px] outline-none"
                  style={{ ...fontBody, color: at.text }}
                />
              </div>
            </div>
            <div className="flex items-center gap-3">
              <ThemeToggle />
              <button className="relative">
                <Bell size={19} color={at.text} />
                <span
                  className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full"
                  style={{ background: c.brick }}
                />
              </button>
              <div
                className="flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold"
                style={{ background: c.navy, color: c.paper, ...fontDisplay }}
              >
                {userInitial}
              </div>
            </div>
          </div>

          <div className="px-6 py-8 md:px-10">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
