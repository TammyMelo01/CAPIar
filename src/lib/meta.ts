import { env, isMetaEnabled } from "./env";
import { normalizeEmail, normalizePhone, sha256 } from "./crypto";
import type { MetaEventName } from "./events";

type UserDataInput = {
  email?: string | null;
  phone?: string | null;
  externalId?: string | null;
  fbc?: string | null;
  fbp?: string | null;
  ipAddress?: string | null;
  userAgent?: string | null;
};

type CustomDataInput = {
  value?: number;
  currency?: string;
  orderId?: string;
  contentName?: string;
};

export type MetaConversionInput = {
  eventName: MetaEventName;
  eventId: string;
  eventTime?: number;
  eventSourceUrl?: string;
  actionSource?: "website" | "chat" | "business_messaging" | "system_generated";
  userData: UserDataInput;
  customData?: CustomDataInput;
};

export function buildMetaPayload(input: MetaConversionInput) {
  const normalizedEmail = normalizeEmail(input.userData.email);
  const normalizedPhone = normalizePhone(input.userData.phone);

  return {
    data: [
      {
        event_name: input.eventName,
        event_time: input.eventTime ?? Math.floor(Date.now() / 1000),
        event_id: input.eventId,
        action_source: input.actionSource ?? "business_messaging",
        event_source_url: input.eventSourceUrl,
        user_data: {
          em: normalizedEmail ? [sha256(normalizedEmail)] : undefined,
          ph: normalizedPhone ? [sha256(normalizedPhone)] : undefined,
          external_id: input.userData.externalId ? [sha256(input.userData.externalId)] : undefined,
          fbc: input.userData.fbc || undefined,
          fbp: input.userData.fbp || undefined,
          client_ip_address: input.userData.ipAddress || undefined,
          client_user_agent: input.userData.userAgent || undefined
        },
        custom_data: input.customData
          ? {
              value: input.customData.value,
              currency: input.customData.currency ?? env.DEFAULT_CURRENCY,
              order_id: input.customData.orderId,
              content_name: input.customData.contentName
            }
          : undefined
      }
    ],
    test_event_code: env.META_TEST_EVENT_CODE || undefined
  };
}

export async function sendMetaConversion(input: MetaConversionInput) {
  const payload = buildMetaPayload(input);

  if (!isMetaEnabled) {
    return { skipped: true, reason: "META_CAPI_ENABLED=false", payload };
  }

  if (!env.META_PIXEL_ID || !env.META_ACCESS_TOKEN) {
    throw new Error("META_PIXEL_ID and META_ACCESS_TOKEN are required when CAPI is enabled.");
  }

  const url = `https://graph.facebook.com/${env.META_GRAPH_VERSION}/${env.META_PIXEL_ID}/events?access_token=${env.META_ACCESS_TOKEN}`;
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload)
  });
  const data = await response.json();
  if (!response.ok) throw new Error(JSON.stringify(data));
  return data;
}