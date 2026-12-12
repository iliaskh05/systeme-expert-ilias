import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";
import Link from "next/link";

export default function RapportPage() {
  return (
    <>
      <SiteHeader page="/rapport" />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="fade-up shell overflow-hidden">
          <div className="bg-navy px-6 py-10 text-white md:px-10">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-bright">
              {BRAND.org} · brief opérations
            </p>
            <h1 className="mt-2 font-display text-3xl leading-tight md:text-4xl">
              Pack de spécification VisitClear
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/75 md:text-base">
              Document complet : rôle, faits d&apos;intake, politiques SI…
              ALORS, simulation à 2 faits, lab de conflit, guide membre et notes
              techniques. Téléchargeable en HTML, imprimable en PDF.
            </p>
            <p className="mt-4 text-sm text-white/60">
              Préparé par Ilias Kharbouch · {BRAND.city}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/rapport.html"
                download="apexcare-visitclear-rapport.html"
                className="inline-flex rounded-full bg-white px-4 py-2.5 text-sm font-semibold text-navy"
              >
                Télécharger le rapport HTML
              </a>
              <a
                href="/rapport.html"
                target="_blank"
                rel="noreferrer"
                className="inline-flex rounded-full border border-white/35 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Ouvrir / imprimer en PDF
              </a>
              <Link
                href="https://github.com/iliaskh05/systeme-expert-ilias"
                target="_blank"
                className="inline-flex rounded-full border border-white/35 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Code & README
              </Link>
            </div>
          </div>

          <div className="grid gap-4 p-6 md:grid-cols-3 md:p-8">
            {[
              {
                t: "1. Modèle de clearance",
                d: "Rôle, 4 signaux, 3 politiques, chaînage à 2 faits, résolution de conflit.",
              },
              {
                t: "2. Guide membre",
                d: "Lancer VisitClear, lire le parcours, utiliser les labs.",
              },
              {
                t: "3. Technique",
                d: "Chaînage avant, routes Next.js, tables Supabase, Vercel.",
              },
            ].map((b) => (
              <article
                key={b.t}
                className="rounded-2xl border border-line bg-ice/70 p-4"
              >
                <h2 className="font-display text-lg text-navy">{b.t}</h2>
                <p className="mt-2 text-sm text-muted">{b.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="fade-up shell mt-8 p-6 md:p-8">
          <h2 className="font-display text-2xl text-navy">En bref</h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted">
            <p>
              <strong className="text-ink">Produit.</strong> {BRAND.product} est
              le module de clearance administrative pré-visite d&apos;
              {BRAND.org} ({BRAND.network}).
            </p>
            <p>
              <strong className="text-ink">Signaux.</strong>{" "}
              <code className="rounded bg-ice px-1">type_rdv</code>,{" "}
              <code className="rounded bg-ice px-1">nature_rdv</code>,{" "}
              <code className="rounded bg-ice px-1">documents_fournis</code>,{" "}
              <code className="rounded bg-ice px-1">confirmation_recue</code>.
            </p>
            <p>
              <strong className="text-ink">Politiques.</strong> R1 confirmation ·
              R2 dossier nouveau patient · R3 accueil (enchaîne sur R2).
            </p>
            <p>
              <strong className="text-ink">Labs.</strong> A = deux faits seulement
              → R2 puis R3. B = collision R1+R2 → R1 d&apos;abord (priorité).
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
