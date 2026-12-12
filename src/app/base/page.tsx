import { SiteHeader } from "@/components/SiteHeader";
import { FAITS, REGLES } from "@/lib/connaissances";
import { supabaseConfigured } from "@/lib/supabase";

export default function BasePage() {
  const sb = supabaseConfigured();
  return (
    <>
      <SiteHeader page="/base" />
      <main className="mx-auto max-w-4xl space-y-6 px-4 py-8">
        <h1 className="text-2xl font-bold">Base de connaissances</h1>
        <p className="text-sm text-slate-600">
          Persistance Supabase :{" "}
          {sb ? (
            <span className="font-semibold text-emerald-700">configurée</span>
          ) : (
            <span className="font-semibold text-amber-700">
              non configurée (inférence locale OK)
            </span>
          )}
        </p>

        <section className="rounded border border-slate-200 bg-white p-4">
          <h2 className="mb-2 text-lg font-semibold">Rôle</h2>
          <p className="text-sm">
            Assistant administratif d&apos;une clinique fictive (Clinique Nord
            Santé). Il indique les éléments à vérifier avant un RDV. Aucun avis
            médical.
          </p>
        </section>

        <section className="rounded border border-slate-200 bg-white p-4">
          <h2 className="mb-3 text-lg font-semibold">4 faits</h2>
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th className="border px-2 py-1">Code</th>
                <th className="border px-2 py-1">Fait</th>
                <th className="border px-2 py-1">Valeurs</th>
              </tr>
            </thead>
            <tbody>
              {FAITS.map((f) => (
                <tr key={f.code}>
                  <td className="border px-2 py-1 font-mono text-xs">
                    {f.code}
                  </td>
                  <td className="border px-2 py-1">{f.libelle}</td>
                  <td className="border px-2 py-1">
                    {Object.values(f.valeurs).join(" · ")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="rounded border border-slate-200 bg-white p-4">
          <h2 className="mb-3 text-lg font-semibold">3 règles SI… ALORS</h2>
          <div className="space-y-3">
            {REGLES.map((r) => (
              <article key={r.code} className="rounded border border-slate-200 p-3">
                <p className="font-semibold">
                  <span className="mr-2 rounded bg-slate-800 px-1.5 text-xs text-white">
                    {r.code}
                  </span>
                  {r.nom}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    priorité {r.priorite} · {r.gravite}
                  </span>
                </p>
                <p className="mt-1 text-sm">
                  <strong>SI</strong>{" "}
                  {r.conditions
                    .map(
                      (c) =>
                        `${c.fait_code} ${c.operateur} ${c.valeur}`,
                    )
                    .join(" ET ")}
                </p>
                <p className="text-sm">
                  <strong>ALORS</strong> {r.conclusion_fait} ={" "}
                  {r.conclusion_valeur}
                </p>
                <p className="mt-1 text-sm italic text-slate-600">
                  « {r.message} »
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
