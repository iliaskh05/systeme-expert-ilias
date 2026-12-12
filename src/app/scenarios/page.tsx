import { ScenarioButtons } from "@/components/ScenarioButtons";
import { SiteHeader } from "@/components/SiteHeader";
import { FAITS, SCENARIOS } from "@/lib/connaissances";

export default function ScenariosPage() {
  const index = Object.fromEntries(
    FAITS.map((f) => [f.code, f] as const),
  );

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
      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold">Simulation et cas de test</h1>
        <p className="mb-6 text-sm text-slate-600">
          A = consigne « deux faits initiaux ». B = conflit de règles (R1
          d&apos;abord).
        </p>
        <ScenarioButtons scenarios={scenarios} />
      </main>
    </>
  );
}
