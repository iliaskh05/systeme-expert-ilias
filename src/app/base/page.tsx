import { SiteHeader } from "@/components/SiteHeader";
import { FAITS, REGLES } from "@/lib/connaissances";
import { supabaseConfigured } from "@/lib/supabase";

export default function BasePage() {
  const sb = supabaseConfigured();
  return (
    <>
      <SiteHeader page="/base" />
      <main className="mx-auto max-w-5xl space-y-6 px-4 py-10">
        <div className="animate-rise">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-mid">
            Connaissances déclaratives
          </p>
          <h1 className="font-display text-3xl font-semibold text-teal">
            Base de connaissances
          </h1>
          <p className="mt-2 text-sm text-ink/65">
            Persistance Supabase :{" "}
            {sb ? (
              <span className="font-semibold text-emerald-700">configurée</span>
            ) : (
              <span className="font-semibold text-amber-700">
                non configurée (inférence locale OK)
              </span>
            )}
          </p>
        </div>

        <section className="panel animate-rise p-5">
          <h2 className="font-display text-xl font-semibold text-teal">Rôle</h2>
          <p className="mt-2 text-sm leading-relaxed text-ink/75">
            Assistant administratif d&apos;une clinique fictive (Clinique Nord
            Santé). Il indique les éléments à vérifier avant un RDV :
            confirmation, documents, passage à l&apos;accueil.{" "}
            <strong>Aucun avis médical.</strong>
          </p>
        </section>

        <section className="panel animate-rise p-5">
          <h2 className="mb-4 font-display text-xl font-semibold text-teal">
            4 faits
          </h2>
          <div className="overflow-x-auto rounded-xl border border-line">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-mist text-left text-teal">
                  <th className="px-3 py-2">Code</th>
                  <th className="px-3 py-2">Fait</th>
                  <th className="px-3 py-2">Valeurs</th>
                </tr>
              </thead>
              <tbody>
                {FAITS.map((f) => (
                  <tr key={f.code} className="border-t border-line/70 bg-white/70">
                    <td className="px-3 py-2 font-mono text-xs">{f.code}</td>
                    <td className="px-3 py-2">{f.libelle}</td>
                    <td className="px-3 py-2 text-ink/70">
                      {Object.values(f.valeurs).join(" · ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="panel animate-rise p-5">
          <h2 className="mb-4 font-display text-xl font-semibold text-teal">
            3 règles SI… ALORS
          </h2>
          <div className="space-y-3">
            {REGLES.map((r) => (
              <article
                key={r.code}
                className="rounded-xl border border-line bg-white/70 p-4"
              >
                <p className="font-semibold text-ink">
                  <span className="mr-2 rounded-md bg-teal px-1.5 py-0.5 text-xs text-white">
                    {r.code}
                  </span>
                  {r.nom}{" "}
                  <span className="text-xs font-normal text-ink/45">
                    priorité {r.priorite} · {r.gravite}
                  </span>
                </p>
                <p className="mt-2 text-sm">
                  <strong className="text-teal">SI</strong>{" "}
                  {r.conditions
                    .map((c) => `${c.fait_code} ${c.operateur} ${c.valeur}`)
                    .join(" ET ")}
                </p>
                <p className="text-sm">
                  <strong className="text-teal">ALORS</strong>{" "}
                  {r.conclusion_fait} = {r.conclusion_valeur}
                </p>
                <p className="mt-2 text-sm italic text-ink/60">« {r.message} »</p>
                <p className="mt-1 text-xs text-ink/45">{r.procedure_clinique}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
