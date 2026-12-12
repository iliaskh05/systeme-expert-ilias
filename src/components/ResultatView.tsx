"use client";

import type { ResultatInference } from "@/lib/types";

const VERDICTS: Record<
  string,
  { titre: string; classe: string; texte: string }
> = {
  a_completer: {
    titre: "Dossier à compléter",
    classe: "border-amber-300 bg-amber-50 text-amber-950",
    texte: "Des démarches sont à effectuer avant le rendez-vous.",
  },
  verification_incomplete: {
    titre: "Vérification incomplète",
    classe: "border-sky-300 bg-sky-50 text-sky-950",
    texte: "Certaines règles n'ont pas pu être évaluées (faits manquants).",
  },
  aucun_blocage: {
    titre: "Aucun blocage détecté",
    classe: "border-emerald-300 bg-emerald-50 text-emerald-950",
    texte: "Aucune démarche déduite avec les faits et règles actuels.",
  },
};

export function ResultatView({ r }: { r: ResultatInference }) {
  const v = VERDICTS[r.verdict] ?? {
    titre: r.verdict,
    classe: "border-slate-300 bg-white",
    texte: "",
  };

  return (
    <div className="space-y-5">
      <div className={`rounded border p-4 ${v.classe}`}>
        <h2 className="text-lg font-semibold">{v.titre}</h2>
        <p className="text-sm">{v.texte}</p>
        {r.consultation ? (
          <p className="mt-1 text-xs opacity-70">
            Enregistré dans Supabase (id {r.consultation.id.slice(0, 8)}…)
          </p>
        ) : null}
      </div>

      <section>
        <h3 className="mb-2 font-semibold text-slate-800">Démarches</h3>
        {r.demarches.length === 0 ? (
          <p className="text-sm text-slate-500">Aucune.</p>
        ) : (
          <ol className="list-decimal space-y-2 pl-5 text-sm">
            {r.demarches.map((d) => (
              <li key={d.regle}>
                <span className="mr-2 rounded bg-slate-200 px-1.5 text-xs font-semibold">
                  {d.gravite === "bloquant" ? "À faire" : "Conseil"}
                </span>
                {d.message}
                <span className="mt-0.5 block text-xs text-slate-500">
                  {d.regle} — {d.nom}
                </span>
              </li>
            ))}
          </ol>
        )}
      </section>

      {r.non_declenchees.length > 0 ? (
        <section>
          <h3 className="mb-2 font-semibold text-slate-800">
            Règles non déclenchées
          </h3>
          <ul className="space-y-2 text-sm">
            {r.non_declenchees.map((n) => (
              <li key={n.regle} className="border-b border-slate-100 pb-2">
                <strong>{n.regle}</strong> {n.nom}
                <span className="ml-2 text-xs text-slate-500">{n.statut}</span>
                <span className="block text-xs text-slate-500">{n.raison}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h3 className="mb-2 font-semibold text-slate-800">Faits</h3>
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-slate-100 text-left">
                <th className="border border-slate-200 px-2 py-1">Fait</th>
                <th className="border border-slate-200 px-2 py-1">Valeur</th>
                <th className="border border-slate-200 px-2 py-1">Origine</th>
              </tr>
            </thead>
            <tbody>
              {r.faits.map((f) => (
                <tr key={f.code}>
                  <td className="border border-slate-200 px-2 py-1">
                    {f.libelle}
                  </td>
                  <td className="border border-slate-200 px-2 py-1">
                    {f.valeur_libelle}
                  </td>
                  <td className="border border-slate-200 px-2 py-1 text-xs">
                    {f.origine === "initial"
                      ? "fourni"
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
        className="rounded border border-slate-300 bg-slate-50 p-4"
      >
        <h3 className="mb-3 font-semibold text-slate-800">
          Trace d&apos;inférence ({r.etapes.length} cycle
          {r.etapes.length > 1 ? "s" : ""})
        </h3>
        <ol className="space-y-4">
          {r.etapes.map((e) => (
            <li
              key={e.cycle}
              className="border-l-4 border-slate-700 pl-3 text-sm"
            >
              <p className="font-semibold text-slate-800">
                Cycle {e.cycle}
                {e.type === "fin" ? " — arrêt" : ""}
              </p>
              {e.type === "declenchement" ? (
                <>
                  <p>
                    Règles applicables : {e.ensemble_conflit.join(", ")}
                    {e.ensemble_conflit.length > 1 ? " (conflit)" : ""}
                  </p>
                  <p>
                    Traitée : {e.regle} — {e.regle_nom}
                  </p>
                  <p className="text-amber-800">{e.critere}</p>
                  {e.fait_deduit ? (
                    <p>
                      Fait déduit : {e.fait_deduit.libelle} ={" "}
                      {e.fait_deduit.valeur}
                    </p>
                  ) : null}
                </>
              ) : null}
              <p className="mt-1 rounded bg-white p-2 text-xs text-slate-600">
                {e.explication}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
