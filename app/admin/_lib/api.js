const API = (process.env.NEXT_PUBLIC_API_URL || "/api").replace(/\/+$/, "");
const TK = "admin_token", AD = "admin_user";

export const getToken = () => (typeof window === "undefined" ? null : localStorage.getItem(TK));
export const getAdmin = () => {
  try { return JSON.parse(localStorage.getItem(AD) || "null"); } catch { return null; }
};
export const setSession = (t, a) => { localStorage.setItem(TK, t); localStorage.setItem(AD, JSON.stringify(a)); };
export const clearSession = () => { localStorage.removeItem(TK); localStorage.removeItem(AD); };

export async function api(path, { method = "GET", body, params } = {}) {
  const qs = params
    ? "?" + new URLSearchParams(Object.entries(params).filter(([, v]) => v !== "" && v != null)).toString()
    : "";
  const token = getToken();
  const res = await fetch(API + path + qs, {
    method,
    headers: { "Content-Type": "application/json", ...(token ? { Authorization: `Bearer ${token}` } : {}) },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    if (res.status === 401 && path !== "/auth/login") {
      clearSession();
      window.location.href = "/admin/login";
    }
    const err = new Error(data?.message || "Request failed");
    err.details = data?.errors;
    throw err;
  }
  return data;
}

export const STATUSES = ["new", "contacted", "qualified", "closed", "spam"];
