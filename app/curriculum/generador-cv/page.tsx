"use client";

import { useState } from "react";
import ToolLayout from "@/components/tools/ToolLayout";
import { Copy, Check, Loader2, AlertCircle, Plus, Trash2 } from "lucide-react";
import LimitModal from "@/components/ui/LimitModal";
import ToolContent from "@/components/tools/ToolContent";

interface Experience {
  empresa: string;
  puesto: string;
  periodo: string;
  descripcion: string;
}

export default function GeneradorCVPage() {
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

  const update = (k: string, v: string) => setForm((p) => ({ ...p, [k]: v }));

  const addExp = () =>
    setExperiences((p) => [...p, { empresa: "", puesto: "", periodo: "", descripcion: "" }]);

  const removeExp = (i: number) =>
    setExperiences((p) => p.filter((_, idx) => idx !== i));

  const updateExp = (i: number, k: keyof Experience, v: string) =>
    setExperiences((p) => p.map((e, idx) => (idx === i ? { ...e, [k]: v } : e)));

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
      if (!res.ok) { setError(data.error || "Error al generar el CV"); return; }
      setOutput(data.result);
    } catch {
      setError("Error de conexión. Inténtalo de nuevo.");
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
    <ToolLayout toolId="generador-cv">
      <LimitModal open={showLimit} onClose={() => setShowLimit(false)} toolId="generador-cv" />

      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="text-3xl">📊</div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-surface-900 dark:text-white">
              Generador de CV con IA
            </h1>
            <p className="text-sm text-surface-500 dark:text-surface-400">
              Completa el formulario y la IA redactará tu currículum profesional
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
              Datos personales
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className={labelClass}>Nombre completo *</label>
                <input className={inputClass} value={form.nombre} onChange={(e) => update("nombre", e.target.value)} placeholder="María García López" />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input className={inputClass} type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="maria@email.com" />
              </div>
              <div>
                <label className={labelClass}>Teléfono</label>
                <input className={inputClass} value={form.telefono} onChange={(e) => update("telefono", e.target.value)} placeholder="+34 600 000 000" />
              </div>
              <div>
                <label className={labelClass}>Ciudad</label>
                <input className={inputClass} value={form.ciudad} onChange={(e) => update("ciudad", e.target.value)} placeholder="Madrid, España" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelClass}>LinkedIn (URL)</label>
                <input className={inputClass} value={form.linkedin} onChange={(e) => update("linkedin", e.target.value)} placeholder="linkedin.com/in/maria-garcia" />
              </div>
            </div>
          </div>

          {/* Profile */}
          <div className="tool-panel space-y-3">
            <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">
              Perfil profesional
            </h2>
            <div>
              <label className={labelClass}>Describe brevemente tu perfil y objetivos</label>
              <textarea
                className="textarea-base min-h-[80px]"
                value={form.perfil}
                onChange={(e) => update("perfil", e.target.value)}
                placeholder="Profesional con 5 años de experiencia en marketing digital, especializada en SEO y redes sociales…"
              />
            </div>
          </div>

          {/* Experience */}
          <div className="tool-panel space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">
                Experiencia laboral
              </h2>
              <button onClick={addExp} className="btn-ghost text-xs py-1 px-2">
                <Plus size={13} /> Añadir
              </button>
            </div>
            {experiences.map((exp, i) => (
              <div key={i} className="space-y-2 p-3 rounded-xl bg-surface-50 dark:bg-surface-800/50 border border-surface-200 dark:border-surface-700">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-surface-500">Experiencia {i + 1}</span>
                  {experiences.length > 1 && (
                    <button onClick={() => removeExp(i)} className="btn-ghost text-xs py-0.5 px-1.5 text-red-500">
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className={labelClass}>Empresa</label>
                    <input className={inputClass} value={exp.empresa} onChange={(e) => updateExp(i, "empresa", e.target.value)} placeholder="Google España" />
                  </div>
                  <div>
                    <label className={labelClass}>Puesto</label>
                    <input className={inputClass} value={exp.puesto} onChange={(e) => updateExp(i, "puesto", e.target.value)} placeholder="Marketing Manager" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Período</label>
                    <input className={inputClass} value={exp.periodo} onChange={(e) => updateExp(i, "periodo", e.target.value)} placeholder="Ene 2022 – Actualidad" />
                  </div>
                  <div className="sm:col-span-2">
                    <label className={labelClass}>Descripción de tareas</label>
                    <textarea
                      className="textarea-base min-h-[60px]"
                      value={exp.descripcion}
                      onChange={(e) => updateExp(i, "descripcion", e.target.value)}
                      placeholder="Gestión de campañas SEM, análisis de KPIs, coordinación de equipo de 5 personas…"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Education, skills, languages */}
          <div className="tool-panel space-y-3">
            <h2 className="font-bold text-sm text-surface-700 dark:text-surface-300 uppercase tracking-wide">
              Formación, habilidades e idiomas
            </h2>
            <div>
              <label className={labelClass}>Formación académica</label>
              <textarea className="textarea-base min-h-[60px]" value={form.formacion} onChange={(e) => update("formacion", e.target.value)} placeholder="Grado en Marketing, Universidad Complutense de Madrid, 2018. Máster en SEO, 2020." />
            </div>
            <div>
              <label className={labelClass}>Habilidades técnicas y blandas</label>
              <input className={inputClass} value={form.habilidades} onChange={(e) => update("habilidades", e.target.value)} placeholder="Google Analytics, SEMrush, Excel avanzado, liderazgo, trabajo en equipo…" />
            </div>
            <div>
              <label className={labelClass}>Idiomas</label>
              <input className={inputClass} value={form.idiomas} onChange={(e) => update("idiomas", e.target.value)} placeholder="Español (nativo), Inglés (C1), Francés (B1)" />
            </div>
          </div>

          {/* Generate button */}
          <button
            onClick={handleGenerate}
            disabled={loading || !form.nombre || !form.email}
            className="btn-primary w-full justify-center py-3 text-base"
          >
            {loading ? (
              <><Loader2 size={18} className="animate-spin" /> Generando CV…</>
            ) : (
              <>📊 Generar CV con IA</>
            )}
          </button>
        </div>

        {/* Output */}
        <div className="tool-panel flex flex-col gap-3 min-h-[400px]">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wide">
              Tu CV generado
            </span>
            {output && (
              <button onClick={handleCopy} className="btn-ghost text-xs py-1 px-2">
                {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} />}
                {copied ? "¡Copiado!" : "Copiar"}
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
              Rellena el formulario y pulsa<br />"Generar CV con IA"
            </div>
          )}
        </div>
      </div>

      <ToolContent
        heading="Generador de currículum con inteligencia artificial"
        intro="Completa un formulario sencillo con tus datos, experiencia y formación, y la IA redacta un currículum profesional y bien estructurado, listo para copiar y adaptar a cualquier plantilla. Ideal si necesitas actualizar tu CV rápido o si no sabes cómo redactar tu experiencia de forma atractiva."
        howItWorks={[
          "Rellena tus datos personales, perfil profesional, experiencia y formación.",
          "Pulsa \"Generar CV con IA\".",
          "Copia el resultado y pégalo en tu plantilla de CV favorita, o úsalo tal cual.",
        ]}
        useCases={[
          { title: "Primer empleo", description: "Estructura tu experiencia académica y prácticas de forma profesional aunque tengas poca experiencia laboral." },
          { title: "Actualizar un CV desactualizado", description: "Reescribe tu experiencia reciente sin partir de cero." },
          { title: "Adaptar el CV a una oferta concreta", description: "Genera versiones distintas de tu CV destacando lo más relevante para cada puesto." },
          { title: "Mejorar la redacción", description: "Convierte notas sueltas sobre tus tareas en descripciones claras y orientadas a resultados." },
        ]}
        faqs={[
          { question: "¿Qué datos son obligatorios?", answer: "Nombre completo y email son obligatorios; el resto de campos son opcionales pero cuantos más completes, mejor será el resultado." },
          { question: "¿Puedo editar el CV generado?", answer: "Sí, el resultado se muestra en un cuadro de texto editable y puedes copiarlo para ajustarlo donde quieras." },
          { question: "¿Incluye diseño visual?", answer: "El generador redacta el contenido del CV; para darle formato visual puedes pegarlo en nuestras plantillas o en tu editor de texto favorito." },
          { question: "¿Cuántos CVs puedo generar gratis?", answer: "3 usos diarios en el plan gratuito." },
        ]}
      />
    </ToolLayout>
  );
}
