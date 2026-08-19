"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Sparkles, X } from "lucide-react";
import { AppLocale, DEFAULT_LOCALE, localizedPath } from "@/lib/i18n/config";

const DISMISS_KEY = "textia_pro_banner_dismissed_at";
const DISMISS_HOURS = 20; // vuelve a aparecer al día siguiente, no lo pierdes para siempre

interface ProUpgradeBannerProps {
  locale?: AppLocale;
}

/**
 * Banner sticky inferior, solo para usuarios NO Pro.
 * A diferencia del hint dentro de cada herramienta (que solo aparece tras
 * generar un resultado), este es visible en toda la navegación, con un
 * mensaje más directo y orientado a conversión.
 * Se puede cerrar; reaparece pasadas DISMISS_HOURS para no perder la
 * oportunidad de conversión en visitas futuras sin ser pesado en la misma sesión.
 */
export default function ProUpgradeBanner({ locale = DEFAULT_LOCALE }: ProUpgradeBannerProps) {
  const [isPro, setIsPro] = useState<boolean | null>(null);
  const [visible, setVisible] = useState(false);
  const L = (path: string) => localizedPath(locale, path);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        setIsPro(!!d.isPro);
      })
      .catch(() => {
        if (!cancelled) setIsPro(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (isPro !== false) return; // espera a confirmar que NO es Pro
    try {
      const dismissedAt = localStorage.getItem(DISMISS_KEY);
      if (dismissedAt) {
        const hoursSince = (Date.now() - Number(dismissedAt)) / (1000 * 60 * 60);
        if (hoursSince < DISMISS_HOURS) return;
      }
    } catch {
      // localStorage no disponible, mostramos igualmente
    }
    const timer = setTimeout(() => setVisible(true), 4000); // no interrumpe la carga inicial
    return () => clearTimeout(timer);
  }, [isPro]);

  const handleDismiss = () => {
    setVisible(false);
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      // no pasa nada si no se puede guardar
    }
  };

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-50 animate-slide-up"
      role="complementary"
      aria-label="Oferta Pro"
    >
      <div className="mx-auto max-w-3xl m-3 rounded-2xl shadow-xl shadow-black/10 border border-brand-200 dark:border-brand-800 bg-gradient-to-r from-brand-600 to-indigo-600 text-white overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3 sm:px-5">
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center flex-shrink-0">
            <Sparkles size={18} />
          </div>

          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold leading-tight">
              Sin límites diarios ni anuncios, desde 2,99€/semana
            </p>
            <p className="text-xs text-white/80 leading-tight mt-0.5 hidden sm:block">
              Cancela cuando quieras. Prueba Pro sin compromiso.
            </p>
          </div>

          <Link
            href={L("/precios")}
            onClick={handleDismiss}
            className="flex-shrink-0 bg-white text-brand-700 hover:bg-white/90 transition-colors text-xs sm:text-sm font-bold px-3.5 py-2 rounded-xl whitespace-nowrap"
          >
            Ver planes
          </Link>

          <button
            onClick={handleDismiss}
            aria-label="Cerrar"
            className="flex-shrink-0 p-1.5 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
