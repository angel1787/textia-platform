import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";
import { checkRateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "pdf-comprimir", 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ error: "No se recibió ningún archivo" }, { status: 400 });

  try {
    const bytes = await file.arrayBuffer();
    // pdf-lib re-saves removing unnecessary metadata which reduces size
    const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
    const compressed = await pdf.save({ useObjectStreams: true });

    return new NextResponse(compressed as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=comprimido.pdf",
      },
    });
  } catch (err) {
    console.error("pdf-comprimir error:", err);
    return NextResponse.json({ error: "Error al comprimir el PDF" }, { status: 500 });
  }
}
