import { ScenarioButtons } from "@/components/ScenarioButtons";
import { SiteHeader } from "@/components/SiteHeader";
import { BRAND } from "@/lib/brand";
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
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue">
            {BRAND.product} · regression packs
          </p>
          <h1 className="mt-2 font-display text-3xl text-navy md:text-4xl">
            Clearance labs
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Pack <strong>A</strong> stresses sparse intake (exactly two facts).
            Pack <strong>B</strong> forces a policy collision (R1 wins on
            priority). C and D cover unknown signals and a clean established
            visit.
          </p>
        </div>
        <ScenarioButtons scenarios={scenarios} />
      </main>
    </>
  );
}
