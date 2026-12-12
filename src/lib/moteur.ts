import { faitsIndexes } from "./connaissances";
import type {
  Etape,
  FaitDef,
  Regle,
  ResultatInference,
  Verdict,
} from "./types";

type Memoire = Record<
  string,
  { valeur: string; origine: "initial" | "deduit"; regle: string | null; cycle: number }
>;

/**
 * Moteur de clearance à chaînage avant.
 * Les politiques sont injectées ; aucun métier en dur ici.
 */
export function executerInference(
  regles: Regle[],
  faitsDefs: FaitDef[],
  faitsFournis: Record<string, string>,
): ResultatInference {
  const index = faitsIndexes();
  for (const f of faitsDefs) {
    index[f.code] = { libelle: f.libelle, valeurs: f.valeurs };
  }
  const libellesDeduits: Record<string, string> = {};
  for (const r of regles) {
    libellesDeduits[r.conclusion_fait] = r.conclusion_libelle;
  }

  const libelleFait = (code: string) =>
    index[code]?.libelle ?? libellesDeduits[code] ?? code;
  const libelleValeur = (code: string, valeur: string) =>
    index[code]?.valeurs[valeur] ?? valeur.replaceAll("_", " ");
  const texteCondition = (c: Regle["conditions"][number]) =>
    `${libelleFait(c.fait_code)} ${c.operateur === "!=" ? "≠" : "="} ${libelleValeur(c.fait_code, c.valeur)}`;

  const memoire: Memoire = {};
  for (const [code, valeur] of Object.entries(faitsFournis)) {
    if (valeur) {
      memoire[code] = {
        valeur,
        origine: "initial",
        regle: null,
        cycle: 0,
      };
    }
  }

  const declenchees = new Set<string>();
  const ordre: string[] = [];
  const etapes: Etape[] = [];
  const maxCycles = regles.length + 1;
  let cycle = 0;

  const evaluer = (regle: Regle) => {
    const details: {
      fait_code: string;
      texte: string;
      statut: string;
      observee: string | null;
      source: string;
    }[] = [];
    let applicable = true;
    for (const cond of regle.conditions) {
      const code = cond.fait_code;
      let statut: string;
      let observee: string | null = null;
      let source = "";
      if (!(code in memoire)) {
        statut = index[code] ? "inconnu" : "non_deduit";
      } else {
        observee = memoire[code].valeur;
        const egal = observee === cond.valeur;
        const vrai = cond.operateur === "!=" ? !egal : egal;
        statut = vrai ? "vrai" : "faux";
        source =
          memoire[code].origine === "initial"
            ? "réponse d'intake"
            : `déduit par ${memoire[code].regle}`;
      }
      if (statut !== "vrai") applicable = false;
      details.push({
        fait_code: code,
        texte: texteCondition(cond),
        statut,
        observee: observee ? libelleValeur(code, observee) : null,
        source,
      });
    }
    return { applicable, conditions: details };
  };

  while (cycle < maxCycles) {
    cycle += 1;
    const conflit = regles.filter(
      (r) => !declenchees.has(r.code) && evaluer(r).applicable,
    );

    if (conflit.length === 0) {
      etapes.push({
        cycle,
        type: "fin",
        ensemble_conflit: [],
        regle: null,
        critere: null,
        conditions: [],
        fait_deduit: null,
        explication:
          ordre.length === 0
            ? `Cycle ${cycle} : aucune politique applicable. Arrêt.`
            : `Cycle ${cycle} : plus aucune politique applicable (point fixe). Arrêt.`,
      });
      break;
    }

    conflit.sort(
      (a, b) =>
        a.priorite - b.priorite ||
        b.conditions.length - a.conditions.length ||
        a.id - b.id,
    );
    const choisie = conflit[0];
    let critere = "Une seule politique applicable — aucun conflit.";
    if (conflit.length > 1) {
      const a = conflit[0];
      const b = conflit[1];
      if (a.priorite !== b.priorite) {
        critere = `${a.code} avant ${b.code} : priorité ${a.priorite} plus forte que ${b.priorite}.`;
      } else if (a.conditions.length !== b.conditions.length) {
        critere = `Priorités égales : ${a.code} plus spécifique.`;
      } else {
        critere = `Égalité : ${a.code} par ordre de déclaration.`;
      }
    }

    const evaluation = evaluer(choisie);
    const code = choisie.conclusion_fait;
    const valeur = choisie.conclusion_valeur;
    let nouveau = false;
    let avertissement = "";
    if (!(code in memoire)) {
      memoire[code] = {
        valeur,
        origine: "deduit",
        regle: choisie.code,
        cycle,
      };
      nouveau = true;
    } else if (memoire[code].valeur !== valeur) {
      avertissement = ` Conclusion contradictoire ignorée (${code}).`;
    }

    declenchees.add(choisie.code);
    ordre.push(choisie.code);

    etapes.push({
      cycle,
      type: "declenchement",
      ensemble_conflit: conflit.map((r) => r.code),
      regle: choisie.code,
      regle_nom: choisie.nom,
      critere,
      conditions: evaluation.conditions,
      fait_deduit: {
        code,
        libelle: libelleFait(code),
        valeur,
        nouveau,
      },
      message: choisie.message,
      explication: `Cycle ${cycle} : ${choisie.code} (« ${choisie.nom} ») déclenchée. Conclusion : ${choisie.message.replace(/\.$/, "")}.${avertissement}`,
    });
  }

  const faits = Object.entries(memoire).map(([code, f]) => ({
    code,
    libelle: libelleFait(code),
    valeur: f.valeur,
    valeur_libelle: libelleValeur(code, f.valeur),
    origine: f.origine,
    regle: f.regle,
    cycle: f.cycle,
  }));

  const parCode = Object.fromEntries(regles.map((r) => [r.code, r]));
  const demarches = ordre.map((code) => {
    const r = parCode[code];
    return {
      regle: code,
      nom: r.nom,
      gravite: r.gravite,
      message: r.message,
    };
  });

  let bloquant = demarches.some((d) => d.gravite === "bloquant");
  let bloqueeParInfo = false;
  const non_declenchees = [];
  for (const r of regles) {
    if (declenchees.has(r.code)) continue;
    const ev = evaluer(r);
    const inconnus = ev.conditions.filter((c) => c.statut === "inconnu");
    const faux = ev.conditions.filter((c) =>
      ["faux", "non_deduit"].includes(c.statut),
    );
    if (faux.length === 0 && inconnus.length > 0) {
      if (r.gravite === "bloquant") bloqueeParInfo = true;
      non_declenchees.push({
        regle: r.code,
        nom: r.nom,
        gravite: r.gravite,
        statut: "bloquee_information" as const,
        raison: `Information manquante : ${inconnus.map((c) => libelleFait(c.fait_code)).join(", ")}.`,
      });
    } else {
      const c = faux[0];
      non_declenchees.push({
        regle: r.code,
        nom: r.nom,
        gravite: r.gravite,
        statut: "non_applicable" as const,
        raison: c
          ? `Condition non remplie : « ${c.texte} ».`
          : "Non applicable.",
      });
    }
  }

  let verdict: Verdict = "aucun_blocage";
  if (bloquant) verdict = "a_completer";
  else if (bloqueeParInfo) verdict = "verification_incomplete";

  return {
    verdict,
    faits,
    etapes,
    demarches,
    non_declenchees,
    nb_cycles: etapes.length,
  };
}
