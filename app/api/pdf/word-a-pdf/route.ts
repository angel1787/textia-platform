import { NextRequest, NextResponse } from "next/server";
import mammoth from "mammoth";
import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import { checkRateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "word-a-pdf", 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ error: "No se recibió ningún archivo" }, { status: 400 });
  if (!file.name.toLowerCase().endsWith(".docx")) {
    return NextResponse.json({ error: "Solo se admiten archivos .docx. Guarda el documento como .docx e inténtalo de nuevo." }, { status: 400 });
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Extract text from docx
    const { value: text } = await mammoth.extractRawText({ buffer });
    const safeText = toWinAnsi(text);

    // Create PDF from text
    const pdfDoc = await PDFDocument.create();
    const font = await pdfDoc.embedFont(StandardFonts.Helvetica);
    const fontSize = 11;
    const margin = 50;
    const pageWidth = 595; // A4
    const pageHeight = 842;
    const maxWidth = pageWidth - margin * 2;
    const lineHeight = fontSize * 1.4;

    // Word wrap text
    const lines: string[] = [];
    for (const paragraph of safeText.split("\n")) {
      if (!paragraph.trim()) { lines.push(""); continue; }
      const words = paragraph.split(" ");
      let currentLine = "";
      for (const word of words) {
        const testLine = currentLine ? `${currentLine} ${word}` : word;
        const testWidth = font.widthOfTextAtSize(testLine, fontSize);
        if (testWidth > maxWidth && currentLine) {
          lines.push(currentLine);
          currentLine = word;
        } else {
          currentLine = testLine;
        }
      }
      if (currentLine) lines.push(currentLine);
    }

    // Paginate
    let page = pdfDoc.addPage([pageWidth, pageHeight]);
    let y = pageHeight - margin;

    for (const line of lines) {
      if (y < margin + lineHeight) {
        page = pdfDoc.addPage([pageWidth, pageHeight]);
        y = pageHeight - margin;
      }
      if (line) {
        page.drawText(line, { x: margin, y, size: fontSize, font, color: rgb(0.1, 0.1, 0.1) });
      }
      y -= lineHeight;
    }

    const pdfBytes = await pdfDoc.save();
    return new NextResponse(pdfBytes as BodyInit, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": "attachment; filename=documento.pdf",
      },
    });
  } catch (err) {
    console.error("word-a-pdf error:", err);
    return NextResponse.json({ error: "Error al convertir el archivo" }, { status: 500 });
  }
}

const WIN_ANSI_SUBSTITUTIONS: Record<string, string> = {
  "\t": "    ",
  "\r": "",
  "‘": "'",
  "’": "'",
  "“": '"',
  "”": '"',
  "–": "-",
  "—": "-",
  "…": "...",
  "€": "EUR",
};

function toWinAnsi(text: string): string {
  return text
    .replace(/[\t\r‘’“”–—…€]/g, (c) => WIN_ANSI_SUBSTITUTIONS[c])
    .replace(/[^\n\x20-\x7E\u00A0-\u00FF]/g, "?");
}
