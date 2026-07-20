"use client";

import { useState, useRef, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Globe } from "lucide-react";
import { LOCALES, LOCALE_LABELS, AppLocale, stripLocale } from "@/lib/i18n/config";

export default function LanguageSwitcher({ currentLocale }: { currentLocale: AppLocale }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function switchTo(locale: AppLocale) {
    const bare = stripLocale(pathname); // p.ej. /precios
    document.cookie = `NEXT_LOCALE=${locale}; path=/; max-age=${60 * 60 * 24 * 365}`;
    router.push(bare === "/" ? `/${locale}` : `/${locale}${bare}`);
    setOpen(false);
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((p) => !p)}
        className="btn-ghost p-2 flex items-center gap-1"
        aria-label="Cambiar idioma"
        title={LOCALE_LABELS[currentLocale]}
      >
        <Globe size={18} />
      </button>
      {open && (
        <div className="absolute right-0 top-full mt-2 w-44 card shadow-xl p-1.5 max-h-80 overflow-y-auto animate-scale-in z-50">
          {LOCALES.map((locale) => (
            <button
              key={locale}
              onClick={() => switchTo(locale)}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                locale === currentLocale
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-950/40 dark:text-brand-300 font-medium"
                  : "text-surface-600 dark:text-surface-300 hover:bg-surface-100 dark:hover:bg-surface-800"
              }`}
            >
              {LOCALE_LABELS[locale]}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
