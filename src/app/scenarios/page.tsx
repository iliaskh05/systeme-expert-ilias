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
      <main className="mx-auto max-w-6xl px-4 py-10">
        <div className="fade-up mb-8">
          <h1 className="font-display text-3xl text-navy md:text-4xl">
            Simulation et cas de test
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            <strong>A</strong> = deux faits initiaux (R2 puis R3).{" "}
            <strong>B</strong> = conflit R1/R2 (R1 prioritaire). C et D
            complètent la couverture.
          </p>
        </div>
        <ScenarioButtons scenarios={scenarios} />
      </main>
    </>
  );
}
