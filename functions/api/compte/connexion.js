// Route POST /api/compte/connexion : { pseudo, motDePasse } → ouvre une session (cookie).
// Voir functions/_commun/compte.js.
import {
  INDISPONIBLE,
  MINUTE,
  base,
  bloque,
  compterEssai,
  erreur,
  hachageAncien,
  hacherMotDePasse,
  iterations,
  json,
  lireCorps,
  lirePseudo,
  motDePasseCorrect,
  nettoyer,
  nouveauSel,
  origineValide,
  oublierEssais,
  ouvrirSession,
} from '../../_commun/compte.js';

const INCORRECT = 'Pseudo ou mot de passe incorrect.';

export async function onRequestPost({ request, env }) {
  if (!origineValide(request)) return erreur(403, 'Requête refusée.');
  const db = await base(env);
  if (!db) return INDISPONIBLE();

  const corps = await lireCorps(request);
  const id = lirePseudo(corps?.pseudo);
  const motDePasse = corps?.motDePasse;
  if (!id || typeof motDePasse !== 'string' || motDePasse.length > 128) return erreur(401, INCORRECT);

  try {
    const cleEssais = `connexion:${id.cle}`;
    if (await bloque(db, cleEssais, 10, 15 * MINUTE)) {
      return erreur(429, 'Trop d’essais pour ce pseudo. Réessaie dans un quart d’heure.');
    }
    const compte = await db
      .prepare('SELECT id, pseudo, sel, hash FROM comptes WHERE pseudo_cle = ?1')
      .bind(id.cle)
      .first();
    // Pseudo inconnu : on calcule quand même un hachage, pour répondre dans le même temps.
    const correct = compte
      ? await motDePasseCorrect(motDePasse, compte.sel, compte.hash)
      : (await hacherMotDePasse(motDePasse, nouveauSel(), iterations(env)), false);
    if (!correct) {
      await compterEssai(db, cleEssais, 15 * MINUTE);
      return erreur(401, INCORRECT);
    }
    await oublierEssais(db, cleEssais);
    if (hachageAncien(compte.hash, env)) {
      const sel = nouveauSel();
      await db
        .prepare('UPDATE comptes SET sel = ?1, hash = ?2 WHERE id = ?3')
        .bind(sel, await hacherMotDePasse(motDePasse, sel, iterations(env)), compte.id)
        .run();
    }
    await nettoyer(db);
    const setCookie = await ouvrirSession(db, compte.id);
    return json({ pseudo: compte.pseudo }, 200, { 'Set-Cookie': setCookie });
  } catch {
    return INDISPONIBLE();
  }
}
