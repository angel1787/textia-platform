import Link from "next/link";
import { CATEGORIES, TOOLS } from "@/lib/config";
import { localizeTool, localizeTools, localizeCategory } from "@/lib/i18n/toolsCategories";
import { AppLocale, DEFAULT_LOCALE, localizedPath } from "@/lib/i18n/config";
import { ChevronRight, Crown } from "lucide-react";

interface ToolLayoutProps {
  toolId: string;
  children: React.ReactNode;
  locale?: AppLocale;
  dict?: { toolLayout?: Record<string, string> };
}

export default function ToolLayout({ toolId, children, locale = DEFAULT_LOCALE, dict }: ToolLayoutProps) {
  const L = (path: string) => localizedPath(locale, path);
  const t = dict?.toolLayout ?? {};
  const labels = {
    home: t.home ?? "Inicio",
    related: t.related ?? "Herramientas relacionadas",
    proTitle: t.proTitle ?? "Sin límites con Pro",
    proText: t.proText ?? "Uso ilimitado en todas las herramientas desde 5,99€/mes.",
    seePlans: t.seePlans ?? "Ver planes",
  };

  const rawTool = TOOLS.find(tl => tl.id === toolId);
  const rawCategory = CATEGORIES.find(c => c.id === rawTool?.category);
  const tool = rawTool ? localizeTool(rawTool, locale) : undefined;
  const category = rawCategory ? localizeCategory(rawCategory, locale) : undefined;
  const relatedTools = localizeTools(
    TOOLS.filter(tl => tl.category === rawTool?.category && tl.id !== toolId && tl.available),
    locale
  ).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      {tool && category && (
        <div className="border-b border-surface-100 dark:border-surface-800 bg-surface-50 dark:bg-surface-950/50">
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-1.5 text-xs text-surface-400">
            <Link href={L("/")} className="hover:text-surface-600 dark:hover:text-surface-300 transition-colors">{labels.home}</Link>
            <ChevronRight size={11} />
            <Link href={L(`/herramientas/${category.id}`)} className="hover:text-surface-600 dark:hover:text-surface-300 transition-colors">{category.label}</Link>
            <ChevronRight size={11} />
            <span className="text-surface-600 dark:text-surface-300 font-medium">{tool.label}</span>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-8">
          <div>{children}</div>
          <aside className="space-y-5">
            {relatedTools.length > 0 && (
              <div className="card p-4">
                <h3 className="font-semibold text-sm text-surface-900 dark:text-surface-100 mb-3">{labels.related}</h3>
                <ul className="space-y-1">
                  {relatedTools.map(rt => (
                    <li key={rt.id}>
                      <Link href={L(rt.slug)} className="flex items-center gap-2 px-2 py-2 rounded-lg text-sm text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">
                        <span>{rt.icon}</span>{rt.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card p-5 bg-gradient-to-br from-brand-50 to-indigo-50 dark:from-brand-950/30 dark:to-indigo-950/30 border-brand-200 dark:border-brand-800">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-bold text-sm text-surface-900 dark:text-surface-100 mb-1">{labels.proTitle}</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mb-3">{labels.proText}</p>
              <Link href={L("/precios")} className="btn-primary text-xs w-full justify-center">
                <Crown size={12} /> {labels.seePlans}
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
