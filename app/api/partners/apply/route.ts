import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isValidEmail } from "@/lib/auth";
import { generateReferralCode, buildQrCodeUrl } from "@/lib/partners";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => ({}));
  const { email, name, company, website, country, reason, audienceSize, channels } = body;

  if (!isValidEmail(email)) {
    return NextResponse.json({ error: "Introduce un email válido." }, { status: 400 });
  }
  if (!name || typeof name !== "string" || name.trim().length < 2) {
    return NextResponse.json({ error: "Introduce tu nombre o el de tu marca." }, { status: 400 });
  }
  if (!reason || typeof reason !== "string" || reason.trim().length < 10) {
    return NextResponse.json(
      { error: "Cuéntanos brevemente por qué quieres ser partner (mínimo 10 caracteres)." },
      { status: 400 }
    );
  }

  const normalizedEmail = email.toLowerCase().trim();
  const existing = await db.partner.findUnique({ where: { email: normalizedEmail } });
  if (existing) {
    return NextResponse.json(
      { error: "Ya existe una solicitud o cuenta de partner con este email." },
      { status: 409 }
    );
  }

  const referralCode = await generateReferralCode(name);

  const partner = await db.partner.create({
    data: {
      email: normalizedEmail,
      name: name.trim(),
      company: company || null,
      website: website || null,
      country: country || null,
      referralCode,
      qrCodeUrl: buildQrCodeUrl(referralCode),
      application: {
        create: {
          reason: reason.trim(),
          audienceSize: audienceSize || null,
          channels: Array.isArray(channels) ? JSON.stringify(channels) : null,
        },
      },
      stats: { create: {} },
    },
  });

  await db.partnerActivity.create({
    data: { partnerId: partner.id, type: "STATUS_CHANGE", message: "Solicitud recibida — pendiente de revisión" },
  });

  return NextResponse.json(
    { ok: true, message: "Solicitud recibida. Te avisaremos por email cuando la revisemos." },
    { status: 201 }
  );
}
