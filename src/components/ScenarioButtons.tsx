"use client";

import { useState } from "react";
import type { ResultatInference } from "@/lib/types";
import { ResultatView } from "./ResultatView";

type ScenarioMeta = {
  id: string;
  titre: string;
  description: string;
  faitsLabels: string[];
};

export function ScenarioButtons({ scenarios }: { scenarios: ScenarioMeta[] }) {
  const [loading, setLoading] = useState<string | null>(null);
  const [actif, setActif] = useState<string | null>(null);
  const [resultat, setResultat] = useState<ResultatInference | null>(null);
  const [erreur, setErreur] = useState("");

  async function lancer(id: string) {
    setLoading(id);
    setErreur("");
    setActif(id);
    try {
      const res = await fetch(`/api/scenario?id=${encodeURIComponent(id)}`);
      const data = await res.json();
      if (!data.ok) throw new Error(data.erreur || "Échec d'exécution");
      setResultat(data.resultat);
    } catch (e) {
      setResultat(null);
      setErreur(e instanceof Error ? e.message : "Erreur");
    } finally {
      setLoading(null);
    }
  }

  return (
    <div className="space-y-4">
      {scenarios.map((s) => (
        <section key={s.id} className="shell fade-up p-5 md:p-6">
          <h2 className="font-display text-xl text-navy">
            <span className="mr-2 inline-flex rounded-md bg-navy px-2 py-0.5 text-xs font-bold text-white">
              LAB-{s.id}
            </span>
            {s.titre}
          </h2>
          <p className="mt-2 text-sm text-muted">{s.description}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/80">
            {s.faitsLabels.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => lancer(s.id)}
            disabled={loading === s.id}
            className="btn-primary mt-4 px-4 py-2 text-sm"
          >
            {loading === s.id ? "Exécution…" : "Exécuter le pack"}
          </button>
          {actif === s.id && resultat ? (
            <div className="mt-5 border-t border-line pt-5">
              <ResultatView r={resultat} />
            </div>
          ) : null}
          {actif === s.id && erreur ? (
            <p className="mt-3 text-sm font-semibold text-red-700">{erreur}</p>
          ) : null}
        </section>
      ))}
    </div>
  );
}
