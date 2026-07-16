import { NextRequest, NextResponse } from "next/server";
import { callGemini, PROMPTS } from "@/lib/gemini";
import { checkRateLimit, getIp } from "@/lib/rateLimit";

export async function POST(req: NextRequest) {
  const ip = getIp(req);
  const limit = await checkRateLimit(ip, "cv", 3);
  if (!limit.allowed) return NextResponse.json({ error: "Límite diario alcanzado" }, { status: 429 });

  const body = await req.json();
  const { tipo = "cv", ...data } = body;

  const prompt = tipo === "carta"
    ? PROMPTS.generarCarta(JSON.stringify(data))
    : PROMPTS.generarCV(JSON.stringify(data));

  const result = await callGemini(prompt, { maxOutputTokens: 2000 });
  return NextResponse.json({ result, remaining: limit.remaining });
}
