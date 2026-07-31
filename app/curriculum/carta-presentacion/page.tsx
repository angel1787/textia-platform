"use client";

import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Copy, Check, Loader2, AlertCircle } from "lucide-react";
import LimitModal from "@/components/ui/LimitModal";
import ToolContent from "@/components/tools/ToolContent";

export default function CartaPresentacionPage() {
  const [form, setForm] = useState({
    nombre: "", puesto: "", empresa: "", sector: "",
    experiencia: "", habilidades: "", motivo: "",
  });
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showLimit, setShowLimit] = useState(false);

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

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
      if (!res.ok) { setError(data.error || "Error al generar la carta"); return; }
      setOutput(data.result);
    } catch { setError("Error de conexión."); }
    finally { setLoading(false); }
  };

  const inputClass = "input-base";
  const labelClass = "block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1";

  return (
    <ToolLayout toolId="carta-presentacion">
      <LimitModal open={showLimit} onClose={() => setShowLimit(false)} toolId="carta-presentacion" />

      <div className="mb-6">
        <div className="flex items-center gap-3">
          <div className="text-3xl">📩</div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-surface-900 dark:text-white">
              Carta de Presentación
            </h1>
            <p className="text-sm text-surface-500 dark:text-surface-400">
              Genera una carta personalizada y profesional con IA
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="tool-panel space-y-3">
            <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">Datos de la solicitud</h2>
            <div>
              <label className={labelClass}>Tu nombre completo *</label>
              <input className={inputClass} value={form.nombre} onChange={(e) => update("nombre", e.target.value)} placeholder="María García López" />
            </div>
            <div>
              <label className={labelClass}>Puesto al que aplicas *</label>
              <input className={inputClass} value={form.puesto} onChange={(e) => update("puesto", e.target.value)} placeholder="Diseñadora UX Senior" />
            </div>
            <div>
              <label className={labelClass}>Empresa</label>
              <input className={inputClass} value={form.empresa} onChange={(e) => update("empresa", e.target.value)} placeholder="Airbnb España" />
            </div>
            <div>
              <label className={labelClass}>Sector / industria</label>
              <input className={inputClass} value={form.sector} onChange={(e) => update("sector", e.target.value)} placeholder="Tecnología, turismo" />
            </div>
            <div>
              <label className={labelClass}>Experiencia relevante (breve)</label>
              <textarea className="textarea-base min-h-[70px]" value={form.experiencia} onChange={(e) => update("experiencia", e.target.value)} placeholder="3 años como diseñadora UX en startups fintech, liderando proyectos de onboarding…" />
            </div>
            <div>
              <label className={labelClass}>Habilidades destacadas</label>
              <input className={inputClass} value={form.habilidades} onChange={(e) => update("habilidades", e.target.value)} placeholder="Figma, investigación de usuarios, design systems" />
            </div>
            <div>
              <label className={labelClass}>¿Por qué esta empresa?</label>
              <textarea className="textarea-base min-h-[70px]" value={form.motivo} onChange={(e) => update("motivo", e.target.value)} placeholder="Admiro la misión de Airbnb de conectar personas y culturas…" />
            </div>
          </div>

          <button onClick={handleGenerate} disabled={loading || !form.nombre || !form.puesto} className="btn-primary w-full justify-center py-3 text-base">
            {loading ? <><Loader2 size={18} className="animate-spin" /> Generando carta…</> : <>📩 Generar carta con IA</>}
          </button>
        </div>

        <div className="tool-panel flex flex-col gap-3 min-h-[400px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wide">Carta generada</span>
            {output && (
              <button onClick={async () => { await navigator.clipboard.writeText(output); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="btn-ghost text-xs py-1 px-2">
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                {copied ? "¡Copiado!" : "Copiar"}
              </button>
            )}
          </div>
          {error && <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm"><AlertCircle size={14} />{error}</div>}
          {loading && <div className="flex-1 flex flex-col gap-3 pt-4">{[100, 85, 95, 70, 90].map((w, i) => <div key={i} className="skeleton h-4 rounded" style={{ width: `${w}%` }} />)}</div>}
          {output ? (
            <textarea readOnly value={output} className="textarea-base flex-1 min-h-[450px] text-sm bg-surface-50 dark:bg-surface-950/50" />
          ) : !loading && (
            <div className="flex-1 flex items-center justify-center text-surface-300 dark:text-surface-600 text-sm text-center">
              Rellena el formulario y pulsa<br />"Generar carta con IA"
            </div>
          )}
        </div>
      </div>

      <ToolContent
        heading="Carta de presentación generada con IA"
        intro="Redacta una carta de presentación personalizada a partir de los datos del puesto al que aplicas, tu experiencia y tus motivaciones. El resultado es una carta profesional, sin frases genéricas, adaptada a la empresa y al puesto concreto que indiques."
        howItWorks={[
          "Indica el puesto, la empresa y tu experiencia relevante.",
          "Explica brevemente por qué te interesa esa empresa en concreto.",
          "Genera la carta y cópiala para adjuntarla a tu candidatura.",
        ]}
        useCases={[
          { title: "Candidaturas espontáneas", description: "Redacta una carta convincente incluso cuando no respondes a una oferta publicada." },
          { title: "Cambio de sector", description: "Explica de forma clara por qué tu experiencia previa aporta valor en un sector nuevo." },
          { title: "Ofertas muy competidas", description: "Destaca lo que te diferencia frente a otros candidatos para un mismo puesto." },
          { title: "Ahorrar tiempo en candidaturas múltiples", description: "Genera cartas personalizadas rápidamente para varias ofertas distintas." },
        ]}
        faqs={[
          { question: "¿La carta es genérica o personalizada?", answer: "Se genera a partir de los datos concretos que introduces sobre el puesto, la empresa y tu experiencia, por lo que no es una plantilla genérica." },
          { question: "¿Debo revisarla antes de enviarla?", answer: "Sí, te recomendamos siempre leerla y ajustar detalles personales antes de enviarla a la empresa." },
          { question: "¿Qué campos son obligatorios?", answer: "Tu nombre y el puesto al que aplicas; el resto de campos son opcionales pero mejoran el resultado." },
          { question: "¿Cuántas cartas puedo generar gratis?", answer: "3 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
