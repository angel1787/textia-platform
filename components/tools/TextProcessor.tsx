"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import { Copy, Check, Trash2, ChevronDown, AlertCircle, Loader2, Upload, FileText, X, Crown } from "lucide-react";
import LimitModal from "@/components/ui/LimitModal";
import Link from "next/link";
import { countWords, validateWordCount, MIN_WORDS, MAX_WORDS } from "@/lib/validation";
import { AppLocale, DEFAULT_LOCALE, localizedPath } from "@/lib/i18n/config";

type OptionDef = { key: string; label: string; options: { value: string; label: string }[] };

interface TextProcessorProps {
  toolId: string; title: string; description: string; icon: string;
  placeholder: string; buttonLabel: string; apiEndpoint: string;
  optionDefs?: OptionDef[]; maxChars?: number; outputLabel?: string; showAiScore?: boolean;
  extraParams?: Record<string, string>;
  locale?: AppLocale;
  dict?: { textProcessor?: Record<string, any>; pricing?: { noCommitment?: string } };
}

export default function TextProcessor({
  toolId, title, description, icon, placeholder, buttonLabel,
  apiEndpoint, optionDefs = [], maxChars = 9000,
  outputLabel, showAiScore = false, extraParams = {},
  locale = DEFAULT_LOCALE, dict,
}: TextProcessorProps) {
  const L = (path: string) => localizedPath(locale, path);
  const t = dict?.textProcessor ?? {};
  const tp = {
    inputLabel: t.inputLabel ?? "Texto de entrada",
    clear: t.clear ?? "Limpiar",
    outputLabel: outputLabel ?? "Resultado",
    pdfButtonPro: t.pdfButtonPro ?? "PDF Pro",
    pdfButtonFree: t.pdfButtonFree ?? "PDF ✨",
    pdfTooltipPro: t.pdfTooltipPro ?? "Subir PDF (Pro)",
    pdfTooltipFree: t.pdfTooltipFree ?? "Función Pro — haz clic para saber más",
    word: t.word ?? "palabra", words: t.words ?? "palabras",
    min: t.min ?? "mín.", max: t.max ?? "máx.",
    minWordsWarning: (t.minWordsWarning ?? "Escribe al menos {min} palabras para poder procesar el texto (te faltan {remaining}).")
      .replace("{min}", String(MIN_WORDS)),
    processing: t.processing ?? "Procesando…",
    copied: t.copied ?? "¡Copiado!", copy: t.copy ?? "Copiar",
    aiProbability: t.aiProbability ?? "Probabilidad IA", humanProbability: t.humanProbability ?? "Probabilidad Humano",
    resultPlaceholder: t.resultPlaceholder ?? "El resultado aparecerá aquí",
    proHintText: t.proHintText ?? "sube un PDF directamente y la IA lo procesa al instante, sin copiar ni pegar.",
    seePlansArrow: t.seePlansArrow ?? "Ver planes →",
    pdfExtractError: t.pdfExtractError ?? "No se pudo extraer el texto del PDF. Prueba a copiarlo manualmente.",
    pdfReadError: t.pdfReadError ?? "Error al leer el PDF.",
    processError: t.processError ?? "Error al procesar. Inténtalo de nuevo.",
    connectionError: t.connectionError ?? "Error de conexión. Comprueba tu internet e inténtalo de nuevo.",
    proModalTitle: t.proModalTitle ?? "Función exclusiva Pro",
    proModalText: t.proModalText ?? "Subir un PDF y analizarlo directamente con IA es una función del plan de pago. Con Pro puedes procesar cualquier documento en segundos.",
    proModalBullets: t.proModalBullets ?? ["Sube PDFs directamente en todas las herramientas de texto", "La IA extrae y procesa el contenido automáticamente", "Usos ilimitados sin esperas", "Sin anuncios en toda la plataforma"],
    proModalCta: t.proModalCta ?? "Ver planes Pro — desde 5,99€/mes",
    noCommitment: dict?.pricing?.noCommitment ?? "Sin permanencia · Cancela cuando quieras",
  };

  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [showLimit, setShowLimit] = useState(false);
  const [options, setOptions] = useState<Record<string, string>>(
    Object.fromEntries(optionDefs.map(o => [o.key, o.options[0].value]))
  );
  const [aiScore, setAiScore] = useState<{ ia: number; humano: number; veredicto?: string } | null>(null);

  // PDF upload state
  const [isPro, setIsPro] = useState(false);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pdfLoading, setPdfLoading] = useState(false);
  const [showPdfUpgrade, setShowPdfUpgrade] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check Pro status on mount (client-side only, avoids hydration mismatch)
  useEffect(() => {
    fetch("/api/auth/me")
      .then(r => r.json())
      .then(d => { if (d.isPro) setIsPro(true); })
      .catch(() => {});
  }, []);

  // ── PDF Upload handler ──
  const handlePdfUpload = useCallback(async (file: File) => {
    if (!isPro) { setShowPdfUpgrade(true); return; }
    setPdfLoading(true);
    setPdfFile(file);
    const formData = new FormData();
    formData.append("file", file);
    try {
      const res = await fetch("/api/pdf/extract-text", { method: "POST", body: formData });
      const data = await res.json();
      if (res.ok && data.text) {
        setInput(data.text.slice(0, maxChars));
        setError(null);
      } else {
        setError(tp.pdfExtractError);
        setPdfFile(null);
      }
    } catch {
      setError(tp.pdfReadError);
      setPdfFile(null);
    } finally { setPdfLoading(false); }
  }, [isPro, maxChars]);

  const handleProcess = useCallback(async () => {
    if (!input.trim()) return;
    const wordError = validateWordCount(input);
    if (wordError) { setError(wordError); return; }
    setLoading(true); setError(null); setOutput(""); setAiScore(null);
    try {
      const res = await fetch(apiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: input, ...options, ...extraParams }),
      });
      const data = await res.json();
      if (res.status === 429) { setShowLimit(true); return; }
      if (!res.ok) { setError(data.error || tp.processError); return; }
      setOutput(data.result || "");
      if (showAiScore && data.probabilidadIA !== undefined) {
        setAiScore({ ia: data.probabilidadIA, humano: data.probabilidadHumano, veredicto: data.veredicto });
      }
    } catch { setError(tp.connectionError); }
    finally { setLoading(false); }
  }, [input, options, apiEndpoint, showAiScore, extraParams]);

  const handleCopy = useCallback(async () => {
    if (!output) return;
    await navigator.clipboard.writeText(output);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }, [output]);

  const charCount = input.length;
  const charColor = charCount > maxChars * 0.9 ? "text-red-500" : charCount > maxChars * 0.7 ? "text-amber-500" : "text-surface-400";
  const wordCount = countWords(input);
  const wordsBelowMin = wordCount > 0 && wordCount < MIN_WORDS;
  const wordsAboveMax = wordCount > MAX_WORDS;
  const wordsInvalid = wordsBelowMin || wordsAboveMax;
  const wordColor = wordsInvalid ? "text-red-500" : "text-emerald-600 dark:text-emerald-400";

  return (
    <>
      <LimitModal open={showLimit} onClose={() => setShowLimit(false)} toolId={toolId} locale={locale} dict={dict as any} />

      {/* PDF Upgrade Modal */}
      {showPdfUpgrade && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="card w-full max-w-md p-6 relative animate-scale-in">
            <button onClick={() => setShowPdfUpgrade(false)} className="absolute top-4 right-4 btn-ghost p-1.5"><X size={16} /></button>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/30">
              <Crown size={26} className="text-white" />
            </div>
            <div className="text-center mb-5">
              <h2 className="font-display text-xl font-black text-surface-900 dark:text-white mb-2">
                {tp.proModalTitle}
              </h2>
              <p className="text-sm text-surface-500 dark:text-surface-400">
                {tp.proModalText}
              </p>
            </div>
            <ul className="space-y-2 mb-5">
              {tp.proModalBullets.map((b: string) => (
                <li key={b} className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300">
                  <Check size={14} className="text-emerald-500 flex-shrink-0" />{b}
                </li>
              ))}
            </ul>
            <Link href={L("/precios")} onClick={() => setShowPdfUpgrade(false)} className="btn-primary w-full justify-center py-3 text-base">
              <Crown size={16} /> {tp.proModalCta}
            </Link>
            <p className="text-center text-xs text-surface-400 mt-3">{tp.noCommitment}</p>
          </div>
        </div>
      )}

      {/* Tool header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-1">
          <div className="text-3xl">{icon}</div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-surface-900 dark:text-white">{title}</h1>
            <p className="text-sm text-surface-500 dark:text-surface-400">{description}</p>
          </div>
        </div>
      </div>

      {/* Options */}
      {optionDefs.length > 0 && (
        <div className="flex flex-wrap gap-3 mb-4">
          {optionDefs.map(def => (
            <div key={def.key}>
              <label className="text-xs font-medium text-surface-500 dark:text-surface-400 block mb-1">{def.label}</label>
              <div className="relative">
                <select
                  value={options[def.key]}
                  onChange={e => setOptions(p => ({ ...p, [def.key]: e.target.value }))}
                  className="appearance-none input-base pr-8 text-sm py-2 min-w-[140px]"
                >
                  {def.options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                </select>
                <ChevronDown size={13} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400 pointer-events-none" />
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Editor grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Input panel */}
        <div className="tool-panel flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wide">{tp.inputLabel}</span>
            <div className="flex items-center gap-1">
              {/* PDF Upload button */}
              <div className="relative">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf"
                  className="hidden"
                  onChange={e => { const f = e.target.files?.[0]; if (f) handlePdfUpload(f); e.target.value = ""; }}
                />
                <button
                  onClick={() => isPro ? fileInputRef.current?.click() : setShowPdfUpgrade(true)}
                  disabled={pdfLoading}
                  title={isPro ? tp.pdfTooltipPro : tp.pdfTooltipFree}
                  className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                    isPro
                      ? "bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800 hover:bg-amber-100"
                      : "bg-surface-100 dark:bg-surface-800 text-surface-400 dark:text-surface-500 border-surface-200 dark:border-surface-700 hover:bg-surface-200 dark:hover:bg-surface-700 cursor-pointer"
                  }`}
                >
                  {pdfLoading ? <Loader2 size={11} className="animate-spin" /> : <Upload size={11} />}
                  {isPro ? tp.pdfButtonPro : tp.pdfButtonFree}
                  {!isPro && <Crown size={10} className="text-amber-500" />}
                </button>
              </div>

              {pdfFile && (
                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-brand-50 dark:bg-brand-950/40 text-xs text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-800">
                  <FileText size={11} />
                  <span className="max-w-[80px] truncate">{pdfFile.name}</span>
                  <button onClick={() => { setPdfFile(null); setInput(""); }} className="text-brand-400 hover:text-brand-700"><X size={10} /></button>
                </div>
              )}

              {input && !pdfFile && (
                <button onClick={() => setInput("")} className="btn-ghost text-xs py-1 px-2 text-red-500 hover:text-red-600">
                  <Trash2 size={11} /> {tp.clear}
                </button>
              )}
            </div>
          </div>

          <textarea
            value={input}
            onChange={e => setInput(e.target.value.slice(0, maxChars))}
            placeholder={placeholder}
            className="textarea-base flex-1 min-h-[280px] sm:min-h-[340px]"
          />

          <div className="flex flex-wrap items-center justify-between gap-y-2">
            <div className="flex items-center gap-3">
              <span className={`text-xs font-mono ${charColor}`}>{charCount.toLocaleString()} / {maxChars.toLocaleString()}</span>
              {wordCount > 0 && (
                <span className={`text-xs font-medium ${wordColor}`}>
                  {wordCount} {wordCount !== 1 ? tp.words : tp.word}
                  {wordsBelowMin && ` (${tp.min} ${MIN_WORDS})`}
                  {wordsAboveMax && ` (${tp.max} ${MAX_WORDS})`}
                  {!wordsInvalid && " ✓"}
                </span>
              )}
            </div>
            <button onClick={handleProcess} disabled={loading || !input.trim() || wordsInvalid} className="btn-primary">
              {loading ? <><Loader2 size={15} className="animate-spin" /> {tp.processing}</> : <><span>{icon}</span>{buttonLabel}</>}
            </button>
          </div>
          {wordsBelowMin && (
            <p className="text-xs text-amber-600 dark:text-amber-400 -mt-1">
              {tp.minWordsWarning.replace("{remaining}", String(MIN_WORDS - wordCount))}
            </p>
          )}
        </div>

        {/* Output panel */}
        <div className="tool-panel flex flex-col gap-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-surface-500 dark:text-surface-400 uppercase tracking-wide">{tp.outputLabel}</span>
            {output && (
              <button onClick={handleCopy} className="btn-ghost text-xs py-1 px-2">
                {copied ? <><Check size={11} className="text-emerald-500" /> {tp.copied}</> : <><Copy size={11} /> {tp.copy}</>}
              </button>
            )}
          </div>

          {/* AI Score display */}
          {showAiScore && aiScore && (
            <div className="flex gap-3 p-3 rounded-xl bg-surface-100 dark:bg-surface-800">
              <div className="flex-1 text-center">
                <div className="text-2xl font-black text-red-500">{aiScore.ia}%</div>
                <div className="text-xs text-surface-500">{tp.aiProbability}</div>
              </div>
              <div className="w-px bg-surface-200 dark:bg-surface-700" />
              <div className="flex-1 text-center">
                <div className="text-2xl font-black text-emerald-500">{aiScore.humano}%</div>
                <div className="text-xs text-surface-500">{tp.humanProbability}</div>
              </div>
              {aiScore.veredicto && (
                <div className="w-full col-span-2 text-xs text-surface-500 dark:text-surface-400 pt-2 border-t border-surface-200 dark:border-surface-700 mt-2 text-center">
                  {aiScore.veredicto}
                </div>
              )}
            </div>
          )}

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm">
              <AlertCircle size={14} className="flex-shrink-0 mt-0.5" />{error}
            </div>
          )}

          {loading && !output && (
            <div className="flex-1 min-h-[280px] sm:min-h-[340px] flex flex-col gap-3 pt-4">
              {[100, 88, 94, 76, 82].map((w, i) => (
                <div key={i} className="skeleton h-4 rounded" style={{ width: `${w}%` }} />
              ))}
            </div>
          )}

          {output ? (
            <textarea readOnly value={output} className="textarea-base flex-1 min-h-[280px] sm:min-h-[340px] bg-surface-50 dark:bg-surface-950/50" />
          ) : !loading && !error && (
            <div className="flex-1 min-h-[280px] sm:min-h-[340px] flex flex-col items-center justify-center text-surface-300 dark:text-surface-600 text-sm text-center gap-2">
              <span className="text-3xl opacity-50">{icon}</span>
              {tp.resultPlaceholder}
            </div>
          )}
        </div>
      </div>

      {/* Pro PDF hint for free users */}
      {!isPro && (
        <div className="mt-4 flex items-center gap-3 p-3 rounded-xl bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-950/20 dark:to-orange-950/20 border border-amber-200 dark:border-amber-800">
          <Crown size={16} className="text-amber-500 flex-shrink-0" />
          <p className="text-sm text-amber-800 dark:text-amber-300 flex-1">
            <strong>Pro:</strong> {tp.proHintText}
          </p>
          <Link href={L("/precios")} className="text-xs font-bold text-amber-700 dark:text-amber-400 hover:underline whitespace-nowrap">
            {tp.seePlansArrow}
          </Link>
        </div>
      )}
    </>
  );
}
