import { NextRequest, NextResponse } from "next/server";
import { PDFDocument, degrees } from "pdf-lib";
import { checkRateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "pdf-rotar", 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  const angle = Number(formData.get("angle") || 90);

  if (!file) return NextResponse.json({ error: "No se recibió ningún archivo" }, { status: 400 });

  try {
    const bytes = await file.arrayBuffer();
    const pdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
    if (pdf.isEncrypted) {
      return NextResponse.json({ error: "Este PDF está protegido con contraseña. Desbloquéalo antes de rotarlo." }, { status: 400 });
    }
    pdf.getPages().forEach((page) => {
      page.setRotation(degrees((page.getRotation().angle + angle) % 360));
    });

    const pdfBytes = await pdf.save();
    return new NextResponse(pdfBytes as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="rotado.pdf"`,
      },
    });
  } catch (err) {
    console.error("pdf-rotar error:", err);
    return NextResponse.json({ error: "Error al rotar el PDF" }, { status: 500 });
  }
}
