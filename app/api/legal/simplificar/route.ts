import { NextRequest, NextResponse } from "next/server";
import { callGemini, PROMPTS } from "@/lib/gemini";
import { checkRateLimit, getIp } from "@/lib/rateLimit";
import { validateWordCount } from "@/lib/validation";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "legal", 5);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const { text, tipo = "documento legal" } = await req.json();
  if (!text?.trim()) return NextResponse.json({ error: "Texto vacío" }, { status: 400 });
  const wordError = validateWordCount(text);
  if (wordError) return NextResponse.json({ error: wordError }, { status: 400 });

  const result = await callGemini(PROMPTS.simplificarLegal(text, tipo), { maxOutputTokens: 1500 });
  return NextResponse.json({ result, remaining: limit.remaining });
}
