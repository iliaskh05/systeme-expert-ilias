"use client";

import { useMemo, useState } from "react";
import type { FaitDef, ResultatInference } from "@/lib/types";
import { ResultatView } from "./ResultatView";

export function FormDossier({ faits }: { faits: FaitDef[] }) {
  const [step, setStep] = useState(0);
  const [valeurs, setValeurs] = useState<Record<string, string>>(() =>
    Object.fromEntries(faits.map((f) => [f.code, ""])),
  );
  const [loading, setLoading] = useState(false);
  const [erreur, setErreur] = useState("");
  const [resultat, setResultat] = useState<ResultatInference | null>(null);

  const answered = useMemo(
    () => Object.values(valeurs).filter(Boolean).length,
    [valeurs],
  );
  const progress = Math.round(((step + 1) / faits.length) * 100);
  const clearancePreview = Math.min(
    100,
    Math.round((answered / faits.length) * 72),
  );
  const current = faits[step];

  async function runClearance() {
    setErreur("");
    const faitsEnvoyes: Record<string, string> = {};
    for (const [k, v] of Object.entries(valeurs)) {
      if (v) faitsEnvoyes[k] = v;
    }
    if (!Object.keys(faitsEnvoyes).length) {
      setErreur("Indiquez au moins une réponse pour lancer la clearance.");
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
      if (!data.ok) throw new Error(data.erreur || "Échec de la clearance");
      setResultat(data.resultat);
    } catch (err) {
      setErreur(err instanceof Error ? err.message : "Erreur réseau");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="grid gap-5 lg:grid-cols-[1fr_280px]">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (step < faits.length - 1) setStep((s) => s + 1);
            else void runClearance();
          }}
          className="shell fade-up p-6 md:p-8"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">
                Intake guidé · étape {step + 1} sur {faits.length}
              </p>
              <h2 className="mt-1 font-display text-2xl text-navy">
                Entretien de préparation
              </h2>
            </div>
            <span className="chip">
              {answered}/{faits.length} signaux capturés
            </span>
          </div>

          <div className="progress-track mb-8">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>

          <fieldset key={current.code} className="fade-up">
            <legend className="mb-4 text-lg font-medium text-ink">
              {current.question}
            </legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {Object.entries(current.valeurs).map(([val, lib]) => (
                <label
                  key={val}
                  className="choice flex cursor-pointer items-center gap-3 px-4 py-3 text-sm"
                >
                  <input
                    type="radio"
                    name={current.code}
                    value={val}
                    checked={valeurs[current.code] === val}
                    onChange={() =>
                      setValeurs((s) => ({ ...s, [current.code]: val }))
                    }
                    className="accent-[var(--blue)]"
                  />
                  {lib}
                </label>
              ))}
              <label className="choice flex cursor-pointer items-center gap-3 bg-ice/70 px-4 py-3 text-sm text-muted sm:col-span-2">
                <input
                  type="radio"
                  name={current.code}
                  value=""
                  checked={valeurs[current.code] === ""}
                  onChange={() =>
                    setValeurs((s) => ({ ...s, [current.code]: "" }))
                  }
                  className="accent-[var(--blue)]"
                />
                Non renseigné / inconnu
              </label>
            </div>
          </fieldset>

          <div className="mt-8 flex flex-wrap gap-2">
            <button
              type="button"
              className="btn-ghost px-4 py-2.5 text-sm"
              disabled={step === 0}
              onClick={() => setStep((s) => Math.max(0, s - 1))}
            >
              Retour
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary px-5 py-2.5 text-sm"
            >
              {step < faits.length - 1
                ? "Continuer"
                : loading
                  ? "Clearance en cours…"
                  : "Lancer VisitClear"}
            </button>
            <button
              type="button"
              className="btn-ghost px-4 py-2.5 text-sm"
              onClick={() => {
                setValeurs(Object.fromEntries(faits.map((f) => [f.code, ""])));
                setResultat(null);
                setErreur("");
                setStep(0);
              }}
            >
              Réinitialiser
            </button>
          </div>

          {erreur ? (
            <p className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-800">
              {erreur}
            </p>
          ) : null}
        </form>

        <aside className="shell fade-up h-fit p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Aperçu live
          </p>
          <div className="mt-4 flex items-center gap-4">
            <div
              className="clearance-ring"
              style={{ ["--p" as string]: clearancePreview }}
              aria-hidden
            >
              <span>{clearancePreview}%</span>
            </div>
            <div className="text-sm text-muted">
              <p className="font-semibold text-navy">Couverture des signaux</p>
              <p className="mt-1">
                Les réponses inconnues restent inconnues. VisitClear n&apos;invente
                jamais une donnée manquante.
              </p>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-xs text-muted">
            {faits.map((f, i) => (
              <li
                key={f.code}
                className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                  i === step
                    ? "border-blue bg-blue/5 text-navy"
                    : valeurs[f.code]
                      ? "border-line bg-white"
                      : "border-dashed border-line bg-ice/50"
                }`}
              >
                <span>{f.libelle}</span>
                <span className="font-semibold">
                  {valeurs[f.code] ? "ok" : i === step ? "en cours" : "—"}
                </span>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      {resultat ? (
        <div className="shell mt-6 fade-up p-6 md:p-8">
          <ResultatView r={resultat} />
        </div>
      ) : null}
    </>
  );
}
