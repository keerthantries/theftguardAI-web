"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CreditCard,
  LogOut,
  Menu,
  ExternalLink,
} from "lucide-react";
import { getAdmin, getToken, clearSession, api } from "./_lib/api";
import "./admin.css";

const NAV = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/leads", label: "Leads", icon: Users },
  { href: "/admin/plans", label: "Plans", icon: CreditCard },
];

function initials(a) {
  const name = a?.name || a?.email || "Admin";
  return name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((s) => s[0].toUpperCase())
    .join("");
}

export default function AdminShell({ children }) {
  const path = usePathname() || "";
  const router = useRouter();
  const [admin, setAdmin] = useState(null);
  const [open, setOpen] = useState(false);
  const isLogin = path === "/admin/login" || path === "/admin/login/";

  useEffect(() => {
    if (isLogin) return;
    if (!getToken()) {
      router.replace("/admin/login");
    } else {
      setAdmin(getAdmin() || {});
      api("/auth/me")
        .then((d) => {
          if (d?.admin) setAdmin(d.admin);
        })
        .catch(() => {});
    }
  }, [path, isLogin, router]);

  useEffect(() => {
    setOpen(false);
  }, [path]);

  if (isLogin) return <div className="adm">{children}</div>;
  if (!admin) return null;

  const logout = () => {
    if (!window.confirm("Are you sure you want to log out?")) return;
    clearSession();
    router.replace("/admin/login");
  };
  const active = (h) => (h === "/admin" ? path === h : path.startsWith(h));
  const who = admin.name || admin.email || "Admin";

  return (
    <div className="adm">
      <div className="adm-shell">
        {open && <div className="adm-scrim" onClick={() => setOpen(false)} />}

        <aside className={`adm-side${open ? " is-open" : ""}`}>
          <div>
            <div className="adm-brand">
              <Image
                className="adm-brand-img"
                src="/darsha-logo.png"
                alt="DarshaAI admin console logo"
                width={112}
                height={26}
              />
              <span className="adm-brand-sub">Admin Console</span>
            </div>

            <nav className="adm-nav">
              <span className="adm-navsect">Workspace</span>
              {NAV.map((n) => {
                const Icon = n.icon;
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`adm-navlink${active(n.href) ? " is-active" : ""}`}
                  >
                    <Icon size={16} />
                    <span>{n.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="adm-sidefoot">
            <div className="adm-userbox">
              <span className="avatar">{initials(admin)}</span>
              <div className="adm-userbox-txt">
                <div className="adm-userbox-name">{who}</div>
                <div className="adm-userbox-mail">{admin.email || "Signed in"}</div>
              </div>
              <button
                className="icon-abtn is-danger"
                onClick={logout}
                title="Sign out"
                aria-label="Sign out"
              >
                <LogOut size={15} />
              </button>
            </div>
          </div>
        </aside>

        <div className="adm-main">
          <header className="adm-topbar">
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <button
                className="icon-abtn adm-menu-abtn"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
              >
                <Menu size={17} />
              </button>
              <div>
                <div className="adm-topbar-crumb">Admin Console</div>
              </div>
            </div>

            <div className="adm-topbar-right">
              <Link
                href="/"
                target="_blank"
                className="abtn abtn-ghost"
                style={{ height: 32 }}
              >
                <ExternalLink size={13} />
                <span>View site</span>
              </Link>
              <span className="avatar" title={who}>
                {initials(admin)}
              </span>
            </div>
          </header>

          <main className="adm-content">{children}</main>
        </div>
      </div>
    </div>
  );
}
