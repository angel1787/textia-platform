"use client";

import { useState } from "react";
import { X, Loader2, Frown, ShieldCheck, Gift, ArrowLeft } from "lucide-react";

type Step = "reason" | "offer" | "done";

const REASONS = [
  "Es demasiado caro para mí",
  "No lo uso lo suficiente",
  "He encontrado otra herramienta",
  "Problemas técnicos o de calidad",
  "Solo lo necesitaba puntualmente",
  "Otro motivo",
];

interface Props {
  open: boolean;
  onClose: () => void;
  onCanceled: (accessUntil: string | null) => void;
  planLabel: string;
  renewsAt: string | null;
}

export default function CancelSubscriptionModal({ open, onClose, onCanceled, planLabel, renewsAt }: Props) {
  const [step, setStep] = useState<Step>("reason");
  const [reason, setReason] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  function reset() {
    setStep("reason");
    setReason(null);
    setError(null);
  }

  function handleClose() {
    reset();
    onClose();
  }

  async function confirmCancel() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/stripe/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo cancelar. Inténtalo de nuevo.");
        return;
      }
      setStep("done");
      onCanceled(data.accessUntil || null);
    } catch {
      setError("Error de conexión. Inténtalo de nuevo o escríbenos a soporte.");
    } finally {
      setLoading(false);
    }
  }

  const renewsAtLabel = renewsAt
    ? new Date(renewsAt).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm">
      <div className="card w-full max-w-md p-6 relative">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-surface-400 hover:text-surface-600 dark:hover:text-surface-200"
          aria-label="Cerrar"
        >
          <X size={18} />
        </button>

        {/* Paso 1: motivo */}
        {step === "reason" && (
          <div>
            <div className="w-11 h-11 rounded-xl bg-surface-100 dark:bg-surface-800 flex items-center justify-center mb-4">
              <Frown size={20} className="text-surface-500" />
            </div>
            <h2 className="font-display text-lg font-bold text-surface-900 dark:text-white mb-1">
              Antes de cancelar, ¿nos cuentas por qué?
            </h2>
            <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">
              Nos ayuda a mejorar. Es opcional, puedes saltarlo.
            </p>

            <div className="space-y-2 mb-5">
              {REASONS.map((r) => (
                <button
                  key={r}
                  onClick={() => setReason(r)}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm border transition-colors ${
                    reason === r
                      ? "border-brand-500 bg-brand-50 dark:bg-brand-950/30 text-brand-700 dark:text-brand-300 font-medium"
                      : "border-surface-200 dark:border-surface-700 text-surface-600 dark:text-surface-400 hover:border-surface-300 dark:hover:border-surface-600"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <div className="flex gap-2">
              <button onClick={handleClose} className="btn-ghost flex-1 justify-center py-2.5">
                Seguir con mi plan
              </button>
              <button onClick={() => setStep("offer")} className="btn-primary flex-1 justify-center py-2.5">
                Continuar
              </button>
            </div>
          </div>
        )}

        {/* Paso 2: recordatorio de lo que se pierde + confirmación final (siempre disponible, sin trucos) */}
        {step === "offer" && (
          <div>
            <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/40 flex items-center justify-center mb-4">
              <Gift size={20} className="text-amber-600 dark:text-amber-400" />
            </div>
            <h2 className="font-display text-lg font-bold text-surface-900 dark:text-white mb-1">
              Esto es lo que perderías con {planLabel}
            </h2>
            <ul className="space-y-2 mb-4 text-sm text-surface-600 dark:text-surface-400">
              <li className="flex items-start gap-2">
                <ShieldCheck size={15} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                Acceso ilimitado a todas las herramientas
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck size={15} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                Navegación sin anuncios en toda la plataforma
              </li>
              <li className="flex items-start gap-2">
                <ShieldCheck size={15} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                Subida de PDF e historial completo
              </li>
            </ul>

            <div className="rounded-xl bg-surface-50 dark:bg-surface-900/50 border border-surface-200 dark:border-surface-800 p-3.5 mb-5 text-sm text-surface-600 dark:text-surface-400">
              Si cancelas, <strong className="text-surface-900 dark:text-white">seguirás teniendo acceso Pro
              {renewsAtLabel ? ` hasta el ${renewsAtLabel}` : " hasta el final de tu periodo ya pagado"}</strong>,
              sin cargos adicionales a partir de esa fecha. No se te cobrará nada más.
            </div>

            {error && <p className="text-xs text-red-500 mb-3">{error}</p>}

            <div className="flex gap-2 mb-2">
              <button
                onClick={() => setStep("reason")}
                className="btn-ghost justify-center py-2.5 px-3"
                aria-label="Volver"
              >
                <ArrowLeft size={16} />
              </button>
              <button onClick={handleClose} className="btn-primary flex-1 justify-center py-2.5">
                Seguir con mi plan
              </button>
            </div>

            {/* Cancelar sigue siendo un botón claro y funcional — nunca oculto ni deshabilitado */}
            <button
              onClick={confirmCancel}
              disabled={loading}
              className="w-full text-center text-sm text-red-500 hover:text-red-600 py-2.5 font-medium disabled:opacity-60"
            >
              {loading ? (
                <span className="inline-flex items-center gap-2 justify-center">
                  <Loader2 size={14} className="animate-spin" /> Cancelando…
                </span>
              ) : (
                "No, quiero cancelar de todas formas"
              )}
            </button>
          </div>
        )}

        {/* Confirmación */}
        {step === "done" && (
          <div className="text-center py-2">
            <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/40 flex items-center justify-center mx-auto mb-4">
              <ShieldCheck size={22} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <h2 className="font-display text-lg font-bold text-surface-900 dark:text-white mb-1">
              Suscripción cancelada
            </h2>
            <p className="text-sm text-surface-500 dark:text-surface-400 mb-5">
              {renewsAtLabel
                ? `Conservas tu acceso Pro hasta el ${renewsAtLabel}. No se te cobrará de nuevo.`
                : "Conservas tu acceso Pro hasta el final del periodo ya pagado. No se te cobrará de nuevo."}
            </p>
            <button onClick={handleClose} className="btn-primary w-full justify-center py-2.5">
              Entendido
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
