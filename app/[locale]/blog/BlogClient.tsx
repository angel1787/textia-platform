"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Search, Star } from "lucide-react";
import type { Post, Category } from "@prisma/client";
import { AppLocale, localizedPath } from "@/lib/i18n/config";

type PostWithCategory = Post & { category: Category | null; isTranslated?: boolean };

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

interface Props {
  posts: PostWithCategory[];
  featured: PostWithCategory[];
  locale: AppLocale;
}

export default function BlogClient({ posts, featured, locale }: Props) {
  const L = (path: string) => localizedPath(locale, path);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [search, setSearch] = useState("");

  // Build category list dynamically from the posts themselves —
  // any new category created in /admin automatically appears here
  const categories = useMemo(() => {
    const map = new Map<string, Category>();
    posts.forEach((p) => { if (p.category) map.set(p.category.slug, p.category); });
    return Array.from(map.values());
  }, [posts]);

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      const matchCat = activeCategory === "all" || p.category?.slug === activeCategory;
      const q = search.toLowerCase();
      const matchSearch = !q || p.title.toLowerCase().includes(q) || p.excerpt.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [posts, activeCategory, search]);

  return (
    <main className="py-12 px-4">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-10 text-center">
          <h1 className="font-display text-4xl font-black text-surface-900 dark:text-white mb-3">
            Blog TextIA
          </h1>
          <p className="text-surface-500 dark:text-surface-400 max-w-xl mx-auto">
            Guías, tutoriales y consejos para sacar el máximo partido a la inteligencia artificial
          </p>
        </div>

        {/* Featured posts */}
        {featured.length > 0 && activeCategory === "all" && !search && (
          <div className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Star size={14} className="text-amber-500 fill-amber-500" />
              <span className="text-xs font-semibold uppercase tracking-wider text-surface-400">Destacados</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featured.slice(0, 2).map((post) => (
                <article
                  key={post.id}
                  className="card-hover p-6 flex flex-col bg-gradient-to-br from-brand-50/50 to-indigo-50/50 dark:from-brand-950/20 dark:to-indigo-950/20 border-brand-200/60 dark:border-brand-800/60"
                >
                  <div className="flex items-center gap-2 mb-3">
                    {post.category && (
                      <span className={`badge text-xs ${colorForCategory(post.category.slug)}`}>
                        {post.category.icon} {post.category.label}
                      </span>
                    )}
                    <span className="text-xs text-surface-400">{post.readTime} lectura</span>
                  </div>
                  <h2 className="font-display font-bold text-lg text-surface-900 dark:text-white mb-2 leading-tight">
                    <Link href={L(`/blog/${post.slug}`)} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                      {post.title}
                    </Link>
                  </h2>
                  <p className="text-sm text-surface-500 dark:text-surface-400 flex-1 leading-relaxed">
                    {post.excerpt}
                  </p>
                  <div className="flex items-center justify-between mt-4 pt-3 border-t border-brand-200/50 dark:border-brand-800/50">
                    <span className="text-xs text-surface-400">
                      {new Date(post.createdAt).toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
                    </span>
                    <Link href={L(`/blog/${post.slug}`)} className="text-xs text-brand-600 dark:text-brand-400 font-semibold">
                      Leer artículo →
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Filters + search */}
        <div className="flex flex-col sm:flex-row gap-3 mb-7">
          <div className="flex flex-wrap gap-2 flex-1">
            <button
              onClick={() => setActiveCategory("all")}
              className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                activeCategory === "all"
                  ? "bg-brand-600 text-white"
                  : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700"
              }`}
            >
              Todos ({posts.length})
            </button>
            {categories.map((cat) => {
              const count = posts.filter((p) => p.category?.slug === cat.slug).length;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.slug)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    activeCategory === cat.slug
                      ? "bg-brand-600 text-white"
                      : "bg-surface-100 dark:bg-surface-800 text-surface-600 dark:text-surface-400 hover:bg-surface-200 dark:hover:bg-surface-700"
                  }`}
                >
                  {cat.icon} {cat.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative sm:w-56">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar artículo…"
              className="input-base pl-9 text-sm py-1.5 w-full"
            />
          </div>
        </div>

        {/* Posts grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-surface-400">
            <p className="text-lg mb-2">No se encontraron artículos</p>
            <button onClick={() => { setActiveCategory("all"); setSearch(""); }} className="btn-ghost text-sm">
              Limpiar filtros
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((post) => (
              <article key={post.id} className="card-hover p-5 flex flex-col">
                <div className="flex items-center gap-2 mb-3">
                  {post.category && (
                    <span className={`badge text-xs ${colorForCategory(post.category.slug)}`}>
                      {post.category.icon} {post.category.label}
                    </span>
                  )}
                  <span className="text-xs text-surface-400">{post.readTime} lectura</span>
                </div>

                <h2 className="font-bold text-surface-900 dark:text-white mb-2 leading-tight flex-1">
                  <Link href={L(`/blog/${post.slug}`)} className="hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
                    {post.title}
                  </Link>
                </h2>

                <p className="text-sm text-surface-500 dark:text-surface-400 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between pt-3 border-t border-surface-100 dark:border-surface-800">
                  <span className="text-xs text-surface-400">
                    {new Date(post.createdAt).toLocaleDateString("es-ES", { day: "numeric", month: "short", year: "numeric" })}
                  </span>
                  {post.toolSlug && (
                    <Link href={L(post.toolSlug)} className="text-xs text-brand-600 dark:text-brand-400 font-medium hover:underline">
                      Usar {post.toolLabel} →
                    </Link>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="text-center mt-12 p-8 card bg-gradient-to-br from-brand-50 to-indigo-50 dark:from-brand-950/20 dark:to-indigo-950/20 border-brand-200 dark:border-brand-800">
          <h2 className="font-display text-2xl font-bold text-surface-900 dark:text-white mb-2">
            ¿Listo para probarlo?
          </h2>
          <p className="text-surface-500 dark:text-surface-400 mb-5">
            Accede a todas las herramientas gratis, sin registro
          </p>
          <Link href={L("/")} className="btn-primary">
            Ver todas las herramientas →
          </Link>
        </div>
      </div>
    </main>
  );
}
