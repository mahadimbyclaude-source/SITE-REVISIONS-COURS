// Animations pas à pas (/animations/<slug>/) : une figure dessinée en direct, qui se lit comme une
// vidéo (lecture, pause, étapes, voix). Voir catalogue.ts pour en ajouter une.

export interface EtapeAnimation {
  titre: string;
  /** Texte affiché à côté de la figure : Markdown avec formules ($…$). À écrire avec String.raw. */
  texte: string;
  /** Ce que dit la voix, phrase par phrase. La scène cale ses mouvements sur ces phrases. */
  voix: string[];
  /** Notion hors du programme du lycée : signalée à côté du numéro de l'étape. */
  horsProgramme?: boolean;
  /** Dernière étape, sans durée : l'élève manipule lui-même la figure. */
  libre?: boolean;
}

/** Fichier voix.json, écrit par « npm run voix » : durées en secondes, instants comptés depuis le début de l'étape. */
export interface Enregistrement {
  etapes: { duree: number; phrases: { texte: string; debut: number; fin: number }[] }[];
}

export interface Animation {
  slug: string;
  titre: string;
  accroche: string;
  /** Description de la figure pour les lecteurs d'écran. */
  figure: string;
  /** Chapitres dont le cours propose l'animation : « classe/matière/chapitre ». Le premier sert de retour. */
  chapitres: string[];
  etapes: EtapeAnimation[];
  enregistrement: Enregistrement;
}

/**
 * Dessin d'une animation : tout l'état dépend de l'étape et de son avancement u, compté en phrases.
 * u = 2.5 : au milieu de la troisième phrase. À la fin de l'étape, u est le nombre de phrases.
 */
export interface Scene {
  dessiner(etape: number, u: number): void;
}

export type CreerScene = (racine: HTMLElement) => Scene;
