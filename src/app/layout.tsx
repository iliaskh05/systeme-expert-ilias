import type { Metadata } from "next";
import { Fraunces, Source_Sans_3 } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Clinique Nord Santé — Système expert RDV | Ilias Kharbouch",
  description:
    "Préparation administrative d'un rendez-vous. Système expert symbolique (faits + règles SI…ALORS). Projet pédagogique Ilias Kharbouch.",
  authors: [{ name: "Ilias Kharbouch" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr" className={`${display.variable} ${sans.variable}`}>
      <body className="min-h-screen antialiased">
        {children}
        <footer className="mt-16 border-t border-line/80 bg-white/70 py-8 text-center text-sm text-ink/60">
          <p className="font-display text-base text-teal">Clinique Nord Santé</p>
          <p className="mt-1">
            Projet pédagogique — <strong className="text-ink/80">Ilias Kharbouch</strong>{" "}
            — Techniques d&apos;IA
          </p>
          <p className="mt-1 text-xs">
            Next.js · Supabase · Vercel — aucun avis médical
          </p>
        </footer>
      </body>
    </html>
  );
}
