import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Vértice Golf Lounge | Simulador de Golf Indoor Premium — Managua",
  description:
    "El primer simulador de golf indoor premium y club social de Nicaragua. Vive campos de clase mundial en 4K. Asegura acceso fundador por $30.",
  openGraph: {
    title: "Vértice Golf Lounge",
    description:
      "El futuro del golf. Llega a Managua. Asegura acceso fundador por $30.",
    locale: "es_NI",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${cormorant.variable} ${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full bg-charcoal font-sans text-cream antialiased">
        {children}
      </body>
    </html>
  );
}
