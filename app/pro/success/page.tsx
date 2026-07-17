"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Crown, Check, ArrowRight, Zap, Lock, Loader2, Eye, EyeOff } from "lucide-react";

export default function ProSuccessPage() {
  const [planId, setPlanId] = useState("pro");
  const [hasPassword, setHasPassword] = useState(true);
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (d.planId) setPlanId(d.planId);
        setHasPassword(!!d.hasPassword);
      });
  }, []);

  async function handleSetPassword(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSaving(true);
    try {
      const res = await fetch("/api/auth/set-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "No se pudo guardar la contraseña.");
        return;
      }
      setSaved(true);
    } catch {
      setError("Error de conexión. Inténtalo de nuevo.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="max-w-md w-full text-center">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mx-auto mb-6 shadow-xl shadow-amber-500/30">
          <Crown size={36} className="text-white" />
        </div>
        <h1 className="font-display text-3xl font-black text-surface-900 dark:text-white mb-3">
          ¡Bienvenido a Pro!
        </h1>
        <p className="text-surface-500 dark:text-surface-400 mb-7">
          Tu suscripción está activa. Ya puedes usar todas las herramientas sin límites ni anuncios.
        </p>

        <div className="card p-5 mb-7 text-left">
          <h2 className="font-semibold text-surface-900 dark:text-white mb-3 flex items-center gap-2">
            <Zap size={16} className="text-brand-500" /> Lo que tienes ahora:
          </h2>
          <ul className="space-y-2.5">
            {[
              "Usos ilimitados en todas las herramientas",
              "Sube PDFs directamente en herramientas de texto",
              "Sin anuncios en toda la plataforma",
              "Velocidad prioritaria de procesamiento",
              "Historial completo de trabajos",
              "Acceso anticipado a nuevas herramientas",
            ].map((b) => (
              <li key={b} className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300">
                <Check size={14} className="text-emerald-500 flex-shrink-0" />
                {b}
              </li>
            ))}
          </ul>
        </div>

        {!hasPassword && !saved && (
          <div className="card p-5 mb-7 text-left border-2 border-brand-200 dark:border-brand-800">
            <h2 className="font-semibold text-surface-900 dark:text-white mb-1 flex items-center gap-2">
              <Lock size={16} className="text-brand-500" /> Crea tu contraseña
            </h2>
            <p className="text-xs text-surface-500 dark:text-surface-400 mb-3">
              Así podrás acceder a tu plan Pro desde cualquier ordenador o móvil, no solo desde este.
            </p>
            <form onSubmit={handleSetPassword} className="flex gap-2">
              <div className="relative flex-1">
                <input
                  type={showPw ? "text" : "password"}
                  required
                  minLength={8}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Mínimo 8 caracteres"
                  className="input-base w-full pr-9 text-sm"
                />
                <button
                  type="button"
                  onClick={() => setShowPw((p) => !p)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-surface-400"
                  tabIndex={-1}
                >
                  {showPw ? <EyeOff size={14} /> : <Eye size={14} />}
                </button>
              </div>
              <button type="submit" disabled={saving} className="btn-primary px-4 text-sm">
                {saving ? <Loader2 size={14} className="animate-spin" /> : "Guardar"}
              </button>
            </form>
            {error && <p className="text-xs text-red-500 mt-2">{error}</p>}
            <p className="text-xs text-surface-400 mt-2">Tu email de acceso es el que usaste al pagar.</p>
          </div>
        )}

        {saved && (
          <div className="flex items-center gap-2 justify-center mb-7 text-sm text-emerald-600 dark:text-emerald-400">
            <Check size={16} /> Contraseña guardada. Ya puedes entrar desde cualquier dispositivo en{" "}
            <Link href="/cuenta" className="underline">
              /cuenta
            </Link>
            .
          </div>
        )}

        <Link href="/" className="btn-primary w-full justify-center py-3 text-base">
          Ir a las herramientas <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
}
