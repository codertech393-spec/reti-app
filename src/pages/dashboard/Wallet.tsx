import React, { useEffect, useState } from "react";
import { Wallet as WalletIcon, Landmark, Copy, ArrowDownToLine, ArrowUpFromLine, Plus, X, Clock } from "lucide-react";
import { c, fontBody, fontDisplay, fontMono, USDT_DEPOSIT_ADDRESS, USDT_NETWORK } from "../../lib/theme";
import { at } from "../../lib/appTheme";
import { Card, PillButton, Badge } from "../../components/ui";
import { api, ApiClientError } from "../../lib/api";
function timeAgo(dateStr: string) {
  const days = Math.floor((Date.now() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24));
  if (days < 1) return "Today";
  if (days < 30) return `${days}d ago`;
  return new Date(dateStr).toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
}

export default function WalletPage() {
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [balance, setBalance] = useState(0);
  const [walletTxs, setWalletTxs] = useState<any[]>([]);
  const [bankAccounts, setBankAccounts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [connecting, setConnecting] = useState(false);
  const [addingBank, setAddingBank] = useState(false);
  const [txModal, setTxModal] = useState<"deposit" | "withdraw" | null>(null);
  const [error, setError] = useState("");

  function load() {
    setLoading(true);
    api
      .getWallet()
      .then((data) => {
        setWalletAddress(data.walletAddress);
        setBalance(data.balance);
        setWalletTxs(data.walletTxs);
        setBankAccounts(data.bankAccounts);
      })
      .catch(() => setError("Couldn't load your wallet."))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function connectWallet() {
    setConnecting(true);
    setError("");
    try {
      // In a real integration this comes from a wallet provider (MetaMask,
      // WalletConnect, etc). Here we simulate the address it would return.
      const simulated = "0x" + Array.from({ length: 40 }, () => "0123456789abcdef"[Math.floor(Math.random() * 16)]).join("");
      const { walletAddress } = await api.connectWallet(simulated);
      setWalletAddress(walletAddress);
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Couldn't connect wallet.");
    } finally {
      setConnecting(false);
    }
  }

  async function removeBankAccount(id: string) {
    await api.removeBankAccount(id);
    load();
  }

  return (
    <div>
      <h1 className="text-[28px] font-semibold" style={{ ...fontDisplay, color: at.text }}>
        Wallet
      </h1>
      <p className="mt-1 text-[14.5px]" style={{ ...fontBody, color: at.text, opacity: 0.7 }}>
        Deposit USDT once, then invest instantly from your balance — or fund a single
        investment directly from a linked bank account.
      </p>

      {error && <p className="mt-4 text-[13.5px]" style={{ ...fontBody, color: c.brick }}>{error}</p>}

      {/* Balance — the whole point of the hybrid model: confirm a deposit once, */}
      {/* then every USDT-funded investment after that is instant. */}
      <Card className="mt-6" style={{ background: c.ink, border: `1px solid ${c.lineDark}` }}>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="text-[12px] uppercase tracking-wide" style={{ ...fontMono, color: c.goldSoft }}>Available balance</div>
            <div className="mt-1 text-[34px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
              ${balance.toLocaleString()}
            </div>
            <div className="text-[12.5px]" style={{ ...fontBody, color: c.mist }}>USDT, ready to invest instantly</div>
          </div>
          <div className="flex gap-3">
            <PillButton variant="gold" icon={false} className="!py-3 !text-[13px]" onClick={() => setTxModal("deposit")}>
              <ArrowDownToLine size={14} /> Deposit
            </PillButton>
            <PillButton variant="outline" icon={false} className="!py-3 !text-[13px]" onClick={() => setTxModal("withdraw")}>
              <ArrowUpFromLine size={14} /> Withdraw
            </PillButton>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1fr]">
        {/* USDT wallet address */}
        <Card style={{ background: c.ink, border: `1px solid ${c.lineDark}` }}>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <WalletIcon size={17} color={c.gold} />
              <span className="text-[14px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>USDT deposit address</span>
            </div>
            {walletAddress ? <Badge tone="green">Connected</Badge> : <Badge tone="steel">Not connected</Badge>}
          </div>

          {walletAddress ? (
            <div className="flex items-center gap-2 rounded-lg px-3 py-2" style={{ background: "#0F1E30" }}>
              <span className="flex-1 truncate text-[12.5px]" style={{ ...fontMono, color: c.mist }}>
                {walletAddress.slice(0, 6)}...{walletAddress.slice(-4)}
              </span>
              <Copy
                size={14}
                color={c.mist}
                className="cursor-pointer"
                onClick={() => navigator.clipboard?.writeText(walletAddress)}
              />
            </div>
          ) : (
            <button
              onClick={connectWallet}
              disabled={connecting}
              className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[14px] font-semibold disabled:opacity-50"
              style={{ ...fontBody, background: c.gold, color: c.ink }}
            >
              <WalletIcon size={16} /> {connecting ? "Connecting..." : "Connect wallet"}
            </button>
          )}
        </Card>

        {/* Bank accounts */}
        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Landmark size={17} color={c.goldDeep} />
              <span className="text-[14px] font-semibold" style={{ ...fontDisplay, color: at.text }}>Bank accounts</span>
            </div>
          </div>

          <div className="space-y-3">
            {bankAccounts.map((b) => (
              <div key={b.id} className="flex items-center justify-between rounded-lg px-3 py-3" style={{ background: at.surfaceAlt }}>
                <div>
                  <div className="text-[13.5px] font-medium" style={{ ...fontBody, color: at.text }}>{b.bankName}</div>
                  <div className="text-[12px]" style={{ ...fontMono, color: at.text, opacity: 0.6 }}>
                    Routing {b.routingNumber} · Account ••••{b.accountLast4}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge tone={b.status === "VERIFIED" ? "green" : "amber"}>{b.status.toLowerCase()}</Badge>
                  <button onClick={() => removeBankAccount(b.id)}><X size={14} color={at.text} style={{ opacity: 0.5 }} /></button>
                </div>
              </div>
            ))}
            {bankAccounts.length === 0 && (
              <p className="text-[13px]" style={{ ...fontBody, color: at.text, opacity: 0.55 }}>No bank accounts linked yet.</p>
            )}
          </div>

          {addingBank ? (
            <AddBankForm
              onDone={() => {
                setAddingBank(false);
                load();
              }}
              onCancel={() => setAddingBank(false)}
            />
          ) : (
            <button
              onClick={() => setAddingBank(true)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3 text-[13.5px] font-medium"
              style={{ ...fontBody, color: at.text, border: `1.5px solid ${at.border}` }}
            >
              <Plus size={15} /> Link another account
            </button>
          )}
        </Card>
      </div>

      <Card className="mt-6 !p-0 overflow-hidden">
        <div className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr] gap-3 px-6 py-3 text-[11px] uppercase tracking-wide" style={{ ...fontMono, color: at.text, opacity: 0.5, background: at.surfaceAlt }}>
          <span>Type</span>
          <span>Detail</span>
          <span>USD value</span>
          <span>Date</span>
          <span>Status</span>
        </div>

        {loading && <p className="px-6 py-8 text-[13.5px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>Loading...</p>}

        {!loading &&
          walletTxs.map((a) => (
            <div key={a.id} className="grid grid-cols-[1fr_2fr_1fr_1fr_1fr] items-center gap-3 px-6 py-4" style={{ borderTop: `1px solid ${at.border}` }}>
              <span className="text-[13.5px] font-medium" style={{ ...fontBody, color: at.text }}>
                {a.type === "DEPOSIT" ? "Deposit" : a.type === "WITHDRAWAL" ? "Withdrawal" : "Invested"}
              </span>
              <span className="text-[13.5px]" style={{ ...fontMono, color: at.text }}>
                {a.usdtAmount ? `${a.usdtAmount} USDT` : "—"}
              </span>
              <span className="text-[13.5px] font-semibold" style={{ ...fontMono, color: a.type === "INVESTMENT" ? c.brick : c.green }}>
                {a.type === "INVESTMENT" ? "-" : "+"}${a.usdAmount.toLocaleString()}
              </span>
              <span className="text-[13px]" style={{ ...fontBody, color: at.text, opacity: 0.6 }}>{timeAgo(a.createdAt)}</span>
              <Badge tone={a.status === "COMPLETE" ? "green" : a.status === "FAILED" ? "brick" : "amber"}>{a.status.toLowerCase()}</Badge>
            </div>
          ))}

        {!loading && walletTxs.length === 0 && (
          <p className="px-6 py-10 text-center text-[14px]" style={{ ...fontBody, color: at.text, opacity: 0.5 }}>
            No wallet activity yet.
          </p>
        )}
      </Card>

      {txModal && (
        <DepositWithdrawModal
          mode={txModal}
          onCancel={() => setTxModal(null)}
          onDone={() => {
            setTxModal(null);
            load();
          }}
        />
      )}
    </div>
  );
}

function useCountdown(active: boolean, minutes: number) {
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);

  useEffect(() => {
    if (!active) return;
    setSecondsLeft(minutes * 60);
    const interval = setInterval(() => {
      setSecondsLeft((s) => Math.max(0, s - 1));
    }, 1000);
    return () => clearInterval(interval);
  }, [active, minutes]);

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");
  return { secondsLeft, label: `${mm}:${ss}`, expired: secondsLeft === 0 };
}

function DepositWithdrawModal({
  mode,
  onCancel,
  onDone,
}: {
  mode: "deposit" | "withdraw";
  onCancel: () => void;
  onDone: () => void;
}) {
  const [amount, setAmount] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const { label: timeLeft, expired } = useCountdown(mode === "deposit" && !submitted, 30);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      // USDT is 1:1 with USD, so the same amount covers both fields.
      const payload = { usdAmount: Number(amount), usdtAmount: Number(amount) };
      if (mode === "deposit") {
        await api.deposit(payload);
        setSubmitted(true);
        return;
      }
      await api.withdraw(payload);
      onDone();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Something went wrong.");
    } finally {
      setSaving(false);
    }
  }

  function copyAddress() {
    navigator.clipboard?.writeText(USDT_DEPOSIT_ADDRESS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  if (submitted) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6">
        <div className="w-full max-w-sm rounded-2xl p-6 text-center" style={{ background: c.ink, border: `1px solid ${c.lineDark}` }}>
          <h2 className="mb-2 text-[16px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>Deposit submitted</h2>
          <p className="mb-6 text-[13px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
            It's awaiting confirmation and will land in your available balance once verified —
            usually within one business day. You'll see it here as "pending" until then.
          </p>
          <button
            onClick={onDone}
            className="w-full rounded-full py-3 text-[13.5px] font-semibold"
            style={{ ...fontBody, background: c.gold, color: c.ink }}
          >
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6">
      <div className="w-full max-w-sm rounded-2xl p-6" style={{ background: c.ink, border: `1px solid ${c.lineDark}` }}>
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-[16px] font-semibold" style={{ ...fontDisplay, color: c.paper }}>
            {mode === "deposit" ? "Deposit USDT" : "Withdraw"}
          </h2>
          <button onClick={onCancel}><X size={18} color={c.paper} /></button>
        </div>

        <p className="mb-5 text-[12.5px] leading-relaxed" style={{ ...fontBody, color: c.mist }}>
          {mode === "deposit"
            ? "This records the transfer as pending. Once it's confirmed (verified against the actual on-chain transaction), it's added to your available balance and ready to invest instantly."
            : "Withdrawals here are simulated for this build \u2014 no real transfer is sent, but your balance updates immediately."}
        </p>

        <form className="space-y-4" onSubmit={submit}>
          <div>
            <label className="mb-1.5 block text-[12.5px] font-medium" style={{ ...fontBody, color: c.mist }}>
              Amount (USD / USDT)
            </label>
            <input
              required
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder="0.00"
              className="h-11 w-full rounded-lg px-3.5 text-[14px] outline-none"
              style={{ ...fontMono, background: "#0F1E30", color: c.paper, border: `1.5px solid ${c.lineDark}` }}
            />
          </div>

          {mode === "deposit" && (
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-[12.5px] font-medium" style={{ ...fontBody, color: c.mist }}>
                  Send to this address
                </label>
                <span className="text-[11px]" style={{ ...fontMono, color: c.goldSoft }}>{USDT_NETWORK}</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg px-3 py-2.5" style={{ background: "#0F1E30", border: `1.5px solid ${c.lineDark}` }}>
                <span className="flex-1 truncate text-[12.5px]" style={{ ...fontMono, color: c.paper }}>
                  {USDT_DEPOSIT_ADDRESS}
                </span>
                <button type="button" onClick={copyAddress} className="shrink-0">
                  <Copy size={14} color={copied ? c.gold : c.mist} />
                </button>
              </div>
              {copied && <p className="mt-1 text-[11px]" style={{ ...fontBody, color: c.gold }}>Copied.</p>}

              <div
                className="mt-3 flex items-center justify-between rounded-lg px-3 py-2.5"
                style={{ background: expired ? "rgba(162,73,58,0.15)" : "rgba(240,180,41,0.1)" }}
              >
                <div className="flex items-center gap-2">
                  <Clock size={14} color={expired ? "#E88" : c.goldSoft} />
                  <span className="text-[12px]" style={{ ...fontBody, color: expired ? "#E88" : c.goldSoft }}>
                    {expired ? "Window expired \u2014 reopen to get a fresh address and time" : "Complete payment within"}
                  </span>
                </div>
                {!expired && (
                  <span className="text-[13px] font-semibold" style={{ ...fontMono, color: c.goldSoft }}>{timeLeft}</span>
                )}
              </div>
            </div>
          )}

          {error && <p className="text-[13px]" style={{ ...fontBody, color: "#E88" }}>{error}</p>}
          <div className="mt-2 flex justify-end gap-3">
            <button type="button" onClick={onCancel} className="rounded-full px-5 py-2.5 text-[13.5px] font-medium" style={{ ...fontBody, color: c.paper, border: `1.5px solid ${c.lineDark}` }}>
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving || (mode === "deposit" && expired)}
              className="rounded-full px-5 py-2.5 text-[13.5px] font-semibold disabled:opacity-50"
              style={{ ...fontBody, background: c.gold, color: c.ink }}
            >
              {saving ? "Submitting..." : mode === "deposit" ? "I've sent the payment" : "Confirm withdrawal"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function AddBankForm({ onDone, onCancel }: { onDone: () => void; onCancel: () => void }) {
  const [bankName, setBankName] = useState("");
  const [routingNumber, setRoutingNumber] = useState("");
  const [accountNumber, setAccountNumber] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    try {
      await api.addBankAccount({ bankName, routingNumber, accountNumber });
      onDone();
    } catch (err) {
      setError(err instanceof ApiClientError ? err.message : "Couldn't link that account.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-4 space-y-3 rounded-lg p-4" style={{ background: at.surfaceAlt }}>
      <input
        required
        placeholder="Bank name"
        value={bankName}
        onChange={(e) => setBankName(e.target.value)}
        className="h-10 w-full rounded-lg border px-3 text-[13.5px] outline-none"
        style={{ ...fontBody, borderColor: at.border, background: at.surface, color: at.text }}
      />
      <input
        required
        placeholder="Routing number (9 digits)"
        maxLength={9}
        value={routingNumber}
        onChange={(e) => setRoutingNumber(e.target.value.replace(/[^0-9]/g, ""))}
        className="h-10 w-full rounded-lg border px-3 text-[13.5px] outline-none"
        style={{ ...fontMono, borderColor: at.border, background: at.surface, color: at.text }}
      />
      <input
        required
        placeholder="Account number"
        maxLength={17}
        value={accountNumber}
        onChange={(e) => setAccountNumber(e.target.value.replace(/[^0-9]/g, ""))}
        className="h-10 w-full rounded-lg border px-3 text-[13.5px] outline-none"
        style={{ ...fontMono, borderColor: at.border, background: at.surface, color: at.text }}
      />
      {error && <p className="text-[12.5px]" style={{ ...fontBody, color: c.brick }}>{error}</p>}
      <p className="text-[11px] leading-relaxed" style={{ ...fontBody, color: at.text, opacity: 0.55 }}>
        Only the last 4 digits of your account number are stored — the rest is used to verify
        the account and discarded.
      </p>
      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className="flex-1 rounded-lg py-2 text-[13px] font-medium" style={{ ...fontBody, color: at.text, border: `1px solid ${at.border}` }}>
          Cancel
        </button>
        <button type="submit" disabled={saving} className="flex-1 rounded-lg py-2 text-[13px] font-semibold disabled:opacity-50" style={{ ...fontBody, background: c.goldDeep, color: "#fff" }}>
          {saving ? "Saving..." : "Link account"}
        </button>
      </div>
    </form>
  );
}
