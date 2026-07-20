// lib/blog.ts
// Capa de datos del blog — Prisma / Postgres
import { db } from "@/lib/db";
import { logActivity } from "@/lib/logs";
import type { Post } from "@prisma/client";

export type { Post };

// ── Lecturas públicas ──────────────────────────────────────────

export async function getAllPosts() {
  return db.post.findMany({
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getPublishedPosts(categorySlug?: string) {
  return db.post.findMany({
    where: {
      published: true,
      OR: [{ publishAt: null }, { publishAt: { lte: new Date() } }],
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
    },
    include: { category: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getFeaturedPosts() {
  return db.post.findMany({
    where: { published: true, featured: true },
    include: { category: true },
    orderBy: { createdAt: "desc" },
    take: 3,
  });
}

export async function getPostBySlug(slug: string) {
  return db.post.findUnique({
    where: { slug },
    include: { category: true },
  });
}

export async function getPostById(id: string) {
  return db.post.findUnique({
    where: { id },
    include: { category: true },
  });
}

// ── i18n: traducciones del blog ──────────────────────────────────
// El español vive siempre en los campos base de Post (title/content/excerpt...).
// Los otros 9 idiomas viven como filas en PostTranslation, una por idioma.
// Si un idioma no tiene traducción todavía, se hace fallback automático al
// contenido en español — así nunca hay una página vacía mientras se traduce
// poco a poco.

import type { Locale } from "@prisma/client";

export async function getPostTranslations(postId: string) {
  return db.postTranslation.findMany({ where: { postId }, orderBy: { locale: "asc" } });
}

export async function getPostTranslation(postId: string, locale: Locale) {
  return db.postTranslation.findUnique({ where: { postId_locale: { postId, locale } } });
}

interface PostTranslationInput {
  slug?: string; // si no se indica, se autogenera a partir del título traducido
  title: string;
  excerpt: string;
  content: string;
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
}

export async function upsertPostTranslation(postId: string, locale: Locale, data: PostTranslationInput) {
  const slug = data.slug?.trim() || generateSlug(data.title);
  const translation = await db.postTranslation.upsert({
    where: { postId_locale: { postId, locale } },
    create: {
      postId,
      locale,
      slug,
      title: data.title.trim(),
      excerpt: data.excerpt.trim(),
      content: data.content.trim(),
      metaTitle: data.metaTitle?.trim() || data.title.trim(),
      metaDescription: data.metaDescription?.trim() || data.excerpt.trim(),
      keywords: data.keywords ? JSON.stringify(data.keywords) : null,
    },
    update: {
      slug,
      title: data.title.trim(),
      excerpt: data.excerpt.trim(),
      content: data.content.trim(),
      metaTitle: data.metaTitle?.trim() || data.title.trim(),
      metaDescription: data.metaDescription?.trim() || data.excerpt.trim(),
      keywords: data.keywords ? JSON.stringify(data.keywords) : undefined,
    },
  });
  await logActivity({ actorEmail: "admin", action: "post.translation.saved", entity: "PostTranslation", entityId: translation.id });
  return translation;
}

export async function deletePostTranslation(postId: string, locale: Locale) {
  await db.postTranslation.delete({ where: { postId_locale: { postId, locale } } }).catch(() => null);
  await logActivity({ actorEmail: "admin", action: "post.translation.deleted", entity: "PostTranslation", entityId: postId });
  return true;
}

/** Devuelve el post "aplanado" en el idioma pedido: si hay traducción, la usa;
 * si no, cae al español. `isTranslated` indica si lo que se ve es realmente
 * una traducción o el fallback, útil para mostrar un aviso en el admin/UI. */
function applyTranslation<T extends { id: string; slug: string; title: string; excerpt: string; content: string; metaTitle: string | null; metaDescription: string | null }>(
  post: T,
  translation: { slug: string; title: string; excerpt: string; content: string; metaTitle: string | null; metaDescription: string | null } | null
) {
  if (!translation) return { ...post, isTranslated: false };
  return {
    ...post,
    slug: translation.slug,
    title: translation.title,
    excerpt: translation.excerpt,
    content: translation.content,
    metaTitle: translation.metaTitle,
    metaDescription: translation.metaDescription,
    isTranslated: true,
  };
}

export async function getPublishedPostsLocalized(locale: Locale, categorySlug?: string) {
  const posts = await getPublishedPosts(categorySlug);
  if (locale === "es") return posts.map((p) => ({ ...p, isTranslated: true }));

  const translations = await db.postTranslation.findMany({
    where: { postId: { in: posts.map((p) => p.id) }, locale },
  });
  const byPostId = new Map(translations.map((t) => [t.postId, t]));
  return posts.map((p) => applyTranslation(p, byPostId.get(p.id) ?? null));
}

export async function getFeaturedPostsLocalized(locale: Locale) {
  const posts = await getFeaturedPosts();
  if (locale === "es") return posts.map((p) => ({ ...p, isTranslated: true }));

  const translations = await db.postTranslation.findMany({
    where: { postId: { in: posts.map((p) => p.id) }, locale },
  });
  const byPostId = new Map(translations.map((t) => [t.postId, t]));
  return posts.map((p) => applyTranslation(p, byPostId.get(p.id) ?? null));
}

/** Busca un post por su slug EN ESE IDIOMA. En español busca directamente en
 * Post.slug; en otros idiomas busca en PostTranslation.slug (que es propio de
 * cada idioma, para URLs y SEO correctos) y si no existe, prueba el slug
 * español como fallback (útil mientras el artículo no tiene traducción). */
export async function getPostBySlugLocalized(locale: Locale, slug: string) {
  if (locale === "es") {
    const post = await getPostBySlug(slug);
    return post ? { ...post, isTranslated: true } : null;
  }

  const translation = await db.postTranslation.findUnique({ where: { locale_slug: { locale, slug } } });
  if (translation) {
    const post = await getPostById(translation.postId);
    if (!post) return null;
    return applyTranslation(post, translation);
  }

  // Fallback: puede que el visitante haya llegado con el slug en español
  // porque el artículo aún no está traducido a este idioma.
  const post = await getPostBySlug(slug);
  return post ? { ...post, isTranslated: false } : null;
}

// ── Escrituras (admin) ───────────────────────────────────────────

interface PostInput {
  title: string;
  excerpt?: string;
  content: string;
  categoryId: string;
  toolSlug?: string;
  toolLabel?: string;
  metaTitle?: string;
  metaDescription?: string;
  coverImage?: string;
  published?: boolean;
  featured?: boolean;
  publishAt?: Date | null;
}

export async function createPost(data: PostInput, actorEmail = "admin") {
  const slug = generateSlug(data.title);
  const readTime = estimateReadTime(data.content);

  const post = await db.post.create({
    data: {
      slug,
      title: data.title.trim(),
      excerpt: data.excerpt?.trim() || autoExcerpt(data.content),
      content: data.content.trim(),
      categoryId: data.categoryId,
      toolSlug: data.toolSlug || null,
      toolLabel: data.toolLabel || null,
      readTime,
      published: data.published ?? false,
      featured: data.featured ?? false,
      publishAt: data.publishAt ?? null,
      metaTitle: data.metaTitle?.trim() || data.title.trim(),
      metaDescription: data.metaDescription?.trim() || data.excerpt?.trim() || autoExcerpt(data.content),
      coverImage: data.coverImage || null,
    },
  });

  await logActivity({ actorEmail, action: "post.created", entity: "Post", entityId: post.id });
  return post;
}

export async function updatePost(id: string, data: Partial<PostInput>, actorEmail = "admin") {
  const updates: Record<string, unknown> = { ...data };

  if (data.title) updates.slug = generateSlug(data.title);
  if (data.content) {
    updates.readTime = estimateReadTime(data.content);
    if (!data.excerpt) updates.excerpt = autoExcerpt(data.content);
  }

  const post = await db.post.update({ where: { id }, data: updates });
  await logActivity({ actorEmail, action: "post.updated", entity: "Post", entityId: id });
  return post;
}

export async function deletePost(id: string, actorEmail = "admin") {
  await db.post.delete({ where: { id } });
  await logActivity({ actorEmail, action: "post.deleted", entity: "Post", entityId: id });
  return true;
}

// ── Helpers ───────────────────────────────────────────────────

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function estimateReadTime(content: string): string {
  const words = content.split(/\s+/).length;
  const minutes = Math.max(1, Math.round(words / 200));
  return `${minutes} min`;
}

function autoExcerpt(content: string): string {
  return content.replace(/#+\s/g, "").slice(0, 160).trim() + "…";
}
