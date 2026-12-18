// Points des exercices et classement (Cloudflare Pages Functions, base D1 « DB »).
//
// Source de vérité : la liste des exercices cochés « Fait », déjà enregistrée dans le compte
// (table donnees, clé « exercices-faits », voir functions/_commun/compte.js). Les points n'y sont
// jamais ajoutés en incrément : la table points garde, par compte, le total RECALCULÉ à partir de
// cette liste avec le barème (src/lib/points.js). Cocher puis décocher ne rapporte donc rien,
// chaque exercice compte une fois, et un nouveau barème donne de nouveaux totaux.
//
// Table points : total, nb (exercices qui rapportent), atteint_le (date où le total a été atteint,
// pour départager les égalités), visible (réglage « Apparaître dans le classement »), version (du
// barème utilisé) et detail ({ identifiant: date de validation }, pour « derniers exercices »).
//
// Reprise de l'existant et changement de barème : une ligne absente ou calculée avec un autre
// barème est (re)calculée à la première lecture du compte (GET /api/compte/donnees, à chaque page),
// et par lots de LOT comptes quand le classement est recalculé (rattraper), pour les comptes qui
// ne reviennent pas.
import { CATALOGUE, VERSION_BAREME, bilanPoints, pointsExercice } from '../../src/lib/points.js';
import { MINUTE, erreur } from './compte.js';

export { CATALOGUE, VERSION_BAREME, pointsExercice };

export const CLE_FAITS = 'exercices-faits';
/** Changements de points acceptés par compte et par minute. */
export const LIMITE_PAR_MINUTE = 60;
export const TAILLE_TOP = 10;
/** Réglage « Apparaître dans le classement » d'un nouveau compte : 1 = oui (actif par défaut), 0 = non. */
export const VISIBLE_PAR_DEFAUT = 1;
const DUREE_CACHE_MS = 30_000;
const LOT = 50;
const NB_DERNIERS = 10;

export const TROP_DE_REQUETES = () =>
  erreur(429, 'Trop de changements d’un coup. Attends une minute, puis réessaie.');

// ---------------------------------------------------------------- liste des exercices faits

/** Identifiants de la valeur « exercices-faits » ({ version: 1, ids: [...] }) ; [] si illisible. */
export function idsDuBlob(brut) {
  try {
    const d = JSON.parse(brut ?? 'null');
    return Array.isArray(d?.ids) ? d.ids.filter((id) => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

/** Valeur « exercices-faits » au format du navigateur (src/lib/exercices-faits.ts) ; null si vide. */
export function blobDepuisIds(ids) {
  const uniques = [...new Set(ids)].sort();
  return uniques.length ? JSON.stringify({ version: 1, ids: uniques }) : null;
}

function lireDetail(texte) {
  try {
    const d = JSON.parse(texte ?? 'null');
    return d && typeof d === 'object' && !Array.isArray(d) ? d : {};
  } catch {
    return {};
  }
}

// ---------------------------------------------------------------- calcul d'une ligne

/**
 * Ligne de points d'un compte à partir de la liste de ses exercices faits.
 * - ancienne : ligne actuelle ou null ;
 * - dateNouveaux : date de validation donnée aux exercices pas encore comptés (par défaut maintenant ;
 *   pour la reprise de l'existant, date du dernier enregistrement de la liste) ;
 * - garderDate : ne pas changer atteint_le (nouveau barème : personne ne doit perdre sa place
 *   à égalité pour une raison qui ne dépend pas de lui).
 */
export function calculerLigne(ids, ancienne, maintenant, { dateNouveaux = maintenant, garderDate = false } = {}) {
  const bilan = bilanPoints(ids);
  const avant = ancienne ? lireDetail(ancienne.detail) : {};
  const detail = {};
  for (const id of bilan.ids) detail[id] = Number.isFinite(avant[id]) ? avant[id] : dateNouveaux;
  let atteintLe = dateNouveaux;
  if (ancienne) atteintLe = garderDate || ancienne.total === bilan.total ? ancienne.atteint_le : maintenant;
  return {
    total: bilan.total,
    nb: bilan.nb,
    atteint_le: atteintLe,
    visible: ancienne ? ancienne.visible : VISIBLE_PAR_DEFAUT,
    version: VERSION_BAREME,
    detail: JSON.stringify(detail),
  };
}

/**
 * Requête qui enregistre une ligne (le réglage « visible » n'est jamais écrasé).
 * siAncienne : n'écrit que si la ligne en base est absente ou d'un autre barème (rattrapage : ne
 * jamais écraser une ligne déjà recalculée entre-temps par une action de l'élève).
 */
export function requeteEcrireLigne(db, compteId, l, { siAncienne = false } = {}) {
  return db
    .prepare(
      `INSERT INTO points (compte_id, total, nb, atteint_le, visible, version, detail)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
       ON CONFLICT (compte_id) DO UPDATE SET total = ?2, nb = ?3, atteint_le = ?4, version = ?6, detail = ?7
       ${siAncienne ? 'WHERE points.version <> ?6' : ''}`,
    )
    .bind(compteId, l.total, l.nb, l.atteint_le, l.visible, l.version, l.detail);
}

export const requeteLigne = (db, compteId) =>
  db
    .prepare('SELECT total, nb, atteint_le, visible, version, detail FROM points WHERE compte_id = ?1')
    .bind(compteId);

const requeteFaits = (db, compteId) =>
  db.prepare('SELECT valeur, maj_le FROM donnees WHERE compte_id = ?1 AND cle = ?2').bind(compteId, CLE_FAITS);

/** { ligne, faits } d'un compte, lus en une seule requête groupée. */
export async function lireEtat(db, compteId) {
  const [p, d] = await db.batch([requeteLigne(db, compteId), requeteFaits(db, compteId)]);
  return { ligne: p.results[0] ?? null, faits: d.results[0] ?? null };
}

function ligneRecalculee(etat, maintenant) {
  const { ligne, faits } = etat;
  return calculerLigne(idsDuBlob(faits?.valeur), ligne, maintenant, {
    dateNouveaux: ligne ? maintenant : (faits?.maj_le ?? maintenant),
    garderDate: Boolean(ligne),
  });
}

/** Ligne à jour : telle quelle, ou créée (reprise de l'existant) / recalculée (nouveau barème). */
export async function lignePointsAJour(db, compteId, etat, maintenant = Date.now()) {
  if (etat.ligne && etat.ligne.version === VERSION_BAREME) return etat.ligne;
  const nouvelle = ligneRecalculee(etat, maintenant);
  await requeteEcrireLigne(db, compteId, nouvelle, { siAncienne: true }).run();
  return nouvelle;
}

// ---------------------------------------------------------------- limitation

/** Compte une requête qui change des points ; vrai si le compte a dépassé la limite par minute. */
export async function limiteAtteinte(db, compteId, maintenant = Date.now()) {
  const ligne = await db
    .prepare(
      `INSERT INTO tentatives (cle, nombre, debut) VALUES (?1, 1, ?2)
       ON CONFLICT (cle) DO UPDATE SET
         nombre = CASE WHEN ?2 - debut >= ?3 THEN 1 ELSE nombre + 1 END,
         debut = CASE WHEN ?2 - debut >= ?3 THEN ?2 ELSE debut END
       RETURNING nombre`,
    )
    .bind(`points:${compteId}`, maintenant, MINUTE)
    .first();
  return (ligne?.nombre ?? 0) > LIMITE_PAR_MINUTE;
}

// ---------------------------------------------------------------- profil et classement

/** Rang du compte dans le classement (1 = premier) ; null s'il est masqué ou sans point. */
export async function rangDe(db, compteId, ligne) {
  if (!ligne.visible || ligne.total <= 0) return null;
  // total >= ?1 : parcours de l'index limité aux comptes qui ont au moins autant de points.
  const r = await db
    .prepare(
      `SELECT COUNT(*) AS devant FROM points
       WHERE visible = 1 AND total >= ?1
         AND (total > ?1 OR atteint_le < ?2 OR (atteint_le = ?2 AND compte_id < ?3))`,
    )
    .bind(ligne.total, ligne.atteint_le, compteId)
    .first();
  return (r?.devant ?? 0) + 1;
}

/** Répartition par difficulté et derniers exercices validés, à partir du détail d'une ligne. */
export function profilDe(ligne) {
  const detail = lireDetail(ligne.detail);
  const bilan = bilanPoints(Object.keys(detail));
  const derniers = Object.entries(detail)
    .filter(([id]) => pointsExercice(id) !== null)
    .sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1))
    .slice(0, NB_DERNIERS)
    .map(([id, date]) => ({ id, date, points: pointsExercice(id) }));
  return { parNiveau: bilan.parNiveau, derniers };
}

let cache = null;

/** Pour les tests : oublie le classement en cache. */
export function oublierCacheClassement() {
  cache = null;
}

const reglage = (db, cle, valeur) =>
  db
    .prepare('INSERT INTO reglages (cle, valeur) VALUES (?1, ?2) ON CONFLICT (cle) DO UPDATE SET valeur = ?2')
    .bind(cle, valeur);

/**
 * Comptes pas encore passés au barème actuel (sans ligne, ou ligne d'un autre barème) : on en
 * recalcule un lot. Quand il n'en reste plus, on le note (table reglages) pour ne plus chercher.
 * Coût en lectures proportionnel au nombre de comptes (une seule fois par barème) : les comptes
 * sans ligne sont parcourus dans l'ordre avec un curseur (« version:dernier compte vu »), les
 * lignes d'un ancien barème sont trouvées par l'index points_version.
 */
export async function rattraper(db, maintenant = Date.now()) {
  const { results } = await db
    .prepare("SELECT cle, valeur FROM reglages WHERE cle IN ('points_version', 'points_curseur')")
    .all();
  const r = Object.fromEntries(results.map((l) => [l.cle, l.valeur]));
  if (r.points_version === VERSION_BAREME) return 0;
  const [versionCurseur, valeurCurseur] = String(r.points_curseur ?? '').split(':');
  const curseur = versionCurseur === VERSION_BAREME ? Number(valeurCurseur) || 0 : 0;

  const [sans, anciens] = await db.batch([
    db
      .prepare(
        `SELECT d.compte_id, d.valeur, d.maj_le FROM donnees d
         WHERE d.compte_id > ?3 AND d.cle = ?1
           AND NOT EXISTS (SELECT 1 FROM points p WHERE p.compte_id = d.compte_id)
         ORDER BY d.compte_id LIMIT ?2`,
      )
      .bind(CLE_FAITS, LOT, curseur),
    db
      .prepare(
        `SELECT p.compte_id, p.total, p.nb, p.atteint_le, p.visible, p.version, p.detail, d.valeur, d.maj_le
         FROM points p LEFT JOIN donnees d ON d.compte_id = p.compte_id AND d.cle = ?1
         WHERE p.version < ?2 OR p.version > ?2 LIMIT ?3`,
      )
      .bind(CLE_FAITS, VERSION_BAREME, LOT),
  ]);
  const requetes = [
    ...sans.results.map((l) => ({ id: l.compte_id, etat: { ligne: null, faits: l } })),
    ...anciens.results.map((l) => ({ id: l.compte_id, etat: { ligne: l, faits: l.valeur === null ? null : l } })),
  ].map(({ id, etat }) => requeteEcrireLigne(db, id, ligneRecalculee(etat, maintenant), { siAncienne: true }));
  if (requetes.length === 0) {
    await db.batch([reglage(db, 'points_version', VERSION_BAREME), reglage(db, 'points_curseur', '')]);
    return 0;
  }
  const dernier = sans.results.at(-1)?.compte_id ?? curseur;
  await db.batch([...requetes, reglage(db, 'points_curseur', `${VERSION_BAREME}:${dernier}`)]);
  return requetes.length;
}

/** Les TAILLE_TOP premiers comptes visibles : { top: [{ rang, pseudo, total }], maj }. En cache 30 s. */
export async function topClassement(db, maintenant = Date.now()) {
  if (cache && cache.expire > maintenant) return cache.corps;
  try {
    await rattraper(db, maintenant);
  } catch {
    // Le rattrapage reprendra au prochain calcul ; le classement s'affiche quand même.
  }
  const { results } = await db
    .prepare(
      `SELECT comptes.pseudo, points.total FROM points
       JOIN comptes ON comptes.id = points.compte_id
       WHERE points.visible = 1 AND points.total > 0
       ORDER BY points.total DESC, points.atteint_le ASC, points.compte_id ASC
       LIMIT ?1`,
    )
    .bind(TAILLE_TOP)
    .all();
  const corps = { top: results.map((l, i) => ({ rang: i + 1, pseudo: l.pseudo, total: l.total })), maj: maintenant };
  cache = { expire: maintenant + DUREE_CACHE_MS, corps };
  return corps;
}
