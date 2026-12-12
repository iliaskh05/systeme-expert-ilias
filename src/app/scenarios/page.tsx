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
            {BRAND.product} · packs de régression
          </p>
          <h1 className="mt-2 font-display text-3xl text-navy md:text-4xl">
            Labs de clearance
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Le pack <strong>A</strong> teste un intake partiel (exactement deux
            faits). Le pack <strong>B</strong> force un conflit de politiques
            (R1 gagne sur la priorité). C et D couvrent le signal inconnu et une
            visite déjà suivie sans blocage.
          </p>
        </div>
        <ScenarioButtons scenarios={scenarios} />
      </main>
    </>
  );
}
