import Link from "next/link";
import { CATEGORIES, TOOLS } from "@/lib/config";
import { ChevronRight, Crown } from "lucide-react";

interface ToolLayoutProps { toolId: string; children: React.ReactNode }

export default function ToolLayout({ toolId, children }: ToolLayoutProps) {
  const tool = TOOLS.find(t => t.id === toolId);
  const category = CATEGORIES.find(c => c.id === tool?.category);
  const relatedTools = TOOLS.filter(t => t.category === tool?.category && t.id !== toolId && t.available).slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      {tool && category && (
        <div className="border-b border-surface-100 dark:border-surface-800 bg-surface-50 dark:bg-surface-950/50">
          <div className="max-w-7xl mx-auto px-4 py-2.5 flex items-center gap-1.5 text-xs text-surface-400">
            <Link href="/" className="hover:text-surface-600 dark:hover:text-surface-300 transition-colors">Inicio</Link>
            <ChevronRight size={11} />
            <Link href={`/herramientas/${category.id}`} className="hover:text-surface-600 dark:hover:text-surface-300 transition-colors">{category.label}</Link>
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
                <h3 className="font-semibold text-sm text-surface-900 dark:text-surface-100 mb-3">Herramientas relacionadas</h3>
                <ul className="space-y-1">
                  {relatedTools.map(t => (
                    <li key={t.id}>
                      <Link href={t.slug} className="flex items-center gap-2 px-2 py-2 rounded-lg text-sm text-surface-600 dark:text-surface-400 hover:bg-surface-100 dark:hover:bg-surface-800 hover:text-surface-900 dark:hover:text-surface-100 transition-colors">
                        <span>{t.icon}</span>{t.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card p-5 bg-gradient-to-br from-brand-50 to-indigo-50 dark:from-brand-950/30 dark:to-indigo-950/30 border-brand-200 dark:border-brand-800">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-bold text-sm text-surface-900 dark:text-surface-100 mb-1">Sin límites con Pro</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mb-3">Uso ilimitado en todas las herramientas desde 8€/mes.</p>
              <Link href="/precios" className="btn-primary text-xs w-full justify-center">
                <Crown size={12} /> Ver planes
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
