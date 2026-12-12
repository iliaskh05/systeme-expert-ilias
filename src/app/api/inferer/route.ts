import { NextResponse } from "next/server";
import { FAITS, REGLES } from "@/lib/connaissances";
import { executerInference } from "@/lib/moteur";
import { enregistrerConsultation } from "@/lib/persist";
import { faitsIndexes } from "@/lib/connaissances";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const bruts = (body?.faits ?? {}) as Record<string, unknown>;
    const index = faitsIndexes();
    const faits: Record<string, string> = {};

    for (const [code, valeur] of Object.entries(bruts)) {
      if (valeur === null || valeur === "") continue;
      if (typeof valeur !== "string" || !(code in index)) {
        return NextResponse.json(
          { ok: false, erreur: `Fait invalide : ${code}` },
          { status: 400 },
        );
      }
      if (!(valeur in index[code].valeurs)) {
        return NextResponse.json(
          { ok: false, erreur: `Valeur invalide pour ${code}` },
          { status: 400 },
        );
      }
      faits[code] = valeur;
    }

    if (Object.keys(faits).length === 0) {
      return NextResponse.json(
        { ok: false, erreur: "Renseignez au moins un fait." },
        { status: 400 },
      );
    }

    const resultat = executerInference(REGLES, FAITS, faits);
    const id = await enregistrerConsultation(resultat, "formulaire");
    if (id) resultat.consultation = { id };

    return NextResponse.json({ ok: true, resultat });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { ok: false, erreur: "Erreur serveur." },
      { status: 500 },
    );
  }
}
