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
