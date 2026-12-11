"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Mail, Lock, Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";
import { api, getToken, setSession } from "../_lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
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

  return (
    <div className="adm-login">
      <form onSubmit={submit} className="adm-login-acard">
        <Image
          className="adm-login-logo"
          src="/darsha-logo.png"
          alt="DarshaAI admin login logo"
          width={150}
          height={35}
          priority
        />
        <div style={{ textAlign: "center" }}>
          <h1 style={{ margin: 0, fontSize: 16, fontWeight: 700, letterSpacing: "-0.015em" }}>
            Admin Console
          </h1>
          <p style={{ margin: "4px 0 0", fontSize: 11.5, color: "var(--adm-muted)" }}>
            Sign in to manage leads and plans
          </p>
        </div>

        {error && <div className="alert"><AlertCircle size={14} />{error}</div>}

        <div className="field">
          <label className="label">Email</label>
          <div className="input-icon">
            <Mail size={15} />
            <input type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@darshaai.com" />
          </div>
        </div>

        <div className="field">
          <label className="label">Password</label>
          <div className="input-icon">
            <Lock size={15} />
            <input
              type={show ? "text" : "password"}
              required
              minLength={8}
              className="input has-right"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
            />
            <button
              type="button"
              className="input-right"
              onClick={() => setShow(!show)}
              aria-label={show ? "Hide password" : "Show password"}
              tabIndex={-1}
            >
              {show ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
        </div>

        <button disabled={busy} className="abtn abtn-primary abtn-lg" style={{ width: "100%" }}>
          <LogIn size={15} />
          {busy ? "Signing in..." : "Sign in"}
        </button>
      </form>
    </div>
  );
}
