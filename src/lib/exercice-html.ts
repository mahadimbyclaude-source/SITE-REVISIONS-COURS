// Balisage de la carte d'exercice : énoncé, indices progressifs, correction repliable.
// Une seule source pour les exercices du site (rendus au build par Exercice.astro)
// et pour les exercices perso (rendus dans le navigateur).
import { DIFFICULTES, formaterDuree, type Difficulte } from './catalogue';
import { htmlIcone, type NomIcone } from './icones';
import { echapperHtml, slugifier } from './texte';

export function htmlBadge(difficulte: Difficulte) {
  const niveau = DIFFICULTES.indexOf(difficulte) + 1;
  const jauge = DIFFICULTES.map((_, i) => (i < niveau ? '<i class="plein"></i>' : '<i></i>')).join('');
  return (
    `<span class="badge badge--${slugifier(difficulte)}"><span class="badge-jauge" aria-hidden="true">${jauge}</span>` +
    `<span><span class="sr-only">Difficulté : </span>${echapperHtml(difficulte)}</span></span>`
  );
}

/** Lien vers le formulaire de retours (même balisage que LienRetour.astro). */
export function htmlLienRetour(o: { href: string; ancre?: string; icone: NomIcone; texte: string }) {
  return (
    `<a href="${echapperHtml(o.href)}" target="_blank" rel="noopener noreferrer" data-retour` +
    `${o.ancre ? ` data-ancre="${echapperHtml(o.ancre)}"` : ''}>${htmlIcone(o.icone)}` +
    `<span>${echapperHtml(o.texte)}</span><span class="sr-only"> (s’ouvre dans un nouvel onglet)</span></a>`
  );
}

export interface CarteExercice {
  ancre: string;
  /** « Exercice 3 », « Mon exercice 1 »… */
  libelle: string;
  /** HTML déjà rendu (Markdown + KaTeX). */
  titreHtml: string;
  difficulte: Difficulte;
  dureeEstimee?: number | null;
  mobilises?: { titre: string; url?: string }[];
  /** Intitulé de la liste des chapitres (par défaut « Chapitres mobilisés »). */
  libelleChapitres?: string;
  enonceHtml: string;
  indices: { html: string; etiquette?: string }[];
  correctionHtml: string;
  /** Badge « Perso » pour les exercices créés dans le navigateur. */
  perso?: boolean;
  /** Lien « Une erreur dans cet exercice ? » (exercices du site). */
  lienRetourHtml?: string;
  /**
   * Identifiant de l'exercice pour la case « Fait » (exercices du site) : le même sur toutes
   * les pages où l'exercice apparaît. Voir src/lib/exercices-faits.ts.
   */
  suivi?: string;
  /** Points que rapporte l'exercice une fois fait (exercices du site, voir src/lib/points.js). */
  points?: number | null;
}

export function htmlExercice(c: CarteExercice) {
  const a = echapperHtml(c.ancre);
  const n = c.indices.length;
  const meta = [
    htmlBadge(c.difficulte),
    c.perso ? '<span class="badge badge--perso">Perso</span>' : '',
    c.dureeEstimee
      ? `<span>${htmlIcone('horloge')}Durée estimée : <strong>${formaterDuree(c.dureeEstimee)}</strong></span>`
      : '',
    c.mobilises?.length
      ? `<span class="exo-mobilises">${htmlIcone('liens')}${echapperHtml(c.libelleChapitres ?? 'Chapitres mobilisés')} : ${c.mobilises
          .map((m) =>
            m.url
              ? `<a href="${echapperHtml(m.url)}"><strong>${echapperHtml(m.titre)}</strong></a>`
              : `<strong>${echapperHtml(m.titre)}</strong>`,
          )
          .join(' + ')}</span>`
      : '',
    c.points
      ? `<span class="badge-points" data-pagefind-ignore="all" title="Rapporte ${c.points} points une fois coché « Fait », avec un compte">` +
        `<span aria-hidden="true">+${c.points} pts</span><span class="sr-only">Rapporte ${c.points} points</span></span>`
      : '',
    // Case « Fait », cachée tant que le script ne l'a pas activée (jamais inutilisable).
    c.suivi
      ? `<label class="exo-fait" hidden data-pagefind-ignore="all">` +
        `<input type="checkbox" data-exo-fait="${echapperHtml(c.suivi)}"${c.points ? ` data-points="${c.points}"` : ''}>` +
        `<span>Fait<span class="sr-only"> : ${echapperHtml(c.libelle)}</span></span></label>`
      : '',
  ].join('');

  const indices = c.indices
    .map(
      (ind, i) =>
        `<li class="indice" hidden><p class="indice-label">Indice ${i + 1}${ind.etiquette ? ` · ${echapperHtml(ind.etiquette)}` : ''}</p>` +
        `<div class="indice-contenu prose">${ind.html}</div></li>`,
    )
    .join('');

  return (
    `<article class="exo"${c.perso ? ' data-exercice-perso' : ''} id="${a}" aria-labelledby="${a}-titre"` +
    ` data-difficulte="${DIFFICULTES.indexOf(c.difficulte) + 1}">` +
    `<header class="exo-entete"><h3 class="exo-titre" id="${a}-titre">` +
    `<span class="exo-numero">${echapperHtml(c.libelle)}<span class="sr-only"> — </span></span>${c.titreHtml}</h3>` +
    `<div class="exo-meta">${meta}</div></header>` +
    `<div class="exo-corps">` +
    `<div class="exo-enonce prose">${c.enonceHtml}</div>` +
    `<div class="indices" data-indices data-pagefind-ignore="all">` +
    `<ol class="indices-liste" aria-live="polite">${indices}</ol>` +
    `<button type="button" class="btn-indice" data-total="${n}">${htmlIcone('ampoule')}` +
    `<span class="btn-indice-texte">Indice</span><span class="btn-indice-compteur">0 sur ${n}</span></button></div>` +
    `<details class="correction" data-pagefind-ignore="all"><summary>${htmlIcone('chevron')}` +
    `<span class="voir">Voir la correction</span><span class="masquer">Masquer la correction</span></summary>` +
    `<div class="correction-contenu prose">${c.correctionHtml}</div></details>` +
    (c.lienRetourHtml ? `<p class="exo-retour" data-pagefind-ignore="all">${c.lienRetourHtml}</p>` : '') +
    `</div></article>`
  );
}
