// Appels aux routes /api/compte/* (functions/api/compte/) et mémoire locale de la connexion.

import { CLE_A_ENVOYER, CLE_COMPTE, CLE_POINTS } from './modifications';

export interface Reponse<T> {
  /** Code HTTP ; 0 si les comptes ne répondent pas (hors ligne, site sans serveur, erreur réseau). */
  statut: number;
  donnees: T | null;
  erreur: string | null;
}

/** chemin : route de /api/compte/ (« donnees »), ou chemin complet (« /api/points/moi »). */
export async function appeler<T>(chemin: string, methode = 'GET', corps?: unknown): Promise<Reponse<T>> {
  try {
    const r = await fetch(chemin.startsWith('/') ? chemin : `/api/compte/${chemin}`, {
      method: methode,
      headers: corps === undefined ? undefined : { 'Content-Type': 'application/json' },
      body: corps === undefined ? undefined : JSON.stringify(corps),
      credentials: 'same-origin',
      cache: 'no-store',
    });
    // Pas de JSON (page 404 du site statique, erreur du serveur) : les comptes ne répondent pas.
    if (!(r.headers.get('Content-Type') ?? '').includes('application/json')) {
      return { statut: 0, donnees: null, erreur: null };
    }
    const donnees = await r.json();
    return r.ok
      ? { statut: r.status, donnees, erreur: null }
      : { statut: r.status, donnees: null, erreur: typeof donnees?.erreur === 'string' ? donnees.erreur : null };
  } catch {
    return { statut: 0, donnees: null, erreur: null };
  }
}

/** Pseudo du compte connecté dans ce navigateur, ou null. */
export function pseudoConnecte(): string | null {
  try {
    const compte = JSON.parse(localStorage.getItem(CLE_COMPTE) ?? 'null');
    return typeof compte?.pseudo === 'string' ? compte.pseudo : null;
  } catch {
    return null;
  }
}

function annoncerEtat() {
  window.dispatchEvent(new CustomEvent('compte:etat'));
}

export function memoriserConnexion(pseudo: string) {
  try {
    if (pseudoConnecte() === pseudo) return;
    localStorage.setItem(CLE_COMPTE, JSON.stringify({ pseudo }));
  } catch {
    return;
  }
  annoncerEtat();
}

export function oublierConnexion() {
  try {
    localStorage.removeItem(CLE_COMPTE);
    localStorage.removeItem(CLE_A_ENVOYER);
    localStorage.removeItem(CLE_POINTS);
  } catch {
    return;
  }
  annoncerEtat();
}
