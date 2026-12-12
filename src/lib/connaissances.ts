import type { FaitDef, Regle } from "./types";

/** Signaux d'intake du moteur VisitClear */
export const FAITS: FaitDef[] = [
  {
    code: "type_rdv",
    libelle: "Modalité de visite",
    question: "Comment se déroulera votre visite ?",
    valeurs: {
      consultation: "Consultation sur site",
      teleconsultation: "Visite vidéo",
      examen: "Examen / imagerie",
    },
    ordre: 1,
  },
  {
    code: "nature_rdv",
    libelle: "Statut du patient",
    question: "S'agit-il d'une première visite ou d'un suivi ?",
    valeurs: {
      premiere: "Nouveau patient",
      suivi: "Patient déjà suivi",
    },
    ordre: 2,
  },
  {
    code: "documents_fournis",
    libelle: "Dossier d'inscription en fichier",
    question: "Avez-vous déjà déposé vos documents d'inscription ?",
    valeurs: { oui: "Oui — déjà en fichier", non: "Non — encore à fournir" },
    ordre: 3,
  },
  {
    code: "confirmation_recue",
    libelle: "Confirmation du rendez-vous",
    question: "Avez-vous reçu une confirmation de rendez-vous d'ApexCare ?",
    valeurs: { oui: "Oui, confirmé", non: "Pas encore de confirmation" },
    ordre: 4,
  },
];

/** Politiques SI… ALORS (chaînage avant) */
export const REGLES: Regle[] = [
  {
    id: 1,
    code: "R1",
    nom: "Rendez-vous non confirmé",
    priorite: 1,
    gravite: "bloquant",
    conclusion_fait: "demarche_confirmation",
    conclusion_libelle: "Action de confirmation",
    conclusion_valeur: "requise",
    message:
      "Appelez le service de planification pour confirmer ce rendez-vous avant de vous déplacer. Les créneaux non confirmés sont libérés automatiquement.",
    procedure_clinique:
      "AC-OPS-CONF-01 — L'accueil ne peut pas enregistrer un rendez-vous non confirmé.",
    conditions: [
      { fait_code: "confirmation_recue", operateur: "=", valeur: "non" },
    ],
  },
  {
    id: 2,
    code: "R2",
    nom: "Dossier d'inscription nouveau patient incomplet",
    priorite: 2,
    gravite: "bloquant",
    conclusion_fait: "documents_a_apporter",
    conclusion_libelle: "Documents à apporter",
    conclusion_valeur: "pieces_premiere_consultation",
    message:
      "Apportez une pièce d'identité avec photo, votre carte d'assurance et le dossier d'inscription nouveau patient complété.",
    procedure_clinique:
      "AC-REG-NP-02 — Tout nouveau patient doit disposer d'un dossier d'inscription complet avant l'accueil clinique.",
    conditions: [
      { fait_code: "nature_rdv", operateur: "=", valeur: "premiere" },
      { fait_code: "documents_fournis", operateur: "=", valeur: "non" },
    ],
  },
  {
    id: 3,
    code: "R3",
    nom: "Passage à l'accueil pour ouverture du dossier",
    priorite: 3,
    gravite: "conseil",
    conclusion_fait: "accueil_ouverture_dossier",
    conclusion_libelle: "Passage à l'accueil",
    conclusion_valeur: "a_prevoir",
    message:
      "Prévoyez un passage à l'accueil pour ouvrir votre dossier. Arrivez 20 minutes en avance avec vos documents prêts.",
    procedure_clinique:
      "AC-FRD-CHK-03 — Les dossiers nouveaux patients sont numérisés au Welcome Desk A avant la mise en salle.",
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
    titre: "Intake partiel — deux faits seulement",
    description:
      "Le moteur reçoit nouveau patient + documents manquants. Il déduit la liste de documents puis le passage à l'accueil. La confirmation n'est pas inventée.",
    faits: { nature_rdv: "premiere", documents_fournis: "non" } as Record<
      string,
      string
    >,
  },
  B: {
    titre: "Conflit de politiques — deux règles en même temps",
    description:
      "Confirmation manquante et documents nouveau patient manquants. R1 gagne sur la priorité, puis R2, puis R3 par chaînage.",
    faits: {
      type_rdv: "consultation",
      nature_rdv: "premiere",
      documents_fournis: "non",
      confirmation_recue: "non",
    } as Record<string, string>,
  },
  C: {
    titre: "Signal inconnu — intake incomplet",
    description:
      "Seule la modalité de visite est connue. Aucune politique n'est forcée ; les réponses manquantes restent inconnues.",
    faits: { type_rdv: "consultation" } as Record<string, string>,
  },
  D: {
    titre: "Parcours libre — patient déjà suivi",
    description:
      "Suivi confirmé avec documents en fichier. Aucune action de clearance requise.",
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
