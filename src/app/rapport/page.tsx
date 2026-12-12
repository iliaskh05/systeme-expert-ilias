import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";
import Link from "next/link";

export default function RapportPage() {
  return (
    <>
      <SiteHeader page="/rapport" />
      <main className="mx-auto max-w-7xl px-4 py-8">
        <div className="fade-up grid gap-6 lg:grid-cols-[minmax(260px,340px)_1fr] lg:items-start">
          {/* Colonne gauche : actions */}
          <aside className="shell space-y-5 p-5 lg:sticky lg:top-24">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">
                Livrable
              </p>
              <h1 className="mt-2 font-display text-2xl text-navy">
                Rapport {BRAND.product}
              </h1>
              <p className="mt-2 text-sm text-muted">
                Consignes, guide utilisateur et document technique. Auteur :{" "}
                {BRAND.author}.
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <a
                href="/rapport.html"
                download="rapport-visitclear-ilias-kharbouch.html"
                className="btn-primary inline-flex justify-center px-4 py-2.5 text-sm"
              >
                Télécharger le HTML
              </a>
              <a
                href="/rapport.html"
                target="_blank"
                rel="noreferrer"
                className="btn-ghost inline-flex justify-center px-4 py-2.5 text-sm"
              >
                Ouvrir / imprimer en PDF
              </a>
              <Link
                href="https://github.com/iliaskh05/systeme-expert-ilias"
                target="_blank"
                className="btn-ghost inline-flex justify-center px-4 py-2.5 text-sm"
              >
                README sur GitHub
              </Link>
            </div>

            <ul className="space-y-3 border-t border-line pt-4 text-sm text-muted">
              <li>
                <strong className="text-ink">1.</strong> Livrable consignes (4
                faits, 3 règles, simulation, conflit)
              </li>
              <li>
                <strong className="text-ink">2.</strong> Guide utilisateur
              </li>
              <li>
                <strong className="text-ink">3.</strong> Document technique
              </li>
              <li>
                <strong className="text-ink">4.</strong> Installation /
                déploiement
              </li>
            </ul>
          </aside>

          {/* Colonne droite : rapport */}
          <section className="shell overflow-hidden">
            <div className="flex items-center justify-between border-b border-line px-4 py-3">
              <p className="text-sm font-semibold text-navy">
                Aperçu du rapport
              </p>
              <span className="text-xs text-muted">rapport.html</span>
            </div>
            <iframe
              title="Rapport VisitClear"
              src="/rapport.html"
              className="h-[78vh] w-full bg-white"
            />
          </section>
        </div>
      </main>
    </>
  );
}
