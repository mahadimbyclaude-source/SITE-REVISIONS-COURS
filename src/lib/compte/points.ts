// Points côté navigateur : total du compte (affiché dans le bandeau), envoi d'une case « Fait » au
// serveur et petit message « +20 points ». Le navigateur n'envoie jamais de points : seulement
// l'identifiant de l'exercice ; le serveur calcule (functions/api/points/).

import { appeler } from './api';
import { CLE_POINTS } from './modifications';

export function lireTotal(): number | null {
  try {
    const n = Number(localStorage.getItem(CLE_POINTS));
    return localStorage.getItem(CLE_POINTS) !== null && Number.isInteger(n) ? n : null;
  } catch {
    return null;
  }
}

/** Retient le total calculé par le serveur et prévient le bandeau (événement « points:total »). */
export function memoriserTotal(total: unknown) {
  if (typeof total !== 'number' || !Number.isInteger(total)) return;
  try {
    if (localStorage.getItem(CLE_POINTS) === String(total)) return;
    localStorage.setItem(CLE_POINTS, String(total));
  } catch {
    // Stockage indisponible : le total s'affichera à la page suivante.
  }
  window.dispatchEvent(new CustomEvent('points:total'));
}

export function formaterPoints(n: number) {
  return `${n.toLocaleString('fr-FR')} point${Math.abs(n) > 1 ? 's' : ''}`;
}

export interface ReponseCase {
  id: string;
  fait: boolean;
  points: number;
  total: number;
  nb: number;
  /** Faux si la case était déjà dans cet état dans le compte (requête rejouée). */
  change: boolean;
}

// Les cases cochées vite l'une après l'autre partent une par une, dans l'ordre.
let file: Promise<unknown> = Promise.resolve();

export function envoyerCase(id: string, fait: boolean) {
  const envoi = file.then(() => appeler<ReponseCase>('/api/points/exercice', 'POST', { id, fait }));
  file = envoi.catch(() => {});
  return envoi;
}

// ---------------------------------------------------------------- message flottant

let zone: HTMLElement | null = null;
let minuteur: number | undefined;

/**
 * Message discret en bas de l'écran, lu par les lecteurs d'écran (role="status").
 * type « gain » (vert), « info » ou « erreur » ; lien facultatif (ex. « Se connecter »).
 */
export function annoncer(
  texte: string,
  { type = 'info', lien, duree = 4000 }: { type?: 'gain' | 'info' | 'erreur'; lien?: { href: string; texte: string }; duree?: number } = {},
) {
  if (!zone) {
    zone = document.createElement('div');
    zone.className = 'points-annonce';
    zone.setAttribute('role', 'status');
    zone.hidden = true;
    document.body.append(zone);
  }
  const z = zone;
  window.clearTimeout(minuteur);
  z.dataset.type = type;
  z.replaceChildren();
  const p = document.createElement('p');
  p.textContent = texte;
  if (lien) {
    const a = document.createElement('a');
    a.href = lien.href;
    a.textContent = lien.texte;
    p.append(' ', a);
  }
  z.hidden = false;
  // Contenu posé après l'affichage, pour que les lecteurs d'écran l'annoncent.
  requestAnimationFrame(() => z.append(p));
  minuteur = window.setTimeout(() => {
    // Pas de disparition pendant que le clavier est sur le lien.
    if (z.contains(document.activeElement)) return;
    z.hidden = true;
  }, duree);
}
