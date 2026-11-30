"use client";

import { useCallback, useEffect, useState } from "react";
import { api, STATUSES } from "../_lib/api";
import { Plus, Eye, Trash2, X } from "lucide-react";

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

  const load = useCallback(async () => {
    try {
      const d = await api("/leads", { params: { ...f, limit: 15 } });
      setLeads(d.leads); setMeta(d.meta); setError("");
    } catch (e) { setError(e.message); }
  }, [f]);

  useEffect(() => { load(); }, [load]);
  useEffect(() => { api("/plans/all").then((d) => setPlans(d.plans)).catch(() => {}); }, []);

  async function save() {
    setSaving(true);
    try {
      const source = sel.source === "Other" ? (sel.sourceOther || "Other") : sel.source;
      const d = await api(`/leads/${sel.id}`, { method: "PATCH", body: { status: sel.status, notes: sel.notes || "", source } });
      setLeads((ls) => ls.map((l) => (l.id === d.lead.id ? d.lead : l)));
      setSel(null);
    } catch (e) { setError(e.message); } finally { setSaving(false); }
  }

  async function handleAddLead(e) {
    e.preventDefault();
    setAdding(true);
    setError("");
    try {
      const source = newLead.source === "Other" ? (newLead.sourceOther || "Other") : newLead.source;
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

  const input = "rounded-lg border border-[#f0ece9] px-3.5 py-2 text-xs bg-white text-[#1c1416] focus:outline-none focus:border-[#b30e1e]";
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value, page: 1 });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold tracking-tight text-[#1c1416]">Leads</h1>
            <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-[#faf0f1] text-[#99000e] border border-[#fbd5d5]">
              {meta.total} Total
            </span>
          </div>
          <p className="text-xs text-[#6f6264] mt-1">
            Inquiries and contact details received from website visitors.
          </p>
        </div>

        <button
          onClick={() => { setError(""); setNewLeadOpen(true); }}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#99000e] hover:bg-[#7a000b] text-white px-4 py-2.5 text-xs font-semibold shadow-sm transition-colors cursor-pointer"
        >
          <Plus size={14} /> Add Lead
        </button>
      </div>

      <div className="flex flex-wrap gap-2.5 bg-white p-3.5 rounded-xl border border-[#eae3e0] shadow-sm">
        <input placeholder="Search name, email, phone, location..." className={`${input} w-72`} value={f.q} onChange={set("q")} />
        <select className={input} value={f.status} onChange={set("status")}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className={input} value={f.plan} onChange={set("plan")}>
          <option value="">All plans</option>
          {plans.map((p) => <option key={p.id} value={p.slug}>{p.name}</option>)}
        </select>
      </div>

      {error && !newLeadOpen && <p className="text-xs text-[#99000e] bg-[#fdf2f2] p-3 rounded-lg border border-[#fbd5d5]">{error}</p>}

      <div className="overflow-x-auto rounded-xl border border-[#eae3e0] bg-white shadow-sm">
        <table className="w-full text-xs text-left">
          <thead className="bg-[#faf8f8] text-[#6f6264] border-b border-[#eae3e0] uppercase tracking-wider text-[10px] font-semibold">
            <tr>{["Name", "Contact", "Location", "Plan", "AI Modules", "Status", "Date", ""].map((h) => <th key={h} className="px-5 py-3.5">{h}</th>)}</tr>
          </thead>
          <tbody className="divide-y divide-[#eae3e0]">
            {leads.length === 0 && <tr><td colSpan={8} className="px-5 py-8 text-center text-[#6f6264]">No leads found.</td></tr>}
            {leads.map((l) => (
              <tr key={l.id} className="hover:bg-[#faf8f8] transition-colors">
                <td className="px-5 py-3.5 font-semibold text-[#1c1416]">{l.firstName}</td>
                <td className="px-5 py-3.5 text-[#594d50]">{l.email}<br /><span className="text-[#6f6264] text-[11px]">{l.phone}</span></td>
                <td className="px-5 py-3.5 text-[#594d50]">{l.location}</td>
                <td className="px-5 py-3.5">
                  <span className="inline-block px-2 py-0.5 rounded text-[11px] font-medium bg-[#faf8f8] border border-[#eae3e0] text-[#1c1416]">
                    {l.plan?.name || "General"}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  {l.aiModules && l.aiModules.length > 0 ? (
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-[#faf0f1] text-[#99000e] border border-[#fbd5d5]" title={l.aiModules.join(", ")}>
                      {l.aiModules.length} selected
                    </span>
                  ) : (
                    <span className="text-[11px] text-[#8c787b]">None</span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
                    l.status === "new" ? "bg-[#faf0f1] text-[#99000e] border border-[#fbd5d5]" :
                    l.status === "qualified" ? "bg-[#f0fdf4] text-[#16a34a] border border-[#bbf7d0]" :
                    "bg-[#faf8f8] text-[#6f6264] border border-[#eae3e0]"
                  }`}>
                    {l.status}
                  </span>
                </td>
                <td className="px-5 py-3.5 text-[#6f6264]">{new Date(l.createdAt).toLocaleString()}</td>
                <td className="px-5 py-3.5 text-right">
                  <button className="inline-flex items-center gap-1 text-[#99000e] hover:underline font-semibold" title={`${l.firstName} · ${l.email} · ${l.phone} · ${l.location} · ${l.status} · ${new Date(l.createdAt).toLocaleString()}`} onClick={() => setSel({ ...l })}><Eye size={13} /> View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex items-center justify-between text-xs text-[#6f6264]">
        <span>Page {meta.page} of {meta.pages}</span>
        <div className="flex gap-2">
          <button disabled={meta.page <= 1} onClick={() => setF({ ...f, page: f.page - 1 })} className="border border-[#eae3e0] bg-white rounded-lg px-3 py-1.5 disabled:opacity-40 hover:bg-[#faf8f8]">Prev</button>
          <button disabled={meta.page >= meta.pages} onClick={() => setF({ ...f, page: f.page + 1 })} className="border border-[#eae3e0] bg-white rounded-lg px-3 py-1.5 disabled:opacity-40 hover:bg-[#faf8f8]">Next</button>
        </div>
      </div>

      {newLeadOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4" onClick={() => setNewLeadOpen(false)}>
          <form onSubmit={handleAddLead} onClick={(e) => e.stopPropagation()} className="w-full max-w-lg rounded-2xl bg-white p-6 space-y-4 shadow-xl border border-[#eae3e0] max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between border-b border-[#eae3e0] pb-3">
              <div>
                <h2 className="text-base font-bold text-[#1c1416]">Add New Lead</h2>
                <p className="text-xs text-[#6f6264]">Record a manual client or inquiry</p>
              </div>
              <button type="button" onClick={() => setNewLeadOpen(false)} className="text-[#6f6264] hover:text-[#1c1416] text-lg font-bold">×</button>
            </div>
            {error && <p className="text-xs text-[#99000e] bg-[#fdf2f2] p-2.5 rounded-lg border border-[#fbd5d5]">{error}</p>}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">First Name *</label>
                <input required className={`${input} w-full`} value={newLead.firstName} onChange={(e) => setNewLead({ ...newLead, firstName: e.target.value })} placeholder="Contact Name" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">Email *</label>
                <input type="email" required className={`${input} w-full`} value={newLead.email} onChange={(e) => setNewLead({ ...newLead, email: e.target.value })} placeholder="name@company.com" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">Phone *</label>
                <input required className={`${input} w-full`} value={newLead.phone} onChange={(e) => setNewLead({ ...newLead, phone: e.target.value })} placeholder="+91 9876543210" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">Business Type</label>
                <select className={`${input} w-full`} value={newLead.businessType} onChange={(e) => setNewLead({ ...newLead, businessType: e.target.value })}>
                  <option value="Retail">Retail</option>
                  <option value="Supermarket">Supermarket</option>
                  <option value="Pharmacy">Pharmacy</option>
                  <option value="Restaurant or café">Restaurant or café</option>
                  <option value="Warehouse">Warehouse</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">Location *</label>
                <input required className={`${input} w-full`} value={newLead.location} onChange={(e) => setNewLead({ ...newLead, location: e.target.value })} placeholder="City, Location" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">Interested Plan</label>
                <select className={`${input} w-full`} value={newLead.plan} onChange={(e) => setNewLead({ ...newLead, plan: e.target.value })}>
                  <option value="">None / Custom</option>
                  {plans.map((p) => <option key={p.id} value={p.slug}>{p.name}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">Lead Source</label>
                <select className={`${input} w-full`} value={newLead.source} onChange={(e) => setNewLead({ ...newLead, source: e.target.value })}>
                  <option value="Direct (Contact Form)">Direct (Contact Form)</option>
                  <option value="Business Team">Business Team</option>
                  <option value="Marketing Team">Marketing Team</option>
                  <option value="Referral">Referral</option>
                  <option value="Social Media">Social Media</option>
                  <option value="Other">Other (specify)</option>
                </select>
              </div>
            </div>
            {newLead.source === "Other" && (
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">Specify Source</label>
                <input className={`${input} w-full`} value={newLead.sourceOther} onChange={(e) => setNewLead({ ...newLead, sourceOther: e.target.value })} placeholder="Enter source" />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-[#594d50] mb-1">Notes / Requirement</label>
              <textarea rows={3} className={`${input} w-full`} value={newLead.message} onChange={(e) => setNewLead({ ...newLead, message: e.target.value })} placeholder="Details..." />
            </div>
            <div className="flex justify-end gap-2.5 pt-2 border-t border-[#eae3e0]">
              <button type="button" className="border border-[#eae3e0] rounded-lg px-4 py-2 text-xs font-semibold text-[#594d50] hover:bg-[#faf8f8]" onClick={() => setNewLeadOpen(false)}>Cancel</button>
              <button disabled={adding} className="rounded-lg bg-[#99000e] hover:bg-[#7a000b] text-white px-5 py-2 text-xs font-semibold disabled:opacity-50 transition-colors">
                {adding ? "Adding..." : "Create Lead"}
              </button>
            </div>
          </form>
        </div>
      )}

      {sel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-xs p-4" onClick={() => setSel(null)}>
          <div className="w-full max-w-lg rounded-2xl bg-white p-6 space-y-4 max-h-[90vh] overflow-auto border border-[#eae3e0] shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-[#eae3e0] pb-3">
              <h2 className="text-base font-bold text-[#1c1416]">{sel.firstName}</h2>
              <button onClick={() => setSel(null)} className="text-[#6f6264] hover:text-[#1c1416] text-lg font-bold">×</button>
            </div>
            <dl className="grid grid-cols-3 gap-y-2 text-xs">
              {[["Email", sel.email], ["Phone", sel.phone], ["Business", sel.businessType], ["Location", sel.location],
                ["Plan", sel.plan?.name ? `${sel.plan.name} (${sel.plan.priceLabel || ""})` : "-"],
                ["AI Modules", sel.aiModules && sel.aiModules.length > 0 ? sel.aiModules.join(", ") : "None selected"],
                ["Message", sel.message]].map(([k, v]) => (
                <div key={k} className="contents"><dt className="text-[#6f6264] font-medium">{k}</dt><dd className="col-span-2 text-[#1c1416] font-semibold">{v || "-"}</dd></div>
              ))}
            </dl>
            {sel.aiModules && sel.aiModules.length > 0 && (
              <div className="pt-2">
                <span className="block text-xs font-semibold text-[#594d50] mb-1.5">Selected AI Modules ({sel.aiModules.length}):</span>
                <div className="flex flex-wrap gap-1.5">
                  {sel.aiModules.map((m) => (
                    <span key={m} className="px-2 py-0.5 rounded text-[11px] font-medium bg-[#faf0f1] text-[#99000e] border border-[#fbd5d5]">
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-[#594d50] mb-1">Status</label>
              <select className={`${input} w-full`} value={sel.status} onChange={(e) => setSel({ ...sel, status: e.target.value })}>
                {STATUSES.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#594d50] mb-1">Lead Source</label>
              <select className={`${input} w-full`} value={sel.source || ""} onChange={(e) => setSel({ ...sel, source: e.target.value })}>
                <option value="Direct (Contact Form)">Direct (Contact Form)</option>
                <option value="Business Team">Business Team</option>
                <option value="Marketing Team">Marketing Team</option>
                <option value="Referral">Referral</option>
                <option value="Social Media">Social Media</option>
                <option value="Other">Other (specify)</option>
              </select>
            </div>
            {sel.source === "Other" && (
              <div>
                <label className="block text-xs font-semibold text-[#594d50] mb-1">Specify Source</label>
                <input className={`${input} w-full`} value={sel.sourceOther || ""} onChange={(e) => setSel({ ...sel, sourceOther: e.target.value })} placeholder="Enter source" />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-[#594d50] mb-1">Internal Notes</label>
              <textarea rows={4} maxLength={2000} className={`${input} w-full`} value={sel.notes || ""} onChange={(e) => setSel({ ...sel, notes: e.target.value })} />
            </div>
            <div className="flex justify-end gap-2.5 pt-2 border-t border-[#eae3e0]">
              <button className="border border-[#eae3e0] rounded-lg px-4 py-2 text-xs font-semibold text-[#594d50] hover:bg-[#faf8f8]" onClick={() => setSel(null)}>Cancel</button>
              <button disabled={saving} className="rounded-lg bg-[#99000e] hover:bg-[#7a000b] text-white px-5 py-2 text-xs font-semibold disabled:opacity-50 transition-colors" onClick={save}>{saving ? "Saving..." : "Save Changes"}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
