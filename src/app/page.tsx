import { FormDossier } from "@/components/FormDossier";
import { SiteHeader } from "@/components/SiteHeader";
import { FAITS } from "@/lib/connaissances";

export default function HomePage() {
  return (
    <>
      <SiteHeader page="/" />
      <main className="mx-auto max-w-4xl px-4 py-8">
        <h1 className="mb-2 text-2xl font-bold text-slate-900">
          Vérifier mon dossier avant le rendez-vous
        </h1>
        <p className="mb-6 max-w-2xl text-sm text-slate-600">
          Répondez aux questions. Le système applique les règles
          administratives de la clinique fictive et montre la trace
          d&apos;inférence. Si une info manque, elle n&apos;est pas inventée.
        </p>
        <FormDossier faits={FAITS} />
      </main>
    </>
  );
}
