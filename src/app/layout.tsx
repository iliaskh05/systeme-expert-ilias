import type { Metadata } from "next";
import { IBM_Plex_Sans, Libre_Bodoni } from "next/font/google";
import { BRAND } from "@/lib/brand";
import "./globals.css";

const display = Libre_Bodoni({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const sans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: `${BRAND.product} · ${BRAND.org}`,
  description: `${BRAND.product} — ${BRAND.productLine} pour ${BRAND.network}.`,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <footer className="mt-16 border-t border-line bg-navy text-white">
          <div className="mx-auto flex max-w-6xl flex-wrap items-start justify-between gap-6 px-4 py-10">
            <div>
              <p className="font-display text-xl">{BRAND.org}</p>
              <p className="mt-1 text-sm text-white/65">
                {BRAND.network} · {BRAND.city}
              </p>
            </div>
            <div className="text-sm text-white/70">
              <p>
                {BRAND.product} · {BRAND.productLine}
              </p>
              <p className="mt-1">Service membres {BRAND.support}</p>
              <p className="mt-3 max-w-sm text-xs text-white/45">
                Guidance administrative uniquement. Ne remplace pas un avis
                clinique, un diagnostic ou un traitement.
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
