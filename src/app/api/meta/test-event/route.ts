import { NextResponse } from "next/server";
import { sendMetaConversion } from "@/lib/meta";

export async function POST() {
  const result = await sendMetaConversion({
    eventName: "Lead",
    eventId: `test:${Date.now()}`,
    actionSource: "business_messaging",
    userData: {
      email: "teste@sveletrica.com.br",
      phone: "+55 11 99999-9999",
      externalId: "lead_teste_sv"
    },
    customData: {
      value: 1,
      currency: "BRL",
      contentName: "Teste Suri CAPI SV Eletrica"
    }
  });

  return NextResponse.json({ ok: true, result });
}