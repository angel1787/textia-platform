"use client";

import Link from "next/link";
import { X, Zap, Crown, Check } from "lucide-react";
import { TOOLS } from "@/lib/config";
import { AppLocale, DEFAULT_LOCALE, localizedPath } from "@/lib/i18n/config";

interface LimitModalDict {
  title?: string;
  description?: string; // usa {tool} como placeholder
  benefits?: string[];
  cta?: string;
  resetNote?: string;
  close?: string;
}

interface LimitModalProps {
  open: boolean;
  onClose: () => void;
  toolId: string;
  locale?: AppLocale;
  dict?: { limitModal?: LimitModalDict };
}

export default function LimitModal({ open, onClose, toolId, locale = DEFAULT_LOCALE, dict }: LimitModalProps) {
  const tool = TOOLS.find((t) => t.id === toolId);
  const L = (path: string) => localizedPath(locale, path);
  const t = dict?.limitModal ?? {};

  const m = {
    title: t.title ?? "Límite diario alcanzado",
    description: (t.description ?? "Has usado los 5 usos gratuitos de {tool} de hoy. Actualiza a Pro para uso ilimitado sin esperas.")
      .replace("{tool}", tool?.label ?? ""),
    benefits: t.benefits ?? [
      "Uso ilimitado en todas las herramientas",
      "Sin anuncios en toda la plataforma",
      "Velocidad prioritaria de procesamiento",
      "Historial completo de tus trabajos",
    ],
    cta: t.cta ?? "Ver planes — desde 2,99€/semana",
    resetNote: t.resetNote ?? "El límite se reinicia cada día a medianoche",
    close: t.close ?? "Cerrar",
  };

  if (!open) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="card w-full max-w-md p-6 relative animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 btn-ghost p-1.5"
          aria-label={m.close}
        >
          <X size={18} />
        </button>

        {/* Icon */}
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-500 to-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-brand-500/30">
          <Zap size={28} className="text-white" />
        </div>

        {/* Content */}
        <div className="text-center mb-5">
          <h2 className="font-display text-xl font-black text-surface-900 dark:text-white mb-2">
            {m.title}
          </h2>
          <p className="text-sm text-surface-500 dark:text-surface-400">
            {m.description}
          </p>
        </div>

        {/* Benefits */}
        <ul className="space-y-2 mb-5">
          {m.benefits.map((benefit) => (
            <li key={benefit} className="flex items-center gap-2 text-sm text-surface-700 dark:text-surface-300">
              <Check size={14} className="text-emerald-500 flex-shrink-0" />
              {benefit}
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href={L("/precios")}
          className="btn-primary w-full justify-center text-base py-3"
          onClick={onClose}
        >
          <Crown size={18} />
          {m.cta}
        </Link>

        <p className="text-center text-xs text-surface-400 mt-3">
          {m.resetNote}
        </p>
      </div>
    </div>
  );
}
