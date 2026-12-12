import { FormDossier } from "@/components/FormDossier";
import { SiteHeader } from "@/components/SiteHeader";
import { FAITS } from "@/lib/connaissances";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <SiteHeader page="/" />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <section className="animate-rise mb-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-mid">
              Secrétariat · préparez votre venue
            </p>
            <h1 className="font-display text-3xl font-semibold leading-tight text-teal md:text-4xl">
              Vérifier mon dossier avant le rendez-vous
            </h1>
            <p className="mt-3 max-w-xl text-base text-ink/70">
              Répondez aux questions administratives. Le système applique les
              règles de la clinique fictive, propose les démarches, et montre
              la trace d&apos;inférence — sans inventer ce qui manque.
            </p>
          </div>
          <aside className="panel p-4 text-sm text-ink/75">
            <p className="font-semibold text-teal">Pour la démo cours</p>
            <p className="mt-1">
              Scénario A (2 faits) et scénario B (conflit de règles) sont prêts
              sur la page Simulation.
            </p>
            <Link
              href="/scenarios"
              className="mt-3 inline-flex text-sm font-semibold text-teal-mid underline-offset-2 hover:underline"
            >
              Ouvrir la simulation →
            </Link>
          </aside>
        </section>

        <div className="mb-4 flex flex-wrap gap-2 text-xs text-ink/55">
          <span className="rounded-full border border-line bg-white/80 px-3 py-1">
            4 faits
          </span>
          <span className="rounded-full border border-line bg-white/80 px-3 py-1">
            3 règles SI…ALORS
          </span>
          <span className="rounded-full border border-line bg-white/80 px-3 py-1">
            Chaînage avant
          </span>
          <span className="rounded-full border border-line bg-white/80 px-3 py-1">
            Trace + Supabase
          </span>
        </div>

        <FormDossier faits={FAITS} />
      </main>
    </>
  );
}
