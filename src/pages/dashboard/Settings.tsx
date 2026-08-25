import React, { useEffect, useState } from "react";
import { User, ShieldCheck, CreditCard, Bell, FileText, Upload, Trash2 } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono } from "../../lib/theme";
import { at } from "../../lib/appTheme";
import { Card, Field, PillButton, inputClass, inputStyle, Badge } from "../../components/ui";
import { api, ApiClientError } from "../../lib/api";

const TABS = [
  { key: "profile", label: "Profile", icon: User },
  { key: "security", label: "Security", icon: ShieldCheck },
  { key: "funding", label: "Funding & payment", icon: CreditCard },
  { key: "notifications", label: "Notifications", icon: Bell },
  { key: "documents", label: "Tax documents", icon: FileText },
] as const;

type TabKey = (typeof TABS)[number]["key"];

function Toggle({ checked, onChange }: { checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="relative h-6 w-11 rounded-full transition-colors"
      style={{ background: checked ? c.gold : at.border }}
    >
      <span
        className="absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all"
        style={{ left: checked ? "22px" : "2px" }}
      />
    </button>
  );
}

function ProfileTab({ user, accreditation }: { user: any; accreditation: any }) {
  const [name, setName] = useState(user?.name ?? "");
  const [phone, setPhone] = useState(user?.phone ?? "");
  const [country, setCountry] = useState(user?.country ?? "United States");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");

  async function save() {
    setSaving(true);
    setError("");
    setSaved(false);
    try {
      await api.updateProfile({ name, phone, country });
      setSaved(true);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Couldn't save changes.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <h2 className="mb-6 text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Personal information</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name"><input value={name} onChange={(e) => setName(e.target.value)} className={inputClass} style={inputStyle} /></Field>
        <Field label="Email"><input value={user?.email ?? ""} disabled className={inputClass} style={{ ...inputStyle, opacity: 0.6 }} /></Field>
        <Field label="Phone"><input value={phone} onChange={(e) => setPhone(e.target.value)} className={inputClass} style={inputStyle} /></Field>
        <Field label="Country"><input value={country} onChange={(e) => setCountry(e.target.value)} className={inputClass} style={inputStyle} /></Field>
      </div>
      <h3 className="mb-4 mt-8 text-[14px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Investing as</h3>
      <div className="flex items-center justify-between rounded-lg px-4 py-3" style={{ background: at.surfaceAlt }}>
        <div>
          <div className="text-[13.5px] font-medium" style={{ ...fontBody, color: at.text }}>
            {user?.investorType === "ENTITY" ? "Trust / entity" : "Individual"}
          </div>
          <div className="text-[12px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>
            {accreditation ? `Accredited via ${accreditation.method?.toLowerCase().replace("_", " ")}` : "Not submitted yet"}
          </div>
        </div>
        <Badge tone={accreditation?.status === "APPROVED" ? "green" : accreditation?.status === "REJECTED" ? "brick" : "amber"}>
          {accreditation?.status ?? "Unsubmitted"}
        </Badge>
      </div>
      {error && <p className="mt-4 text-[13px]" style={{ ...fontBody, color: c.brick }}>{error}</p>}
      {saved && <p className="mt-4 text-[13px]" style={{ ...fontBody, color: c.green }}>Saved.</p>}
      <PillButton variant="gold" icon={false} className="mt-6" onClick={save}>
        {saving ? "Saving..." : "Save changes"}
      </PillButton>
    </Card>
  );
}

function SecurityTab() {
  const [twoFA, setTwoFA] = useState(true);
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  async function updatePassword() {
    setError("");
    setMessage("");
    if (newPassword !== confirmPassword) {
      setError("New passwords don't match.");
      return;
    }
    setSaving(true);
    try {
      await api.changePassword({ currentPassword, newPassword });
      setMessage("Password updated.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Couldn't update password.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="mb-6 text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Password</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Current password"><input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} className={inputClass} style={inputStyle} /></Field>
          <div />
          <Field label="New password"><input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} className={inputClass} style={inputStyle} /></Field>
          <Field label="Confirm new password"><input type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className={inputClass} style={inputStyle} /></Field>
        </div>
        {error && <p className="mt-4 text-[13px]" style={{ ...fontBody, color: c.brick }}>{error}</p>}
        {message && <p className="mt-4 text-[13px]" style={{ ...fontBody, color: c.green }}>{message}</p>}
        <PillButton variant="gold" icon={false} className="mt-6" onClick={updatePassword}>
          {saving ? "Updating..." : "Update password"}
        </PillButton>
      </Card>
      <Card>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Two-factor authentication</h2>
            <p className="mt-1 text-[13px]" style={{ ...fontBody, color: at.text, opacity: 0.65 }}>
              Require a verification code in addition to your password.
            </p>
          </div>
          <Toggle checked={twoFA} onChange={setTwoFA} />
        </div>
      </Card>
      <Card>
        <h2 className="mb-4 text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Active sessions</h2>
        <div className="space-y-3">
          {[
            { d: "This device", t: "Current session" },
          ].map((s) => (
            <div key={s.d} className="flex items-center justify-between rounded-lg px-4 py-3" style={{ background: at.surfaceAlt }}>
              <div>
                <div className="text-[13.5px] font-medium" style={{ ...fontBody, color: at.text }}>{s.d}</div>
                <div className="text-[12px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>{s.t}</div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

function FundingTab({ wallet }: { wallet: { walletAddress: string | null; bankAccounts: any[] } | null }) {
  return (
    <div className="space-y-6">
      <Card>
        <h2 className="mb-4 text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Linked wallet</h2>
        {wallet?.walletAddress ? (
          <div className="flex items-center justify-between rounded-lg px-4 py-3" style={{ background: at.surfaceAlt }}>
            <span className="text-[13.5px]" style={{ ...fontMono, color: at.text }}>
              {wallet.walletAddress.slice(0, 6)}...{wallet.walletAddress.slice(-4)}
            </span>
            <Badge tone="green">Connected</Badge>
          </div>
        ) : (
          <p className="text-[13.5px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>
            No wallet connected. Manage this from the Wallet page.
          </p>
        )}
      </Card>
      <Card>
        <h2 className="mb-4 text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Bank accounts</h2>
        {wallet?.bankAccounts?.length ? (
          wallet.bankAccounts.map((b) => (
            <div key={b.id} className="mb-2 flex items-center justify-between rounded-lg px-4 py-3" style={{ background: at.surfaceAlt }}>
              <div className="text-[13.5px] font-medium" style={{ ...fontBody, color: at.text }}>{b.bankName} ••••{b.accountLast4}</div>
              <Badge tone={b.status === "VERIFIED" ? "green" : "amber"}>{b.status.toLowerCase()}</Badge>
            </div>
          ))
        ) : (
          <p className="text-[13.5px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>No accounts linked yet.</p>
        )}
      </Card>
      <Card>
        <h2 className="mb-1 text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Distribution preference</h2>
        <p className="mb-4 text-[13px]" style={{ ...fontBody, color: at.text, opacity: 0.65 }}>Where new distributions are sent by default.</p>
        <select className={inputClass} style={inputStyle}>
          {wallet?.bankAccounts?.map((b) => (
            <option key={b.id}>{b.bankName} ••••{b.accountLast4}</option>
          ))}
          {wallet?.walletAddress && <option>USDT wallet — {wallet.walletAddress.slice(0, 6)}...{wallet.walletAddress.slice(-4)}</option>}
        </select>
      </Card>
    </div>
  );
}

interface NotificationPrefs {
  newOpportunities: boolean;
  distributions: boolean;
  accountAlerts: boolean;
  marketing: boolean;
}

function NotificationsTab({ user }: { user: any }) {
  const [prefs, setPrefs] = useState<NotificationPrefs>({
    newOpportunities: true,
    distributions: true,
    accountAlerts: true,
    marketing: false,
    ...(user?.notificationPrefs ?? {}),
  });
  const [saving, setSaving] = useState(false);

  async function update(key: keyof NotificationPrefs, value: boolean) {
    const next = { ...prefs, [key]: value };
    setPrefs(next);
    setSaving(true);
    try {
      await api.updateProfile({ notificationPrefs: next });
    } finally {
      setSaving(false);
    }
  }

  const rows: { key: keyof NotificationPrefs; t: string; d: string }[] = [
    { key: "newOpportunities", t: "New opportunities", d: "Get notified when a new deal opens for funding." },
    { key: "distributions", t: "Distributions", d: "Get notified when a distribution is sent to you." },
    { key: "accountAlerts", t: "Account alerts", d: "Security and accreditation status updates." },
    { key: "marketing", t: "Product updates & marketing", d: "News from the Retidan team." },
  ];
  return (
    <Card>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Email notifications</h2>
        {saving && <span className="text-[12px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>Saving...</span>}
      </div>
      <div className="space-y-5">
        {rows.map((r) => (
          <div key={r.key} className="flex items-center justify-between">
            <div>
              <div className="text-[14px] font-medium" style={{ ...fontBody, color: at.text }}>{r.t}</div>
              <div className="text-[12.5px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>{r.d}</div>
            </div>
            <Toggle checked={prefs[r.key]} onChange={(v) => update(r.key, v)} />
          </div>
        ))}
      </div>
    </Card>
  );
}

function DocumentsTab() {
  const [documents, setDocuments] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);

  function load() {
    api
      .listDocuments()
      .then(({ documents }) => setDocuments(documents))
      .catch(() => {});
  }

  useEffect(load, []);

  return (
    <div className="space-y-6">
      <Card>
        <h2 className="mb-4 text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Tax documents</h2>
        {documents.length === 0 ? (
          <p className="text-[13.5px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>
            No tax documents yet. These are generated at year end once you have distributions.
          </p>
        ) : (
          <div className="space-y-1">
            {documents.map((d) => (
              <div key={d.id} className="flex items-center justify-between rounded-lg px-3 py-3" style={{ borderBottom: `1px solid ${at.border}` }}>
                <div className="flex items-center gap-3">
                  <FileText size={16} color={c.goldDeep} />
                  <span className="text-[13.5px]" style={{ ...fontBody, color: at.text }}>{d.filename}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
      <Card>
        <h2 className="mb-1 text-[16px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Accreditation documents</h2>
        <p className="mb-4 text-[13px]" style={{ ...fontBody, color: at.text, opacity: 0.65 }}>
          Update the documents supporting your accreditation status.
        </p>
        <label
          className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed py-8 text-center"
          style={{ borderColor: at.border, background: at.surfaceAlt }}
        >
          <Upload size={20} color={c.goldDeep} />
          <span className="text-[13.5px] font-medium" style={{ ...fontBody, color: at.text }}>
            {uploading ? "Uploading..." : "Click to upload, or drag a file here"}
          </span>
          <input
            type="file"
            className="hidden"
            onChange={async (e) => {
              const file = e.target.files?.[0];
              if (!file) return;
              setUploading(true);
              const form = new FormData();
              form.append("file", file);
              form.append("type", "ACCREDITATION");
              try {
                await api.uploadDocument(form);
                load();
              } finally {
                setUploading(false);
              }
            }}
          />
        </label>
      </Card>
      <Card style={{ border: `1px solid rgba(162,73,58,0.3)` }}>
        <div className="flex items-center gap-2">
          <Trash2 size={16} color={c.brick} />
          <h2 className="text-[15px] font-semibold" style={{ ...fontDisplay, color: c.brick }}>Close account</h2>
        </div>
        <p className="mt-2 text-[13px]" style={{ ...fontBody, color: at.text, opacity: 0.7 }}>
          Closing your account is permanent once all investments have matured and funds are withdrawn.
        </p>
      </Card>
    </div>
  );
}

export default function Settings() {
  const [tab, setTab] = useState<TabKey>("profile");
  const [user, setUser] = useState<any>(null);
  const [accreditation, setAccreditation] = useState<any>(null);
  const [wallet, setWallet] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.me().catch(() => null),
      api.getAccreditation().catch(() => ({ accreditation: null })),
      api.getWallet().catch(() => null),
    ]).then(([me, acc, w]) => {
      setUser(me?.user ?? null);
      setAccreditation(acc?.accreditation ?? null);
      setWallet(w);
      setLoading(false);
    });
  }, []);

  return (
    <div>
      <h1 className="text-[28px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Settings</h1>
      <p className="mt-1 text-[14.5px]" style={{ ...fontBody, color: at.text, opacity: 0.7 }}>
        Manage your account, security, and preferences.
      </p>

      {loading ? (
        <p className="mt-8 text-[14px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>Loading...</p>
      ) : (
        <div className="mt-8 grid gap-8 md:grid-cols-[220px_1fr]">
          <nav className="space-y-1">
            {TABS.map((t) => {
              const Icon = t.icon;
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-[13.5px] font-medium transition-colors"
                  style={{
                    ...fontBody,
                    background: active ? at.surface : "transparent",
                    color: at.text,
                    opacity: active ? 1 : 0.6,
                    border: active ? `1px solid ${at.border}` : "1px solid transparent",
                  }}
                >
                  <Icon size={16} color={active ? c.goldDeep : at.text} />
                  {t.label}
                </button>
              );
            })}
          </nav>

          <div>
            {tab === "profile" && <ProfileTab user={user} accreditation={accreditation} />}
            {tab === "security" && <SecurityTab />}
            {tab === "funding" && <FundingTab wallet={wallet} />}
            {tab === "notifications" && <NotificationsTab user={user} />}
            {tab === "documents" && <DocumentsTab />}
          </div>
        </div>
      )}
    </div>
  );
}
