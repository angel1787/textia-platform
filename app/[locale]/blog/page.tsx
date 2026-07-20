import type { Metadata } from "next";
import { getPublishedPostsLocalized, getFeaturedPostsLocalized } from "@/lib/blog";
import { AppLocale, isValidLocale, DEFAULT_LOCALE } from "@/lib/i18n/config";
import BlogClient from "./BlogClient";

export const metadata: Metadata = {
  title: "Blog — Guías y Tutoriales sobre Herramientas IA",
  description: "Aprende a usar herramientas de inteligencia artificial con nuestras guías, tutoriales y artículos especializados en español.",
};

export const revalidate = 60;

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: rawLocale } = await params;
  const locale: AppLocale = isValidLocale(rawLocale) ? rawLocale : DEFAULT_LOCALE;

  const [posts, featured] = await Promise.all([
    getPublishedPostsLocalized(locale),
    getFeaturedPostsLocalized(locale),
  ]);
  return <BlogClient posts={posts} featured={featured} locale={locale} />;
}
