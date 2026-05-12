import { z } from "zod";

const envSchema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_WHATSAPP_PHONE: z.string().default("5511999999999"),
  DATABASE_URL: z.string().optional(),
  META_CAPI_ENABLED: z.enum(["true", "false"]).default("false"),
  META_GRAPH_VERSION: z.string().default("v21.0"),
  META_PIXEL_ID: z.string().optional(),
  META_ACCESS_TOKEN: z.string().optional(),
  META_TEST_EVENT_CODE: z.string().optional(),
  DEFAULT_CURRENCY: z.string().default("BRL"),
  SURI_WEBHOOK_SECRET: z.string().default("troque-este-segredo"),
  OUTBOUND_WEBHOOK_SECRET: z.string().default("troque-este-segredo-tambem")
});

export const env = envSchema.parse(process.env);
export const isMetaEnabled = env.META_CAPI_ENABLED === "true";