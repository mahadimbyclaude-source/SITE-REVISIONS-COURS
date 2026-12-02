// Bulles du glossaire, côté navigateur : <Terme id="…"> (src/components/Terme.astro) et la
// bulle de la sélection de texte (src/lib/glossaire-selection.ts).
//
// Ouverture : survol à la souris, focus au clavier, toucher ou clic. Après un clic ou un
// toucher, la bulle reste ouverte (« épinglée ») jusqu'au clic suivant.
// Fermeture : Échap, clic ou toucher ailleurs, fin du survol, focus qui sort du mot.
// Une seule bulle ouverte à la fois ; elle est placée en position fixe, sous le mot ou
// au-dessus s'il n'y a pas la place, et ne sort jamais de l'écran (marge de 8 px).

const MARGE = 8;
const ECART = 6;
const DELAI_FERMETURE = 150;

export interface OptionsBulle {
  bulle: HTMLElement;
  /** Rectangle à côté duquel placer la bulle (mot, sélection) ; null si introuvable. */
  ancre: () => DOMRect | null;
  /** Élément dont la sortie (souris ou focus) ferme la bulle non épinglée. */
  racine?: HTMLElement;
  /** Bouton qui a ouvert la bulle : il reprend le focus après Échap. */
  declencheur?: HTMLElement;
  epinglee: boolean;
  /** Appelé à la fermeture. */
  apresFermeture?: () => void;
}

let ouverte: OptionsBulle | null = null;
let minuteur: number | undefined;
let focusProgramme = false;

/** Place la bulle à côté du rectangle, sans jamais sortir de la fenêtre. */
export function placerBulle(bulle: HTMLElement, rect: DOMRect) {
  const largeurVue = document.documentElement.clientWidth;
  const hauteurVue = window.innerHeight;
  bulle.style.maxWidth = `${Math.min(22 * 16, largeurVue - 2 * MARGE)}px`;
  bulle.style.maxHeight = `${hauteurVue - 2 * MARGE}px`;
  bulle.style.left = '0px';
  bulle.style.top = '0px';
  const { width, height } = bulle.getBoundingClientRect();

  const gauche = Math.max(MARGE, Math.min(rect.left + rect.width / 2 - width / 2, largeurVue - width - MARGE));
  const dessous = rect.bottom + ECART;
  const dessus = rect.top - ECART - height;
  let haut: number;
  if (dessous + height <= hauteurVue - MARGE) haut = dessous;
  else if (dessus >= MARGE) haut = dessus;
  else {
    // Pas la place entière d'un côté ni de l'autre : du côté le plus grand, en restant à l'écran.
    const prefere = hauteurVue - rect.bottom > rect.top ? dessous : dessus;
    haut = Math.max(MARGE, Math.min(prefere, hauteurVue - MARGE - height));
  }
  bulle.style.left = `${Math.round(gauche)}px`;
  bulle.style.top = `${Math.round(haut)}px`;
  bulle.dataset.cote = haut < rect.top ? 'dessus' : 'dessous';
}

function replacer() {
  if (!ouverte) return;
  const rect = ouverte.ancre();
  if (!rect || (rect.width === 0 && rect.height === 0)) {
    fermerBulle();
    return;
  }
  placerBulle(ouverte.bulle, rect);
}

export function bulleOuverte(): OptionsBulle | null {
  return ouverte;
}

export function ouvrirBulle(options: OptionsBulle) {
  window.clearTimeout(minuteur);
  installerEcouteurs();
  if (ouverte && ouverte.bulle === options.bulle) {
    ouverte.epinglee ||= options.epinglee;
    replacer();
    return;
  }
  if (ouverte) fermerBulle();
  ouverte = { ...options };
  options.bulle.dataset.ouverte = '';
  replacer();
}

export function fermerBulle({ rendreFocus = false } = {}) {
  window.clearTimeout(minuteur);
  if (!ouverte) return;
  const { bulle, declencheur, apresFermeture } = ouverte;
  const focusDedans = bulle.contains(document.activeElement);
  ouverte = null;
  delete bulle.dataset.ouverte;
  delete bulle.dataset.cote;
  if ((rendreFocus || focusDedans) && declencheur?.isConnected && !declencheur.hidden) {
    focusProgramme = true;
    declencheur.focus();
    focusProgramme = false;
  }
  apresFermeture?.();
}

/** Ferme la bulle après un court délai (le temps de passer du mot à la bulle). */
function fermerPlusTard(bulle: HTMLElement) {
  window.clearTimeout(minuteur);
  minuteur = window.setTimeout(() => {
    if (!ouverte || ouverte.bulle !== bulle || ouverte.epinglee) return;
    // Mot atteint au clavier : la bulle reste tant qu'il a le focus.
    if (ouverte.declencheur?.matches(':focus-visible')) return;
    fermerBulle();
  }, DELAI_FERMETURE);
}

let ecouteursInstalles = false;
function installerEcouteurs() {
  if (ecouteursInstalles) return;
  ecouteursInstalles = true;
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && ouverte) {
      e.preventDefault();
      fermerBulle({ rendreFocus: ouverte.bulle.contains(document.activeElement) });
    }
  });
  // Clic ou toucher ailleurs (la bulle, le mot et le bouton qui l'a ouverte ne comptent pas).
  document.addEventListener(
    'pointerdown',
    (e) => {
      if (!ouverte) return;
      const cible = e.target as Node;
      if (ouverte.bulle.contains(cible) || ouverte.racine?.contains(cible) || ouverte.declencheur?.contains(cible)) return;
      fermerBulle();
    },
    true,
  );
  window.addEventListener('scroll', replacer, { capture: true, passive: true });
  window.addEventListener('resize', replacer, { passive: true });
  window.visualViewport?.addEventListener('resize', replacer, { passive: true });
}

/** Active les mots <Terme> de la page. */
export function activerTermes() {
  for (const terme of document.querySelectorAll<HTMLElement>('.terme[data-terme]')) {
    if (terme.dataset.actif !== undefined) continue;
    const bouton = terme.querySelector<HTMLButtonElement>('.terme-declencheur');
    const bulle = terme.querySelector<HTMLElement>('.terme-bulle');
    if (!bouton || !bulle) continue;
    terme.dataset.actif = '';

    const options = (epinglee: boolean): OptionsBulle => ({
      bulle,
      ancre: () => bouton.getBoundingClientRect(),
      racine: terme,
      declencheur: bouton,
      epinglee,
    });
    const estOuverte = () => ouverte?.bulle === bulle;

    terme.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse') ouvrirBulle(options(false));
    });
    terme.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && estOuverte()) fermerPlusTard(bulle);
    });
    bouton.addEventListener('focus', () => {
      if (!focusProgramme) ouvrirBulle(options(false));
    });
    terme.addEventListener('focusout', (e) => {
      if (estOuverte() && !terme.contains(e.relatedTarget as Node | null) && e.relatedTarget) fermerBulle();
    });
    bouton.addEventListener('click', () => {
      if (estOuverte() && ouverte!.epinglee) fermerBulle();
      else ouvrirBulle(options(true));
    });
  }
}
