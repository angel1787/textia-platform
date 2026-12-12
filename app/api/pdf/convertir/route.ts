import { NextRequest, NextResponse } from "next/server";
import { Document, Packer, Paragraph, TextRun } from "docx";
import { PDFDocument } from "pdf-lib";
import { extractText } from "unpdf";
import { checkRateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const { searchParams } = new URL(req.url);
  const to = searchParams.get("to");

  const toolId = `pdf-convertir-${to}`;
  const limit = await checkRateLimit(ip, toolId, 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ error: "No se recibió ningún archivo" }, { status: 400 });

  if (to !== "word") return NextResponse.json({ error: "Conversión no soportada" }, { status: 400 });

  try {
    const bytes = new Uint8Array(await file.arrayBuffer());

    const srcPdf = await PDFDocument.load(bytes, { ignoreEncryption: true });
    if (srcPdf.isEncrypted) {
      return NextResponse.json({ error: "Este PDF está protegido con contraseña. Desbloquéalo antes de convertirlo." }, { status: 400 });
    }

    const { text: pages } = await extractText(bytes, { mergePages: false });

    if (pages.every((page) => !page.trim())) {
      return NextResponse.json(
        { error: "El PDF no tiene texto extraíble. Si es un escaneo, necesita reconocimiento de texto (OCR) antes de convertirlo." },
        { status: 400 }
      );
    }

    const paragraphs: Paragraph[] = [];
    pages.forEach((page, pageIndex) => {
      const lines = page.split(/\r?\n/).filter((line) => line.trim());
      lines.forEach((line, lineIndex) => {
        paragraphs.push(
          new Paragraph({
            children: [new TextRun(line)],
            pageBreakBefore: pageIndex > 0 && lineIndex === 0,
          })
        );
      });
    });

    const doc = new Document({ sections: [{ children: paragraphs }] });
    const docxBuffer = await Packer.toBuffer(doc);

    return new NextResponse(new Uint8Array(docxBuffer), {
      headers: {
        "Content-Type": "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
        "Content-Disposition": `attachment; filename="documento.docx"`,
      },
    });
  } catch (err) {
    console.error("pdf-convertir error:", err);
    return NextResponse.json({ error: "Error al convertir el archivo" }, { status: 500 });
  }
}
