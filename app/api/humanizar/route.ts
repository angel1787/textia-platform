import { NextRequest, NextResponse } from "next/server";
import { callGemini, PROMPTS } from "@/lib/gemini";
import { checkRateLimit, getIp } from "@/lib/rateLimit";
import { validateWordCount } from "@/lib/validation";

export async function POST(req: NextRequest) {
  try {
    const ip = getIp(req);

    // Rate limiting (5 free/day)
    const limit = await checkRateLimit(ip, "humanizador", 5);
    if (!limit.allowed) {
      return NextResponse.json(
        { error: "Límite diario alcanzado", resetIn: limit.resetIn },
        { status: 429 }
      );
    }

    const { text, tone = "natural" } = await req.json();

    if (!text?.trim()) {
      return NextResponse.json({ error: "Texto vacío" }, { status: 400 });
    }
    if (text.length > 2000) {
      return NextResponse.json({ error: "Texto demasiado largo (máx. 5000 caracteres)" }, { status: 400 });
    }
    const wordError = validateWordCount(text);
    if (wordError) return NextResponse.json({ error: wordError }, { status: 400 });

    const prompt = PROMPTS.humanizar(text, tone);
    const result = await callGemini(prompt, { temperature: 0.8 });

    return NextResponse.json({
      result,
      remaining: limit.remaining,
      limit: limit.limit,
    });
  } catch (err) {
    console.error("humanizar error:", err);
    return NextResponse.json({ error: "Error interno del servidor" }, { status: 500 });
  }
}
