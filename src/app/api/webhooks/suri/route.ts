import { NextResponse } from "next/server";
import { env } from "@/lib/env";
import { buildEventId, mapSuriEventToMetaEvent, resolveCurrency, resolveEventValue } from "@/lib/events";
import { sendMetaConversion } from "@/lib/meta";
import { suriWebhookSchema } from "@/lib/suri";
import { verifyHmacSignature } from "@/lib/crypto";

export async function POST(request: Request) {
  const rawBody = await request.text();
  const signature = request.headers.get("x-suri-signature") || request.headers.get("x-hub-signature-256");

  if (env.SURI_WEBHOOK_SECRET && env.SURI_WEBHOOK_SECRET !== "troque-este-segredo") {
    const validSignature = verifyHmacSignature({ body: rawBody, signature, secret: env.SURI_WEBHOOK_SECRET });
    if (!validSignature) {
      return NextResponse.json({ error: "Invalid webhook signature" }, { status: 401 });
    }
  }

  const parsed = suriWebhookSchema.safeParse(JSON.parse(rawBody));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid payload", issues: parsed.error.flatten() }, { status: 400 });
  }

  const payload = parsed.data;
  const metaEventName = mapSuriEventToMetaEvent(payload.event);

  if (!metaEventName) {
    return NextResponse.json({ ok: true, ignored: true, reason: "Unmapped Suri event" });
  }

  const value = resolveEventValue(payload);
  const result = await sendMetaConversion({
    eventName: metaEventName,
    eventId: buildEventId(payload, metaEventName),
    actionSource: "business_messaging",
    userData: {
      email: payload.contact.email,
      phone: payload.contact.phone,
      externalId: payload.contact.id,
      fbc: payload.attribution?.fbc,
      fbp: payload.attribution?.fbp
    },
    customData: {
      value,
      currency: resolveCurrency(payload),
      orderId: payload.sale?.orderId,
      contentName: "Suri WhatsApp Conversation"
    }
  });

  return NextResponse.json({ ok: true, metaEventName, result });
}