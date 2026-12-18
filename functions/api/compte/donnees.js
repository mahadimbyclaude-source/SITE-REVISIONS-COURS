// Route /api/compte/donnees : la progression enregistrée dans le compte connecté.
// - GET → { pseudo, cles: { cle: texte }, points } (401 si personne n'est connecté) ;
// - PUT { cles: { cle: texte | null } } → enregistre ces clés (null : efface la clé) → { ok, points? }.
// Seules les clés de CLES_SYNCHRONISEES sont acceptées. Voir src/lib/compte/synchro.ts.
//
// Points (functions/_commun/points.js) : GET renvoie aussi le total de points (la ligne de points
// est créée ou recalculée si besoin) ; un PUT qui change « exercices-faits » recalcule le total
// (limité à LIMITE_PAR_MINUTE changements par minute) et le renvoie.
import {
  CLE_FAITS,
  TROP_DE_REQUETES,
  calculerLigne,
  idsDuBlob,
  lignePointsAJour,
  limiteAtteinte,
  lireEtat,
  requeteEcrireLigne,
  requeteLigne,
} from '../../_commun/points.js';
import {
  INDISPONIBLE,
  TAILLE_MAX_CORPS,
  base,
  compteConnecte,
  cookieEffacer,
  erreur,
  json,
  lireCles,
  lireCorps,
  origineValide,
} from '../../_commun/compte.js';

const NON_CONNECTE = () => erreur(401, 'Non connecté.', { 'Set-Cookie': cookieEffacer() });

export async function onRequestGet({ request, env }) {
  const db = await base(env);
  if (!db) return INDISPONIBLE();
  try {
    const compte = await compteConnecte(request, db);
    if (!compte) return NON_CONNECTE();
    const [donnees, points] = await db.batch([
      db.prepare('SELECT cle, valeur, maj_le FROM donnees WHERE compte_id = ?1').bind(compte.id),
      requeteLigne(db, compte.id),
    ]);
    const { results } = donnees;
    let total = null;
    try {
      const etat = { ligne: points.results[0] ?? null, faits: results.find((l) => l.cle === CLE_FAITS) ?? null };
      total = (await lignePointsAJour(db, compte.id, etat)).total;
    } catch {
      // Points indisponibles : la progression se synchronise quand même.
    }
    return json({
      pseudo: compte.pseudo,
      cles: Object.fromEntries(results.map((l) => [l.cle, l.valeur])),
      points: total,
    });
  } catch {
    return INDISPONIBLE();
  }
}

export async function onRequestPut({ request, env }) {
  if (!origineValide(request)) return erreur(403, 'Requête refusée.');
  const db = await base(env);
  if (!db) return INDISPONIBLE();
  try {
    const compte = await compteConnecte(request, db);
    if (!compte) return NON_CONNECTE();
    const entrees = lireCles(await lireCorps(request, TAILLE_MAX_CORPS));
    if (!entrees) return erreur(400, 'Données invalides.');
    const maintenant = Date.now();
    const requetes = [];
    let total;
    const faits = entrees.find(([cle]) => cle === CLE_FAITS);
    if (faits) {
      const etat = await lireEtat(db, compte.id);
      if ((etat.faits?.valeur ?? null) !== faits[1] || !etat.ligne) {
        if (await limiteAtteinte(db, compte.id, maintenant)) return TROP_DE_REQUETES();
        const ligne = calculerLigne(idsDuBlob(faits[1]), etat.ligne, maintenant);
        requetes.push(requeteEcrireLigne(db, compte.id, ligne));
        total = ligne.total;
      } else {
        total = etat.ligne.total;
      }
    }
    await db.batch([
      ...requetes,
      ...entrees.map(([cle, valeur]) =>
        valeur === null
          ? db.prepare('DELETE FROM donnees WHERE compte_id = ?1 AND cle = ?2').bind(compte.id, cle)
          : db
              .prepare(
                `INSERT INTO donnees (compte_id, cle, valeur, maj_le) VALUES (?1, ?2, ?3, ?4)
                 ON CONFLICT (compte_id, cle) DO UPDATE SET valeur = ?3, maj_le = ?4`,
              )
              .bind(compte.id, cle, valeur, maintenant),
      ),
    ]);
    return json(total === undefined ? { ok: true } : { ok: true, points: total });
  } catch {
    return INDISPONIBLE();
  }
}
