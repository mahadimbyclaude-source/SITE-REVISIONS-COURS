// Lecteur d'animation : lecture, pause, étapes, barre de temps, voix, plein écran.
// Balisage : src/components/animations/LecteurAnimation.astro. Le dessin est confié à la scène,
// qui reçoit l'étape et son avancement : on peut donc se placer à n'importe quel instant.
import { SCENES } from './scenes';
import { Narrateur } from './voix';

const CLE_VOIX = 'animations-voix';
/** Attente de la voix avant de continuer sans elle, en secondes. */
const PATIENCE = 6;

const calme = matchMedia('(prefers-reduced-motion: reduce)');

const minutes = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

export async function monterLecteur(racine: HTMLElement) {
  const charger = SCENES[racine.dataset.animation ?? ''];
  if (!charger) return;
  const { creerScene } = await charger();
  const scene = creerScene(racine);

  const un = <T extends HTMLElement>(nom: string) => racine.querySelector<T>(`[data-anim-${nom}]`)!;
  const textes = [...racine.querySelectorAll<HTMLElement>('[data-anim-texte]')];
  const boutonsEtapes = [...racine.querySelectorAll<HTMLButtonElement>('[data-anim-etape]')];
  const [lancer, lecture, precedente, suivante] = ['lancer', 'lecture', 'precedente', 'suivante'].map((n) =>
    un<HTMLButtonElement>(n),
  );
  const barre = un<HTMLInputElement>('temps');
  const compteur = un('compteur');
  const boutonVoix = un<HTMLButtonElement>('voix');
  const pleinEcran = un<HTMLButtonElement>('plein-ecran');

  const durees = textes.map((t) => Number(t.dataset.duree));
  const debuts = durees.map((_, i) => durees.slice(0, i).reduce((a, b) => a + b, 0));
  const total = durees.reduce((a, b) => a + b, 0);
  const derniere = textes.length - 1;

  let temps = 0;
  let etape = -1;
  let enLecture = false;
  let image = 0;
  let instant = 0;
  let voixActive = true;
  let attente = 0;
  const narrateur = new Narrateur(racine.dataset.voix ?? '');

  const etapeA = (t: number) => {
    let i = derniere;
    while (i > 0 && debuts[i] > t) i--;
    return i;
  };
  /** Avancement de l'étape, compté en phrases (voir types.ts). */
  const reperes = textes.map((t) => (t.dataset.reperes ?? '').split(' ').map(Number));
  const avancement = () => {
    const r = reperes[etape];
    const t = temps - debuts[etape];
    if (!durees[etape]) return 1;
    let k = r.length - 2;
    while (k > 0 && r[k] > t) k--;
    return k + Math.min(1, (t - r[k]) / (r[k + 1] - r[k]));
  };

  function parler() {
    attente = 0;
    if (voixActive && enLecture) void narrateur.parler(() => temps);
  }

  /** Fait avancer le temps de dt secondes, au rythme de la voix si elle parle. */
  function avancer(dt: number) {
    const voix = voixActive ? narrateur.instant : null;
    // La voix se charge : l'image l'attend, mais pas indéfiniment.
    const attendre = voixActive && voix === null && !narrateur.enPanne && attente < PATIENCE;
    racine.toggleAttribute('data-attente', attendre && attente > 0.3);
    if (attendre) {
      attente += dt;
      return;
    }
    if (voix === null) {
      temps += dt;
      return;
    }
    attente = 0;
    const ecart = voix - (temps + dt);
    temps = Math.abs(ecart) > 0.2 ? voix : temps + dt + ecart * 0.1;
  }

  function afficher() {
    const nouvelle = etapeA(temps);
    const change = nouvelle !== etape;
    if (change) {
      etape = nouvelle;
      textes.forEach((t, i) => t.classList.toggle('anim-texte--actif', i === etape));
      boutonsEtapes.forEach((b, i) =>
        i === etape ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current'),
      );
      racine.dataset.etape = String(etape);
      precedente.disabled = etape === 0;
      suivante.disabled = etape === derniere;
    }
    scene.dessiner(etape, avancement());
    barre.value = String(temps);
    barre.style.setProperty('--avance', `${(temps / total) * 100}%`);
    barre.setAttribute('aria-valuetext', `${minutes(temps)} sur ${minutes(Math.round(total))}`);
    compteur.textContent = `${minutes(temps)} / ${minutes(Math.round(total))}`;
    return change;
  }

  function boucle(maintenant: number) {
    if (!enLecture) return;
    // Onglet ralenti : on n'avance jamais de plus d'un quart de seconde d'un coup.
    const dt = Math.min(0.25, (maintenant - instant) / 1000);
    instant = maintenant;
    avancer(dt);
    if (temps >= total - 0.05) temps = total;
    if (afficher() && etape === derniere) return arreter();
    image = requestAnimationFrame(boucle);
  }

  function demarrer() {
    if (enLecture) return;
    lancer.hidden = true;
    if (temps >= total) temps = 0;
    enLecture = true;
    racine.dataset.lecture = '';
    lecture.setAttribute('aria-label', 'Mettre en pause');
    afficher();
    parler();
    instant = performance.now();
    image = requestAnimationFrame(boucle);
  }

  function arreter() {
    enLecture = false;
    cancelAnimationFrame(image);
    narrateur.arreter();
    delete racine.dataset.lecture;
    delete racine.dataset.attente;
    lecture.setAttribute('aria-label', temps >= total ? 'Revoir depuis le début' : 'Lire');
  }

  /** Va à un instant, sans changer l'état lecture ou pause. */
  function aller(t: number) {
    lancer.hidden = true;
    narrateur.arreter();
    temps = Math.min(total, Math.max(0, t));
    afficher();
    if (etape === derniere) arreter();
    else {
      if (!enLecture) lecture.setAttribute('aria-label', 'Lire');
      parler();
    }
  }

  const allerEtape = (i: number) => aller(debuts[Math.min(derniere, Math.max(0, i))]);

  lancer.addEventListener('click', () => {
    temps = 0;
    demarrer();
    lecture.focus({ preventScroll: true });
  });
  lecture.addEventListener('click', () => (enLecture ? arreter() : demarrer()));
  precedente.addEventListener('click', () => allerEtape(etape - 1));
  suivante.addEventListener('click', () => allerEtape(etape + 1));
  barre.addEventListener('input', () => aller(Number(barre.value)));
  boutonsEtapes.forEach((b, i) =>
    b.addEventListener('click', () => {
      allerEtape(i);
      if (i !== derniere) demarrer();
      racine.scrollIntoView({ block: 'start', behavior: calme.matches ? 'auto' : 'smooth' });
    }),
  );
  // Flèches gauche et droite : étape précédente ou suivante (sauf sur une barre, qui a les siennes).
  racine.addEventListener('keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'ArrowRight') allerEtape(etape + 1);
    else if (e.key === 'ArrowLeft') allerEtape(etape - 1);
    else return;
    e.preventDefault();
  });
  document.addEventListener('visibilitychange', () => document.hidden && enLecture && arreter());
  window.addEventListener('pagehide', () => narrateur.arreter());

  // Voix : en marche au départ, comme dans une vidéo. Le choix est mémorisé.
  const reglerVoix = (active: boolean) => {
    voixActive = active;
    boutonVoix.setAttribute('aria-pressed', String(active));
  };
  try {
    reglerVoix(localStorage.getItem(CLE_VOIX) !== 'non');
  } catch {
    // Stockage indisponible : la voix reste en marche.
  }
  boutonVoix.addEventListener('click', () => {
    reglerVoix(!voixActive);
    try {
      localStorage.setItem(CLE_VOIX, voixActive ? 'oui' : 'non');
    } catch {
      // Choix valable pour cette page seulement.
    }
    if (voixActive) parler();
    else narrateur.arreter();
  });
  // Chargée dès que l'élève s'approche du lecteur : elle est souvent prête au moment du clic.
  for (const signe of ['pointerover', 'focusin'] as const) {
    racine.addEventListener(signe, () => voixActive && void narrateur.charger(), { once: true });
  }

  if (document.fullscreenEnabled) {
    pleinEcran.hidden = false;
    pleinEcran.addEventListener('click', () =>
      document.fullscreenElement ? document.exitFullscreen() : racine.requestFullscreen(),
    );
    document.addEventListener('fullscreenchange', () =>
      pleinEcran.setAttribute('aria-pressed', String(document.fullscreenElement === racine)),
    );
  }

  // Avant la première lecture : la figure complète sert d'image de départ.
  afficher();
  scene.dessiner(derniere, 1);
  lancer.disabled = false;
  racine.dataset.pret = '';
}
