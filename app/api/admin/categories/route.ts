import { NextRequest, NextResponse } from "next/server";
import { getAllCategories, getVisibleCategories, createCategory } from "@/lib/categories";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

export async function GET(req: NextRequest) {
  const categories = isAuthorized(req) ? await getAllCategories() : await getVisibleCategories();
  return NextResponse.json({ categories });
}

export async function POST(req: NextRequest) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const body = await req.json();
  if (!body.slug || !body.label || !body.description) {
    return NextResponse.json({ error: "Faltan campos obligatorios" }, { status: 400 });
  }

  try {
    const category = await createCategory(body);
    return NextResponse.json({ category }, { status: 201 });
  } catch (err) {
    console.error("create category error:", err);
    return NextResponse.json({ error: "Error al crear la categoría (¿slug duplicado?)" }, { status: 500 });
  }
}
