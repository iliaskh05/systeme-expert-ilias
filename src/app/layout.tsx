import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Système expert RDV — Ilias Kharbouch",
  description:
    "Préparation administrative d'un rendez-vous. Système expert symbolique (faits + règles).",
  authors: [{ name: "Ilias Kharbouch" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body className="min-h-screen bg-slate-100 text-slate-900 antialiased">
        {children}
        <footer className="mt-10 border-t border-slate-200 bg-white py-6 text-center text-xs text-slate-500">
          Projet pédagogique — <strong>Ilias Kharbouch</strong> — Techniques
          d&apos;IA · Next.js + Supabase
        </footer>
      </body>
    </html>
  );
}
