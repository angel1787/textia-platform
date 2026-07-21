import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { TOOLS, CATEGORIES } from "@/lib/config";
import { localizeTools, localizeCategory } from "@/lib/i18n/toolsCategories";
import { AppLocale, isValidLocale, DEFAULT_LOCALE, localizedPath, LOCALES } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

interface Props {
  params: Promise<{ locale: string; category: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, category } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const cat = CATEGORIES.find((c) => c.id === category);
  if (!cat) return { title: "No encontrado" };
  const localizedCat = localizeCategory(cat, locale);
  return {
    title: `${localizedCat.label} — Herramientas IA`,
    description: localizedCat.description,
  };
}

export async function generateStaticParams() {
  return LOCALES.flatMap((locale) => CATEGORIES.map((c) => ({ locale, category: c.id })));
}

export default async function CategoryPage({ params }: Props) {
  const { locale: rawLocale, category } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const L = (path: string) => localizedPath(locale, path);
  const dict = await getDictionary(locale);

  const cat = CATEGORIES.find((c) => c.id === category);
  if (!cat) notFound();
  const localizedCat = localizeCategory(cat, locale);

  const availableTools = localizeTools(TOOLS.filter((t) => t.category === cat.id && t.available), locale);
  const comingTools = localizeTools(TOOLS.filter((t) => t.category === cat.id && !t.available), locale);

  const badgeLabels: Record<string, string> = { nuevo: "Nuevo", popular: dict.home.popularBadge, pro: "Pro" };

  return (
    <main className="py-12 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10">
          <div className="text-5xl mb-3">{localizedCat.icon}</div>
          <h1 className="font-display text-4xl font-black text-surface-900 dark:text-white mb-2">
            {localizedCat.label}
          </h1>
          <p className="text-lg text-surface-500 dark:text-surface-400 max-w-2xl">
            {localizedCat.description}
          </p>
        </div>

        {/* Available tools */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {availableTools.map((tool) => (
            <Link
              key={tool.id}
              href={L(tool.slug)}
              className="card-hover p-5 group"
            >
              <div className="text-3xl mb-3">{tool.icon}</div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="font-semibold text-surface-900 dark:text-surface-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                  {tool.label}
                </h2>
                {tool.badge && (
                  <span className={`badge-${tool.badge}`}>
                    {badgeLabels[tool.badge] || tool.badge}
                  </span>
                )}
              </div>
              <p className="text-sm text-surface-500 dark:text-surface-400 mb-3">{tool.description}</p>
              <div className="flex items-center gap-1 text-xs text-brand-600 dark:text-brand-400 font-medium">
                {dict.home.useFree} <ArrowRight size={12} />
              </div>
            </Link>
          ))}
        </div>

        {/* Coming soon */}
        {comingTools.length > 0 && (
          <div>
            <h2 className="font-semibold text-surface-500 dark:text-surface-400 text-sm uppercase tracking-wide mb-4">
              {dict.home.comingSoon}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {comingTools.map((tool) => (
                <div key={tool.id} className="card p-5 opacity-50 cursor-not-allowed">
                  <div className="text-3xl mb-3">{tool.icon}</div>
                  <h2 className="font-semibold text-surface-600 dark:text-surface-400 mb-1">{tool.label}</h2>
                  <p className="text-sm text-surface-400 dark:text-surface-500">{tool.description}</p>
                  <div className="mt-3 text-xs text-surface-400">🔜 {dict.home.comingSoon}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
