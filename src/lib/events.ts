import type { SuriWebhookPayload } from "./suri";

export type MetaEventName = "Lead" | "Contact" | "QualifiedLead" | "Purchase";

const eventMap: Record<string, MetaEventName> = {
  "conversation.started": "Lead",
  "message.created": "Contact",
  "lead.qualified": "QualifiedLead",
  "sale.detected": "Purchase"
};

export function mapSuriEventToMetaEvent(event: string): MetaEventName | null {
  return eventMap[event] ?? null;
}

export function buildEventId(payload: SuriWebhookPayload, eventName: MetaEventName) {
  if (eventName === "Purchase" && payload.sale?.orderId) {
    return `sale:${payload.sale.orderId}`;
  }
  return `conversation:${payload.conversation.id}:${eventName}`;
}

export function resolveEventValue(payload: SuriWebhookPayload) {
  return payload.sale?.value;
}

export function resolveCurrency(payload: SuriWebhookPayload) {
  return payload.sale?.currency || "BRL";
}