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
      <form
        onSubmit={onSubmit}
        className="space-y-5 rounded border border-slate-200 bg-white p-5"
      >
        {faits.map((f) => (
          <fieldset key={f.code}>
            <legend className="mb-2 font-medium text-slate-800">
              {f.question}
            </legend>
            <div className="flex flex-wrap gap-2">
              {Object.entries(f.valeurs).map(([val, lib]) => (
                <label
                  key={val}
                  className="inline-flex cursor-pointer items-center gap-2 rounded border border-slate-300 px-3 py-1.5 text-sm hover:bg-slate-50"
                >
                  <input
                    type="radio"
                    name={f.code}
                    value={val}
                    checked={valeurs[f.code] === val}
                    onChange={() =>
                      setValeurs((s) => ({ ...s, [f.code]: val }))
                    }
                  />
                  {lib}
                </label>
              ))}
              <label className="inline-flex cursor-pointer items-center gap-2 rounded border border-slate-300 bg-slate-50 px-3 py-1.5 text-sm">
                <input
                  type="radio"
                  name={f.code}
                  value=""
                  checked={valeurs[f.code] === ""}
                  onChange={() => setValeurs((s) => ({ ...s, [f.code]: "" }))}
                />
                Non renseigné
              </label>
            </div>
          </fieldset>
        ))}
        <div className="flex gap-2">
          <button
            type="submit"
            disabled={loading}
            className="rounded bg-slate-800 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-900 disabled:opacity-60"
          >
            {loading ? "Inférence…" : "Lancer l'inférence"}
          </button>
          <button
            type="button"
            className="rounded border border-slate-300 px-4 py-2 text-sm"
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
          <p className="text-sm font-semibold text-red-700">{erreur}</p>
        ) : null}
      </form>

      {resultat ? (
        <div className="mt-6 rounded border border-slate-200 bg-white p-5">
          <ResultatView r={resultat} />
        </div>
      ) : null}
    </>
  );
}
