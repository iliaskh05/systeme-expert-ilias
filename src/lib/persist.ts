import type { ResultatInference } from "./types";
import { getSupabaseAdmin } from "./supabase";

export async function enregistrerConsultation(
  resultat: ResultatInference,
  source = "formulaire",
): Promise<string | null> {
  const sb = getSupabaseAdmin();
  if (!sb) return null;

  const { data: cons, error } = await sb
    .from("consultations")
    .insert({
      verdict: resultat.verdict,
      nb_cycles: resultat.nb_cycles,
      source,
    })
    .select("id")
    .single();

  if (error || !cons) {
    console.error("consultation insert", error?.message);
    return null;
  }

  const id = cons.id as string;

  if (resultat.faits.length) {
    const { error: e2 } = await sb.from("faits_consultation").insert(
      resultat.faits.map((f) => ({
        consultation_id: id,
        fait_code: f.code,
        valeur: f.valeur,
        origine: f.origine,
        regle_code: f.regle,
        num_cycle: f.cycle,
      })),
    );
    if (e2) console.error("faits insert", e2.message);
  }

  if (resultat.etapes.length) {
    const { error: e3 } = await sb.from("trace_inference").insert(
      resultat.etapes.map((e) => ({
        consultation_id: id,
        num_cycle: e.cycle,
        type_etape: e.type,
        regle_code: e.type === "declenchement" ? e.regle : null,
        ensemble_conflit:
          e.ensemble_conflit.length > 0 ? e.ensemble_conflit.join(",") : null,
        critere_choix: e.critere,
        fait_code: e.fait_deduit?.code ?? null,
        fait_valeur: e.fait_deduit?.valeur ?? null,
        explication: e.explication,
      })),
    );
    if (e3) console.error("trace insert", e3.message);
  }

  return id;
}
