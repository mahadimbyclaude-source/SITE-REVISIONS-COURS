// Dessins des animations, chargés seulement sur la page qui en a besoin.
import type { CreerScene } from './types';

export const SCENES: Record<string, () => Promise<{ creerScene: CreerScene }>> = {
  'cercle-trigonometrique': () => import('./cercle-trigonometrique/scene'),
  'droites-plans-espace': () => import('./droites-plans-espace/scene'),
  'produit-scalaire': () => import('./produit-scalaire/scene'),
};
