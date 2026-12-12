import { NextResponse } from "next/server";
import { FAITS, REGLES, SCENARIOS } from "@/lib/connaissances";
import { executerInference } from "@/lib/moteur";

export async function GET(req: Request) {
  const id = new URL(req.url).searchParams.get("id") ?? "";
  if (!(id in SCENARIOS)) {
    return NextResponse.json(
      { ok: false, erreur: "Pack de lab inconnu." },
      { status: 404 },
    );
  }
  const s = SCENARIOS[id as keyof typeof SCENARIOS];
  const resultat = executerInference(REGLES, FAITS, { ...s.faits });
  return NextResponse.json({ ok: true, resultat });
}
