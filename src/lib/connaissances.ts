import type { FaitDef, Regle } from "./types";

/** Intake facts used by VisitClear clearance engine */
export const FAITS: FaitDef[] = [
  {
    code: "type_rdv",
    libelle: "Visit modality",
    question: "How will this visit take place?",
    valeurs: {
      consultation: "In-clinic visit",
      teleconsultation: "Video visit",
      examen: "Diagnostic / imaging visit",
    },
    ordre: 1,
  },
  {
    code: "nature_rdv",
    libelle: "Patient status",
    question: "Is this a new patient visit or an established follow-up?",
    valeurs: {
      premiere: "New patient",
      suivi: "Established patient",
    },
    ordre: 2,
  },
  {
    code: "documents_fournis",
    libelle: "Registration packet on file",
    question: "Have you already uploaded your registration documents?",
    valeurs: { oui: "Yes — on file", non: "No — still needed" },
    ordre: 3,
  },
  {
    code: "confirmation_recue",
    libelle: "Appointment confirmation",
    question: "Did you receive an appointment confirmation from ApexCare?",
    valeurs: { oui: "Yes, confirmed", non: "No confirmation yet" },
    ordre: 4,
  },
];

/** Forward-chaining clearance policies */
export const REGLES: Regle[] = [
  {
    id: 1,
    code: "R1",
    nom: "Unconfirmed appointment hold",
    priorite: 1,
    gravite: "bloquant",
    conclusion_fait: "demarche_confirmation",
    conclusion_libelle: "Confirmation action",
    conclusion_valeur: "requise",
    message:
      "Call scheduling to confirm this appointment before traveling to campus. Unconfirmed slots are released automatically.",
    procedure_clinique:
      "AC-OPS-CONF-01 — Front desk cannot check in an unconfirmed appointment.",
    conditions: [
      { fait_code: "confirmation_recue", operateur: "=", valeur: "non" },
    ],
  },
  {
    id: 2,
    code: "R2",
    nom: "New-patient registration gap",
    priorite: 2,
    gravite: "bloquant",
    conclusion_fait: "documents_a_apporter",
    conclusion_libelle: "Documents checklist",
    conclusion_valeur: "pieces_premiere_consultation",
    message:
      "Bring a government photo ID, your insurance card, and the completed new-patient registration packet.",
    procedure_clinique:
      "AC-REG-NP-02 — New patients require a complete registration packet before clinical intake.",
    conditions: [
      { fait_code: "nature_rdv", operateur: "=", valeur: "premiere" },
      { fait_code: "documents_fournis", operateur: "=", valeur: "non" },
    ],
  },
  {
    id: 3,
    code: "R3",
    nom: "Front-desk packet intake",
    priorite: 3,
    gravite: "conseil",
    conclusion_fait: "accueil_ouverture_dossier",
    conclusion_libelle: "Front-desk stop",
    conclusion_valeur: "a_prevoir",
    message:
      "Plan a front-desk stop to open your chart. Arrive 20 minutes early with your packet ready.",
    procedure_clinique:
      "AC-FRD-CHK-03 — New-patient packets are scanned at Welcome Desk A before rooming.",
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
    titre: "Sparse intake — two facts only",
    description:
      "Engine receives new-patient + missing documents. Derives document checklist then front-desk stop. Confirmation is not assumed.",
    faits: { nature_rdv: "premiere", documents_fournis: "non" } as Record<
      string,
      string
    >,
  },
  B: {
    titre: "Policy collision — two rules fire together",
    description:
      "Confirmation missing and new-patient docs missing. R1 wins on priority, then R2, then R3 via chaining.",
    faits: {
      type_rdv: "consultation",
      nature_rdv: "premiere",
      documents_fournis: "non",
      confirmation_recue: "non",
    } as Record<string, string>,
  },
  C: {
    titre: "Unknown signal — incomplete intake",
    description:
      "Only visit modality is known. No policy is forced; missing answers stay unknown.",
    faits: { type_rdv: "consultation" } as Record<string, string>,
  },
  D: {
    titre: "Clear path — established patient",
    description:
      "Confirmed follow-up with documents on file. No clearance actions required.",
    faits: {
      type_rdv: "consultation",
      nature_rdv: "suivi",
      documents_fournis: "oui",
      confirmation_recue: "oui",
    } as Record<string, string>,
  },
} as const;

export function faitsIndexes() {
  const out: Record<
    string,
    { libelle: string; valeurs: Record<string, string> }
  > = {};
  for (const f of FAITS) {
    out[f.code] = { libelle: f.libelle, valeurs: f.valeurs };
  }
  return out;
}
