import { SiteHeader } from "@/components/SiteHeader";

export default function RapportPage() {
  return (
    <>
      <SiteHeader page="/rapport" />
      <main className="mx-auto max-w-3xl px-4 py-8 prose prose-slate">
        <div className="mb-10 text-center">
          <p className="text-sm text-slate-500">Techniques d&apos;IA</p>
          <h1 className="text-2xl font-bold">
            Système expert en santé :
            <br />
            préparation administrative d&apos;un rendez-vous
          </h1>
          <p className="mt-2">
            Réalisé par <strong>Ilias Kharbouch</strong>
          </p>
          <p className="text-sm text-slate-500">
            Next.js · Supabase · déploiement Vercel
          </p>
        </div>

        <h2 className="text-xl font-semibold">1. Livrable (consignes)</h2>
        <h3 className="font-semibold">Rôle</h3>
        <p>
          Assistant administratif d&apos;une clinique fictive. Indique les
          éléments admin. à vérifier. Aucun avis médical.
        </p>
        <h3 className="font-semibold">4 faits</h3>
        <ul className="list-disc pl-5 text-sm">
          <li>type_rdv</li>
          <li>nature_rdv</li>
          <li>documents_fournis</li>
          <li>confirmation_recue</li>
        </ul>
        <h3 className="font-semibold">3 règles</h3>
        <ul className="list-disc pl-5 text-sm">
          <li>R1 : confirmation = non → démarche confirmation</li>
          <li>
            R2 : première + documents non → documents à apporter
          </li>
          <li>R3 : documents déduits → passage à l&apos;accueil (chaînage)</li>
        </ul>
        <h3 className="font-semibold">Simulation (2 faits)</h3>
        <p className="text-sm">
          nature=premiere, documents=non → R2 puis R3. R1 non évaluée.
        </p>
        <h3 className="font-semibold">Cas de test (conflit)</h3>
        <p className="text-sm">
          R1 et R2 applicables → R1 traitée en premier (priorité 1).
        </p>

        <h2 className="mt-8 text-xl font-semibold">2. Guide utilisateur</h2>
        <ol className="list-decimal pl-5 text-sm">
          <li>Ouvrir la page d&apos;accueil</li>
          <li>Répondre aux questions</li>
          <li>Lancer l&apos;inférence et lire la trace</li>
          <li>Pour la démo cours : page Simulation, scénarios A et B</li>
        </ol>

        <h2 className="mt-8 text-xl font-semibold">3. Document technique</h2>
        <p className="text-sm">
          Chaînage avant en TypeScript (<code>src/lib/moteur.ts</code>). Les
          règles sont dans <code>connaissances.ts</code>. L&apos;API{" "}
          <code>/api/inferer</code> exécute le moteur et enregistre la
          consultation dans Supabase (tables consultations, faits_consultation,
          trace_inference) si les variables d&apos;environnement sont
          présentes. Front Next.js App Router, hébergement Vercel.
        </p>
      </main>
    </>
  );
}
