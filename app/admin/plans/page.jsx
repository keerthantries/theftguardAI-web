"use client";

import { useEffect, useState } from "react";
import { api } from "../_lib/api";
import { Plus, Pencil, Power } from "lucide-react";

const EMPTY = { name: "", slug: "", tagline: "", price: "", priceLabel: "", unit: "/ store / month", features: "", badge: "", order: 0, active: true };

export default function PlansPage() {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState(null); // null = closed
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");

  const load = () => api("/plans/all").then((d) => setPlans(d.plans)).catch((e) => setError(e.message));
  useEffect(() => { load(); }, []);

  const openNew = () => { setEditId(null); setForm(EMPTY); setError(""); };
  const openEdit = (p) => {
    setEditId(p.id); setError("");
    setForm({ ...p, price: p.price ?? "", features: (p.features || []).join("\n") });
  };

  async function save(e) {
    e.preventDefault();
    const body = {
      name: form.name, tagline: form.tagline, unit: form.unit, badge: form.badge, priceLabel: form.priceLabel,
      price: form.price === "" ? null : Number(form.price),
      order: Number(form.order) || 0, active: !!form.active,
      features: form.features.split("\n").map((s) => s.trim()).filter(Boolean),
    };
    if (form.slug) body.slug = form.slug;
    try {
      if (editId) await api(`/plans/${editId}`, { method: "PATCH", body });
      else await api("/plans", { method: "POST", body });
      setForm(null); load();
    } catch (err) {
      setError([err.message, ...(err.details || []).map((d) => d.message)].join(" – "));
    }
  }

  async function toggleActive(p) {
    try { await api(`/plans/${p.id}`, { method: "PATCH", body: { active: !p.active } }); load(); } catch (e) { setError(e.message); }
  }

  const input = "w-full rounded-lg border border-[#f0ece9] px-3.5 py-2 text-xs bg-white text-[#1c1416] focus:outline-none focus:border-[#b30e1e]";
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#1c1416]">Plans</h1>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#faf0f1] text-[#99000e] border border-[#fbd5d5]">
              {plans.length} Tiers
            </span>
          </div>
          <p className="text-xs text-[#6f6264] mt-1">Configure plan features, pricing models, and public storefront availability.</p>
        </div>
        <button onClick={openNew} className="inline-flex items-center gap-2 rounded-lg bg-[#99000e] hover:bg-[#7a000b] text-white px-4 py-2.5 text-xs font-semibold shadow-sm transition-colors cursor-pointer">
          <Plus size={14} /> Add Plan
        </button>
      </div>
      {error && !form && <p className="text-xs text-[#99000e] bg-[#fdf2f2] p-3 rounded-lg border border-[#fbd5d5]">{error}</p>}
      <div className="overflow-x-auto rounded-xl border border-[#eae3e0] bg-white shadow-sm">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#faf8f8] text-[#6f6264] border-b border-[#eae3e0] uppercase tracking-wider text-[10px] font-semibold">
            <tr>{["Order", "Name", "Slug", "Price", "Features", "Status", ""].map((h) => <th key={h} className="px-5 py-3.5">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-[#eae3e0]">
            {plans.length === 0 && <tr><td colSpan={7} className="px-5 py-8 text-center text-[#6f6264]">No plans configured.</td></tr>}
            {plans.map((p) => (
              <tr key={p.id} className="hover:bg-[#faf8f8] transition-colors">
                <td className="px-5 py-3.5 font-bold text-[#6f6264]">{p.order}</td>
                <td className="px-5 py-3.5 font-semibold text-[#1c1416]">{p.name}{p.badge && <span className="ml-2 text-[10px] font-bold bg-[#faf0f1] text-[#99000e] border border-[#fbd5d5] rounded px-1.5 py-0.5">{p.badge}</span>}</td>
                <td className="px-5 py-3.5 font-mono text-[#6f6264]">{p.slug}</td>
                <td className="px-5 py-3.5 font-medium text-[#1c1416]">{p.priceLabel} <span className="text-[#6f6264] font-normal">{p.unit}</span></td>
                <td className="px-5 py-3.5"><span className="px-2 py-0.5 rounded bg-[#faf8f8] border border-[#eae3e0] text-[#1c1416] font-medium">{p.features?.length || 0} features</span></td>
                <td className="px-5 py-3.5">
                  <div className="inline-flex items-center gap-2">
                    <button
                      onClick={() => toggleActive(p)}
                      className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors cursor-pointer ${p.active ? "bg-[#16a34a]" : "bg-[#d1d5db]"}`}
                      title={p.active ? "Deactivate" : "Activate"}
                    >
                      <span className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow transition-transform ${p.active ? "translate-x-[18px]" : "translate-x-0.5"}`} />
                    </button>
                    <span className={`text-[10px] font-bold uppercase tracking-wider ${p.active ? "text-[#16a34a]" : "text-[#6f6264]"}`}>
                      {p.active ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3.5 whitespace-nowrap space-x-3 text-right">
                  <button className="inline-flex items-center gap-1 text-[#99000e] hover:underline font-semibold" onClick={() => openEdit(p)}><Pencil size={13} /> Edit</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4" onClick={() => setForm(null)}>
          <form onSubmit={save} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-2xl bg-white p-6 space-y-4 shadow-xl border border-[#eae3e0] max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between border-b border-[#eae3e0] pb-3">
              <h2 className="text-base font-bold text-[#1c1416]">{editId ? "Edit Plan" : "New Plan"}</h2>
              <button type="button" onClick={() => setForm(null)} className="text-[#6f6264] hover:text-[#1c1416] text-lg font-bold">×</button>
            </div>
            {error && <p className="text-xs text-[#99000e] bg-[#fdf2f2] p-2.5 rounded-lg border border-[#fbd5d5]">{error}</p>}
            <div className="grid grid-cols-2 gap-3">
              <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Name *</label><input required minLength={2} className={input} value={form.name} onChange={set("name")} /></div>
              <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Slug (auto if empty)</label><input className={input} value={form.slug} onChange={set("slug")} placeholder="starter" /></div>
              <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Price (empty = Custom)</label><input type="number" min="0" className={input} value={form.price} onChange={set("price")} /></div>
              <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Price label</label><input className={input} value={form.priceLabel} onChange={set("priceLabel")} placeholder="auto" /></div>
              <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Unit</label><input className={input} value={form.unit} onChange={set("unit")} /></div>
              <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Badge</label><input className={input} value={form.badge} onChange={set("badge")} /></div>
              <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Order</label><input type="number" min="0" className={input} value={form.order} onChange={set("order")} /></div>
              <label className="flex items-center gap-2 text-xs font-semibold text-[#594d50] mt-6 cursor-pointer"><input type="checkbox" checked={form.active} onChange={(e) => setForm({ ...form, active: e.target.checked })} /> Active</label>
            </div>
            <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Tagline</label><input maxLength={160} className={input} value={form.tagline} onChange={set("tagline")} /></div>
            <div><label className="block text-xs font-semibold text-[#594d50] mb-1">Features (one per line)</label><textarea rows={5} className={input} value={form.features} onChange={set("features")} /></div>
            <div className="flex justify-end gap-2.5 pt-2 border-t border-[#eae3e0]">
              <button type="button" className="border border-[#eae3e0] rounded-lg px-4 py-2 text-xs font-semibold text-[#594d50] hover:bg-[#faf8f8]" onClick={() => setForm(null)}>Cancel</button>
              <button className="rounded-lg bg-[#99000e] hover:bg-[#7a000b] text-white px-5 py-2 text-xs font-semibold transition-colors">Save Plan</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
