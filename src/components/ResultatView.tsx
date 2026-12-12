"use client";

import type { ResultatInference } from "@/lib/types";

const VERDICTS: Record<
  string,
  { titre: string; classe: string; texte: string }
> = {
  a_completer: {
    titre: "Dossier à compléter",
    classe: "border-amber-300/80 bg-[#fff6ee] text-[#6b3410]",
    texte: "Des démarches administratives sont à effectuer avant le rendez-vous.",
  },
  verification_incomplete: {
    titre: "Vérification incomplète",
    classe: "border-sky-300/80 bg-sky-50 text-sky-950",
    texte: "Certaines règles n'ont pas pu être évaluées (faits manquants).",
  },
  aucun_blocage: {
    titre: "Aucun blocage détecté",
    classe: "border-emerald-300/80 bg-emerald-50 text-emerald-950",
    texte: "Aucune démarche déduite avec les faits et règles actuels.",
  },
};

export function ResultatView({ r }: { r: ResultatInference }) {
  const v = VERDICTS[r.verdict] ?? {
    titre: r.verdict,
    classe: "border-line bg-white",
    texte: "",
  };

  return (
    <div className="space-y-6">
      <div className={`rounded-xl border p-5 ${v.classe}`}>
        <h2 className="font-display text-xl font-semibold">{v.titre}</h2>
        <p className="mt-1 text-sm opacity-90">{v.texte}</p>
        {r.consultation ? (
          <p className="mt-2 text-xs opacity-70">
            Enregistré dans Supabase · id {r.consultation.id.slice(0, 8)}…
          </p>
        ) : null}
      </div>

      <section>
        <h3 className="mb-3 font-display text-lg font-semibold text-teal">
          Démarches
        </h3>
        {r.demarches.length === 0 ? (
          <p className="text-sm text-ink/50">Aucune.</p>
        ) : (
          <ol className="space-y-3">
            {r.demarches.map((d, i) => (
              <li
                key={d.regle}
                className="flex gap-3 rounded-xl border border-line bg-white/80 p-3 text-sm"
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-teal text-xs font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <span
                    className={`mr-2 rounded-md px-1.5 py-0.5 text-[11px] font-bold uppercase tracking-wide ${
                      d.gravite === "bloquant"
                        ? "bg-[#ffe8d8] text-[#8a3b12]"
                        : "bg-mist text-teal"
                    }`}
                  >
                    {d.gravite === "bloquant" ? "À faire" : "Conseil"}
                  </span>
                  {d.message}
                  <span className="mt-1 block text-xs text-ink/50">
                    {d.regle} — {d.nom}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        )}
      </section>

      {r.non_declenchees.length > 0 ? (
        <section>
          <h3 className="mb-3 font-display text-lg font-semibold text-teal">
            Règles non déclenchées
          </h3>
          <ul className="space-y-2 text-sm">
            {r.non_declenchees.map((n) => (
              <li
                key={n.regle}
                className="rounded-lg border border-line/80 bg-mist/40 px-3 py-2"
              >
                <strong>{n.regle}</strong> {n.nom}
                <span className="ml-2 text-xs text-ink/45">{n.statut}</span>
                <span className="block text-xs text-ink/55">{n.raison}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section>
        <h3 className="mb-3 font-display text-lg font-semibold text-teal">
          Faits
        </h3>
        <div className="overflow-x-auto rounded-xl border border-line">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="bg-mist text-left text-teal">
                <th className="px-3 py-2 font-semibold">Fait</th>
                <th className="px-3 py-2 font-semibold">Valeur</th>
                <th className="px-3 py-2 font-semibold">Origine</th>
              </tr>
            </thead>
            <tbody>
              {r.faits.map((f) => (
                <tr key={f.code} className="border-t border-line/70 bg-white/70">
                  <td className="px-3 py-2">{f.libelle}</td>
                  <td className="px-3 py-2">{f.valeur_libelle}</td>
                  <td className="px-3 py-2 text-xs text-ink/55">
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
        className="rounded-xl border border-teal/25 bg-gradient-to-b from-mist/80 to-white p-5"
      >
        <h3 className="mb-4 font-display text-lg font-semibold text-teal">
          Trace d&apos;inférence ({r.etapes.length} cycle
          {r.etapes.length > 1 ? "s" : ""})
        </h3>
        <ol className="space-y-4">
          {r.etapes.map((e) => (
            <li
              key={e.cycle}
              className="border-l-4 border-teal pl-4 text-sm"
            >
              <p className="font-semibold text-ink">
                Cycle {e.cycle}
                {e.type === "fin" ? " — arrêt (point fixe)" : ""}
              </p>
              {e.type === "declenchement" ? (
                <>
                  <p className="mt-1 text-ink/75">
                    Règles applicables : {e.ensemble_conflit.join(", ")}
                    {e.ensemble_conflit.length > 1 ? " (conflit)" : ""}
                  </p>
                  <p>
                    Traitée : <strong>{e.regle}</strong> — {e.regle_nom}
                  </p>
                  <p className="text-amber-brand">{e.critere}</p>
                  {e.fait_deduit ? (
                    <p>
                      Fait déduit : {e.fait_deduit.libelle} ={" "}
                      {e.fait_deduit.valeur}
                    </p>
                  ) : null}
                </>
              ) : null}
              <p className="mt-2 rounded-lg border border-line/60 bg-white px-3 py-2 text-xs text-ink/65">
                {e.explication}
              </p>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
