"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Users,
  UserPlus,
  UserCheck,
  CreditCard,
  ArrowRight,
  Inbox,
} from "lucide-react";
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
          ...STATUSES.map((s) =>
            api("/leads", { params: { limit: 1, status: s } }),
          ),
        ]);
        setTotal(all.meta.total);
        setRecent(recentRes.leads);
        setPlans(pl.plans);
        setCounts(
          Object.fromEntries(
            STATUSES.map((s, i) => [s, byStatus[i].meta.total]),
          ),
        );
      } catch (e) {
        setError(e.message);
      }
    })();
  }, []);

  const Card = ({ title, value, sub, icon: Icon, tone }) => (
    <div className="stat">
      <span className={`stat-icon ${tone}`}>
        <Icon size={18} />
      </span>
      <div>
        <div className="stat-label">{title}</div>
        <div className="stat-value">{value ?? 0}</div>
        {sub && <div className="stat-sub">{sub}</div>}
      </div>
    </div>
  );

  return (
    <div className="adm-page">
      <div className="adm-head">
        <div>
          <h1>Dashboard</h1>
          <p>Overview of website leads, inquiries, and active pricing plans.</p>
        </div>
        {/* <div className="adm-head-actions">
          <Link href="/admin/leads" className="abtn abtn-primary abtn-lg">
            <Users size={14} />
            <span>View Leads ({total})</span>
          </Link>
        </div> */}
      </div>

      {error && <div className="alert">{error}</div>}

      <div className="adm-stats">
        <Card
          title="Total Leads"
          value={total}
          sub="All time submissions"
          icon={Users}
          tone="is-brand"
        />
        <Card
          title="New Leads"
          value={counts.new || 0}
          sub="Awaiting first contact"
          icon={UserPlus}
          tone="is-red"
        />
        <Card
          title="Qualified Leads"
          value={counts.qualified || 0}
          sub="Verified opportunities"
          icon={UserCheck}
          tone="is-green"
        />
        <Card
          title="Active Plans"
          value={`${plans.filter((p) => p.active).length} / ${plans.length}`}
          sub="Public pricing options"
          icon={CreditCard}
          tone="is-blue"
        />
      </div>

      <div className="acard">
        <div className="acard-head">
          <div>
            <h2>Recent Leads</h2>
            <p>Latest inquiries from website visitors</p>
          </div>
          <Link href="/admin/leads" className="link-arrow">
            View all <ArrowRight size={12} />
          </Link>
        </div>

        {recent.length === 0 ? (
          <div className="adm-empty">
            <Inbox size={26} />
            <span>No leads recorded yet.</span>
          </div>
        ) : (
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {recent.map((l, i) => (
              <li
                key={l.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  padding: "13px 20px",
                  borderTop: i === 0 ? "none" : "1px solid #f2ecea",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 11,
                    minWidth: 0,
                  }}
                >
                  <span className="avatar">
                    {(l.firstName || "U")[0].toUpperCase()}
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 650 }}>
                      {l.firstName}
                      <span
                        style={{ color: "var(--adm-muted)", fontWeight: 400 }}
                      >
                        {" "}
                        · {l.location}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 11,
                        color: "var(--adm-muted)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {l.email} · {l.phone}
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                    flexShrink: 0,
                  }}
                >
                  <span className="badge badge-soft">
                    {l.plan?.name || "General"}
                  </span>
                  <span className="badge" data-s={l.status || "closed"}>
                    <span className="dot" />
                    {l.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
