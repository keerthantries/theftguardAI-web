"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { api, getToken, setSession } from "../_lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => { if (getToken()) router.replace("/admin"); }, [router]);

  async function submit(e) {
    e.preventDefault();
    setBusy(true); setError("");
    try {
      const d = await api("/auth/login", { method: "POST", body: { email, password } });
      setSession(d.token, d.admin);
      router.push("/admin");
    } catch (err) {
      setError(err.message);
    } finally { setBusy(false); }
  }

  const input = "w-full rounded-md border border-[#eae3e0] px-3 py-2 text-sm focus:outline-none focus:border-[#99000e] bg-white";
  return (
    <div className="flex min-h-screen items-center justify-center px-4 bg-[#faf8f8]">
      <form onSubmit={submit} className="w-full max-w-sm rounded-xl border border-[#eae3e0] bg-white p-7 shadow-sm space-y-4">
        <div className="flex items-center justify-center pb-2">
          <img
            src="https://res.cloudinary.com/doqbjnliq/image/upload/v1794996001/logo-black_acmx2e.png"
            alt="VSAAS Surveillance"
            className="h-6 max-w-[140px] w-auto object-contain"
          />
        </div>
        <h1 className="text-lg font-semibold text-center text-[#1c1416]">Admin Login</h1>
        {error && <p className="rounded bg-[#fdf2f2] border border-[#fbd5d5] px-3 py-2 text-xs text-[#99000e]">{error}</p>}
        <div>
          <label className="block text-xs font-medium text-[#6f6264] mb-1">Email</label>
          <input type="email" required className={input} value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="block text-xs font-medium text-[#6f6264] mb-1">Password</label>
          <input type="password" required minLength={8} className={input} value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button disabled={busy} className="w-full rounded-md bg-[#99000e] hover:bg-[#7a000b] py-2.5 text-sm font-medium text-white transition-colors disabled:opacity-50">
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
