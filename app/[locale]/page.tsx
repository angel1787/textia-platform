import Link from "next/link";
import type { Metadata } from "next";
import { Zap, ArrowRight, Crown, Check, Star, Users } from "lucide-react";
import { TOOLS, CATEGORIES, PLANS, SITE } from "@/lib/config";

export const metadata: Metadata = {
  title: `${SITE.name} — Suite Completa de Herramientas IA en Español`,
  description: SITE.description,
};

const categoryGradients: Record<string, string> = {
  escritura: "from-blue-500 to-indigo-600",
  pdf: "from-red-500 to-orange-500",
  empleo: "from-emerald-500 to-teal-600",
  documentos: "from-violet-500 to-purple-600",
};

const stats = [
  { value: "20+", label: "Herramientas" },
  { value: "100%", label: "En Español" },
  { value: "Gratis", label: "Para empezar" },
  { value: "0", label: "Registro necesario" },
];

export default function HomePage() {
  const toolsByCategory = CATEGORIES.map(cat => ({
    ...cat,
    tools: TOOLS.filter(t => t.category === cat.id),
  }));
  const popularTools = TOOLS.filter(t => t.badge === "popular" && t.available);

  return (
    <div>
      {/* ── Hero ── */}
      <section className="relative overflow-hidden pt-24 pb-32 px-4">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-gradient-radial from-brand-100/60 via-indigo-50/30 to-transparent dark:from-brand-950/30 dark:via-transparent rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/50 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-300 text-sm font-semibold mb-8 animate-fade-in">
            <Zap size={13} />
            {TOOLS.filter(t => t.available).length} herramientas · Gratis para empezar
          </div>
          <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-black text-surface-900 dark:text-white leading-[1.05] mb-6 animate-slide-up">
            Herramientas IA<br />
            <span className="gradient-text">para todo lo que escribes</span>
          </h1>
          <p className="text-lg sm:text-xl text-surface-500 dark:text-surface-400 max-w-2xl mx-auto mb-10 leading-relaxed animate-slide-up">
            Humaniza texto, convierte PDFs, crea currículos y analiza documentos legales.<br className="hidden sm:block" />
            Todo en un solo lugar, sin registro, en español.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-slide-up">
            <Link href="/humanizador-ia" className="btn-primary text-base px-8 py-3.5 shadow-lg shadow-brand-500/25">
              <Zap size={18} /> Empezar gratis
            </Link>
            <Link href="/precios" className="btn-secondary text-base px-8 py-3.5">
              <Crown size={18} /> Ver planes Pro
            </Link>
          </div>
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-4 mt-16">
            {stats.map(s => (
              <div key={s.label} className="text-center">
                <div className="font-display text-3xl font-black text-surface-900 dark:text-white">{s.value}</div>
                <div className="text-sm text-surface-400 dark:text-surface-500 mt-0.5">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section bg-surface-50 dark:bg-surface-950/60">
        <div className="container-content">
          <div className="text-center mb-14">
            <h2 className="font-display text-4xl font-black text-surface-900 dark:text-white mb-3">
              Herramientas para todo
            </h2>
            <p className="text-surface-500 dark:text-surface-400 max-w-lg mx-auto">
              Cuatro categorías, más de 20 herramientas. Diseñadas para ahorrarte tiempo.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {toolsByCategory.map(cat => (
              <div key={cat.id} className="card p-6 hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${categoryGradients[cat.id]} flex items-center justify-center text-2xl shadow-md`}>
                    {cat.icon}
                  </div>
                  <Link href={`/herramientas/${cat.id}`} className="text-xs text-surface-400 hover:text-brand-600 dark:hover:text-brand-400 flex items-center gap-1 transition-colors font-medium">
                    Ver todas <ArrowRight size={12} />
                  </Link>
                </div>
                <h3 className="font-display text-xl font-bold text-surface-900 dark:text-white mb-2">{cat.label}</h3>
                <p className="text-sm text-surface-500 dark:text-surface-400 mb-5 leading-relaxed">{cat.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cat.tools.filter(t => t.available).slice(0, 5).map(tool => (
                    <Link key={tool.id} href={tool.slug}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-100 dark:bg-surface-800 text-xs font-medium text-surface-700 dark:text-surface-300 hover:bg-brand-50 dark:hover:bg-brand-950/50 hover:text-brand-700 dark:hover:text-brand-300 border border-surface-200 dark:border-surface-700 hover:border-brand-300 dark:hover:border-brand-700 transition-all">
                      {tool.icon} {tool.label}
                    </Link>
                  ))}
                  {cat.tools.filter(t => !t.available).length > 0 && (
                    <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs text-surface-400 border border-dashed border-surface-200 dark:border-surface-700">
                      +{cat.tools.filter(t => !t.available).length} próximamente
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Popular ── */}
      <section className="section">
        <div className="container-content">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl font-black text-surface-900 dark:text-white mb-2">Las más usadas</h2>
            <p className="text-surface-400 dark:text-surface-500">Empieza por las que más impacto tienen</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {popularTools.map(tool => (
              <Link key={tool.id} href={tool.slug} className="card-hover p-5 group">
                <div className="text-3xl mb-3">{tool.icon}</div>
                <div className="flex items-center gap-2 mb-1.5">
                  <h3 className="font-semibold text-surface-900 dark:text-surface-100 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">{tool.label}</h3>
                  <span className="badge-popular">Popular</span>
                </div>
                <p className="text-sm text-surface-500 dark:text-surface-400 leading-relaxed">{tool.description}</p>
                <div className="flex items-center gap-1 mt-4 text-xs text-brand-600 dark:text-brand-400 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Usar gratis <ArrowRight size={12} />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section className="section bg-surface-50 dark:bg-surface-950/60">
        <div className="container-content">
          <div className="text-center mb-12">
            <h2 className="font-display text-4xl font-black text-surface-900 dark:text-white mb-3">Precios sin sorpresas</h2>
            <p className="text-surface-500 dark:text-surface-400 max-w-md mx-auto">Empieza gratis. Actualiza cuando necesites más.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-5xl mx-auto">
            {PLANS.map(plan => (
              <div key={plan.id} className={`card p-5 flex flex-col relative ${plan.highlighted ? "border-brand-500 dark:border-brand-500 shadow-xl shadow-brand-500/10 ring-1 ring-brand-500" : ""}`}>
                {plan.highlighted && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-brand-600 text-white text-xs font-bold whitespace-nowrap shadow-sm">
                    ⭐ Más popular
                  </div>
                )}
                <h3 className="font-bold text-surface-900 dark:text-white mb-2">{plan.label}</h3>
                <div className="flex items-baseline gap-1 mb-5">
                  {plan.price === 0
                    ? <span className="font-display text-3xl font-black text-surface-900 dark:text-white">Gratis</span>
                    : <><span className="font-display text-3xl font-black text-surface-900 dark:text-white">{plan.price}€</span><span className="text-xs text-surface-400">/{plan.period}</span></>
                  }
                </div>
                <ul className="space-y-2 mb-6 flex-1">
                  {plan.features.slice(0, 3).map(f => (
                    <li key={f} className="flex items-start gap-1.5 text-xs text-surface-600 dark:text-surface-400">
                      <Check size={12} className="text-emerald-500 mt-0.5 flex-shrink-0" />{f}
                    </li>
                  ))}
                </ul>
                <Link href="/precios" className={plan.highlighted ? "btn-primary w-full justify-center text-sm py-2.5" : "btn-outline w-full justify-center text-sm py-2.5"}>
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Social proof ── */}
      <section className="section">
        <div className="container-content max-w-4xl">
          <div className="text-center mb-10">
            <div className="flex justify-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} className="text-amber-400 fill-amber-400" />)}
            </div>
            <h2 className="font-display text-3xl font-black text-surface-900 dark:text-white">Lo que dicen los usuarios</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              { name: "María G.", role: "Redactora freelance", avatar: "MG", text: "Uso el humanizador todos los días. El texto queda completamente natural, no parece IA para nada." },
              { name: "Carlos R.", role: "Estudiante", avatar: "CR", text: "El resumidor me salva en épocas de exámenes. Subes el PDF y en segundos tienes lo esencial." },
              { name: "Ana M.", role: "Abogada", avatar: "AM", text: "El analizador de contratos es increíble. Mis clientes entienden ahora cláusulas que antes los confundían." },
            ].map(r => (
              <div key={r.name} className="card p-5">
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}
                </div>
                <p className="text-sm text-surface-600 dark:text-surface-400 italic mb-4 leading-relaxed">"{r.text}"</p>
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-950/50 text-brand-700 dark:text-brand-300 font-bold text-xs flex items-center justify-center">{r.avatar}</div>
                  <div>
                    <div className="font-semibold text-sm text-surface-900 dark:text-white">{r.name}</div>
                    <div className="text-xs text-surface-400">{r.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Final CTA ── */}
      <section className="section">
        <div className="container-content max-w-3xl text-center">
          <div className="card p-12 bg-gradient-to-br from-brand-600 to-indigo-700 border-0 shadow-2xl shadow-brand-500/30">
            <div className="text-5xl mb-5">⚡</div>
            <h2 className="font-display text-3xl font-black text-white mb-3">Empieza ahora, es gratis</h2>
            <p className="text-brand-100 mb-8 max-w-md mx-auto leading-relaxed">
              Sin tarjeta de crédito. Sin registro. 5 usos gratuitos por herramienta cada día.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/humanizador-ia" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white text-brand-700 font-bold hover:bg-brand-50 transition-colors shadow-lg text-base">
                <Zap size={18} /> Usar gratis
              </Link>
              <Link href="/precios" className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/20 text-base">
                <Crown size={18} /> Ver Pro
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── Partners ── */}
      <section className="section">
        <div className="container-content max-w-3xl text-center">
          <div className="card p-10 sm:p-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-50 dark:bg-brand-950/40 border border-brand-200 dark:border-brand-800 text-brand-700 dark:text-brand-400 text-sm font-semibold mb-5">
              <Users size={14} /> Programa de Partners
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-surface-900 dark:text-white mb-3">
              ¿Tienes audiencia? Gana comisión recomendando TextIA
            </h2>
            <p className="text-surface-500 dark:text-surface-400 mb-8 max-w-md mx-auto leading-relaxed">
              Hasta 35% de comisión recurrente por cada cliente que traigas. Sin límite de referidos.
            </p>
            <Link
              href="/partners/apply"
              className="inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-bold transition-colors shadow-lg text-base"
            >
              <ArrowRight size={18} /> Solicitar acceso como partner
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}