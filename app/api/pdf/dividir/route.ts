import { NextRequest, NextResponse } from "next/server";
import JSZip from "jszip";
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

    const zip = new JSZip();
    for (let i = 0; i < pageCount; i++) {
      const pagePdf = await PDFDocument.create();
      const [page] = await pagePdf.copyPages(srcPdf, [i]);
      pagePdf.addPage(page);
      zip.file(`pagina-${String(i + 1).padStart(String(pageCount).length, "0")}.pdf`, await pagePdf.save());
    }

    const zipBytes = await zip.generateAsync({ type: "uint8array", compression: "DEFLATE" });
    return new NextResponse(zipBytes as BodyInit, {
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": `attachment; filename="paginas.zip"`,
        "X-Page-Count": String(pageCount),
      },
    });
  } catch (err) {
    console.error("pdf-dividir error:", err);
    return NextResponse.json({ error: "Error al dividir el PDF" }, { status: 500 });
  }
}
