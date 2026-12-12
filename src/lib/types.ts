export type Gravite = "bloquant" | "conseil";
export type OrigineFait = "initial" | "deduit";
export type Verdict =
  | "a_completer"
  | "verification_incomplete"
  | "aucun_blocage";

export type Condition = {
  fait_code: string;
  operateur: "=" | "!=";
  valeur: string;
};

export type Regle = {
  id: number;
  code: string;
  nom: string;
  priorite: number;
  gravite: Gravite;
  conclusion_fait: string;
  conclusion_libelle: string;
  conclusion_valeur: string;
  message: string;
  procedure_clinique: string;
  conditions: Condition[];
};

export type FaitDef = {
  code: string;
  libelle: string;
  question: string;
  valeurs: Record<string, string>;
  ordre: number;
};

export type Etape =
  | {
      cycle: number;
      type: "declenchement";
      ensemble_conflit: string[];
      regle: string;
      regle_nom: string;
      critere: string;
      conditions: {
        fait_code: string;
        texte: string;
        statut: string;
        observee: string | null;
        source: string;
      }[];
      fait_deduit: {
        code: string;
        libelle: string;
        valeur: string;
        nouveau: boolean;
      };
      message: string;
      explication: string;
    }
  | {
      cycle: number;
      type: "fin";
      ensemble_conflit: [];
      regle: null;
      critere: null;
      conditions: [];
      fait_deduit: null;
      explication: string;
    };

export type ResultatInference = {
  verdict: Verdict;
  faits: {
    code: string;
    libelle: string;
    valeur: string;
    valeur_libelle: string;
    origine: OrigineFait;
    regle: string | null;
    cycle: number;
  }[];
  etapes: Etape[];
  demarches: {
    regle: string;
    nom: string;
    gravite: Gravite;
    message: string;
  }[];
  non_declenchees: {
    regle: string;
    nom: string;
    gravite: Gravite;
    statut: "bloquee_information" | "non_applicable";
    raison: string;
  }[];
  nb_cycles: number;
  consultation?: { id: string };
};
