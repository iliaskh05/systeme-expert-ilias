import type { FaitDef, Regle } from "./types";

/** 4 faits du système (consigne du cours) */
export const FAITS: FaitDef[] = [
  {
    code: "type_rdv",
    libelle: "Type de rendez-vous",
    question: "Quel est le type de votre rendez-vous ?",
    valeurs: {
      consultation: "Consultation en clinique",
      teleconsultation: "Téléconsultation",
      examen: "Examen en clinique",
    },
    ordre: 1,
  },
  {
    code: "nature_rdv",
    libelle: "Première consultation ou suivi",
    question: "S'agit-il d'une première consultation ou d'un suivi ?",
    valeurs: {
      premiere: "Première consultation",
      suivi: "Suivi",
    },
    ordre: 2,
  },
  {
    code: "documents_fournis",
    libelle: "Documents déjà fournis",
    question: "Avez-vous déjà fourni les documents demandés par la clinique ?",
    valeurs: { oui: "Oui", non: "Non" },
    ordre: 3,
  },
  {
    code: "confirmation_recue",
    libelle: "Confirmation du rendez-vous reçue",
    question: "Avez-vous reçu la confirmation de votre rendez-vous ?",
    valeurs: { oui: "Oui", non: "Non" },
    ordre: 4,
  },
];

/** 3 règles SI… ALORS (procédures fictives) */
export const REGLES: Regle[] = [
  {
    id: 1,
    code: "R1",
    nom: "Confirmation du rendez-vous manquante",
    priorite: 1,
    gravite: "bloquant",
    conclusion_fait: "demarche_confirmation",
    conclusion_libelle: "Démarche de confirmation",
    conclusion_valeur: "requise",
    message:
      "Confirmez votre rendez-vous auprès du secrétariat avant de vous déplacer.",
    procedure_clinique:
      "PF-01 : un rendez-vous non confirmé n'est pas validé par le secrétariat.",
    conditions: [
      { fait_code: "confirmation_recue", operateur: "=", valeur: "non" },
    ],
  },
  {
    id: 2,
    code: "R2",
    nom: "Documents de première consultation manquants",
    priorite: 2,
    gravite: "bloquant",
    conclusion_fait: "documents_a_apporter",
    conclusion_libelle: "Documents à apporter",
    conclusion_valeur: "pieces_premiere_consultation",
    message:
      "Documents à apporter : pièce d'identité, carte d'assurance maladie (ou mutuelle) et formulaire d'ouverture de dossier.",
    procedure_clinique:
      "PF-02 : toute première consultation exige un dossier administratif complet.",
    conditions: [
      { fait_code: "nature_rdv", operateur: "=", valeur: "premiere" },
      { fait_code: "documents_fournis", operateur: "=", valeur: "non" },
    ],
  },
  {
    id: 3,
    code: "R3",
    nom: "Passage à l'accueil pour l'ouverture du dossier",
    priorite: 3,
    gravite: "conseil",
    conclusion_fait: "accueil_ouverture_dossier",
    conclusion_libelle: "Passage à l'accueil",
    conclusion_valeur: "a_prevoir",
    message:
      "Prévoyez de passer à l'accueil pour l'ouverture de votre dossier (arrivée conseillée 20 minutes avant).",
    procedure_clinique:
      "PF-03 : les pièces de première consultation sont remises à l'accueil.",
    conditions: [
      {
        fait_code: "documents_a_apporter",
        operateur: "=",
        valeur: "pieces_premiere_consultation",
      },
    ],
  },
];

export const SCENARIOS = {
  A: {
    titre: "Simulation : exactement deux faits initiaux",
    description:
      "Le système ne reçoit que deux faits. Il déduit via R2 puis R3 (chaînage). La confirmation absente n'est pas inventée.",
    faits: { nature_rdv: "premiere", documents_fournis: "non" } as Record<
      string,
      string
    >,
  },
  B: {
    titre: "Cas de test : deux règles applicables en même temps",
    description:
      "R1 et R2 sont applicables au cycle 1. Le moteur traite R1 en premier (priorité), puis R2, puis R3.",
    faits: {
      type_rdv: "consultation",
      nature_rdv: "premiere",
      documents_fournis: "non",
      confirmation_recue: "non",
    } as Record<string, string>,
  },
  C: {
    titre: "Information absente",
    description: "Un seul fait : aucune règle n'est forcée, rien n'est inventé.",
    faits: { type_rdv: "consultation" } as Record<string, string>,
  },
  D: {
    titre: "Dossier sans blocage",
    description: "Suivi confirmé avec documents : aucune démarche.",
    faits: {
      type_rdv: "consultation",
      nature_rdv: "suivi",
      documents_fournis: "oui",
      confirmation_recue: "oui",
    } as Record<string, string>,
  },
} as const;

export function faitsIndexes() {
  const out: Record<string, { libelle: string; valeurs: Record<string, string> }> =
    {};
  for (const f of FAITS) {
    out[f.code] = { libelle: f.libelle, valeurs: f.valeurs };
  }
  return out;
}
