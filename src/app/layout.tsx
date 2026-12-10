import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

const title = "Ferie nie z tej planety | Alvernia Space Academy";
const description =
  "Zaplanuj rodzinną wyprawę pod kopuły, oszacuj ceny biletów i stwórz paszport odkrywcy. Autorski prototyp kampanii inspirowanej Alvernia Planet.";

export const metadata: Metadata = {
  metadataBase: process.env.VERCEL_URL
    ? new URL(`https://${process.env.VERCEL_URL}`)
    : new URL("http://localhost:3000"),
  title,
  description,
  openGraph: {
    type: "website",
    locale: "pl_PL",
    title,
    description,
    siteName: "Alvernia Space Academy",
  },
  twitter: { card: "summary_large_image", title, description },
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pl">
      <body>{children}</body>
    </html>
  );
}
