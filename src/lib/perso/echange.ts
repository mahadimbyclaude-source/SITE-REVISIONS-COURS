// Sauvegarde et restauration des exercices perso (fichier .json).
import { normaliserChapitres } from './chapitres';
import { nouvelId } from './stockage';
import type { DonneesExercice, ExercicePerso } from './types';
import { validerExercice } from './validation';

export function telecharger(nom: string, contenu: string, type: string) {
  const url = URL.createObjectURL(new Blob([contenu], { type }));
  const lien = document.createElement('a');
  lien.href = url;
  lien.download = nom;
  document.body.append(lien);
  lien.click();
  lien.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}

export function sauvegardeJson(exercices: ExercicePerso[]) {
  const maintenant = new Date().toISOString();
  return {
    nom: `mes-exercices-${maintenant.slice(0, 10)}.json`,
    contenu: JSON.stringify({ format: 'mes-exercices', version: 2, exporte_le: maintenant, exercices }, null, 2),
  };
}

const CHAMPS: (keyof DonneesExercice)[] = [
  'chapitre',
  'titre',
  'type',
  'notion',
  'difficulte',
  'duree_estimee',
  'chapitres_mobilises',
  'enonce',
  'indices',
  'correction',
];

/** Remet un objet lu dans un fichier au bon format (types et valeurs par défaut). */
function normaliser(brut: Record<string, unknown>): ExercicePerso {
  const texte = (v: unknown) => (typeof v === 'string' ? v : '');
  const type = brut.type === 'controle' ? 'controle' : 'application';
  const maintenant = new Date().toISOString();
  const chapitre = texte(brut.chapitre);
  return {
    id: texte(brut.id),
    chapitre,
    titre: texte(brut.titre),
    type,
    notion: type === 'application' ? texte(brut.notion) : '',
    difficulte: texte(brut.difficulte) as ExercicePerso['difficulte'],
    duree_estimee: type === 'controle' && typeof brut.duree_estimee === 'number' ? brut.duree_estimee : null,
    chapitres_mobilises: normaliserChapitres(
      chapitre,
      Array.isArray(brut.chapitres_mobilises)
        ? brut.chapitres_mobilises.filter((s): s is string => typeof s === 'string')
        : [],
    ),
    enonce: texte(brut.enonce),
    indices: Array.isArray(brut.indices) ? brut.indices.filter((s): s is string => typeof s === 'string') : [],
    correction: texte(brut.correction),
    cree_le: texte(brut.cree_le) || maintenant,
    modifie_le: texte(brut.modifie_le) || maintenant,
  };
}

const memeContenu = (a: ExercicePerso, b: ExercicePerso) =>
  CHAMPS.every((k) => JSON.stringify(a[k]) === JSON.stringify(b[k]));

export interface AnalyseImport {
  nouveaux: ExercicePerso[];
  conflits: { local: ExercicePerso; importe: ExercicePerso }[];
  identiques: number;
  invalides: { titre: string; erreurs: string[] }[];
}

export function analyserImport(texte: string, existants: ExercicePerso[], chapitres: Set<string>): AnalyseImport {
  let donnees: unknown;
  try {
    donnees = JSON.parse(texte);
  } catch {
    throw new Error('Ce fichier n’est pas une sauvegarde valide : son contenu est illisible.');
  }
  const liste = Array.isArray(donnees) ? donnees : (donnees as { exercices?: unknown })?.exercices;
  if (!Array.isArray(liste)) throw new Error('Ce fichier ne contient aucun exercice.');

  const analyse: AnalyseImport = { nouveaux: [], conflits: [], identiques: 0, invalides: [] };
  for (const brut of liste) {
    if (!brut || typeof brut !== 'object') continue;
    const exo = normaliser(brut as Record<string, unknown>);
    const erreurs = validerExercice(exo, chapitres);
    if (!exo.id) erreurs.unshift('Identifiant manquant.');
    if (erreurs.length) {
      analyse.invalides.push({ titre: exo.titre || 'Sans titre', erreurs });
      continue;
    }
    const local = existants.find((e) => e.id === exo.id);
    if (!local) analyse.nouveaux.push(exo);
    else if (memeContenu(local, exo)) analyse.identiques++;
    else analyse.conflits.push({ local, importe: exo });
  }
  return analyse;
}

export type ChoixConflit = 'remplacer' | 'garder' | 'dupliquer';

export function appliquerImport(existants: ExercicePerso[], a: AnalyseImport, choix: ChoixConflit) {
  const exercices = [...existants, ...a.nouveaux];
  let remplaces = 0;
  let dupliques = 0;
  for (const { importe } of a.conflits) {
    if (choix === 'remplacer') {
      const i = exercices.findIndex((e) => e.id === importe.id);
      exercices[i] = importe;
      remplaces++;
    } else if (choix === 'dupliquer') {
      exercices.push({ ...importe, id: nouvelId(), titre: `${importe.titre} (copie importée)` });
      dupliques++;
    }
  }
  return {
    exercices,
    resume: {
      ajoutes: a.nouveaux.length,
      remplaces,
      dupliques,
      conserves: choix === 'garder' ? a.conflits.length : 0,
      identiques: a.identiques,
      invalides: a.invalides.length,
    },
  };
}
