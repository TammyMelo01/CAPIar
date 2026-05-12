import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Suri CAPI | SV Eletrica",
  description: "Painel da SV Eletrica para conectar a Suri ao Meta Conversions API."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}