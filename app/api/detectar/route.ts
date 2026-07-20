import { NextRequest, NextResponse } from "next/server";
import { callGemini, PROMPTS } from "@/lib/gemini";
import { checkRateLimit, getIp } from "@/lib/rateLimit";
import { validateWordCount } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "detectar", 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const { text } = await req.json();
  if (!text?.trim()) return NextResponse.json({ error: "Texto vacío" }, { status: 400 });
  const wordError = validateWordCount(text);
  if (wordError) return NextResponse.json({ error: wordError }, { status: 400 });

  const raw = await callGemini(PROMPTS.detectar(text), { temperature: 0.2 });

  try {
    const clean = raw.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(clean);
    return NextResponse.json({
      probabilidadIA: parsed.probabilidadIA,
      probabilidadHumano: parsed.probabilidadHumano,
      indicadores: parsed.indicadores,
      veredicto: parsed.veredicto,
      result: parsed.veredicto,
      remaining: limit.remaining,
    });
  } catch {
    return NextResponse.json({ result: raw, remaining: limit.remaining });
  }
}
