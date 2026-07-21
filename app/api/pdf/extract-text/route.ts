import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";
import { checkRateLimit, getIp } from "@/lib/rateLimit";
import { PDFDocument } from "pdf-lib";

export async function POST(req: NextRequest) {
  // Verify Pro session
  const user = await getUserFromRequest(req);
  if (!user?.isPro) {
    return NextResponse.json({ error: "Esta función requiere un plan de pago" }, { status: 403 });
  }

  // Aunque es una función solo-Pro, cada llamada cuesta dinero real en la API
  // de Gemini (se manda el PDF entero), así que igualmente ponemos un tope
  // diario razonable para evitar abuso o bucles accidentales.
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "pdf-extract-text", 5);
  if (!limit.allowed) {
    return NextResponse.json({ error: "Límite diario alcanzado (5 usos/día). Vuelve mañana." }, { status: 429 });
  }

  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file || file.type !== "application/pdf") {
    return NextResponse.json({ error: "Archivo PDF inválido" }, { status: 400 });
  }
  if (file.size > 10 * 1024 * 1024) {
    return NextResponse.json({ error: "El PDF supera el límite de 10 MB" }, { status: 400 });
  }

  try {
    // pdf-lib can read page count; for text extraction we use a basic approach
    // Since we don't have pdfjs-dist in the bundle, we convert to base64 and use Gemini
    const bytes = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(bytes);
    const pageCount = pdfDoc.getPageCount();

    // Use Gemini to extract text from the PDF via base64
    const base64 = Buffer.from(bytes).toString("base64");
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "API no configurada" }, { status: 500 });

    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{
            parts: [
              { inline_data: { mime_type: "application/pdf", data: base64 } },
              { text: "Extrae todo el texto de este PDF tal como aparece, sin añadir nada ni resumir. Devuelve solo el texto plano." }
            ]
          }],
          generationConfig: { temperature: 0, maxOutputTokens: 8192 }
        })
      }
    );

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) return NextResponse.json({ error: "No se pudo extraer texto del PDF" }, { status: 422 });

    return NextResponse.json({ text, pageCount });
  } catch (err) {
    console.error("PDF extract error:", err);
    return NextResponse.json({ error: "Error al procesar el PDF" }, { status: 500 });
  }
}
