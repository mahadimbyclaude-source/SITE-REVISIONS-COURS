// Accès au localStorage : tout est protégé par try/catch (navigation privée, stockage
// bloqué ou plein) ; en cas d'échec, les fonctions renvoient une valeur neutre.
import { normaliserChapitres } from './chapitres';
import type { DonneesExercice, ExercicePerso } from './types';

export const CLE_EXERCICES = 'mes-exercices-v1';
export const CLE_BROUILLON = 'mes-exercices-brouillon-v1';

export function stockageDisponible(): boolean {
  try {
    const cle = '__mes-exercices-test__';
    localStorage.setItem(cle, '1');
    localStorage.removeItem(cle);
    return true;
  } catch {
    return false;
  }
}

export function lireExercices(): ExercicePerso[] {
  try {
    const brut = localStorage.getItem(CLE_EXERCICES);
    if (!brut) return [];
    const donnees = JSON.parse(brut);
    const liste = Array.isArray(donnees) ? donnees : donnees?.exercices;
    if (!Array.isArray(liste)) return [];
    return liste
      .filter((e) => e && typeof e.id === 'string')
      .map((e: ExercicePerso) => ({
        ...e,
        chapitres_mobilises: normaliserChapitres(
          e.chapitre ?? '',
          Array.isArray(e.chapitres_mobilises) ? e.chapitres_mobilises : [],
        ),
      }));
  } catch {
    return [];
  }
}

export function ecrireExercices(exercices: ExercicePerso[]): boolean {
  try {
    localStorage.setItem(CLE_EXERCICES, JSON.stringify({ version: 2, exercices }));
    return true;
  } catch {
    return false;
  }
}

export function trouverExercice(id: string) {
  return lireExercices().find((e) => e.id === id);
}

export function enregistrerExercice(exo: ExercicePerso): boolean {
  const liste = lireExercices();
  const i = liste.findIndex((e) => e.id === exo.id);
  if (i >= 0) liste[i] = exo;
  else liste.push(exo);
  return ecrireExercices(liste);
}

export function supprimerExercice(id: string): boolean {
  return ecrireExercices(lireExercices().filter((e) => e.id !== id));
}

export function nouvelId(): string {
  try {
    return crypto.randomUUID();
  } catch {
    return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

// Brouillon de l'éditeur : un seul, lié à l'exercice en cours (id null = nouvel exercice).
export interface Brouillon {
  id: string | null;
  donnees: DonneesExercice;
  sauvegarde_le: string;
}

export function lireBrouillon(): Brouillon | null {
  try {
    const brut = localStorage.getItem(CLE_BROUILLON);
    return brut ? (JSON.parse(brut) as Brouillon) : null;
  } catch {
    return null;
  }
}

export function ecrireBrouillon(b: Brouillon): boolean {
  try {
    localStorage.setItem(CLE_BROUILLON, JSON.stringify(b));
    return true;
  } catch {
    return false;
  }
}

export function effacerBrouillon() {
  try {
    localStorage.removeItem(CLE_BROUILLON);
  } catch {
    /* stockage indisponible : rien à effacer */
  }
}
