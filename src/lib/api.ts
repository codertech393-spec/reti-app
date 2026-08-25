// Thin fetch wrapper for the Retidan investor app. See retidan-admin/src/lib/api.ts
// for the same pattern on the admin side — the two are intentionally symmetric.

export const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";
const TOKEN_KEY = "retidan_investor_tokens";

interface Tokens {
  accessToken: string;
  refreshToken: string;
}

export function getTokens(): Tokens | null {
  const raw = localStorage.getItem(TOKEN_KEY);
  return raw ? JSON.parse(raw) : null;
}
export function setTokens(tokens: Tokens) {
  localStorage.setItem(TOKEN_KEY, JSON.stringify(tokens));
}
export function clearTokens() {
  localStorage.removeItem(TOKEN_KEY);
}
export function isAuthed() {
  return getTokens() !== null;
}

async function refreshAccessToken(): Promise<string | null> {
  const tokens = getTokens();
  if (!tokens) return null;
  const res = await fetch(`${BASE_URL}/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ refreshToken: tokens.refreshToken }),
  });
  if (!res.ok) {
    clearTokens();
    return null;
  }
  const data = await res.json();
  setTokens({ accessToken: data.accessToken, refreshToken: data.refreshToken });
  return data.accessToken as string;
}

interface RequestOptions {
  method?: "GET" | "POST" | "PATCH" | "DELETE" | "PUT";
  body?: unknown;
  auth?: boolean; // default true
}

export class ApiClientError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function apiFetch<T = unknown>(path: string, opts: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, auth = true } = opts;

  const doFetch = async (): Promise<Response> => {
    const headers: Record<string, string> = { "Content-Type": "application/json" };
    if (auth) {
      const tokens = getTokens();
      if (tokens) headers.Authorization = `Bearer ${tokens.accessToken}`;
    }
    return fetch(`${BASE_URL}${path}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  };

  let res = await doFetch();

  if (res.status === 401 && auth) {
    const newAccess = await refreshAccessToken();
    if (newAccess) res = await doFetch();
  }

  if (!res.ok) {
    let message = res.statusText;
    try {
      const data = await res.json();
      message = data.error || message;
    } catch {
      /* ignore parse failure */
    }
    throw new ApiClientError(res.status, message);
  }

  if (res.status === 204) return undefined as T;
  return res.json();
}

/* ------------------------------- Typed investor calls ------------------------------- */

export const api = {
  // Auth
  signup: (payload: { name: string; email: string; password: string; investorType?: "INDIVIDUAL" | "ENTITY" }) =>
    apiFetch<{ user: any; accessToken: string; refreshToken: string }>("/auth/signup", {
      method: "POST",
      body: payload,
      auth: false,
    }),
  login: (email: string, password: string) =>
    apiFetch<{ user: any; accessToken: string; refreshToken: string }>("/auth/login", {
      method: "POST",
      body: { email, password },
      auth: false,
    }),
  me: () => apiFetch<{ user: any }>("/auth/me"),

  // Public marketplace (no auth required)
  listOpportunities: (status?: string) =>
    apiFetch<{ opportunities: any[] }>(`/public/opportunities${status ? `?status=${status}` : ""}`, { auth: false }),
  getOpportunity: (slug: string) =>
    apiFetch<{ opportunity: any }>(`/public/opportunities/${slug}`, { auth: false }),

  // Accreditation
  getAccreditation: () => apiFetch<{ accreditation: any }>("/investor/accreditation"),
  submitAccreditation: (payload: {
    method: "INCOME" | "NET_WORTH" | "PROFESSIONAL";
    incomeAmount?: number;
    jointIncome?: boolean;
    netWorthAmount?: number;
    licenseInfo?: string;
    investorType?: "INDIVIDUAL" | "ENTITY";
  }) => apiFetch<{ accreditation: any }>("/investor/accreditation", { method: "POST", body: payload }),

  // Investments
  listInvestments: () => apiFetch<{ investments: any[] }>("/investor/investments"),
  createInvestment: (payload: {
    opportunityId: string;
    amount: number;
    method: "USDT" | "BANK";
    plan?: { frequency: "WEEKLY" | "MONTHLY"; length: number };
  }) =>
    apiFetch<{ investment: any }>("/investor/investments", { method: "POST", body: payload }),
  payInstallment: (investmentId: string) =>
    apiFetch<{ investment: any; amountPaid: number }>(`/investor/investments/${investmentId}/pay-installment`, {
      method: "POST",
    }),

  // Distributions
  listDistributions: () => apiFetch<{ distributions: any[] }>("/investor/distributions"),

  // Wallet
  getWallet: () => apiFetch<{ walletAddress: string | null; walletTxs: any[]; bankAccounts: any[]; balance: number }>(
    "/investor/wallet"
  ),
  connectWallet: (address: string) => apiFetch<{ walletAddress: string }>("/investor/wallet/connect", { method: "POST", body: { address } }),
  deposit: (payload: { usdAmount: number; usdtAmount?: number }) =>
    apiFetch<{ walletTx: any }>("/investor/wallet/deposit", { method: "POST", body: payload }),
  withdraw: (payload: { usdAmount: number; usdtAmount?: number }) =>
    apiFetch<{ walletTx: any }>("/investor/wallet/withdraw", { method: "POST", body: payload }),
  addBankAccount: (payload: { bankName: string; routingNumber: string; accountNumber: string }) =>
    apiFetch<{ bankAccount: any }>("/investor/wallet/bank-accounts", { method: "POST", body: payload }),
  removeBankAccount: (id: string) => apiFetch<void>(`/investor/wallet/bank-accounts/${id}`, { method: "DELETE" }),

  // Settings
  updateProfile: (payload: { name?: string; phone?: string; country?: string; notificationPrefs?: Record<string, boolean> }) =>
    apiFetch<{ user: any }>("/investor/settings/profile", { method: "PATCH", body: payload }),
  changePassword: (payload: { currentPassword: string; newPassword: string }) =>
    apiFetch<void>("/investor/settings/password", { method: "POST", body: payload }),

  // Documents
  listDocuments: () => apiFetch<{ documents: any[] }>("/investor/documents"),
  uploadDocument: async (form: FormData) => {
    const tokens = getTokens();
    const headers: Record<string, string> = {};
    if (tokens) headers.Authorization = `Bearer ${tokens.accessToken}`;
    const res = await fetch(`${BASE_URL}/investor/documents`, { method: "POST", headers, body: form });
    if (!res.ok) {
      let message = res.statusText;
      try {
        message = (await res.json()).error || message;
      } catch {
        /* ignore */
      }
      throw new ApiClientError(res.status, message);
    }
    return res.json();
  },
};
