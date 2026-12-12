"use client";

import { useState } from "react";
import type { FaitDef, ResultatInference } from "@/lib/types";
import { ResultatView } from "./ResultatView";

export function FormDossier({ faits }: { faits: FaitDef[] }) {
  const [valeurs, setValeurs] = useState<Record<string, string>>(() =>
    Object.fromEntries(faits.map((f) => [f.code, ""])),
  );
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");
  const [resultat, setResultat] = useState<ResultatInference | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErreur("");
    const faitsEnvoyes: Record<string, string> = {};
    for (const [k, v] of Object.entries(valeurs)) {
      if (v) faitsEnvoyes[k] = v;
    }
    if (!Object.keys(faitsEnvoyes).length) {
      setErreur("Choisissez au moins une réponse.");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/inferer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ faits: faitsEnvoyes }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.erreur || "Erreur");
      setResultat(data.resultat);
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Erreur réseau");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <form onSubmit={onSubmit} className="panel animate-rise space-y-6 p-6">
        <div>
          <h2 className="font-display text-xl font-semibold text-teal">
            Questionnaire administratif
          </h2>
          <p className="mt-1 text-sm text-ink/60">
            Laissez « Non renseigné » si l&apos;information n&apos;est pas
            connue — le moteur ne la déduira pas.
          </p>
        </div>

        {faits.map((f, i) => (
          <fieldset
            key={f.code}
            className="border-t border-line/70 pt-5 first:border-0 first:pt-0"
            style={{ animationDelay: `${i * 40}ms` }}
          >
            <legend className="mb-3 font-medium text-ink">
              <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-mist text-xs font-bold text-teal">
                {i + 1}
              </span>
              {f.question}
            </legend>
            <div className="flex flex-wrap gap-2">
              {Object.entries(f.valeurs).map(([val, lib]) => (
                <label key={val} className="choice inline-flex cursor-pointer items-center gap-2 px-3 py-2 text-sm">
                  <input
                    type="radio"
                    name={f.code}
                    value={val}
                    checked={valeurs[f.code] === val}
                    onChange={() =>
                      setValeurs((s) => ({ ...s, [f.code]: val }))
                    }
                    className="accent-[var(--teal-mid)]"
                  />
                  {lib}
                </label>
              ))}
              <label className="choice inline-flex cursor-pointer items-center gap-2 bg-mist/60 px-3 py-2 text-sm text-ink/70">
                <input
                  type="radio"
                  name={f.code}
                  value=""
                  checked={valeurs[f.code] === ""}
                  onChange={() => setValeurs((s) => ({ ...s, [f.code]: "" }))}
                  className="accent-[var(--teal-mid)]"
                />
                Non renseigné
              </label>
            </div>
          </fieldset>
        ))}

        <div className="flex flex-wrap gap-2 pt-2">
          <button type="submit" disabled={loading} className="btn-primary px-5 py-2.5 text-sm">
            {loading ? "Inférence en cours…" : "Lancer l'inférence"}
          </button>
          <button
            type="button"
            className="btn-ghost px-4 py-2.5 text-sm"
            onClick={() => {
              setValeurs(Object.fromEntries(faits.map((f) => [f.code, ""])));
              setResultat(null);
              setErreur("");
            }}
          >
            Effacer
          </button>
        </div>
        {erreur ? (
          <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-800">
            {erreur}
          </p>
        ) : null}
      </form>

      {resultat ? (
        <div className="panel mt-6 animate-rise p-6">
          <ResultatView r={resultat} />
        </div>
      ) : null}
    </>
  );
}
