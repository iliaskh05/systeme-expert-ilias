import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";
import { FAITS, REGLES } from "@/lib/connaissances";
import { supabaseConfigured } from "@/lib/supabase";

export default function BasePage() {
  const sb = supabaseConfigured();
  return (
    <>
      <SiteHeader page="/base" />
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-10">
        <div className="fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">
            {BRAND.product} · couche de connaissances
          </p>
          <h1 className="mt-2 font-display text-3xl text-navy md:text-4xl">
            Bibliothèque de politiques
          </h1>
          <p className="mt-2 text-sm text-muted">
            Persistance :{" "}
            {sb ? (
              <span className="font-semibold text-ok">connectée</span>
            ) : (
              <span className="font-semibold text-warn">
                mode hors ligne (le moteur tourne quand même)
              </span>
            )}
          </p>
        </div>

        <section className="shell fade-up p-6">
          <h2 className="font-display text-2xl text-navy">Rôle du système</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
            {BRAND.product} est le module de clearance administrative pré-visite
            d&apos;{BRAND.org}. Il indique au membre les étapes opérationnelles
            à finaliser avant l&apos;arrivée. Il ne fournit aucun conseil
            clinique.
          </p>
        </section>

        <section className="shell fade-up p-6">
          <h2 className="mb-4 font-display text-2xl text-navy">
            Signaux d&apos;intake (4)
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-navy text-left text-white">
                  <th className="px-3 py-2">Code</th>
                  <th className="px-3 py-2">Signal</th>
                  <th className="px-3 py-2">Valeurs</th>
                </tr>
              </thead>
              <tbody>
                {FAITS.map((f) => (
                  <tr key={f.code} className="border-t border-line bg-white/80">
                    <td className="px-3 py-2 font-mono text-xs">{f.code}</td>
                    <td className="px-3 py-2">{f.libelle}</td>
                    <td className="px-3 py-2 text-muted">
                      {Object.values(f.valeurs).join(" · ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="shell fade-up p-6">
          <h2 className="mb-4 font-display text-2xl text-navy">
            Politiques de clearance (SI… ALORS)
          </h2>
          <div className="space-y-3">
            {REGLES.map((r) => (
              <article
                key={r.code}
                className="rounded-2xl border border-line bg-white/90 p-4"
              >
                <p className="font-semibold text-ink">
                  <span className="mr-2 rounded-md bg-navy px-1.5 py-0.5 text-xs text-white">
                    {r.code}
                  </span>
                  {r.nom}{" "}
                  <span className="text-xs font-normal text-muted">
                    priorité {r.priorite} ·{" "}
                    {r.gravite === "bloquant" ? "obligatoire" : "conseil"}
                  </span>
                </p>
                <p className="mt-2 text-sm">
                  <strong className="text-blue">SI</strong>{" "}
                  {r.conditions
                    .map((c) => `${c.fait_code} ${c.operateur} ${c.valeur}`)
                    .join(" ET ")}
                </p>
                <p className="text-sm">
                  <strong className="text-blue">ALORS</strong>{" "}
                  {r.conclusion_fait} = {r.conclusion_valeur}
                </p>
                <p className="mt-2 text-sm italic text-muted">« {r.message} »</p>
                <p className="mt-1 text-xs text-muted">{r.procedure_clinique}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
