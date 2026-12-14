"use client";

import { useCallback, useEffect, useState } from "react";
import { api, STATUSES } from "../_lib/api";
import {
  Plus,
  Eye,
  X,
  Search,
  ChevronLeft,
  ChevronRight,
  Inbox,
  Check,
  AlertCircle,
} from "lucide-react";

const LEAD_FLOW = ["new", "contacted", "qualified", "closed"];
const LEAD_SOURCES = [
  "Direct (Contact Form)",
  "Business Team",
  "Marketing Team",
  "Referral",
  "Social Media",
  "Other",
];

export default function LeadsPage() {
  const [leads, setLeads] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [plans, setPlans] = useState([]);
  const [f, setF] = useState({ q: "", status: "", plan: "", page: 1 });
  const [sel, setSel] = useState(null);
  const [newLeadOpen, setNewLeadOpen] = useState(false);
  const [newLead, setNewLead] = useState({
    firstName: "",
    email: "",
    phone: "",
    businessType: "Retail",
    location: "",
    message: "",
    plan: "",
    source: "Direct (Contact Form)",
    sourceOther: "",
    consent: true,
  });
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [adding, setAdding] = useState(false);
  const [sourceLockedIds, setSourceLockedIds] = useState([]);

  const load = useCallback(async () => {
    try {
      const d = await api("/leads", { params: { ...f, limit: 15 } });
      setLeads(d.leads);
      setMeta(d.meta);
      setError("");
    } catch (e) {
      setError(e.message);
    }
  }, [f]);

  useEffect(() => {
    load();
  }, [load]);
  useEffect(() => {
    api("/plans/all")
      .then((d) => setPlans(d.plans))
      .catch(() => {});
  }, []);

  async function save() {
    setSaving(true);
    try {
      const resolvedSource =
        sel.source === "Other" ? sel.sourceOther || "Other" : sel.source;
      const sourceChanged =
        !sel.sourceLocked &&
        !sourceLockedIds.includes(sel.id) &&
        resolvedSource !== sel.originalSource;
      const body = { status: sel.status, notes: sel.notes || "" };
      if (!sel.sourceLocked && !sourceLockedIds.includes(sel.id)) {
        body.source = resolvedSource;
      }
      const d = await api(`/leads/${sel.id}`, { method: "PATCH", body });
      if (sourceChanged)
        setSourceLockedIds((ids) => [...ids, sel.id]);
      const savedLead = {
        ...d.lead,
        sourceLocked:
          d.lead.sourceLocked ||
          sel.sourceLocked ||
          sourceLockedIds.includes(sel.id) ||
          sourceChanged,
      };
      setLeads((ls) => ls.map((l) => (l.id === savedLead.id ? savedLead : l)));
      setSel(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleAddLead(e) {
    e.preventDefault();
    const phoneDigits = newLead.phone.replace(/\D/g, "");
    if (phoneDigits.length < 10 || phoneDigits.length > 20) {
      setError("Enter a valid phone number with at least 10 digits.");
      return;
    }
    setAdding(true);
    setError("");
    try {
      const source =
        newLead.source === "Other"
          ? newLead.sourceOther || "Other"
          : newLead.source;
      await api("/leads", {
        method: "POST",
        body: {
          ...newLead,
          consent: true,
          source,
        },
      });
      setNewLeadOpen(false);
      setNewLead({
        firstName: "",
        email: "",
        phone: "",
        businessType: "Retail",
        location: "",
        message: "",
        plan: "",
        source: "Direct (Contact Form)",
        sourceOther: "",
        consent: true,
      });
      load();
    } catch (err) {
      setError(err.message || "Failed to add lead");
    } finally {
      setAdding(false);
    }
  }

  const set = (k) => (e) => setF({ ...f, [k]: e.target.value, page: 1 });
  const selFlowIndex = sel ? LEAD_FLOW.indexOf(sel.status) : -1;
  const nextStatus =
    selFlowIndex > -1 && selFlowIndex < LEAD_FLOW.length - 1
      ? LEAD_FLOW[selFlowIndex + 1]
      : null;
  const isSourceLocked = sel
    ? Boolean(sel.sourceLocked || sourceLockedIds.includes(sel.id))
    : false;

  return (
    <div className="adm-page">
      <div className="adm-head">
        <div>
          <div className="adm-title-row">
            <h1>Leads</h1>
            <span className="badge" data-s="new">
              {meta.total} total
            </span>
          </div>
          <p>Inquiries and contact details received from website visitors.</p>
        </div>

        <div className="adm-head-actions">
          <button
            onClick={() => {
              setError("");
              setNewLeadOpen(true);
            }}
            className="abtn abtn-primary abtn-lg"
          >
            <Plus size={14} />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      <div className="toolbar">
        <div className="searchbox">
          <Search size={14} />
          <input
            placeholder="Search name, email, phone, location..."
            className="input"
            value={f.q}
            onChange={set("q")}
          />
        </div>
        <select className="input" value={f.status} onChange={set("status")}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        <select className="input" value={f.plan} onChange={set("plan")}>
          <option value="">All plans</option>
          {plans.map((p) => (
            <option key={p.id} value={p.slug}>
              {p.name}
            </option>
          ))}
        </select>
      </div>

      {error && !newLeadOpen && (
        <div className="alert">
          <AlertCircle size={14} />
          {error}
        </div>
      )}

      <div className="acard">
        <div className="table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                {[
                  "Name",
                  "Contact",
                  "Location",
                  "Plan",
                  "AI Modules",
                  "Status",
                  "Date",
                  "",
                ].map((h) => (
                  <th key={h} className={h === "" ? "cell-right" : undefined}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {leads.length === 0 && (
                <tr>
                  <td colSpan={8}>
                    <div className="adm-empty">
                      <Inbox size={26} />
                      <span>No leads found.</span>
                    </div>
                  </td>
                </tr>
              )}
              {leads.map((l) => (
                <tr key={l.id}>
                  <td className="cell-strong">{l.firstName}</td>
                  <td>
                    {l.email}
                    <span className="cell-sub">{l.phone}</span>
                  </td>
                  <td className="cell-muted">{l.location || "-"}</td>
                  <td>
                    <span className="badge badge-soft">
                      {l.plan?.name || "General"}
                    </span>
                  </td>
                  <td>
                    {l.aiModules && l.aiModules.length > 0 ? (
                      <span
                        className="badge"
                        data-s="new"
                        title={l.aiModules.join(", ")}
                      >
                        {l.aiModules.length} selected
                      </span>
                    ) : (
                      <span style={{ fontSize: 11, color: "var(--adm-faint)" }}>
                        None
                      </span>
                    )}
                  </td>
                  <td>
                    <span className="badge" data-s={l.status || "closed"}>
                      <span className="dot" />
                      {l.status}
                    </span>
                  </td>
                  <td className="cell-muted" style={{ whiteSpace: "nowrap" }}>
                    {new Date(l.createdAt).toLocaleString()}
                  </td>
                  <td className="cell-right">
                    <button
                      className="icon-abtn is-brand"
                      title="View lead"
                      aria-label={`View ${l.firstName}`}
                      onClick={() =>
                        setSel({ ...l, originalSource: l.source })
                      }
                    >
                      <Eye size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="adm-pager">
        <span>
          Page {meta.page} of {meta.pages}
        </span>
        <div className="pager-abtns">
          <button
            className="icon-abtn"
            disabled={meta.page <= 1}
            title="Previous page"
            aria-label="Previous page"
            onClick={() => setF({ ...f, page: f.page - 1 })}
            style={
              meta.page <= 1
                ? { opacity: 0.4, cursor: "not-allowed" }
                : undefined
            }
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="icon-abtn"
            disabled={meta.page >= meta.pages}
            title="Next page"
            aria-label="Next page"
            onClick={() => setF({ ...f, page: f.page + 1 })}
            style={
              meta.page >= meta.pages
                ? { opacity: 0.4, cursor: "not-allowed" }
                : undefined
            }
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {newLeadOpen && (
        <div className="modal-overlay" onClick={() => setNewLeadOpen(false)}>
          <form
            onSubmit={handleAddLead}
            onClick={(e) => e.stopPropagation()}
            className="modal"
          >
            <div className="modal-head">
              <div>
                <h2>Add New Lead</h2>
                <p>Record a manual client or inquiry</p>
              </div>
              <button
                type="button"
                className="icon-abtn"
                onClick={() => setNewLeadOpen(false)}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="modal-body">
              {error && (
                <div className="alert">
                  <AlertCircle size={14} />
                  {error}
                </div>
              )}
              <div className="modal-grid">
                <div className="field">
                  <label className="label">First Name *</label>
                  <input
                    required
                    className="input"
                    value={newLead.firstName}
                    onChange={(e) =>
                      setNewLead({ ...newLead, firstName: e.target.value })
                    }
                    placeholder="Contact name"
                  />
                </div>
                <div className="field">
                  <label className="label">Email *</label>
                  <input
                    type="email"
                    required
                    className="input"
                    value={newLead.email}
                    onChange={(e) =>
                      setNewLead({ ...newLead, email: e.target.value })
                    }
                    placeholder="name@company.com"
                  />
                </div>
                <div className="field">
                  <label className="label">Phone *</label>
                  <input
                    required
                    type="tel"
                    inputMode="numeric"
                    className="input"
                    value={newLead.phone}
                    onChange={(e) =>
                      setNewLead({ ...newLead, phone: e.target.value })
                    }
                    placeholder="+91 9876543210"
                  />
                </div>
                <div className="field">
                  <label className="label">Business Type</label>
                  <select
                    className="input"
                    value={newLead.businessType}
                    onChange={(e) =>
                      setNewLead({ ...newLead, businessType: e.target.value })
                    }
                  >
                    <option value="Retail">Retail</option>
                    <option value="Supermarket">Supermarket</option>
                    <option value="Pharmacy">Pharmacy</option>
                    <option value="Restaurant or café">
                      Restaurant or café
                    </option>
                    <option value="Warehouse">Warehouse</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="field">
                  <label className="label">Location *</label>
                  <input
                    required
                    className="input"
                    value={newLead.location}
                    onChange={(e) =>
                      setNewLead({ ...newLead, location: e.target.value })
                    }
                    placeholder="City, location"
                  />
                </div>
                <div className="field">
                  <label className="label">Interested Plan</label>
                  <select
                    className="input"
                    value={newLead.plan}
                    onChange={(e) =>
                      setNewLead({ ...newLead, plan: e.target.value })
                    }
                  >
                    <option value="">None / Custom</option>
                    {plans.map((p) => (
                      <option key={p.id} value={p.slug}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field">
                  <label className="label">Lead Source</label>
                  <select
                    className="input"
                    value={newLead.source}
                    onChange={(e) =>
                      setNewLead({ ...newLead, source: e.target.value })
                    }
                  >
                    <option value="Direct (Contact Form)">
                      Direct (Contact Form)
                    </option>
                    <option value="Business Team">Business Team</option>
                    <option value="Marketing Team">Marketing Team</option>
                    <option value="Referral">Referral</option>
                    <option value="Social Media">Social Media</option>
                    <option value="Other">Other (specify)</option>
                  </select>
                </div>
              </div>
              {newLead.source === "Other" && (
                <div className="field">
                  <label className="label">Specify Source</label>
                  <input
                    className="input"
                    value={newLead.sourceOther}
                    onChange={(e) =>
                      setNewLead({ ...newLead, sourceOther: e.target.value })
                    }
                    placeholder="Enter source"
                  />
                </div>
              )}
              <div className="field">
                <label className="label">Notes / Requirement</label>
                <textarea
                  rows={3}
                  className="input"
                  value={newLead.message}
                  onChange={(e) =>
                    setNewLead({ ...newLead, message: e.target.value })
                  }
                  placeholder="Details..."
                />
              </div>
            </div>

            <div className="modal-foot">
              <button
                type="button"
                className="abtn abtn-ghost"
                onClick={() => setNewLeadOpen(false)}
              >
                Cancel
              </button>
              <button disabled={adding} className="abtn abtn-primary">
                <Check size={14} />
                {adding ? "Adding..." : "Create Lead"}
              </button>
            </div>
          </form>
        </div>
      )}

      {sel && (
        <div className="modal-overlay" onClick={() => setSel(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <span className="avatar avatar-lg">
                  {(sel.firstName || "U")[0].toUpperCase()}
                </span>
                <div>
                  <h2>{sel.firstName}</h2>
                  <p>{sel.email}</p>
                </div>
              </div>
              <button
                className="icon-abtn"
                onClick={() => setSel(null)}
                aria-label="Close"
              >
                <X size={16} />
              </button>
            </div>

            <div className="modal-body">
              <dl
                style={{
                  display: "grid",
                  gridTemplateColumns: "96px 1fr",
                  gap: "9px 14px",
                  margin: 0,
                  fontSize: 11.5,
                }}
              >
                {[
                  ["Phone", sel.phone],
                  ["Business", sel.businessType],
                  ["Location", sel.location],
                  [
                    "Plan",
                    sel.plan?.name
                      ? `${sel.plan.name} (${sel.plan.priceLabel || ""})`
                      : "-",
                  ],
                  [
                    "AI Modules",
                    sel.aiModules && sel.aiModules.length > 0
                      ? sel.aiModules.join(", ")
                      : "None selected",
                  ],
                  ["Message", sel.message],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "contents" }}>
                    <dt style={{ color: "var(--adm-muted)", fontWeight: 500 }}>
                      {k}
                    </dt>
                    <dd
                      style={{
                        margin: 0,
                        fontWeight: 600,
                        wordBreak: "break-word",
                      }}
                    >
                      {v || "-"}
                    </dd>
                  </div>
                ))}
              </dl>

              {sel.aiModules && sel.aiModules.length > 0 && (
                <div>
                  <span
                    className="label"
                    style={{ display: "block", marginBottom: 6 }}
                  >
                    Selected AI Modules ({sel.aiModules.length})
                  </span>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                    {sel.aiModules.map((m) => (
                      <span key={m} className="badge" data-s="new">
                        {m}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="modal-grid">
                <div className="field">
                  <label className="label">Status</label>
                  <select
                    className="input"
                    value={sel.status}
                    onChange={(e) => setSel({ ...sel, status: e.target.value })}
                  >
                    {STATUSES.map((s) => (
                      <option
                        key={s}
                        value={s}
                        disabled={s !== sel.status && s !== nextStatus}
                      >
                        {s}
                      </option>
                    ))}
                  </select>
                  {nextStatus && (
                    <span style={{ fontSize: 10.5, color: "var(--adm-faint)" }}>
                      Next allowed status: {nextStatus}
                    </span>
                  )}
                </div>
                <div className="field">
                  <label className="label">Lead Source</label>
                  {isSourceLocked ? (
                    <div
                      className="input"
                      aria-readonly="true"
                      style={{ display: "flex", alignItems: "center" }}
                    >
                      {sel.source === "Other"
                        ? sel.sourceOther || "Other"
                        : sel.source || "website"}
                      <span
                        className="badge"
                        data-s="closed"
                        style={{ marginLeft: "auto" }}
                      >
                        Locked
                      </span>
                    </div>
                  ) : (
                    <>
                      <select
                        className="input"
                        value={sel.source || ""}
                        onChange={(e) =>
                          setSel({ ...sel, source: e.target.value })
                        }
                      >
                        {sel.source && !LEAD_SOURCES.includes(sel.source) && (
                          <option value={sel.source}>{sel.source}</option>
                        )}
                        {LEAD_SOURCES.map((s) => (
                          <option key={s} value={s}>
                            {s === "Other" ? "Other (specify)" : s}
                          </option>
                        ))}
                      </select>
                      <span style={{ fontSize: 10.5, color: "var(--adm-faint)" }}>
                        Source can only be changed once.
                      </span>
                    </>
                  )}
                </div>
              </div>

              {!isSourceLocked && sel.source === "Other" && (
                <div className="field">
                  <label className="label">Specify Source</label>
                  <input
                    className="input"
                    value={sel.sourceOther || ""}
                    onChange={(e) =>
                      setSel({ ...sel, sourceOther: e.target.value })
                    }
                    placeholder="Enter source"
                  />
                </div>
              )}

              <div className="field">
                <label className="label">Internal Notes</label>
                <textarea
                  rows={4}
                  maxLength={2000}
                  className="input"
                  value={sel.notes || ""}
                  onChange={(e) => setSel({ ...sel, notes: e.target.value })}
                />
              </div>
            </div>

            <div className="modal-foot">
              <button className="abtn abtn-ghost" onClick={() => setSel(null)}>
                Cancel
              </button>
              <button
                disabled={saving}
                className="abtn abtn-primary"
                onClick={save}
              >
                <Check size={14} />
                {saving ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
