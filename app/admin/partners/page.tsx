"use client";

import { useState, useEffect, useCallback } from "react";
import {
  Lock, Search, Download, Users, TrendingUp, Wallet, Percent,
  ShieldOff, ShieldCheck, MessageSquarePlus, Loader2, X,
} from "lucide-react";

interface PartnerRow {
  id: string; name: string; email: string; company: string | null;
  status: "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED";
  levelCode: "STARTER" | "PRO" | "ELITE" | "AMBASSADOR";
  referralCode: string; createdAt: string;
  stats: { totalClicks: number; totalSignups: number; totalConversions: number; activeCustomers: number; totalCommission: number; totalPending: number } | null;
  application: { reason: string; audienceSize: string | null } | null;
}

interface Kpis {
  activePartners: number; registeredPartners: number; customersGenerated: number;
  conversionRate: number; totalCommissionGenerated: number;
}

const STATUS_LABEL: Record<string, string> = { PENDING: "Pendiente", APPROVED: "Aprobado", REJECTED: "Rechazado", SUSPENDED: "Suspendido" };
const STATUS_COLOR: Record<string, string> = {
  PENDING: "bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-400",
  APPROVED: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-400",
  REJECTED: "bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-400",
  SUSPENDED: "bg-surface-200 text-surface-600 dark:bg-surface-800 dark:text-surface-400",
};

export default function AdminPartnersPage() {
  const [secret, setSecret] = useState("");
  const [authenticated, setAuthenticated] = useState(false);
  const [authError, setAuthError] = useState(false);

  const [partners, setPartners] = useState<PartnerRow[]>([]);
  const [kpis, setKpis] = useState<Kpis | null>(null);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState<PartnerRow | null>(null);
  const [noteText, setNoteText] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("adminSecret");
    if (saved) { setSecret(saved); setAuthenticated(true); }
  }, []);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      if (statusFilter) params.set("status", statusFilter);
      const res = await fetch(`/api/admin/partners?${params}`, { headers: { "x-admin-secret": secret } });
      if (res.status === 401) { setAuthenticated(false); setAuthError(true); return; }
      const data = await res.json();
      setPartners(data.partners);
      setKpis(data.kpis);
    } finally {
      setLoading(false);
    }
  }, [secret, q, statusFilter]);

  useEffect(() => { if (authenticated) void load(); }, [authenticated, load]);

  function handleAuth(e: React.FormEvent) {
    e.preventDefault();
    localStorage.setItem("adminSecret", secret);
    setAuthenticated(true);
    setAuthError(false);
  }

  async function changeStatus(p: PartnerRow, status: "APPROVED" | "SUSPENDED") {
    await fetch(`/api/admin/partners/${p.id}/status`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-secret": secret },
      body: JSON.stringify({ status }),
    });
    void load();
  }

  async function changeLevel(p: PartnerRow, levelCode: string) {
    await fetch(`/api/admin/partners/${p.id}/level`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-secret": secret },
      body: JSON.stringify({ levelCode }),
    });
    void load();
  }

  async function decideApplication(p: PartnerRow, action: "approve" | "reject") {
    await fetch(`/api/admin/partners/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json", "x-admin-secret": secret },
      body: JSON.stringify({ action, reviewedByEmail: "admin@textia.online" }),
    });
    void load();
  }

  async function addNote() {
    if (!selected || !noteText.trim()) return;
    await fetch(`/api/admin/partners/${selected.id}/notes`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-admin-secret": secret },
      body: JSON.stringify({ authorEmail: "admin@textia.online", body: noteText }),
    });
    setNoteText("");
  }

  function exportCsv() {
    window.open(`/api/admin/partners/export`, "_blank");
  }

  if (!authenticated) {
    return (
      <main className="py-24 px-4">
        <div className="max-w-sm mx-auto card p-8">
          <Lock size={24} className="text-brand-500 mb-3" />
          <h1 className="font-display text-xl font-bold text-surface-900 dark:text-white mb-4">Acceso administrador</h1>
          <form onSubmit={handleAuth} className="space-y-3">
            <input
              type="password"
              placeholder="Clave de administrador"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 px-4 py-2.5 text-sm"
            />
            {authError && <p className="text-sm text-red-500">Clave incorrecta.</p>}
            <button className="w-full px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm">Entrar</button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="py-10 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
          <h1 className="font-display text-2xl font-bold text-surface-900 dark:text-white">Partners — CRM</h1>
          <button onClick={exportCsv} className="text-sm px-4 py-2 rounded-xl border border-surface-200 dark:border-surface-700 flex items-center gap-2">
            <Download size={14} /> Exportar CSV
          </button>
        </div>

        {kpis && (
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
            <Kpi icon={Users} label="Partners activos" value={kpis.activePartners} />
            <Kpi icon={Users} label="Registrados" value={kpis.registeredPartners} />
            <Kpi icon={TrendingUp} label="Clientes generados" value={kpis.customersGenerated} />
            <Kpi icon={Percent} label="Conversión" value={`${kpis.conversionRate}%`} />
            <Kpi icon={Wallet} label="Comisión generada" value={`${kpis.totalCommissionGenerated.toFixed(2)}€`} />
          </div>
        )}

        <div className="flex flex-wrap gap-3 mb-4">
          <div className="relative flex-1 min-w-[220px]">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
            <input
              placeholder="Buscar por nombre, email, código..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 text-sm"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-3 py-2 rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 text-sm"
          >
            <option value="">Todos los estados</option>
            {Object.keys(STATUS_LABEL).map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
          </select>
          <button onClick={load} className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium">Buscar</button>
        </div>

        <div className="card overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-left text-xs text-surface-400 border-b border-surface-200 dark:border-surface-700">
              <tr>
                <th className="p-3">Partner</th>
                <th className="p-3">Estado</th>
                <th className="p-3">Nivel</th>
                <th className="p-3">Clicks</th>
                <th className="p-3">Clientes</th>
                <th className="p-3">Comisión</th>
                <th className="p-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {loading && <tr><td colSpan={7} className="p-6 text-center"><Loader2 className="animate-spin inline" size={18} /></td></tr>}
              {!loading && partners.map((p) => (
                <tr key={p.id} className="border-b border-surface-100 dark:border-surface-800 hover:bg-surface-50 dark:hover:bg-surface-800/50">
                  <td className="p-3">
                    <button className="text-left" onClick={() => setSelected(p)}>
                      <div className="font-medium text-surface-900 dark:text-white">{p.name}</div>
                      <div className="text-xs text-surface-400">{p.email} · {p.referralCode}</div>
                    </button>
                  </td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${STATUS_COLOR[p.status]}`}>{STATUS_LABEL[p.status]}</span>
                  </td>
                  <td className="p-3">
                    <select
                      value={p.levelCode}
                      onChange={(e) => changeLevel(p, e.target.value)}
                      className="text-xs rounded-lg border border-surface-200 dark:border-surface-700 bg-transparent px-2 py-1"
                    >
                      {["STARTER", "PRO", "ELITE", "AMBASSADOR"].map((l) => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </td>
                  <td className="p-3">{p.stats?.totalClicks ?? 0}</td>
                  <td className="p-3">{p.stats?.activeCustomers ?? 0}</td>
                  <td className="p-3">{(p.stats?.totalCommission ?? 0).toFixed(2)}€</td>
                  <td className="p-3">
                    <div className="flex items-center gap-1.5">
                      {p.status === "PENDING" && (
                        <>
                          <button onClick={() => decideApplication(p, "approve")} className="text-xs px-2 py-1 rounded-lg bg-emerald-600 text-white">Aprobar</button>
                          <button onClick={() => decideApplication(p, "reject")} className="text-xs px-2 py-1 rounded-lg bg-red-600 text-white">Rechazar</button>
                        </>
                      )}
                      {p.status === "APPROVED" && (
                        <button onClick={() => changeStatus(p, "SUSPENDED")} title="Suspender" className="p-1.5 rounded-lg border border-surface-200 dark:border-surface-700">
                          <ShieldOff size={14} />
                        </button>
                      )}
                      {p.status === "SUSPENDED" && (
                        <button onClick={() => changeStatus(p, "APPROVED")} title="Reactivar" className="p-1.5 rounded-lg border border-surface-200 dark:border-surface-700">
                          <ShieldCheck size={14} />
                        </button>
                      )}
                      <button onClick={() => setSelected(p)} title="Notas" className="p-1.5 rounded-lg border border-surface-200 dark:border-surface-700">
                        <MessageSquarePlus size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {!loading && partners.length === 0 && (
                <tr><td colSpan={7} className="p-6 text-center text-surface-400">Sin resultados.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50" onClick={() => setSelected(null)}>
          <div className="card p-6 max-w-lg w-full max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-lg text-surface-900 dark:text-white">{selected.name}</h2>
              <button onClick={() => setSelected(null)}><X size={18} /></button>
            </div>
            <p className="text-sm text-surface-500 mb-1">{selected.email}</p>
            {selected.application?.reason && (
              <p className="text-sm text-surface-600 dark:text-surface-300 mb-4 italic">"{selected.application.reason}"</p>
            )}
            <div className="space-y-2 mb-4">
              <textarea
                placeholder="Añadir nota interna..."
                value={noteText}
                onChange={(e) => setNoteText(e.target.value)}
                rows={3}
                className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 px-3 py-2 text-sm"
              />
              <button onClick={addNote} className="px-4 py-2 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-sm font-medium">Guardar nota</button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

function Kpi({ icon: Icon, label, value }: { icon: any; label: string; value: string | number }) {
  return (
    <div className="card p-4">
      <Icon size={16} className="text-brand-500 mb-2" />
      <div className="text-xl font-black text-surface-900 dark:text-white">{value}</div>
      <div className="text-xs text-surface-500 dark:text-surface-400">{label}</div>
    </div>
  );
}
