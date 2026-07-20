import { NextRequest, NextResponse } from "next/server";
import { callGemini, PROMPTS } from "@/lib/gemini";
import { checkRateLimit, getIp } from "@/lib/rateLimit";
import { validateWordCount } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "cv", 3);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const body = await req.json();
  const { tipo = "cv", ...data } = body;

  // Solo la ruta de texto libre (optimizador de perfil LinkedIn) envía "text";
  // los formularios estructurados de CV y carta de presentación no llevan este campo.
  if (typeof data.text === "string") {
    const wordError = validateWordCount(data.text);
    if (wordError) return NextResponse.json({ error: wordError }, { status: 400 });
  }

  const prompt = tipo === "carta"
    ? PROMPTS.generarCarta(JSON.stringify(data))
    : PROMPTS.generarCV(JSON.stringify(data));

  const result = await callGemini(prompt, { maxOutputTokens: 2000 });
  return NextResponse.json({ result, remaining: limit.remaining });
}
