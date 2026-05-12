import { NextRequest, NextResponse } from "next/server";
import { env } from "@/lib/env";
import { buildFbc, buildWhatsappUrl, createClickId } from "@/lib/tracking";

export async function GET(request: NextRequest, { params }: { params: { slug: string } }) {
  const clickId = createClickId();
  const fbclid = request.nextUrl.searchParams.get("fbclid");
  const fbc = request.nextUrl.searchParams.get("fbc") || buildFbc(fbclid);
  const message = request.nextUrl.searchParams.get("text");

  console.info("tracking.redirect", {
    slug: params.slug,
    clickId,
    fbclid,
    fbc,
    fbp: request.nextUrl.searchParams.get("fbp"),
    utmSource: request.nextUrl.searchParams.get("utm_source"),
    utmCampaign: request.nextUrl.searchParams.get("utm_campaign")
  });

  return NextResponse.redirect(buildWhatsappUrl({ phone: env.NEXT_PUBLIC_WHATSAPP_PHONE, message, clickId }));
}