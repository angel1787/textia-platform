"use client";

import { useState } from "react";
import { Rocket, CheckCircle2, Loader2 } from "lucide-react";

const LEVELS = [
  { code: "Starter", commission: "20%", months: "6 meses", requirement: "Nivel de entrada" },
  { code: "Pro", commission: "25%", months: "12 meses", requirement: "50 clientes activos" },
  { code: "Elite", commission: "30%", months: "12 meses", requirement: "200 clientes activos" },
  { code: "Ambassador", commission: "Hasta 35%", months: "12 meses", requirement: "Invitación manual" },
];

export default function PartnerApplyPage() {
  const [form, setForm] = useState({
    name: "", email: "", company: "", website: "", country: "", reason: "", audienceSize: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("loading");
    setError(null);
    try {
      const res = await fetch("/api/partners/apply", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Error al enviar la solicitud");
      setStatus("done");
    } catch (err: any) {
      setError(err.message);
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <main className="py-24 px-4">
        <div className="max-w-lg mx-auto text-center card p-10">
          <CheckCircle2 size={48} className="mx-auto text-emerald-500 mb-4" />
          <h1 className="font-display text-2xl font-bold text-surface-900 dark:text-white mb-2">
            Solicitud recibida
          </h1>
          <p className="text-surface-500 dark:text-surface-400">
            Revisamos las solicitudes en un plazo de 48–72h. Te avisaremos por email en cuanto tengamos una decisión.
          </p>
        </div>
      </main>
    );
  }

  return (
    <main className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-400 text-sm font-semibold mb-5">
            <Rocket size={14} /> Growth & Partnerships Program
          </div>
          <h1 className="font-display text-4xl font-black text-surface-900 dark:text-white mb-4">
            Gana comisión recurrente recomendando TextIA
          </h1>
          <p className="text-lg text-surface-500 dark:text-surface-400 max-w-xl mx-auto">
            Un enlace, un panel, comisiones reales. Así de simple.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {LEVELS.map((l) => (
            <div key={l.code} className="card p-5 text-center">
              <div className="font-display font-bold text-surface-900 dark:text-white mb-1">{l.code}</div>
              <div className="text-2xl font-black text-brand-600 dark:text-brand-400 mb-1">{l.commission}</div>
              <div className="text-xs text-surface-500 dark:text-surface-400">{l.months}</div>
              <div className="text-xs text-surface-400 dark:text-surface-500 mt-2">{l.requirement}</div>
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="card p-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <h2 className="font-display text-xl font-bold text-surface-900 dark:text-white mb-1">Solicitar acceso</h2>
            <p className="text-sm text-surface-500 dark:text-surface-400">Rellena el formulario y te contactamos en 48–72h.</p>
          </div>

          <Field label="Nombre o marca" required value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
          <Field label="Email" type="email" required value={form.email} onChange={(v) => setForm({ ...form, email: v })} />
          <Field label="Empresa (opcional)" value={form.company} onChange={(v) => setForm({ ...form, company: v })} />
          <Field label="Web o redes (opcional)" value={form.website} onChange={(v) => setForm({ ...form, website: v })} />
          <Field label="País" value={form.country} onChange={(v) => setForm({ ...form, country: v })} />
          <Field label="Alcance estimado (seguidores, visitas...)" value={form.audienceSize} onChange={(v) => setForm({ ...form, audienceSize: v })} />

          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
              ¿Por qué quieres ser partner de TextIA? <span className="text-red-500">*</span>
            </label>
            <textarea
              required
              minLength={10}
              rows={4}
              className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 px-4 py-3 text-sm"
              value={form.reason}
              onChange={(e) => setForm({ ...form, reason: e.target.value })}
            />
          </div>

          {error && <p className="sm:col-span-2 text-sm text-red-500">{error}</p>}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {status === "loading" && <Loader2 size={16} className="animate-spin" />}
              Enviar solicitud
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}

function Field({
  label, value, onChange, required, type = "text",
}: { label: string; value: string; onChange: (v: string) => void; required?: boolean; type?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-surface-700 dark:text-surface-300 mb-1.5">
        {label} {required && <span className="text-red-500">*</span>}
      </label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-surface-200 dark:border-surface-700 bg-white dark:bg-surface-900 px-4 py-2.5 text-sm"
      />
    </div>
  );
}
