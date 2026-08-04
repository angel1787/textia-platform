"use client";

import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import ToolContent from "@/components/tools/ToolContent";
import { Copy, Check, Loader2, AlertCircle, Plus, Trash2 } from "lucide-react";
import LimitModal from "@/components/ui/LimitModal";
import { AppLocale } from "@/lib/i18n/config";

interface Experience {
  empresa: string;
  puesto: string;
  periodo: string;
  descripcion: string;
}

interface Props {
  locale: AppLocale;
  dict: any;
}

export default function GeneradorCVClient({ locale, dict }: Props) {
  const p = dict.toolPages["generador-cv"];

  const [form, setForm] = useState({
    nombre: "",
    email: "",
    telefono: "",
    ciudad: "",
    linkedin: "",
    perfil: "",
    habilidades: "",
    formacion: "",
    idiomas: "",
  });
  const [experiences, setExperiences] = useState<Experience[]>([
    { empresa: "", puesto: "", periodo: "", descripcion: "" },
  ]);
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showLimit, setShowLimit] = useState(false);

  const update = (k: string, v: string) => setForm((prev) => ({ ...prev, [k]: v }));

  const addExp = () =>
    setExperiences((prev) => [...prev, { empresa: "", puesto: "", periodo: "", descripcion: "" }]);

  const removeExp = (i: number) =>
    setExperiences((prev) => prev.filter((_, idx) => idx !== i));

  const updateExp = (i: number, k: keyof Experience, v: string) =>
    setExperiences((prev) => prev.map((e, idx) => (idx === i ? { ...e, [k]: v } : e)));

  const handleGenerate = async () => {
    if (!form.nombre || !form.email) return;
    setLoading(true);
    setError(null);
    setOutput("");

    try {
      const res = await fetch("/api/cv/generar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, experiencias: experiences }),
      });

      const data = await res.json();
      if (res.status === 429) { setShowLimit(true); return; }
      if (!res.ok) { setError(data.error || p.generateError); return; }
      setOutput(data.result);
    } catch {
      setError(p.connectionError);
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const inputClass = "input-base";
  const labelClass = "block text-xs font-semibold text-surface-600 dark:text-surface-400 mb-1";

  return (
    <ToolLayout toolId="generador-cv" locale={locale} dict={dict}>
      <LimitModal open={showLimit} onClose={() => setShowLimit(false)} toolId="generador-cv" locale={locale} dict={dict} />

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="text-3xl">📊</div>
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
        {/* Form */}
        <div className="space-y-5">

          {/* Personal data */}
          <div className="tool-panel space-y-4">
            <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">
              {p.personalData}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>{p.fullName}</label>
                <input className={inputClass} value={form.nombre} onChange={(e) => update("nombre", e.target.value)} placeholder={p.fullNamePh} />
              </div>
              <div>
                <label className={labelClass}>{p.email}</label>
                <input className={inputClass} type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder={p.emailPh} />
              </div>
              <div>
                <label className={labelClass}>{p.phone}</label>
                <input className={inputClass} value={form.telefono} onChange={(e) => update("telefono", e.target.value)} placeholder={p.phonePh} />
              </div>
              <div>
                <label className={labelClass}>{p.city}</label>
                <input className={inputClass} value={form.ciudad} onChange={(e) => update("ciudad", e.target.value)} placeholder={p.cityPh} />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>{p.linkedin}</label>
                <input className={inputClass} value={form.linkedin} onChange={(e) => update("linkedin", e.target.value)} placeholder={p.linkedinPh} />
              </div>
            </div>
          </div>

          {/* Profile */}
          <div className="tool-panel space-y-3">
            <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">
              {p.profileSection}
            </h2>
            <div>
              <label className={labelClass}>{p.profileLabel}</label>
              <textarea
                className="textarea-base min-h-[80px]"
                value={form.perfil}
                onChange={(e) => update("perfil", e.target.value)}
                placeholder={p.profilePh}
              />
            </div>
          </div>

          {/* Experience */}
          <div className="tool-panel space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">
                {p.experienceSection}
              </h2>
              <button onClick={addExp} className="btn-ghost text-xs py-1 px-2">
                <Plus size={13} /> {p.add}
              </button>
            </div>
            {experiences.map((exp, i) => (
              <div key={i} className="space-y-2 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-surface-500">{p.experience} {i + 1}</span>
                  {experiences.length > 1 && (
                    <button onClick={() => removeExp(i)} className="btn-ghost text-xs py-0.5 px-1.5 text-red-500">
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass}>{p.company}</label>
                    <input className={inputClass} value={exp.empresa} onChange={(e) => updateExp(i, "empresa", e.target.value)} placeholder={p.companyPh} />
                  </div>
                  <div>
                    <label className={labelClass}>{p.position}</label>
                    <input className={inputClass} value={exp.puesto} onChange={(e) => updateExp(i, "puesto", e.target.value)} placeholder={p.positionPh} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>{p.period}</label>
                    <input className={inputClass} value={exp.periodo} onChange={(e) => updateExp(i, "periodo", e.target.value)} placeholder={p.periodPh} />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>{p.taskDescription}</label>
                    <textarea
                      className="textarea-base min-h-[60px]"
                      value={exp.descripcion}
                      onChange={(e) => updateExp(i, "descripcion", e.target.value)}
                      placeholder={p.taskDescriptionPh}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education, skills, languages */}
          <div className="tool-panel space-y-3">
            <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">
              {p.educationSection}
            </h2>
            <div>
              <label className={labelClass}>{p.education}</label>
              <textarea className="textarea-base min-h-[60px]" value={form.formacion} onChange={(e) => update("formacion", e.target.value)} placeholder={p.educationPh} />
            </div>
            <div>
              <label className={labelClass}>{p.skills}</label>
              <input className={inputClass} value={form.habilidades} onChange={(e) => update("habilidades", e.target.value)} placeholder={p.skillsPh} />
            </div>
            <div>
              <label className={labelClass}>{p.languages}</label>
              <input className={inputClass} value={form.idiomas} onChange={(e) => update("idiomas", e.target.value)} placeholder={p.languagesPh} />
            </div>
          </div>

          {/* Generate button */}
          <button
            onClick={handleGenerate}
            disabled={loading || !form.nombre || !form.email}
            className="btn-primary w-full justify-center py-3 text-base"
          >
            {loading ? (
              <><Loader2 size={18} className="animate-spin" /> {p.generating}</>
            ) : (
              <>📊 {p.generateButton}</>
            )}
          </button>
        </div>

        {/* Output */}
        <div className="tool-panel flex flex-col gap-3 min-h-[400px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wide">
              {p.yourCv}
            </span>
            {output && (
              <button onClick={handleCopy} className="btn-ghost text-xs py-1 px-2">
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                {copied ? p.copied : p.copy}
              </button>
            )}
          </div>

          {error && (
            <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm">
              <AlertCircle size={14} /> {error}
            </div>
          )}

          {loading && (
            <div className="flex-1 flex flex-col gap-3 pt-4">
              {[100, 85, 95, 70, 90, 75].map((w, i) => (
                <div key={i} className="skeleton h-4 rounded" style={{ width: `${w}%` }} />
              ))}
            </div>
          )}

          {output ? (
            <textarea
              readOnly
              value={output}
              className="textarea-base flex-1 min-h-[500px] font-mono text-xs bg-surface-50 dark:bg-surface-950/50"
            />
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
