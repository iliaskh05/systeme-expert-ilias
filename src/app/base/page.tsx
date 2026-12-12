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
            {BRAND.product} · knowledge layer
          </p>
          <h1 className="mt-2 font-display text-3xl text-navy md:text-4xl">
            Policy library
          </h1>
          <p className="mt-2 text-sm text-muted">
            Persistence:{" "}
            {sb ? (
              <span className="font-semibold text-ok">connected</span>
            ) : (
              <span className="font-semibold text-warn">
                offline mode (engine still runs)
              </span>
            )}
          </p>
        </div>

        <section className="shell fade-up p-6">
          <h2 className="font-display text-2xl text-navy">System role</h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
            {BRAND.product} is the pre-visit administrative clearance module for{" "}
            {BRAND.org}. It tells members which operational steps to complete
            before arrival. It does not provide clinical advice.
          </p>
        </section>

        <section className="shell fade-up p-6">
          <h2 className="mb-4 font-display text-2xl text-navy">
            Intake signals (4)
          </h2>
          <div className="overflow-x-auto rounded-2xl border border-line">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr className="bg-navy text-left text-white">
                  <th className="px-3 py-2">Code</th>
                  <th className="px-3 py-2">Signal</th>
                  <th className="px-3 py-2">Values</th>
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
            Clearance policies (IF… THEN)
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
                    priority {r.priorite} · {r.gravite === "bloquant" ? "required" : "advisory"}
                  </span>
                </p>
                <p className="mt-2 text-sm">
                  <strong className="text-blue">IF</strong>{" "}
                  {r.conditions
                    .map((c) => `${c.fait_code} ${c.operateur} ${c.valeur}`)
                    .join(" AND ")}
                </p>
                <p className="text-sm">
                  <strong className="text-blue">THEN</strong> {r.conclusion_fait}{" "}
                  = {r.conclusion_valeur}
                </p>
                <p className="mt-2 text-sm italic text-muted">“{r.message}”</p>
                <p className="mt-1 text-xs text-muted">{r.procedure_clinique}</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
