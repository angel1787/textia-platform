import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, Clock, Calendar, ArrowLeft, Languages } from "lucide-react";
import { getPostBySlugLocalized, getPublishedPostsLocalized } from "@/lib/blog";
import MarkdownRenderer from "@/components/blog/MarkdownRenderer";
import { AppLocale, isValidLocale, DEFAULT_LOCALE, localizedPath } from "@/lib/i18n/config";

export const revalidate = 60;

interface Props { params: Promise<{ locale: string; slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale: rawLocale, slug } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const post = await getPostBySlugLocalized(locale, slug);
  if (!post) return { title: "Artículo no encontrado" };
  return {
    title: post.metaTitle || post.title,
    description: post.metaDescription || post.excerpt,
    openGraph: {
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
      type: "article",
      images: post.ogImage ? [post.ogImage] : undefined,
      publishedTime: post.createdAt.toISOString(),
    },
    twitter: {
      card: "summary_large_image",
      title: post.metaTitle || post.title,
      description: post.metaDescription || post.excerpt,
    },
  };
}

// Nota de diseño: NO generamos generateStaticParams aquí a propósito.
// Con 10 idiomas × N artículos, forzar el pre-render de todas las
// combinaciones durante el build de Vercel significa cientos de consultas
// a la base de datos seguidas, sin margen de fallo — si Neon tarda en
// "despertar" en cualquiera de ellas, el build entero se cae (como pasó).
// Al no declarar generateStaticParams, Next.js renderiza cada artículo la
// primera vez que alguien lo visita (con dynamicParams=true por defecto) y
// lo cachea según `revalidate = 60` de arriba — mismo resultado para el
// visitante, cero dependencia de la base de datos durante el build.

const catColorClasses = [
  "bg-blue-100 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300",
  "bg-red-100 dark:bg-red-950/50 text-red-700 dark:text-red-300",
  "bg-emerald-100 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300",
  "bg-violet-100 dark:bg-violet-950/50 text-violet-700 dark:text-violet-300",
  "bg-amber-100 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300",
];
function colorForCategory(slug: string): string {
  let hash = 0;
  for (let i = 0; i < slug.length; i++) hash = slug.charCodeAt(i) + ((hash << 5) - hash);
  return catColorClasses[Math.abs(hash) % catColorClasses.length];
}

export default async function BlogPostPage({ params }: Props) {
  const { locale: rawLocale, slug } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;
  const L = (path: string) => localizedPath(locale, path);

  const post = await getPostBySlugLocalized(locale, slug);
  if (!post || !post.published) notFound();

  const relatedPosts = post.category
    ? (await getPublishedPostsLocalized(locale, post.category.slug)).filter((p) => p.id !== post.id).slice(0, 3)
    : [];

  return (
    <main className="py-10 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Aviso si este artículo aún no está traducido a este idioma */}
        {!post.isTranslated && locale !== "es" && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800 text-amber-700 dark:text-amber-400 text-sm flex items-center gap-2">
            <Languages size={16} />
            Este artículo todavía no está traducido a este idioma — se muestra en español.
          </div>
        )}

        {/* Breadcrumb */}
        <div className="flex items-center gap-1.5 text-xs text-surface-400 mb-6">
          <Link href={L("/")} className="hover:text-surface-600 transition-colors">Inicio</Link>
          <ChevronRight size={12} />
          <Link href={L("/blog")} className="hover:text-surface-600 transition-colors">Blog</Link>
          <ChevronRight size={12} />
          <span className="text-surface-600 dark:text-surface-300 truncate max-w-[200px]">{post.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-10">

          <article>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              {post.category && (
                <span className={`badge text-xs ${colorForCategory(post.category.slug)}`}>
                  {post.category.icon} {post.category.label}
                </span>
              )}
              <span className="flex items-center gap-1 text-xs text-surface-400">
                <Clock size={12} /> {post.readTime} lectura
              </span>
              <span className="flex items-center gap-1 text-xs text-surface-400">
                <Calendar size={12} />
                {new Date(post.createdAt).toLocaleDateString(locale, { day: "numeric", month: "long", year: "numeric" })}
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-4xl font-black text-surface-900 dark:text-white mb-6 leading-tight">
              {post.title}
            </h1>

            {post.toolSlug && (
              <div className="mb-8 p-4 rounded-xl bg-brand-50 dark:bg-brand-950/30 border border-brand-200 dark:border-brand-800 flex items-center gap-3">
                <div className="text-2xl">🔧</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-surface-900 dark:text-white">
                    Herramienta relacionada: {post.toolLabel}
                  </p>
                  <p className="text-xs text-surface-500 dark:text-surface-400">Pruébala gratis, sin registro</p>
                </div>
                <Link href={L(post.toolSlug)} className="btn-primary text-xs px-4 py-2 whitespace-nowrap flex-shrink-0">
                  Usar gratis →
                </Link>
              </div>
            )}

            <MarkdownRenderer content={post.content} />

            {post.toolSlug && (
              <div className="mt-10 p-6 card bg-gradient-to-br from-brand-50 to-indigo-50 dark:from-brand-950/20 dark:to-indigo-950/20 border-brand-200 dark:border-brand-800 text-center">
                <h3 className="font-display text-xl font-bold text-surface-900 dark:text-white mb-2">
                  Prueba {post.toolLabel} gratis
                </h3>
                <p className="text-sm text-surface-500 dark:text-surface-400 mb-4">
                  Sin registro. Sin tarjeta. 5 usos gratuitos al día.
                </p>
                <Link href={L(post.toolSlug)} className="btn-primary">
                  Abrir {post.toolLabel} →
                </Link>
              </div>
            )}

            <div className="mt-8">
              <Link href={L("/blog")} className="btn-ghost text-sm">
                <ArrowLeft size={14} /> Volver al blog
              </Link>
            </div>
          </article>

          <aside className="space-y-6">
            {relatedPosts.length > 0 && (
              <div className="card p-4">
                <h3 className="font-semibold text-sm text-surface-900 dark:text-surface-100 mb-3">
                  Artículos relacionados
                </h3>
                <ul className="space-y-3">
                  {relatedPosts.map((p) => (
                    <li key={p.id}>
                      <Link href={L(`/blog/${p.slug}`)} className="group">
                        <p className="text-sm text-surface-700 dark:text-surface-300 group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors leading-snug">
                          {p.title}
                        </p>
                        <span className="text-xs text-surface-400">{p.readTime} lectura</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="card p-5 bg-gradient-to-br from-brand-50 to-indigo-50 dark:from-brand-950/30 dark:to-indigo-950/30 border-brand-200 dark:border-brand-800">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-bold text-sm text-surface-900 dark:text-surface-100 mb-1">Sin límites con Pro</h3>
              <p className="text-xs text-surface-500 dark:text-surface-400 mb-3">
                Uso ilimitado en todas las herramientas desde 8€/mes.
              </p>
              <Link href={L("/precios")} className="btn-primary text-xs w-full justify-center">Ver planes</Link>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
