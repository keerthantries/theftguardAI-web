"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { api, STATUSES } from "./_lib/api";

export default function Dashboard() {
  const [counts, setCounts] = useState({});
  const [total, setTotal] = useState(0);
  const [recent, setRecent] = useState([]);
  const [plans, setPlans] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        const [all, recentRes, pl, ...byStatus] = await Promise.all([
          api("/leads", { params: { limit: 1 } }),
          api("/leads", { params: { limit: 5 } }),
          api("/plans/all"),
          ...STATUSES.map((s) => api("/leads", { params: { limit: 1, status: s } })),
        ]);
        setTotal(all.meta.total);
        setRecent(recentRes.leads);
        setPlans(pl.plans);
        setCounts(Object.fromEntries(STATUSES.map((s, i) => [s, byStatus[i].meta.total])));
      } catch (e) { setError(e.message); }
    })();
  }, []);

  const Card = ({ title, value, sub, borderLeftColor }) => (
    <div className="rounded-xl border border-[#eae3e0] bg-white p-5 shadow-xs flex flex-col justify-between" style={{ borderLeft: `4px solid ${borderLeftColor}` }}>
      <div className="text-[11px] font-bold uppercase tracking-wider text-[#6f6264]">{title}</div>
      <div className="mt-3">
        <div className="text-2xl font-bold tracking-tight text-[#1c1416]">
          {value ?? 0}
        </div>
        {sub && <div className="text-xs text-[#6f6264] mt-1">{sub}</div>}
      </div>
    </div>
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-[#1c1416]">Dashboard</h1>
          <p className="text-xs text-[#6f6264] mt-1">
            Overview of website leads, inquiries, and active pricing plans.
          </p>
        </div>
        <Link
          href="/admin/leads"
          className="inline-flex items-center gap-2 rounded-lg bg-[#99000e] hover:bg-[#7a000b] text-white px-4 py-2 text-xs font-semibold shadow-sm transition-colors"
        >
          View Leads ({total})
        </Link>
      </div>

      {error && <p className="text-xs text-[#99000e] bg-[#fdf2f2] p-3 rounded-lg border border-[#fbd5d5]">{error}</p>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card
          title="Total Leads"
          value={total}
          sub="All time submissions"
          borderLeftColor="#99000e"
        />
        <Card
          title="New Leads"
          value={counts.new || 0}
          sub="Awaiting first contact"
          borderLeftColor="#c8102e"
        />
        <Card
          title="Qualified Leads"
          value={counts.qualified || 0}
          sub="Verified opportunities"
          borderLeftColor="#16a34a"
        />
        <Card
          title="Active Plans"
          value={`${plans.filter((p) => p.active).length} / ${plans.length}`}
          sub="Public pricing options"
          borderLeftColor="#2563eb"
        />
      </div>

      <div className="rounded-xl border border-[#eae3e0] bg-white shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#eae3e0]">
          <div>
            <h2 className="font-bold text-sm text-[#1c1416]">Recent Leads</h2>
            <p className="text-xs text-[#6f6264]">Latest inquiries from website visitors</p>
          </div>
          <Link href="/admin/leads" className="text-xs font-semibold text-[#99000e] hover:underline">
            View all ({total}) →
          </Link>
        </div>
        <ul className="divide-y divide-[#eae3e0]">
          {recent.length === 0 && <li className="px-6 py-8 text-center text-xs text-[#6f6264]">No leads recorded yet.</li>}
          {recent.map((l) => (
            <li key={l.id} className="flex items-center justify-between px-6 py-4 text-xs hover:bg-[#faf8f8] transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-[#faf0f1] text-[#99000e] flex items-center justify-center font-bold text-xs">
                  {(l.firstName || "U")[0].toUpperCase()}
                </div>
                <div>
                  <div className="font-semibold text-[#1c1416]">{l.firstName} <span className="text-[#6f6264] font-normal">· {l.location}</span></div>
                  <div className="text-[#6f6264]">{l.email} · {l.phone}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs px-2 py-0.5 rounded bg-[#faf8f8] border border-[#eae3e0] text-[#1c1416] font-medium">{l.plan?.name || "General"}</span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                  l.status === "new" ? "bg-[#faf0f1] text-[#99000e] border border-[#fbd5d5]" :
                  l.status === "qualified" ? "bg-[#f0fdf4] text-[#16a34a] border border-[#bbf7d0]" :
                  "bg-[#faf8f8] text-[#6f6264] border border-[#eae3e0]"
                }`}>
                  {l.status}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
