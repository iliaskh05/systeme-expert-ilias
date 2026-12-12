import { FormDossier } from "@/components/FormDossier";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";
import { FAITS } from "@/lib/connaissances";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <SiteHeader page="/" />
      <main className="mx-auto max-w-6xl px-4 py-10">
        <section className="fade-up mb-8 overflow-hidden rounded-3xl bg-navy text-white shadow-xl shadow-navy/20">
          <div className="grid gap-6 p-7 md:grid-cols-[1.35fr_0.65fr] md:p-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-bright">
                {BRAND.portal} · préparation d&apos;arrivée
              </p>
              <h1 className="mt-3 font-display text-3xl leading-tight md:text-5xl">
                Préparez votre visite avant d&apos;entrer sur le campus.
              </h1>
              <p className="mt-4 max-w-xl text-sm text-white/70 md:text-base">
                {BRAND.product} vérifie la confirmation du rendez-vous, le
                dossier d&apos;inscription et les étapes d&apos;accueil selon
                les politiques ApexCare — puis renvoie un parcours d&apos;actions
                daté avec l&apos;audit d&apos;inférence complet.
              </p>
            </div>
            <aside className="rounded-2xl border border-white/15 bg-white/5 p-5 text-sm text-white/75 backdrop-blur">
              <p className="font-semibold text-white">Raccourci ops</p>
              <p className="mt-2">
                Besoin des démos intake partiel ou conflit de politiques ?
                Ouvrez les labs de clearance.
              </p>
              <Link
                href="/scenarios"
                className="mt-4 inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy"
              >
                Ouvrir les labs →
              </Link>
            </aside>
          </div>
        </section>

        <div className="mb-5 flex flex-wrap gap-2">
          <span className="chip">4 signaux d&apos;intake</span>
          <span className="chip">3 politiques SI… ALORS</span>
          <span className="chip">Résolution de conflit</span>
          <span className="chip">Piste d&apos;audit</span>
        </div>

        <FormDossier faits={FAITS} />
      </main>
    </>
  );
}
