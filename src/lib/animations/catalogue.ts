// Liste des animations. Pour en ajouter une :
//   1. src/lib/animations/<slug>/etapes.ts : titre, chapitres et textes des étapes, à lister ici ;
//   2. src/lib/animations/<slug>/scene.ts : le dessin (creerScene), à lister dans scenes.ts. Outils communs :
//      outils.ts (mouvements), plateau.ts (caméra, effets), dessin.ts (vecteurs, formule), espace.ts (relief) ;
//   3. npm run voix -- <slug> : enregistre la voix (voix.mp3 et voix.json, à côté des étapes) ;
//   4. src/components/animations/<Nom>.astro : le lecteur, avec les réglages propres à la figure
//      (valeurs, curseur…), à lister dans src/pages/animations/[slug].astro.
import { cercleTrigonometrique } from './cercle-trigonometrique/etapes';
import { droitesPlansEspace } from './droites-plans-espace/etapes';
import { produitScalaire } from './produit-scalaire/etapes';
import type { Animation } from './types';

export const ANIMATIONS: Animation[] = [cercleTrigonometrique, produitScalaire, droitesPlansEspace];

export const urlAnimation = (a: Animation) => `/animations/${a.slug}/`;

export const animationsDuChapitre = (c: { classe: string; matiere: string; slug: string }) =>
  ANIMATIONS.filter((a) => a.chapitres.includes(`${c.classe}/${c.matiere}/${c.slug}`));

/** Durée totale, en secondes. */
export const dureeAnimation = (a: Animation) => a.enregistrement.etapes.reduce((total, e) => total + e.duree, 0);

/** Arrête la construction du site si la voix ne dit plus le texte des étapes. */
export function verifierVoix(a: Animation) {
  const dites = JSON.stringify(a.enregistrement.etapes.map((e) => e.phrases.map((p) => p.texte)));
  if (dites !== JSON.stringify(a.etapes.map((e) => e.voix))) {
    throw new Error(`Animation « ${a.slug} » : le texte de la voix a changé. Lancer : npm run voix -- ${a.slug}`);
  }
}

/** 150 → « 2 min 30 ». */
export function dureeEnClair(secondes: number) {
  const entieres = Math.round(secondes);
  const min = Math.floor(entieres / 60);
  const s = entieres % 60;
  return min === 0 ? `${s} s` : s === 0 ? `${min} min` : `${min} min ${String(s).padStart(2, '0')}`;
}
