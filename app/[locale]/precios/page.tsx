import type { Metadata } from "next";
import Link from "next/link";
import { Check, X, Crown, Zap, Building2, Mail } from "lucide-react";
import { PLANS, CATEGORIES } from "@/lib/config";
import { localizePlans } from "@/lib/i18n/plans";
import { localizeCategories } from "@/lib/i18n/toolsCategories";
import { localizeFeatureRows } from "@/lib/i18n/plans";
import { approxLocalPrice } from "@/lib/i18n/currency";
import { AppLocale, isValidLocale, DEFAULT_LOCALE, localizedPath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const dict = await getDictionary(locale);
  return {
    title: `${dict.pricing.title} — TextIA`,
    description: dict.pricing.subtitle,
  };
}

const featureRowsBase = [
  { label: "Herramientas disponibles",        free: "Todas (20+)", cat: "1 categoría completa", pro: "Todas (20+)", anual: "Todas (20+)", empresa: "Todas + API" },
  { label: "Usos diarios por herramienta",    free: "5",           cat: "Ilimitados",            pro: "Ilimitados",  anual: "Ilimitados",  empresa: "Ilimitados" },
  { label: "Subir PDF en herramientas texto", free: false,         cat: true,                    pro: true,          anual: true,          empresa: true },
  { label: "Sin anuncios",                    free: false,         cat: true,                    pro: true,          anual: true,          empresa: true },
  { label: "Historial completo",              free: false,         cat: true,                    pro: true,          anual: true,          empresa: true },
  { label: "Velocidad prioritaria",           free: false,         cat: false,                   pro: true,          anual: true,          empresa: true },
  { label: "Acceso anticipado a novedades",   free: false,         cat: false,                   pro: true,          anual: true,          empresa: true },
  { label: "Soporte dedicado",                free: false,         cat: false,                   pro: false,         anual: false,         empresa: true },
  { label: "Integración API personalizada",   free: false,         cat: false,                   pro: false,         anual: false,         empresa: true },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "boolean")
    return value
      ? <Check size={16} className="text-emerald-500 mx-auto" />
      : <X size={16} className="text-surface-300 dark:text-surface-600 mx-auto" />;
  return <span className="text-xs text-surface-700 dark:text-surface-300">{value}</span>;
}

export default async function PricingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const L = (path: string) => localizedPath(locale, path);
  const dict = await getDictionary(locale);
  const p = dict.pricingPage;

  const localizedPlansList = localizePlans(PLANS, locale);
  const displayPlans = localizedPlansList.filter(pl => pl.id !== "empresa");
  const empresaPlan = localizedPlansList.find(pl => pl.id === "empresa")!;
  const localizedCats = localizeCategories(CATEGORIES, locale);
  const featureRows = localizeFeatureRows(featureRowsBase, locale);

  return (
    <main className="py-16 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 text-sm font-semibold mb-5">
            <Crown size={14} /> {dict.pricing.noCommitment}
          </div>
          <h1 className="font-display text-5xl font-black text-surface-900 dark:text-white mb-4">
            {dict.pricing.title}
          </h1>
          <p className="text-lg text-surface-500 dark:text-surface-400 max-w-xl mx-auto">
            {dict.pricing.subtitle}
          </p>
        </div>

        {/* Plan cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          {displayPlans.map(plan => (
            <div key={plan.id} className={`card p-6 flex flex-col relative ${plan.highlighted ? "border-brand-500 dark:border-brand-500 shadow-2xl shadow-brand-500/15 ring-1 ring-brand-500" : ""}`}>
              {plan.badge && (
                <div className={`absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full text-white text-xs font-bold whitespace-nowrap shadow-sm ${plan.highlighted ? "bg-brand-600" : "bg-amber-500"}`}>
                  {plan.badge}
                </div>
              )}

              <h2 className="font-display text-lg font-bold text-surface-900 dark:text-white mb-1">{plan.label}</h2>

              <div className="mb-5">
                <div className="flex items-baseline gap-1">
                  {plan.price === 0
                    ? <span className="font-display text-4xl font-black text-surface-900 dark:text-white">{dict.pricing.free}</span>
                    : <>
                        <span className="font-display text-4xl font-black text-surface-900 dark:text-white">{plan.price}€</span>
                        <span className="text-sm text-surface-400">/{plan.period}</span>
                      </>
                  }
                </div>
                {(() => {
                  const approx = approxLocalPrice(plan.price, locale);
                  return approx ? (
                    <div className="text-xs text-surface-400 dark:text-surface-500 mt-0.5">{approx}</div>
                  ) : null;
                })()}
              </div>

              <ul className="space-y-2.5 mb-6 flex-1">
                {plan.features.map(f => (
                  <li key={f} className="flex items-start gap-2 text-sm text-surface-600 dark:text-surface-400">
                    <Check size={14} className="text-emerald-500 mt-0.5 flex-shrink-0" />{f}
                  </li>
                ))}
              </ul>

              <Link
                href={plan.id === "free" ? L("/humanizador-ia") : `/api/stripe/checkout?plan=${plan.id}&locale=${locale}`}
                className={plan.highlighted ? "btn-primary w-full justify-center py-3" : plan.id === "free" ? "btn-secondary w-full justify-center py-3" : "btn-outline w-full justify-center py-3"}
              >
                {plan.id !== "free" && <Crown size={15} />}
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>

        {p.currencyNote && approxLocalPrice(1, locale) !== null && (
          <p className="text-center text-xs text-surface-400 dark:text-surface-500 -mt-3 mb-8">
            {p.currencyNote}
          </p>
        )}

        {/* Categoría plan explanation */}
        <div className="card p-5 mb-10 border-dashed border-surface-300 dark:border-surface-700 bg-surface-50 dark:bg-surface-900/50">
          <div className="flex items-start gap-3">
            <div className="text-2xl">💡</div>
            <div>
              <h3 className="font-bold text-surface-900 dark:text-white mb-1">{p.categoryExplainTitle}</h3>
              <p className="text-sm text-surface-500 dark:text-surface-400 mb-2">
                {p.categoryExplainText}
              </p>
              <div className="flex flex-wrap gap-2">
                {localizedCats.map(cat => (
                  <span key={cat.id} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white dark:bg-surface-800 border border-surface-200 dark:border-surface-700 text-sm font-medium text-surface-700 dark:text-surface-300">
                    {cat.icon} {cat.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Empresa card */}
        <div className="card p-6 mb-12 bg-gradient-to-r from-surface-900 to-surface-800 dark:from-surface-800 dark:to-surface-900 border-surface-700 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center flex-shrink-0">
              <Building2 size={26} className="text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-display text-xl font-bold">{empresaPlan.label}</h3>
                <span className="px-2 py-0.5 rounded-full bg-white/10 text-xs font-semibold text-white/80">{p.comingSoon}</span>
              </div>
              <p className="text-white/60 text-sm mb-3">
                {p.empresaDescription}
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-1">
                {empresaPlan.features.map(f => (
                  <li key={f} className="flex items-center gap-1.5 text-xs text-white/70">
                    <Check size={12} className="text-emerald-400" />{f}
                  </li>
                ))}
              </ul>
            </div>
            <Link href={L("/contacto")} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-surface-900 font-bold text-sm hover:bg-surface-100 transition-colors flex-shrink-0 shadow-lg">
              <Mail size={15} /> {p.contact}
            </Link>
          </div>
        </div>

        {/* Comparison table */}
        <div className="mb-12">
          <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white mb-6 text-center">{p.comparisonTitle}</h2>
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-surface-200 dark:border-surface-800">
                    <th className="text-left p-4 font-semibold text-surface-600 dark:text-surface-400 min-w-[180px]">{p.tableFeature}</th>
                    {p.tableHeaders.map((h: string, i: number) => (
                      <th key={h} className={`text-center p-4 font-semibold text-sm ${i === 2 ? "text-brand-600 dark:text-brand-400 bg-brand-50/50 dark:bg-brand-950/20" : "text-surface-600 dark:text-surface-400"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {featureRows.map((row, i) => (
                    <tr key={row.label} className={i % 2 === 0 ? "bg-surface-50 dark:bg-surface-900/30" : ""}>
                      <td className="p-4 text-surface-600 dark:text-surface-400 text-sm">{row.label}</td>
                      <td className="p-4 text-center"><Cell value={row.free} /></td>
                      <td className="p-4 text-center"><Cell value={row.cat} /></td>
                      <td className="p-4 text-center bg-brand-50/30 dark:bg-brand-950/10"><Cell value={row.pro} /></td>
                      <td className="p-4 text-center"><Cell value={row.anual} /></td>
                      <td className="p-4 text-center"><Cell value={row.empresa} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* FAQ */}
        <div className="max-w-2xl mx-auto">
          <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white mb-6 text-center">{p.faqTitle}</h2>
          <div className="space-y-4">
            {p.faq.map((faq: { q: string; a: string }) => (
              <div key={faq.q} className="card p-5">
                <h3 className="font-semibold text-surface-900 dark:text-white mb-2">{faq.q}</h3>
                <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="text-center mt-12">
          <Link href={L("/humanizador-ia")} className="btn-secondary text-base px-8 py-3">
            <Zap size={18} /> {p.finalCta}
          </Link>
        </div>
      </div>
    </main>
  );
}
