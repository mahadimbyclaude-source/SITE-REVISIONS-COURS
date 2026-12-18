// Route POST /api/compte/supprimer : { motDePasse } → supprime le compte connecté, sa progression
// et toutes ses sessions. Voir functions/_commun/compte.js.
import {
  INDISPONIBLE,
  MINUTE,
  base,
  bloque,
  compteConnecte,
  compterEssai,
  cookieEffacer,
  erreur,
  json,
  lireCorps,
  motDePasseCorrect,
  origineValide,
} from '../../_commun/compte.js';

export async function onRequestPost({ request, env }) {
  if (!origineValide(request)) return erreur(403, 'Requête refusée.');
  const db = await base(env);
  if (!db) return INDISPONIBLE();

  const corps = await lireCorps(request);
  try {
    const compte = await compteConnecte(request, db);
    if (!compte) return erreur(401, 'Non connecté.', { 'Set-Cookie': cookieEffacer() });
    const cleEssais = `connexion:${compte.pseudo.toLowerCase()}`;
    if (await bloque(db, cleEssais, 10, 15 * MINUTE)) {
      return erreur(429, 'Trop d’essais. Réessaie dans un quart d’heure.');
    }
    const motDePasse = corps?.motDePasse;
    const correct =
      typeof motDePasse === 'string' &&
      motDePasse.length <= 128 &&
      (await motDePasseCorrect(motDePasse, compte.sel, compte.hash));
    if (!correct) {
      await compterEssai(db, cleEssais, 15 * MINUTE);
      return erreur(401, 'Mot de passe incorrect.');
    }
    await db.batch([
      db.prepare('DELETE FROM donnees WHERE compte_id = ?1').bind(compte.id),
      db.prepare('DELETE FROM points WHERE compte_id = ?1').bind(compte.id),
      db.prepare('DELETE FROM sessions WHERE compte_id = ?1').bind(compte.id),
      db.prepare('DELETE FROM comptes WHERE id = ?1').bind(compte.id),
    ]);
    return json({ ok: true }, 200, { 'Set-Cookie': cookieEffacer() });
  } catch {
    return INDISPONIBLE();
  }
}
