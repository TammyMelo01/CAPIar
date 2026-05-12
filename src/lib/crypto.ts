import crypto from "node:crypto";

export function sha256(value: string) {
  return crypto.createHash("sha256").update(value).digest("hex");
}

export function normalizeEmail(email?: string | null) {
  return email?.trim().toLowerCase() || undefined;
}

export function normalizePhone(phone?: string | null) {
  const onlyDigits = phone?.replace(/\D/g, "") || "";
  return onlyDigits || undefined;
}

export function verifyHmacSignature({ body, signature, secret }: { body: string; signature: string | null; secret: string }) {
  if (!signature) return false;
  const expected = `sha256=${crypto.createHmac("sha256", secret).update(body).digest("hex")}`;
  const left = Buffer.from(signature);
  const right = Buffer.from(expected);
  if (left.length !== right.length) return false;
  return crypto.timingSafeEqual(left, right);
}