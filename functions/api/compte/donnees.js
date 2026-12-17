// Route /api/compte/donnees : la progression enregistrée dans le compte connecté.
// - GET → { pseudo, cles: { cle: texte } } (401 si personne n'est connecté) ;
// - PUT { cles: { cle: texte | null } } → enregistre ces clés (null : efface la clé).
// Seules les clés de CLES_SYNCHRONISEES sont acceptées. Voir src/lib/compte/synchro.ts.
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
    const { results } = await db
      .prepare('SELECT cle, valeur FROM donnees WHERE compte_id = ?1')
      .bind(compte.id)
      .all();
    return json({ pseudo: compte.pseudo, cles: Object.fromEntries(results.map((l) => [l.cle, l.valeur])) });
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
    await db.batch(
      entrees.map(([cle, valeur]) =>
        valeur === null
          ? db.prepare('DELETE FROM donnees WHERE compte_id = ?1 AND cle = ?2').bind(compte.id, cle)
          : db
              .prepare(
                `INSERT INTO donnees (compte_id, cle, valeur, maj_le) VALUES (?1, ?2, ?3, ?4)
                 ON CONFLICT (compte_id, cle) DO UPDATE SET valeur = ?3, maj_le = ?4`,
              )
              .bind(compte.id, cle, valeur, maintenant),
      ),
    );
    return json({ ok: true });
  } catch {
    return INDISPONIBLE();
  }
}
