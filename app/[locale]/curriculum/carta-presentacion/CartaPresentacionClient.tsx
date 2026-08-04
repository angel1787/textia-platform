"use client";

import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolContent from "@/components/tools/ToolContent";
import { Copy, Check, Loader2, AlertCircle } from "lucide-react";
import LimitModal from "@/components/ui/LimitModal";
import { AppLocale } from "@/lib/i18n/config";

interface Props {
  locale: AppLocale;
  dict: any;
}

export default function CartaPresentacionClient({ locale, dict }: Props) {
  const p = dict.toolPages["carta-presentacion"];

  const [form, setForm] = useState({
    nombre: "", puesto: "", empresa: "", sector: "",
    experiencia: "", habilidades: "", motivo: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showLimit, setShowLimit] = useState(false);

  const update = (k: string, v: string) => setForm((prev) => ({ ...prev, [k]: v }));

  const handleGenerate = async () => {
    if (!form.nombre || !form.puesto) return;
    setLoading(true); setError(null); setOutput("");
    try {
      const res = await fetch("/api/cv/generar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, tipo: "carta" }),
      });
      const data = await res.json();
      if (res.status === 429) { setShowLimit(true); return; }
      if (!res.ok) { setError(data.error || p.generateError); return; }
      setOutput(data.result);
    } catch { setError(p.connectionError); }
    finally { setLoading(false); }
  };

  const inputClass = "input-base";
  const labelClass = "block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1";

  return (
    <ToolLayout toolId="carta-presentacion" locale={locale} dict={dict}>
      <LimitModal open={showLimit} onClose={() => setShowLimit(false)} toolId="carta-presentacion" locale={locale} dict={dict} />

      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="text-3xl">📩</div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-surface-900 dark:text-white">
              {p.heroTitle}
            </h1>
            <p className="text-sm text-surface-500 dark:text-surface-400">
              {p.heroDescription}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="tool-panel space-y-3">
            <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">{p.sectionTitle}</h2>
            <div>
              <label className={labelClass}>{p.fullName}</label>
              <input className={inputClass} value={form.nombre} onChange={(e) => update("nombre", e.target.value)} placeholder={p.fullNamePh} />
            </div>
            <div>
              <label className={labelClass}>{p.position}</label>
              <input className={inputClass} value={form.puesto} onChange={(e) => update("puesto", e.target.value)} placeholder={p.positionPh} />
            </div>
            <div>
              <label className={labelClass}>{p.company}</label>
              <input className={inputClass} value={form.empresa} onChange={(e) => update("empresa", e.target.value)} placeholder={p.companyPh} />
            </div>
            <div>
              <label className={labelClass}>{p.sector}</label>
              <input className={inputClass} value={form.sector} onChange={(e) => update("sector", e.target.value)} placeholder={p.sectorPh} />
            </div>
            <div>
              <label className={labelClass}>{p.experience}</label>
              <textarea className="textarea-base min-h-[70px]" value={form.experiencia} onChange={(e) => update("experiencia", e.target.value)} placeholder={p.experiencePh} />
            </div>
            <div>
              <label className={labelClass}>{p.skills}</label>
              <input className={inputClass} value={form.habilidades} onChange={(e) => update("habilidades", e.target.value)} placeholder={p.skillsPh} />
            </div>
            <div>
              <label className={labelClass}>{p.motivation}</label>
              <textarea className="textarea-base min-h-[70px]" value={form.motivo} onChange={(e) => update("motivo", e.target.value)} placeholder={p.motivationPh} />
            </div>
          </div>

          <button onClick={handleGenerate} disabled={loading || !form.nombre || !form.puesto} className="btn-primary w-full justify-center py-3 text-base">
            {loading ? <><Loader2 size={18} className="animate-spin" /> {p.generating}</> : <>📩 {p.generateButton}</>}
          </button>
        </div>

        <div className="tool-panel flex flex-col gap-3 min-h-[400px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wide">{p.generatedLetter}</span>
            {output && (
              <button onClick={async () => { await navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="btn-ghost text-xs py-1 px-2">
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                {copied ? p.copied : p.copy}
              </button>
            )}
          </div>
          {error && <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm"><AlertCircle size={14} />{error}</div>}
          {loading && <div className="flex-1 flex flex-col gap-3 pt-4">{[100, 85, 95, 70, 90].map((w, i) => <div key={i} className="skeleton h-4 rounded" style={{ width: `${w}%` }} />)}</div>}
          {output ? (
            <textarea readOnly value={output} className="textarea-base flex-1 min-h-[450px] text-sm bg-surface-50 dark:bg-surface-950/50" />
          ) : !loading && (
            <div className="flex-1 flex items-center justify-center text-surface-300 dark:text-surface-600 text-sm text-center">
              {p.emptyState}<br />{p.emptyStateButton}
            </div>
          )}
        </div>
      </div>

      {p.content && (
        <ToolContent
          heading={p.content.heading}
          intro={p.content.intro}
          howItWorks={p.content.howItWorks}
          useCases={p.content.useCases}
          faqs={p.content.faqs}
        />
      )}
    </ToolLayout>
  );
}
