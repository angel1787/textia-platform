// app/api/blog/[id]/route.ts — GET, PUT, DELETE individual post
import { NextRequest, NextResponse } from "next/server";
import { getPostById, updatePost, deletePost } from "@/lib/blog";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";

function isAuthorized(req: NextRequest): boolean {
  return req.headers.get("x-admin-secret") === ADMIN_SECRET;
}

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const post = await getPostById(id);
  if (!post) return NextResponse.json({ error: "Post no encontrado" }, { status: 404 });
  return NextResponse.json({ post });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  if (body.publishAt) body.publishAt = new Date(body.publishAt);

  try {
    const updated = await updatePost(id, body);
    return NextResponse.json({ post: updated });
  } catch (err) {
    console.error("update post error:", err);
    return NextResponse.json({ error: "Post no encontrado" }, { status: 404 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  try {
    await deletePost(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("delete post error:", err);
    return NextResponse.json({ error: "Post no encontrado" }, { status: 404 });
  }
}
