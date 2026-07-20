import { NextRequest, NextResponse } from "next/server";
import { getPostTranslation, upsertPostTranslation, deletePostTranslation } from "@/lib/blog";
import { isValidLocale } from "@/lib/i18n/config";
import type { Locale } from "@prisma/client";

const ADMIN_SECRET = process.env.ADMIN_SECRET || "textia-admin-2026";
const isAuthorized = (req: NextRequest) => req.headers.get("x-admin-secret") === ADMIN_SECRET;

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; locale: string }> }
) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id, locale } = await params;
  if (!isValidLocale(locale)) return NextResponse.json({ error: "Idioma no válido" }, { status: 400 });

  const translation = await getPostTranslation(id, locale as Locale);
  return NextResponse.json({ translation });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; locale: string }> }
) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id, locale } = await params;
  if (!isValidLocale(locale)) return NextResponse.json({ error: "Idioma no válido" }, { status: 400 });
  if (locale === "es") {
    return NextResponse.json(
      { error: "El español se edita directamente en el artículo, no como traducción." },
      { status: 400 }
    );
  }

  const body = await req.json().catch(() => ({}));
  const { title, excerpt, content, slug, metaTitle, metaDescription, keywords } = body;

  if (!title?.trim() || !excerpt?.trim() || !content?.trim()) {
    return NextResponse.json({ error: "Faltan campos obligatorios: title, excerpt, content" }, { status: 400 });
  }

  try {
    const translation = await upsertPostTranslation(id, locale as Locale, {
      title, excerpt, content, slug, metaTitle, metaDescription, keywords,
    });
    return NextResponse.json({ translation });
  } catch (err) {
    console.error("save translation error:", err);
    return NextResponse.json({ error: "Error al guardar la traducción (¿el slug ya existe en ese idioma?)" }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  { params }: { params: Promise<{ id: string; locale: string }> }
) {
  if (!isAuthorized(req)) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { id, locale } = await params;
  if (!isValidLocale(locale)) return NextResponse.json({ error: "Idioma no válido" }, { status: 400 });

  await deletePostTranslation(id, locale as Locale);
  return NextResponse.json({ success: true });
}
