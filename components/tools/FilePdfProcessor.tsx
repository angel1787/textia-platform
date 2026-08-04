"use client";

import { useState, useCallback, useRef } from "react";
import { Upload, Download, Loader2, AlertCircle, FileText } from "lucide-react";
import LimitModal from "@/components/ui/LimitModal";
import { AppLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";

interface FilePdfProcessorProps {
  toolId: string;
  title: string;
  description: string;
  icon: string;
  accept: string;
  acceptLabel: string;
  buttonLabel: string;
  apiEndpoint: string;
  outputFilename: string;
  outputMime: string;
  multiple?: boolean;
  locale?: AppLocale;
  dict?: { filePdfProcessor?: Record<string, string> };
}

export default function FilePdfProcessor({
  toolId,
  title,
  description,
  icon,
  accept,
  acceptLabel,
  buttonLabel,
  apiEndpoint,
  outputFilename,
  outputMime,
  multiple = false,
  locale = DEFAULT_LOCALE,
  dict,
}: FilePdfProcessorProps) {
  const t = dict?.filePdfProcessor ?? {};
  const tp = {
    dropText: t.dropText ?? "Arrastra tu archivo aquí",
    clickText: t.clickText ?? "o haz clic para seleccionarlo",
    changeFile: t.changeFile ?? "Haz clic para cambiar el archivo",
    processing: t.processing ?? "Procesando…",
    download: t.download ?? "Descargar resultado",
    success: t.success ?? "¡Archivo procesado correctamente! Haz clic en \"Descargar resultado\".",
    processError: t.processError ?? "Error al procesar el archivo.",
    connectionError: t.connectionError ?? "Error de conexión. Inténtalo de nuevo.",
  };

  const [files, setFiles] = useState<File[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [showLimit, setShowLimit] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    const dropped = Array.from(e.dataTransfer.files);
    setFiles(multiple ? dropped : [dropped[0]]);
    setError(null);
    setDownloadUrl(null);
  }, [multiple]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(e.target.files || []);
    setFiles(multiple ? selected : [selected[0]]);
    setError(null);
    setDownloadUrl(null);
  };

  const handleProcess = async () => {
    if (!files.length) return;
    setLoading(true);
    setError(null);
    setDownloadUrl(null);

    const formData = new FormData();
    files.forEach((f) => formData.append("file", f));

    try {
      const res = await fetch(apiEndpoint, { method: "POST", body: formData });

      if (res.status === 429) { setShowLimit(true); return; }
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        setError(data.error || tp.processError);
        return;
      }

      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setDownloadUrl(url);
    } catch {
      setError(tp.connectionError);
    } finally {
      setLoading(false);
    }
  };

  const handleDownload = () => {
    if (!downloadUrl) return;
    const a = document.createElement("a");
    a.href = downloadUrl;
    a.download = outputFilename;
    a.click();
  };

  return (
    <>
      <LimitModal open={showLimit} onClose={() => setShowLimit(false)} toolId={toolId} locale={locale} dict={dict as any} />

      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="text-3xl">{icon}</div>
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-black text-surface-900 dark:text-white">{title}</h1>
            <p className="text-sm text-surface-500 dark:text-surface-400">{description}</p>
          </div>
        </div>
      </div>

      {/* Drop zone */}
      <div
        className={`tool-panel flex flex-col items-center justify-center gap-4 min-h-[280px] cursor-pointer border-2 border-dashed transition-colors ${
          files.length
            ? "border-brand-400 dark:border-brand-600 bg-brand-50/50 dark:bg-brand-950/20"
            : "border-surface-300 dark:border-surface-700 hover:border-brand-400 dark:hover:border-brand-600"
        }`}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
        onClick={() => inputRef.current?.click()}
      >
        <input
          ref={inputRef}
          type="file"
          accept={accept}
          multiple={multiple}
          className="hidden"
          onChange={handleFileChange}
        />

        {files.length === 0 ? (
          <>
            <div className="w-16 h-16 rounded-2xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center">
              <Upload size={28} className="text-surface-400" />
            </div>
            <div className="text-center">
              <p className="font-semibold text-surface-700 dark:text-surface-300 mb-1">
                {tp.dropText}
              </p>
              <p className="text-sm text-surface-400 dark:text-surface-500">
                {tp.clickText} · {acceptLabel}
              </p>
            </div>
          </>
        ) : (
          <div className="text-center">
            {files.map((f) => (
              <div key={f.name} className="flex items-center gap-2 justify-center mb-2">
                <FileText size={18} className="text-brand-500" />
                <span className="font-medium text-surface-800 dark:text-surface-200 text-sm">{f.name}</span>
                <span className="text-xs text-surface-400">({(f.size / 1024 / 1024).toFixed(2)} MB)</span>
              </div>
            ))}
            <p className="text-xs text-surface-400 mt-1">{tp.changeFile}</p>
          </div>
        )}
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-2 p-3 rounded-xl bg-red-50 dark:bg-red-950/30 text-red-600 dark:text-red-400 text-sm mt-4">
          <AlertCircle size={14} className="flex-shrink-0" />
          {error}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 mt-4">
        <button
          onClick={handleProcess}
          disabled={loading || !files.length}
          className="btn-primary flex-1 justify-center py-3"
        >
          {loading ? (
            <><Loader2 size={16} className="animate-spin" /> {tp.processing}</>
          ) : (
            <><span>{icon}</span> {buttonLabel}</>
          )}
        </button>

        {downloadUrl && (
          <button onClick={handleDownload} className="btn-secondary flex-1 justify-center py-3">
            <Download size={16} />
            {tp.download}
          </button>
        )}
      </div>

      {downloadUrl && (
        <div className="mt-4 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 text-emerald-700 dark:text-emerald-400 text-sm font-medium text-center">
          ✅ {tp.success}
        </div>
      )}
    </>
  );
}
