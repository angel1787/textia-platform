"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Crown, Check, ArrowRight, Zap } from "lucide-react";

export default function ProSuccessPage() {
  const [planId, setPlanId] = useState("pro");

  useEffect(() => {
    fetch("/api/auth/me").then(r => r.json()).then(d => { if (d.planId) setPlanId(d.planId); });
  }, []);

  return (
    <main className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md text-center">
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
            ].map(b => (
              <li key={b} className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300">
                <Check size={14} className="text-emerald-500 flex-shrink-0" />{b}
              </li>
            ))}
          </ul>
        </div>
        <Link href="/" className="btn-primary w-full justify-center py-3 text-base">
          Ir a las herramientas <ArrowRight size={18} />
        </Link>
        <p className="text-xs text-surface-400 mt-4">
          Tu sesión Pro se mantiene activa automáticamente.
        </p>
      </div>
    </main>
  );
}
