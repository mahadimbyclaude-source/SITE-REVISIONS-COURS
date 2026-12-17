// Route POST /api/compte/secours : mot de passe oublié. { pseudo, code, nouveauMotDePasse } →
// change le mot de passe, ferme les autres sessions, ouvre une session et renvoie un nouveau
// code de secours (l'ancien ne marche plus). Voir functions/_commun/compte.js.
import {
  HEURE,
  INDISPONIBLE,
  base,
  bloque,
  compterEssai,
  egales,
  empreinteCode,
  erreur,
  hacherMotDePasse,
  iterations,
  json,
  lireCorps,
  lirePseudo,
  motDePasseValide,
  nouveauCodeSecours,
  nouveauSel,
  origineValide,
  oublierEssais,
  ouvrirSession,
} from '../../_commun/compte.js';

const INCORRECT = 'Pseudo ou code de secours incorrect.';

export async function onRequestPost({ request, env }) {
  if (!origineValide(request)) return erreur(403, 'Requête refusée.');
  const db = await base(env);
  if (!db) return INDISPONIBLE();

  const corps = await lireCorps(request);
  const id = lirePseudo(corps?.pseudo);
  if (!motDePasseValide(corps?.nouveauMotDePasse)) {
    return erreur(400, 'Le nouveau mot de passe doit faire au moins 8 caractères.');
  }
  if (!id || typeof corps?.code !== 'string' || corps.code.length > 40) return erreur(401, INCORRECT);

  try {
    const cleEssais = `secours:${id.cle}`;
    if (await bloque(db, cleEssais, 5, HEURE)) {
      return erreur(429, 'Trop d’essais pour ce pseudo. Réessaie dans une heure.');
    }
    const compte = await db
      .prepare('SELECT id, pseudo, secours FROM comptes WHERE pseudo_cle = ?1')
      .bind(id.cle)
      .first();
    if (!compte || !egales(await empreinteCode(corps.code), compte.secours)) {
      await compterEssai(db, cleEssais, HEURE);
      return erreur(401, INCORRECT);
    }
    const sel = nouveauSel();
    const code = nouveauCodeSecours();
    await db.batch([
      db
        .prepare('UPDATE comptes SET sel = ?1, hash = ?2, secours = ?3 WHERE id = ?4')
        .bind(sel, await hacherMotDePasse(corps.nouveauMotDePasse, sel, iterations(env)), await empreinteCode(code), compte.id),
      db.prepare('DELETE FROM sessions WHERE compte_id = ?1').bind(compte.id),
    ]);
    await oublierEssais(db, cleEssais);
    await oublierEssais(db, `connexion:${id.cle}`);
    const setCookie = await ouvrirSession(db, compte.id);
    return json({ pseudo: compte.pseudo, codeSecours: code }, 200, { 'Set-Cookie': setCookie });
  } catch {
    return INDISPONIBLE();
  }
}
