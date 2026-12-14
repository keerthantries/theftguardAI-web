"use client";

import { useEffect, useState } from "react";
import { api } from "../_lib/api";
import { Plus, Pencil, Trash2, X, Check, Inbox, AlertCircle, TriangleAlert, Eye } from "lucide-react";
const EMPTY = {
  name: "",
  slug: "",
  tagline: "",
  price: "",
  priceLabel: "",
  aiModuleLimit: 4,
  unit: "/ store / month",
  features: "",
  badge: "",
  order: 0,
  active: true,
};

export default function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState(null); // null = closed
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);
  const [confirm, setConfirm] = useState(null);
  const [view, setView] = useState(null);
  const load = () =>
    api("/plans/all")
      .then((d) => setPlans(d.plans))
      .catch((e) => setError(e.message));
  useEffect(() => {
    load();
  }, []);

  const openNew = () => {
    setEditId(null);
    setForm(EMPTY);
    setError("");
  };
  const openEdit = (p) => {
    setEditId(p.id);
    setError("");
    setForm({
      ...p,
      price: p.price ?? "",
      aiModuleLimit: p.aiModuleLimit ?? 4,
      features: (p.features || []).join("\n"),
    });
  };

  async function save(e) {
    e.preventDefault();
    if (!/^[a-z0-9-]+$/.test(form.slug)) {
      setError("Invalid slug: use lowercase letters, numbers and dashes only.");
      return;
    }
    const original = plans.find((p) => p.id === editId);
    const priceChanged =
      original && String(original.price ?? "") !== String(form.price);
    const body = {
      name: form.name,
      tagline: form.tagline,
      unit: form.unit,
      badge: form.badge,
      priceLabel:
        priceChanged && form.priceLabel === original.priceLabel
          ? ""
          : form.priceLabel,
      price: form.price === "" ? null : Number(form.price),
      aiModuleLimit: Math.min(12, Math.max(1, Math.round(Number(form.aiModuleLimit)) || 4)),
      order: Number(form.order) || 0,
      active: !!form.active,
      features: form.features
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
    };
    setSaving(true);
    try {
      if (editId) await api(`/plans/${editId}`, { method: "PATCH", body });
      else await api("/plans", { method: "POST", body });
      setForm(null);
      setError("");
      load();
    } catch (err) {
      setError(
        [err.message, ...(err.details || []).map((d) => d.message)].join(" – "),
      );
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(p) {
    try {
      await api(`/plans/${p.id}`, {
        method: "PATCH",
        body: { active: !p.active },
      });
      load();
    } catch (e) {
      setError(e.message);
    }
  }
  async function removePlan(p) {
    try {
      await api(`/plans/${p.id}`, { method: "DELETE" });
      setError("");
      load();
    } catch (e) {
      setError(e.message);
    }
  }

  async function confirmAction() {
    if (!confirm) return;
    const { type, plan } = confirm;
    setConfirm(null);
    if (type === "delete") await removePlan(plan);
    else await toggleActive(plan);
  }

  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });
  const slugBad = Boolean(form?.slug && !/^[a-z0-9-]+$/.test(form.slug));
  const featureCount = (form?.features || "").split("\n").filter((s) => s.trim()).length;

  return (
    <div className="adm-page">
      <div className="adm-head">
        <div>
          <div className="adm-title-row">
            <h1>Plans</h1>
            <span className="badge" data-s="new">{plans.length} tiers</span>
          </div>
          <p>Configure plan features, pricing models, and public storefront availability.</p>
        </div>
        <div className="adm-head-actions">
          <button onClick={openNew} className="abtn abtn-primary abtn-lg">
            <Plus size={14} />
            <span>Add Plan</span>
          </button>
        </div>
      </div>

      {error && !form && (
        <div className="alert"><AlertCircle size={14} />{error}</div>
      )}

      <div className="acard">
        <div className="table-wrap">
          <table className="adm-table">
            <thead>
              <tr>
                {["Order", "Name", "Slug", "Price", "AI modules", "Features", "Status", ""].map((h) => (
                  <th key={h} className={h === "" ? "cell-right" : undefined}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {plans.length === 0 && (
                <tr>
                  <td colSpan={8}>
                    <div className="adm-empty">
                      <Inbox size={26} />
                      <span>No plans configured.</span>
                    </div>
                  </td>
                </tr>
              )}
              {plans.map((p) => (
                <tr key={p.id}>
                  <td className="cell-muted" style={{ fontWeight: 700 }}>{p.order}</td>
                  <td className="cell-strong">
                    {p.name}
                    {p.badge && (
                      <span className="badge" data-s="new" style={{ marginLeft: 7, padding: "1px 6px", fontSize: 9 }}>
                        {p.badge}
                      </span>
                    )}
                  </td>
                  <td className="cell-muted" style={{ fontFamily: "var(--font-mono, monospace)", fontSize: 11 }}>{p.slug}</td>
                  <td style={{ fontWeight: 550 }}>
                    {p.priceLabel}{" "}
                    <span style={{ color: "var(--adm-muted)", fontWeight: 400 }}>{p.unit}</span>
                  </td>
                  <td><span className="badge badge-soft">{p.aiModuleLimit ?? 4} of 12</span></td>
                  <td><span className="badge badge-soft">{p.features?.length || 0} features</span></td>
                  <td>
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
                      <button
                        role="switch"
                        aria-checked={!!p.active}
                        onClick={() => setConfirm({ type: "toggle", plan: p })}
                        className="switch"
                        title={p.active ? "Deactivate" : "Activate"}
                      />
                      <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: "0.06em", textTransform: "uppercase", color: p.active ? "var(--adm-green)" : "var(--adm-muted)" }}>
                        {p.active ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </td>
                  <td className="cell-right">
                    <div style={{ display: "inline-flex", alignItems: "center", gap: 2 }}>
                      <button
                        className="icon-abtn"
                        title="View plan"
                        aria-label={`View ${p.name}`}
                        onClick={() => setView(p)}
                      >
                        <Eye size={14} />
                      </button>
                      <button
                        className="icon-abtn is-brand"
                        title="Edit plan"
                        aria-label={`Edit ${p.name}`}
                        onClick={() => openEdit(p)}
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        className="icon-abtn is-danger"
                        title="Delete plan"
                        aria-label={`Delete ${p.name}`}
                        onClick={() => setConfirm({ type: "delete", plan: p })}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {form && (
        <div className="modal-overlay" onClick={() => setForm(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="modal">
            <div className="modal-head">
              <div>
                <h2>{editId ? "Edit Plan" : "New Plan"}</h2>
                <p>{editId ? "Update pricing and storefront details" : "Create a new pricing tier"}</p>
              </div>
              <button type="button" className="icon-abtn" onClick={() => setForm(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <div className="modal-body">
              {error && <div className="alert"><AlertCircle size={14} />{error}</div>}
              <div className="modal-grid">
                <div className="field">
                  <label className="label">Name *</label>
                  <input required minLength={2} className="input" value={form.name} onChange={set("name")} />
                </div>
                <div className="field">
                  <label className="label">Slug *</label>
                  <input
                    required
                    pattern="[a-z0-9-]+"
                    title="Use lowercase letters, numbers and dashes only"
                    className="input"
                    value={form.slug}
                    onChange={set("slug")}
                    placeholder="starter"
                  />
                  <span style={{ fontSize: 10.5, color: slugBad ? "var(--adm-red)" : "var(--adm-faint)" }}>
                    {slugBad
                      ? "Invalid slug: use lowercase letters, numbers and dashes only."
                      : "Lowercase letters, numbers and dashes only."}
                  </span>
                </div>
                <div className="field">
                  <label className="label">Price *</label>
                  <input type="number" required min="0" max="9999999" className="input" value={form.price} onChange={set("price")} />
                  <span style={{ fontSize: 10.5, color: "var(--adm-faint)" }}>
                    Up to 7 digits (max ₹99,99,999).
                  </span>
                </div>
                <div className="field">
                  <label className="label">Price label *</label>
                  <input required className="input" value={form.priceLabel} onChange={set("priceLabel")} placeholder="auto" />
                </div>
                <div className="field">
                  <label className="label">AI modules limit *</label>
                  <input type="number" required min="1" max="12" className="input" value={form.aiModuleLimit} onChange={set("aiModuleLimit")} />
                  <span style={{ fontSize: 10.5, color: "var(--adm-faint)" }}>
                    Modules this plan can unlock (1–12).
                  </span>
                </div>
                <div className="field">
                  <label className="label">Unit *</label>
                  <input required className="input" value={form.unit} onChange={set("unit")} />
                </div>
                <div className="field">
                  <label className="label">Badge{editId ? "" : " *"}</label>
                  <input required={!editId} className="input" value={form.badge} onChange={set("badge")} />
                </div>
                <div className="field">
                  <label className="label">Order *</label>
                  <input type="number" required min="0" className="input" value={form.order} onChange={set("order")} />
                </div>
                <div className="field">
                  <label className="label">Visibility</label>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, height: 36, fontSize: 12, cursor: "pointer" }}>
                    <input
                      type="checkbox"
                      checked={form.active}
                      onChange={(e) => setForm({ ...form, active: e.target.checked })}
                    />
                    Active on storefront
                  </label>
                </div>
              </div>

              <div className="field">
                <label className="label">Tagline *</label>
                <input required maxLength={160} className="input" value={form.tagline} onChange={set("tagline")} />
              </div>

              <div className="field">
                <label className="label">Features (one per line) *</label>
                <textarea required rows={5} className="input" value={form.features} onChange={set("features")} />
                <span style={{ fontSize: 10.5, color: featureCount < 5 ? "var(--adm-amber)" : "var(--adm-muted)" }}>
                  {featureCount < 5
                    ? `Add at least 5 features for a better website display (${featureCount}/5).`
                    : `${featureCount} features — looks good.`}
                </span>
              </div>
            </div>

            <div className="modal-foot">
              <button type="button" className="abtn abtn-ghost" onClick={() => setForm(null)}>Cancel</button>
              <button disabled={saving} className="abtn abtn-primary">
                <Check size={14} />
                {saving ? "Saving..." : "Save Plan"}
              </button>
            </div>
          </form>
        </div>
      )}
      {view && (
        <div className="modal-overlay" onClick={() => setView(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <h2>{view.name}</h2>
                  {view.badge && <span className="badge" data-s="new">{view.badge}</span>}
                  <span className="badge" data-s={view.active ? "qualified" : "closed"}>
                    <span className="dot" />
                    {view.active ? "Active" : "Inactive"}
                  </span>
                </div>
                <p>{view.tagline || "No tagline"}</p>
              </div>
              <button className="icon-abtn" onClick={() => setView(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>

            <div className="modal-body">
              <dl style={{ display: "grid", gridTemplateColumns: "96px 1fr", gap: "9px 14px", margin: 0, fontSize: 11.5 }}>
                {[
                  ["Price", view.price != null ? `${view.priceLabel || `₹${view.price}`} ${view.unit || ""}`.trim() : "Custom"],
                  ["AI modules", view.aiModuleLimit ?? 4],
                  ["Slug", view.slug],
                  ["Order", view.order],
                  ["Status", view.active ? "Active on storefront" : "Hidden from storefront"],
                ].map(([k, v]) => (
                  <div key={k} style={{ display: "contents" }}>
                    <dt style={{ color: "var(--adm-muted)", fontWeight: 500 }}>{k}</dt>
                    <dd style={{ margin: 0, fontWeight: 600, wordBreak: "break-word" }}>{v}</dd>
                  </div>
                ))}
              </dl>

              <div>
                <span className="label" style={{ display: "block", marginBottom: 6 }}>
                  Features ({view.features?.length || 0})
                </span>
                {view.features?.length ? (
                  <ul style={{ margin: 0, paddingLeft: 18, fontSize: 11.5, lineHeight: 1.7 }}>
                    {view.features.map((f, i) => <li key={i}>{f}</li>)}
                  </ul>
                ) : (
                  <span style={{ fontSize: 11.5, color: "var(--adm-faint)" }}>No features listed.</span>
                )}
              </div>
            </div>

            <div className="modal-foot">
              <button className="abtn abtn-ghost" onClick={() => setView(null)}>Close</button>
              <button
                className="abtn abtn-primary"
                onClick={() => { const p = view; setView(null); openEdit(p); }}
              >
                <Pencil size={14} /> Edit plan
              </button>
            </div>
          </div>
        </div>
      )}

      {confirm && (
        <div className="modal-overlay" onClick={() => setConfirm(null)}>
          <div className="modal modal-sm" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <div style={{ display: "flex", gap: 11 }}>
                <span className={`stat-icon ${confirm.type === "delete" ? "is-red" : "is-brand"}`}>
                  <TriangleAlert size={17} />
                </span>
                <div>
                  <h2>
                    {confirm.type === "delete"
                      ? "Delete plan?"
                      : confirm.plan.active
                        ? "Deactivate plan?"
                        : "Activate plan?"}
                  </h2>
                  <p>
                    {confirm.type === "delete"
                      ? `"${confirm.plan.name}" will be permanently removed. Existing leads keep their plan name. This cannot be undone.`
                      : confirm.plan.active
                        ? `"${confirm.plan.name}" will be hidden from the public storefront. Existing leads are not affected.`
                        : `"${confirm.plan.name}" will be published on the public storefront.`}
                  </p>
                </div>
              </div>
              <button className="icon-btn" onClick={() => setConfirm(null)} aria-label="Close">
                <X size={16} />
              </button>
            </div>
            <div className="modal-foot">
              <button className="abtn abtn-ghost" onClick={() => setConfirm(null)}>Cancel</button>
              <button
                className={`abtn ${confirm.type === "delete" ? "abtn-danger" : "abtn-primary"}`}
                onClick={confirmAction}
              >
                {confirm.type === "delete" ? <Trash2 size={14} /> : <Check size={14} />}
                {confirm.type === "delete"
                  ? "Delete plan"
                  : confirm.plan.active
                    ? "Deactivate"
                    : "Activate"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
