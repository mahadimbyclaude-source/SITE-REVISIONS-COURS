// Synchronisation entre le navigateur (localStorage) et le compte de l'élève.
//
// Le site garde ses données dans le localStorage, avec ou sans compte. Quand ce navigateur est
// connecté (clé « compte ») :
// - à chaque page, on lit le compte : chaque clé synchronisée prend la valeur du compte, sauf si
//   elle a été modifiée ici sans être encore envoyée (elle est alors envoyée) ;
// - chaque modification (signalerModification) est envoyée 1,5 s plus tard, ou en quittant la page ;
// - à la connexion, la progression de ce navigateur et celle du compte sont réunies : exercices
//   faits des deux côtés, dernière page vue de ce navigateur (sinon celle du compte) ;
// - à la déconnexion, la progression reste dans le compte et quitte ce navigateur.
//
// Après une mise à jour reçue du compte, on émet un événement « storage » : les modules qui
// l'écoutent déjà (exercices-faits.ts, progression.ts) se mettent à jour sans recharger la page.

import { appeler, memoriserConnexion, oublierConnexion, pseudoConnecte } from './api';
import { CLES_SYNCHRONISEES, ecrireAEnvoyer, lireAEnvoyer } from './modifications';
import { memoriserTotal } from './points';

/** Connexion faite, mais la réunion avec le compte n'a pas encore pu se faire (réseau). */
const CLE_A_FUSIONNER = 'compte-a-fusionner';
const DELAI_ENVOI_MS = 1500;
const TAILLE_MAX_DEPART = 60_000;

interface Donnees {
  pseudo: string;
  cles: Record<string, string>;
  /** Total de points du compte, calculé par le serveur (null s'il ne répond pas pour les points). */
  points?: number | null;
}

function lire(cle: string): string | null {
  try {
    return localStorage.getItem(cle);
  } catch {
    return null;
  }
}

/** Écrit une clé (null : l'efface) et prévient la page si la valeur a changé. */
function ecrire(cle: string, valeur: string | null) {
  if (lire(cle) === valeur) return;
  try {
    if (valeur === null) localStorage.removeItem(cle);
    else localStorage.setItem(cle, valeur);
  } catch {
    return;
  }
  window.dispatchEvent(new StorageEvent('storage', { key: cle }));
}

function idsFaits(brut: string | null | undefined): string[] {
  try {
    const d = JSON.parse(brut ?? 'null');
    return Array.isArray(d?.ids) ? d.ids.filter((id: unknown) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

function aFusionner(oui?: boolean) {
  try {
    if (oui === undefined) return localStorage.getItem(CLE_A_FUSIONNER) === 'oui';
    if (oui) localStorage.setItem(CLE_A_FUSIONNER, 'oui');
    else localStorage.removeItem(CLE_A_FUSIONNER);
  } catch {
    // Stockage indisponible.
  }
  return false;
}

/** La session n'est plus valable (expirée, compte supprimé ailleurs) : ce navigateur l'oublie. */
function sessionPerdue() {
  aFusionner(false);
  oublierConnexion();
}

// ---------------------------------------------------------------- envoi

let envoiPrevu: ReturnType<typeof setTimeout> | undefined;
let dernierDepart = '';

/** Envoie au compte les clés modifiées ici ; vrai si tout est enregistré. */
async function envoyer(): Promise<boolean> {
  clearTimeout(envoiPrevu);
  const cles = lireAEnvoyer();
  if (cles.length === 0) return true;
  const valeurs = Object.fromEntries(cles.map((c) => [c, lire(c)]));
  const r = await appeler<{ points?: number }>('donnees', 'PUT', { cles: valeurs });
  if (r.statut === 401) sessionPerdue();
  if (r.statut !== 200) return false;
  memoriserTotal(r.donnees?.points);
  // Une clé modifiée pendant l'envoi reste à envoyer.
  ecrireAEnvoyer(lireAEnvoyer().filter((c) => !(c in valeurs) || lire(c) !== valeurs[c]));
  return true;
}

function planifierEnvoi() {
  clearTimeout(envoiPrevu);
  envoiPrevu = setTimeout(() => void envoyer(), DELAI_ENVOI_MS);
}

/** En quittant la page : envoi qui survit à la page (keepalive). Les clés restent « à envoyer »
 *  jusqu'à la confirmation d'un envoi normal, à la page suivante. */
function envoyerEnPartant() {
  const cles = lireAEnvoyer();
  if (cles.length === 0) return;
  const corps = JSON.stringify({ cles: Object.fromEntries(cles.map((c) => [c, lire(c)])) });
  if (corps === dernierDepart || corps.length > TAILLE_MAX_DEPART) return;
  dernierDepart = corps;
  clearTimeout(envoiPrevu);
  fetch('/api/compte/donnees', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: corps,
    credentials: 'same-origin',
    keepalive: true,
  }).catch(() => {});
}

let ecouteActive = false;

function ecouter() {
  if (ecouteActive) return;
  ecouteActive = true;
  window.addEventListener('compte:modification', planifierEnvoi);
  window.addEventListener('pagehide', envoyerEnPartant);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') envoyerEnPartant();
  });
}

// ---------------------------------------------------------------- réception et réunion

async function recevoir() {
  const r = await appeler<Donnees>('donnees');
  if (r.statut === 401) return sessionPerdue();
  if (r.statut !== 200 || !r.donnees) return; // hors ligne : on réessaiera à la page suivante
  memoriserConnexion(r.donnees.pseudo);
  memoriserTotal(r.donnees.points);
  const aEnvoyer = new Set(lireAEnvoyer());
  for (const cle of CLES_SYNCHRONISEES) {
    if (!aEnvoyer.has(cle)) ecrire(cle, r.donnees.cles[cle] ?? null);
  }
  if (aEnvoyer.size > 0) await envoyer();
}

/** Réunit la progression de ce navigateur et celle du compte ; vrai si c'est fait. */
async function fusionner(): Promise<boolean> {
  const r = await appeler<Donnees>('donnees');
  if (r.statut === 401) {
    sessionPerdue();
    return false;
  }
  if (r.statut !== 200 || !r.donnees) return false;
  memoriserTotal(r.donnees.points);
  const serveur = r.donnees.cles;
  const faits = new Set([...idsFaits(lire('exercices-faits')), ...idsFaits(serveur['exercices-faits'])]);
  ecrire('exercices-faits', faits.size > 0 ? JSON.stringify({ version: 1, ids: [...faits].sort() }) : null);
  ecrire('derniere-visite', lire('derniere-visite') ?? serveur['derniere-visite'] ?? null);
  ecrireAEnvoyer([...CLES_SYNCHRONISEES]);
  if (!(await envoyer())) return false;
  aFusionner(false);
  return true;
}

// ---------------------------------------------------------------- points d'entrée

/** À chaque page (layout Base) : rien si ce navigateur n'est connecté à aucun compte. */
export function demarrerSynchro() {
  if (!pseudoConnecte()) return;
  ecouter();
  if (aFusionner()) void fusionner();
  else void recevoir();
}

/** Juste après une connexion, une création de compte ou un mot de passe changé. */
export async function apresConnexion(pseudo: string) {
  memoriserConnexion(pseudo);
  aFusionner(true);
  ecouter();
  await fusionner();
}

/** Ce navigateur quitte le compte : la progression du compte n'y reste pas. */
export function quitterCompte() {
  clearTimeout(envoiPrevu);
  aFusionner(false);
  oublierConnexion();
  for (const cle of CLES_SYNCHRONISEES) ecrire(cle, null);
}

/** Déconnexion : envoie les dernières modifications, ferme la session, vide ce navigateur.
 *  Faux si le compte ne répond pas : rien n'est perdu, ce navigateur reste connecté. */
export async function deconnecter(): Promise<boolean> {
  if (!(await envoyer()) && pseudoConnecte()) return false;
  const r = await appeler('deconnexion', 'POST');
  if (r.statut !== 200 && r.statut !== 401) return false;
  quitterCompte();
  return true;
}
