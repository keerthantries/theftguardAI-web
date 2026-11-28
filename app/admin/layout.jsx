"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getAdmin, getToken, clearSession, api } from "./_lib/api";

const NAV = [
  { href: "/admin", label: "Dashboard" },
  { href: "/admin/leads", label: "Leads" },
  { href: "/admin/plans", label: "Plans" },
];

export default function AdminLayout({ children }) {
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

  if (isLogin)
    return (
      <div className="min-h-screen bg-gray-50 text-gray-900">{children}</div>
    );
  if (!admin) return null;

  const logout = () => {
    clearSession();
    router.replace("/admin/login");
  };
  const active = (h) => (h === "/admin" ? path === h : path.startsWith(h));

  return (
    <div className="min-h-screen bg-[#faf8f8] text-[#1c1416] md:flex">
      <aside
        className={`${open ? "block" : "hidden"} md:flex w-full md:w-60 shrink-0 border-r border-[#eae3e0] bg-white md:sticky md:top-0 h-screen flex-col justify-between z-20`}
      >
        <div>
          <div className="px-5 py-4 border-b border-[#eae3e0] flex items-center">
            <img
              src="https://res.cloudinary.com/doqbjnliq/image/upload/v1794996001/logo-black_acmx2e.png"
              alt="Logo"
              className="h-5 max-w-[130px] w-auto object-contain"
            />
          </div>

          <div className="p-4">
            <nav className="space-y-1">
              {NAV.map((n) => {
                const isAct = active(n.href);
                return (
                  <Link
                    key={n.href}
                    href={n.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center rounded-md px-3.5 py-2 text-xs font-semibold transition-all ${
                      isAct
                        ? "bg-[#faf0f1] text-[#99000e] border-l-4 border-[#99000e]"
                        : "text-[#6f6264] hover:bg-[#faf8f8] hover:text-[#1c1416]"
                    }`}
                  >
                    {n.label}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-[#eae3e0]">
          <button
            onClick={logout}
            className="w-full flex items-center justify-center gap-2 rounded-md border border-[#eae3e0] px-3 py-2 text-xs font-semibold text-[#6f6264] hover:bg-[#faf0f1] hover:text-[#99000e] transition-colors"
          >
            Logout
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="flex items-center justify-between h-14 px-6 bg-white border-b border-[#eae3e0] shrink-0">
          <div className="flex items-center gap-3">
            <button
              className="md:hidden text-xs border border-[#eae3e0] rounded px-2.5 py-1 text-[#6f6264]"
              onClick={() => setOpen(!open)}
            >
              Menu
            </button>
            <div className="text-sm font-semibold text-[#1c1416]">
              Admin Panel
            </div>
          </div>

          <div className="flex items-center gap-3 text-xs">
            <span className="text-[#6f6264] font-medium">{admin.name || admin.email}</span>
          </div>
        </header>

        <main className="p-6 md:p-8 flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
