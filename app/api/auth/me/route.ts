import { NextRequest, NextResponse } from "next/server";
import { getProFromRequest } from "@/lib/proSession";

export async function GET(req: NextRequest) {
  const pro = await getProFromRequest(req);
  if (!pro) return NextResponse.json({ isPro: false });
  return NextResponse.json({ isPro: true, email: pro.email, planId: pro.planId });
}
