"use client";

import type { ResultatInference } from "@/lib/types";

const VERDICTS: Record<
  string,
  { titre: string; classe: string; texte: string }
> = {
  a_completer: {
    titre: "Clearance bloquée",
    classe: "border-amber-300 bg-[#fff7ed] text-[#7c2d12]",
    texte: "Complétez le parcours d'actions ci-dessous avant d'arriver sur le campus.",
  },
  verification_incomplete: {
    titre: "Clearance incomplète",
    classe: "border-sky-300 bg-sky-50 text-sky-950",
    texte: "Certaines politiques n'ont pas pu être évaluées — des signaux manquent.",
  },
  aucun_blocage: {
    titre: "Autorisé à poursuivre",
    classe: "border-emerald-300 bg-emerald-50 text-emerald-950",
    texte: "Aucun blocage administratif avec le jeu de politiques actuel.",
  },
};

export function ResultatView({ r }: { r: ResultatInference }) {
  const v = VERDICTS[r.verdict] ?? {
    titre: r.verdict,
    classe: "border-line bg-white",
    texte: "",
  };

  return (
    <div className="space-y-7">
      <div className={`rounded-2xl border p-5 ${v.classe}`}>
        <h2 className="font-display text-2xl">{v.titre}</h2>
        <p className="mt-1 text-sm opacity-90">{v.texte}</p>
        {r.consultation ? (
          <p className="mt-2 text-xs opacity-70">
            Trace enregistrée · dossier {r.consultation.id.slice(0, 8)}…
          </p>
        ) : null}
      </div>

      <section>
        <h3 className="mb-3 font-display text-xl text-navy">
          Parcours d&apos;actions
        </h3>
        {r.demarches.length === 0 ? (
          <p className="text-sm text-muted">Aucune action requise.</p>
        ) : (
          <ol className="relative space-y-0 border-l-2 border-blue/30 pl-5">
            {r.demarches.map((d, i) => (
              <li key={d.regle} className="relative pb-5">
                <span className="absolute -left-[1.55rem] top-0 flex h-6 w-6 items-center justify-center rounded-full bg-blue text-[11px] font-bold text-white">
                  {i + 1}
                </span>
                <div className="rounded-xl border border-line bg-white p-3 text-sm">
                  <span
                    className={`mr-2 rounded-md px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                      d.gravite === "bloquant"
                        ? "bg-[#ffedd5] text-[#9a3412]"
                        : "bg-ice text-blue"
                    }`}
                  >
                    {d.gravite === "bloquant" ? "Obligatoire" : "Conseil"}
                  </span>
                  {d.message}
                  <span className="mt-1 block text-xs text-muted">
                    Politique {d.regle} — {d.nom}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {r.non_declenchees.length > 0 ? (
        <section>
          <h3 className="mb-3 font-display text-xl text-navy">
            Politiques non déclenchées
          </h3>
          <ul className="space-y-2 text-sm">
            {r.non_declenchees.map((n) => (
              <li
                key={n.regle}
                className="rounded-xl border border-line bg-ice/60 px-3 py-2"
              >
                <strong>{n.regle}</strong> {n.nom}
                <span className="ml-2 text-xs text-muted">{n.statut}</span>
                <span className="block text-xs text-muted">{n.raison}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h3 className="mb-3 font-display text-xl text-navy">
          Mémoire de travail
        </h3>
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-navy text-left text-white">
                <th className="px-3 py-2 font-medium">Fait</th>
                <th className="px-3 py-2 font-medium">Valeur</th>
                <th className="px-3 py-2 font-medium">Origine</th>
              </tr>
            </thead>
            <tbody>
              {r.faits.map((f) => (
                <tr key={f.code} className="border-t border-line bg-white/80">
                  <td className="px-3 py-2">{f.libelle}</td>
                  <td className="px-3 py-2">{f.valeur_libelle}</td>
                  <td className="px-3 py-2 text-xs text-muted">
                    {f.origine === "initial"
                      ? "intake"
                      : `déduit (${f.regle}, cycle ${f.cycle})`}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section
        id="trace-inference"
        className="rounded-2xl border border-navy/15 bg-gradient-to-b from-[#eef4ff] to-white p-5"
      >
        <h3 className="mb-4 font-display text-xl text-navy">
          Audit d&apos;inférence ({r.etapes.length} cycle
          {r.etapes.length > 1 ? "s" : ""})
        </h3>
        <ol className="space-y-4">
          {r.etapes.map((e) => (
            <li key={e.cycle} className="border-l-4 border-blue pl-4 text-sm">
              <p className="font-semibold text-navy">
                Cycle {e.cycle}
                {e.type === "fin" ? " — arrêt" : ""}
              </p>
              {e.type === "declenchement" ? (
                <>
                  <p className="mt-1 text-muted">
                    Ensemble de conflit : {e.ensemble_conflit.join(", ")}
                    {e.ensemble_conflit.length > 1 ? " (collision)" : ""}
                  </p>
                  <p>
                    Déclenchée : <strong>{e.regle}</strong> — {e.regle_nom}
                  </p>
                  <p className="text-warn">{e.critere}</p>
                  {e.fait_deduit ? (
                    <p>
                      Déduit : {e.fait_deduit.libelle} = {e.fait_deduit.valeur}
                    </p>
                  ) : null}
                </>
              ) : null}
              <p className="mt-2 rounded-lg border border-line bg-white px-3 py-2 text-xs text-muted">
                {e.explication}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
