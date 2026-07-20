// app/api/blog/route.ts — GET all posts, POST create post
import { NextRequest, NextResponse } from "next/server";
import { getAllPosts, getPublishedPosts, createPost } from "@/lib/blog";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";

function isAuthorized(req: NextRequest): boolean {
  return req.headers.get("x-admin-secret") === ADMIN_SECRET;
}

// GET /api/blog — admin ve todos (incl. borradores), público solo publicados
export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const admin = isAuthorized(req);
  const category = searchParams.get("category") || undefined;

  const posts = admin ? await getAllPosts() : await getPublishedPosts(category);
  const filtered = admin && category ? posts.filter((p) => p.category?.slug === category) : posts;

  return NextResponse.json({ posts: filtered, total: filtered.length });
}

// POST /api/blog — crear artículo (solo admin)
export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) {
    return NextResponse.json({ error: "No autorizado" }, { status: 401 });
  }

  const body = await req.json();
  const { title, content, excerpt, categoryId, toolSlug, toolLabel, metaDescription, metaTitle, published, featured, publishAt } = body;

  if (!title?.trim() || !content?.trim() || !categoryId) {
    return NextResponse.json({ error: "Faltan campos obligatorios: title, content, categoryId" }, { status: 400 });
  }

  try {
    const post = await createPost({
      title, content, excerpt, categoryId, toolSlug, toolLabel,
      metaDescription, metaTitle, published, featured,
      publishAt: publishAt ? new Date(publishAt) : null,
    });
    return NextResponse.json({ post }, { status: 201 });
  } catch (err) {
    console.error("create post error:", err);
    return NextResponse.json({ error: "Error al crear el artículo" }, { status: 500 });
  }
}
