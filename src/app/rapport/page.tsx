import { SiteHeader } from "@/components/SiteHeader";
import Link from "next/link";

export default function RapportPage() {
  return (
    <>
      <SiteHeader page="/rapport" />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <section className="animate-rise panel overflow-hidden">
          <div className="bg-gradient-to-br from-teal-deep via-teal to-teal-mid px-6 py-10 text-white md:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/70">
              Techniques d&apos;IA · livrable
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold leading-tight md:text-4xl">
              Rapport du système expert
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/85 md:text-base">
              Document complet : consignes du cours, guide utilisateur et
              document technique. Téléchargeable en HTML, imprimable en PDF.
            </p>
            <p className="mt-4 text-sm">
              Réalisé par <strong>Ilias Kharbouch</strong> — Clinique Nord Santé
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/rapport.html"
                download="rapport-systeme-expert-ilias-kharbouch.html"
                className="inline-flex items-center rounded-lg bg-white px-4 py-2.5 text-sm font-semibold text-teal shadow-lg shadow-black/10 transition hover:bg-mist"
              >
                Télécharger le rapport HTML
              </a>
              <a
                href="/rapport.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Ouvrir / imprimer en PDF
              </a>
              <Link
                href="https://github.com/iliaskh05/systeme-expert-ilias"
                target="_blank"
                className="inline-flex items-center rounded-lg border border-white/40 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                README sur GitHub
              </Link>
            </div>
          </div>

          <div className="grid gap-4 p-6 md:grid-cols-3 md:p-8">
            {[
              {
                t: "1. Livrable consignes",
                d: "Rôle, 4 faits, 3 règles, simulation à 2 faits, cas de conflit R1/R2.",
              },
              {
                t: "2. Guide utilisateur",
                d: "Pages, parcours de vérification, démo cours, lecture des verdicts.",
              },
              {
                t: "3. Document technique",
                d: "Chaînage avant, architecture Next.js, tables Supabase, déploiement Vercel.",
              },
            ].map((b) => (
              <article
                key={b.t}
                className="rounded-xl border border-line bg-mist/50 p-4"
              >
                <h2 className="font-display text-base font-semibold text-teal">
                  {b.t}
                </h2>
                <p className="mt-2 text-sm text-ink/65">{b.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="animate-rise mt-8 panel p-6 md:p-8">
          <h2 className="font-display text-2xl font-semibold text-teal">
            Aperçu du contenu
          </h2>
          <div className="mt-5 space-y-5 text-sm leading-relaxed text-ink/75">
            <div>
              <h3 className="font-semibold text-ink">Rôle</h3>
              <p className="mt-1">
                Assistant administratif d&apos;une clinique fictive. Indique les
                éléments admin. à vérifier avant un RDV. Aucun avis médical ;
                inconnu ≠ faux.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">4 faits · 3 règles</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>
                  <code className="rounded bg-mist px-1">type_rdv</code>,{" "}
                  <code className="rounded bg-mist px-1">nature_rdv</code>,{" "}
                  <code className="rounded bg-mist px-1">documents_fournis</code>
                  ,{" "}
                  <code className="rounded bg-mist px-1">confirmation_recue</code>
                </li>
                <li>R1 confirmation · R2 documents 1ʳᵉ consultation · R3 accueil (chaînage)</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Simulations</h3>
              <p className="mt-1">
                A : nature=premiere + documents=non → R2 puis R3. B : conflit R1
                et R2 → R1 d&apos;abord (priorité).
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-ink">Stack</h3>
              <p className="mt-1">
                Next.js App Router, moteur TypeScript, API{" "}
                <code className="rounded bg-mist px-1">/api/inferer</code>,
                persistance Supabase (
                <code className="rounded bg-mist px-1">consultations</code>,{" "}
                <code className="rounded bg-mist px-1">faits_consultation</code>
                ,{" "}
                <code className="rounded bg-mist px-1">trace_inference</code>),
                hébergement Vercel.
              </p>
            </div>
          </div>

          <p className="mt-6 rounded-lg border border-line bg-mist/60 px-4 py-3 text-sm text-ink/65">
            Le fichier <strong>README.md</strong> du dépôt couvre
            l&apos;installation. Le devoir « rapport + guides » est le fichier{" "}
            <strong>rapport.html</strong> à télécharger ci-dessus.
          </p>
        </section>
      </main>
    </>
  );
}
