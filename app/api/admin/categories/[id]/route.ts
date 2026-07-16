import { NextRequest, NextResponse } from "next/server";
import { updateCategory, deleteCategory } from "@/lib/categories";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();
  try {
    const category = await updateCategory(id, body);
    return NextResponse.json({ category });
  } catch (err) {
    console.error("update category error:", err);
    return NextResponse.json({ error: "Categoría no encontrada" }, { status: 404 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id } = await params;
  try {
    await deleteCategory(id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("delete category error:", err);
    return NextResponse.json({ error: "Categoría no encontrada" }, { status: 404 });
  }
}
