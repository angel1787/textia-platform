import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";
import { checkRateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "pdf-unir", 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const formData = await req.formData();
  const files = formData.getAll("file") as File[];

  if (!files.length) return NextResponse.json({ error: "No se recibieron archivos" }, { status: 400 });

  try {
    const merged = await PDFDocument.create();

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
      if (pdf.isEncrypted) {
        return NextResponse.json({ error: `"${file.name}" está protegido con contraseña. Desbloquéalo antes de unirlo.` }, { status: 400 });
      }
      const pages = await merged.copyPages(pdf, pdf.getPageIndices());
      pages.forEach((p) => merged.addPage(p));
    }

    const pdfBytes = await merged.save();
    return new NextResponse(pdfBytes as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=unido.pdf",
      },
    });
  } catch (err) {
    console.error("pdf-unir error:", err);
    return NextResponse.json({ error: "Error al unir los PDFs" }, { status: 500 });
  }
}
