import { z } from "zod";

export const suriWebhookSchema = z.object({
  event: z.string(),
  id: z.string().optional(),
  createdAt: z.string().optional(),
  conversation: z.object({
    id: z.string(),
    stage: z.string().optional()
  }),
  contact: z.object({
    id: z.string().optional(),
    name: z.string().optional(),
    phone: z.string().optional(),
    email: z.string().email().optional()
  }),
  message: z.object({
    id: z.string().optional(),
    role: z.string().optional(),
    text: z.string().optional()
  }).optional(),
  sale: z.object({
    orderId: z.string().optional(),
    value: z.number().optional(),
    currency: z.string().optional()
  }).optional(),
  attribution: z.object({
    clickId: z.string().optional(),
    utmSource: z.string().optional(),
    utmMedium: z.string().optional(),
    utmCampaign: z.string().optional(),
    utmContent: z.string().optional(),
    fbclid: z.string().optional(),
    fbc: z.string().optional(),
    fbp: z.string().optional()
  }).optional()
});

export type SuriWebhookPayload = z.infer<typeof suriWebhookSchema>;