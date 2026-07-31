import { NextRequest, NextResponse } from "next/server";
import { getUserFromRequest } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const user = await getUserFromRequest(req);
  if (!user) return NextResponse.json({ isPro: false });

  return NextResponse.json({
    isPro: user.isPro,
    email: user.email,
    name: user.name,
    planId: user.planId,
    hasPassword: user.hasPassword,
    renewsAt: user.renewsAt,
    canceledAt: user.canceledAt,
  });
}
