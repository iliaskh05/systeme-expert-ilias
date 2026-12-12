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
      if (!data.ok) throw new Error(data.erreur || "Erreur");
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
        <section
          key={s.id}
          className="rounded border border-slate-200 bg-white p-4"
        >
          <h2 className="text-base font-semibold text-slate-900">
            <span className="mr-2 rounded bg-slate-800 px-2 py-0.5 text-xs text-white">
              {s.id}
            </span>
            {s.titre}
          </h2>
          <p className="mt-1 text-sm text-slate-600">{s.description}</p>
          <ul className="mt-2 list-disc pl-5 text-sm text-slate-700">
            {s.faitsLabels.map((l) => (
              <li key={l}>{l}</li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => lancer(s.id)}
            disabled={loading === s.id}
            className="mt-3 rounded bg-slate-800 px-3 py-1.5 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-60"
          >
            {loading === s.id ? "…" : "Lancer le moteur"}
          </button>
          {actif === s.id && resultat ? (
            <div className="mt-4 border-t border-slate-100 pt-4">
              <ResultatView r={resultat} />
            </div>
          ) : null}
          {actif === s.id && erreur ? (
            <p className="mt-2 text-sm text-red-700">{erreur}</p>
          ) : null}
        </section>
      ))}
    </div>
  );
}
