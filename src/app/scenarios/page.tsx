import { ScenarioButtons } from "@/components/ScenarioButtons";
import { SiteHeader } from "@/components/SiteHeader";
import { FAITS, SCENARIOS } from "@/lib/connaissances";

export default function ScenariosPage() {
  const index = Object.fromEntries(FAITS.map((f) => [f.code, f] as const));

  const scenarios = Object.entries(SCENARIOS).map(([id, s]) => ({
    id,
    titre: s.titre,
    description: s.description,
    faitsLabels: Object.entries(s.faits).map(([code, val]) => {
      const f = index[code];
      return `${f?.libelle ?? code} = ${f?.valeurs[val] ?? val}`;
    }),
  }));

  return (
    <>
      <SiteHeader page="/scenarios" />
      <main className="mx-auto max-w-5xl px-4 py-10">
        <div className="animate-rise mb-8">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-teal-mid">
            Démonstration pédagogique
          </p>
          <h1 className="font-display text-3xl font-semibold text-teal">
            Simulation et cas de test
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-ink/65">
            <strong>A</strong> = consigne « deux faits initiaux » (R2 puis R3).{" "}
            <strong>B</strong> = conflit de règles (R1 prioritaire). C et D
            illustrent l&apos;inconnu et l&apos;absence de blocage.
          </p>
        </div>
        <ScenarioButtons scenarios={scenarios} />
      </main>
    </>
  );
}
