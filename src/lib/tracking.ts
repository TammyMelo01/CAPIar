import { nanoid } from "nanoid";

export function createClickId() {
  return `clk_${nanoid(14)}`;
}

export function buildFbc(fbclid?: string | null, createdAt = Date.now()) {
  if (!fbclid) return undefined;
  return `fb.1.${createdAt}.${fbclid}`;
}

export function buildWhatsappUrl({ phone, message, clickId }: { phone: string; message?: string | null; clickId: string }) {
  const text = `${message || "Ola, vim pelo anuncio da SV Eletrica."}\n\nref:${clickId}`;
  const url = new URL(`https://wa.me/${phone}`);
  url.searchParams.set("text", text);
  return url.toString();
}