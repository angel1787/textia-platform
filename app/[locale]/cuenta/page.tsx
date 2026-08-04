"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Lock, Mail, Crown, LogOut, Loader2, Eye, EyeOff, ArrowRight, ShieldCheck,
} from "lucide-react";

type Me = {
  isPro: boolean;
  email?: string;
  name?: string | null;
  planId?: string | null;
  hasPassword?: boolean;
};

const PLAN_LABELS: Record<string, string> = {
  semanal: "Plan Pro Semanal",
  categoria: "Plan Categoría",
  pro: "Plan Pro",
  anual: "Plan Pro Anual",
  empresa: "Plan Empresa",
};

export default function CuentaPage() {
  const [me, setMe] = useState<Me | null>(null);
  const [loadingMe, setLoadingMe] = useState(true);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const refreshMe = useCallback(async () => {
    setLoadingMe(true);
    try {
      const r = await fetch("/api/auth/me");
      const d = await r.json();
      setMe(d);
    } finally {
      setLoadingMe(false);
    }
  }, []);

  useEffect(() => {
    refreshMe();
  }, [refreshMe]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch(mode === "login" ? "/api/auth/login" : "/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Ha ocurrido un error. Inténtalo de nuevo.");
        return;
      }
      await refreshMe();
    } catch {
      setError("Error de conexión. Inténtalo de nuevo.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setMe({ isPro: false });
    setEmail("");
    setPassword("");
  }

  if (loadingMe) {
    return (
      <main className="min-h-[70vh] flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-500" size={28} />
      </main>
    );
  }

  // ── Panel de cuenta (ya logueado) ──
  if (me?.email) {
    const planLabel = me.planId ? PLAN_LABELS[me.planId] || "Plan Pro" : null;

    return (
      <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
        <div className="card w-full max-w-md p-8">
          <div className="text-center mb-6">
            <div
              className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                me.isPro
                  ? "bg-gradient-to-br from-amber-400 to-amber-600 shadow-lg shadow-amber-500/30"
                  : "bg-surface-100 dark:bg-surface-800"
              }`}
            >
              {me.isPro ? (
                <Crown size={26} className="text-white" />
              ) : (
                <Mail size={22} className="text-surface-400" />
              )}
            </div>
            <h1 className="font-display text-xl font-black text-surface-900 dark:text-white break-all">
              {me.email}
            </h1>
            <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
              {me.isPro ? planLabel : "Sin suscripción activa"}
            </p>
          </div>

          {!me.isPro && (
            <Link href="/precios" className="btn-primary w-full justify-center py-3 mb-4">
              <Crown size={16} /> Ver planes Pro
            </Link>
          )}

          {me.isPro && (
            <div className="flex items-center gap-2 justify-center text-xs text-emerald-600 dark:text-emerald-400 mb-5 bg-emerald-50 dark:bg-emerald-950/30 rounded-lg py-2 px-3">
              <ShieldCheck size={14} /> Sin límites ni anuncios en toda la plataforma
            </div>
          )}

          <button
            onClick={handleLogout}
            className="btn-ghost w-full justify-center py-2.5 text-red-500 hover:text-red-600"
          >
            <LogOut size={15} /> Cerrar sesión
          </button>
        </div>
      </main>
    );
  }

  // ── Formulario de login / registro ──
  return (
    <main className="min-h-[70vh] flex items-center justify-center px-4 py-12">
      <div className="card w-full max-w-sm p-8">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-xl bg-brand-600 flex items-center justify-center mx-auto mb-3">
            <Lock size={22} className="text-white" />
          </div>
          <h1 className="font-display text-xl font-black text-surface-900 dark:text-white">
            {mode === "login" ? "Inicia sesión" : "Crea tu cuenta"}
          </h1>
          <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">
            {mode === "login"
              ? "Accede a tu plan Pro desde cualquier dispositivo"
              : "Regístrate para gestionar tu suscripción"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="tu@email.com"
            className="input-base w-full"
            autoFocus
          />
          <div className="relative">
            <input
              type={showPw ? "text" : "password"}
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Contraseña"
              className="input-base w-full pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPw((p) => !p)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-surface-400"
              tabIndex={-1}
            >
              {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          {error && <p className="text-xs text-red-500">{error}</p>}

          <button type="submit" disabled={submitting} className="btn-primary w-full justify-center py-2.5">
            {submitting ? (
              <Loader2 size={15} className="animate-spin" />
            ) : mode === "login" ? (
              <>Acceder <ArrowRight size={15} /></>
            ) : (
              <>Crear cuenta <ArrowRight size={15} /></>
            )}
          </button>
        </form>

        {mode === "login" && (
          <p className="text-center text-xs text-surface-400 mt-5">
            ¿Ya pagaste pero no tienes contraseña? La creas justo después de pagar, o escríbenos a{" "}
            <a href="mailto:supporteamtextia@gmail.com" className="text-brand-600 hover:underline">
              soporte
            </a>
            .
          </p>
        )}

        <div className="text-center mt-4 pt-4 border-t border-surface-200 dark:border-surface-800">
          <button
            onClick={() => {
              setMode((m) => (m === "login" ? "register" : "login"));
              setError(null);
            }}
            className="text-sm text-brand-600 hover:underline font-medium"
          >
            {mode === "login" ? "¿No tienes cuenta? Regístrate" : "¿Ya tienes cuenta? Inicia sesión"}
          </button>
        </div>
      </div>
    </main>
  );
}
