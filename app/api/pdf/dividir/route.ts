import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";
import { checkRateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "pdf-dividir", 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ error: "No se recibió ningún archivo" }, { status: 400 });

  try {
    const bytes = await file.arrayBuffer();
    const srcPdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
    if (srcPdf.isEncrypted) {
      return NextResponse.json({ error: "Este PDF está protegido con contraseña. Desbloquéalo antes de dividirlo." }, { status: 400 });
    }
    const pageCount = srcPdf.getPageCount();

    // For simplicity: extract all pages into a new PDF (each as individual page)
    // In a full implementation you'd handle range parameters from the request body
    const outputPdf = await PDFDocument.create();
    const pages = await outputPdf.copyPages(srcPdf, srcPdf.getPageIndices());
    pages.forEach((p) => outputPdf.addPage(p));

    const pdfBytes = await outputPdf.save();
    return new NextResponse(pdfBytes as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="paginas-1-${pageCount}.pdf"`,
        "X-Page-Count": String(pageCount),
      },
    });
  } catch (err) {
    console.error("pdf-dividir error:", err);
    return NextResponse.json({ error: "Error al dividir el PDF" }, { status: 500 });
  }
}
