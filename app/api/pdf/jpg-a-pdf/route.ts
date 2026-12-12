import { NextRequest, NextResponse } from "next/server";
import { PDFDocument } from "pdf-lib";
import sharp from "sharp";
import { checkRateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "jpg-a-pdf", 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const formData = await req.formData();
  const files = formData.getAll("file") as File[];
  if (!files.length) return NextResponse.json({ error: "No se recibieron imágenes" }, { status: 400 });

  try {
    const pdfDoc = await PDFDocument.create();

    for (const file of files) {
      const bytes = await file.arrayBuffer();
      const uint8 = new Uint8Array(bytes);
      const mime = file.type;

      let img;
      if (mime === "image/png") {
        img = await pdfDoc.embedPng(uint8);
      } else if (mime === "image/webp") {
        const png = await sharp(uint8).png().toBuffer();
        img = await pdfDoc.embedPng(new Uint8Array(png));
      } else {
        img = await pdfDoc.embedJpg(uint8);
      }

      const page = pdfDoc.addPage([img.width, img.height]);
      page.drawImage(img, { x: 0, y: 0, width: img.width, height: img.height });
    }

    const pdfBytes = await pdfDoc.save();
    return new NextResponse(pdfBytes as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=imagenes.pdf",
      },
    });
  } catch (err) {
    console.error("jpg-a-pdf error:", err);
    return NextResponse.json({ error: "Error al convertir las imágenes" }, { status: 500 });
  }
}
