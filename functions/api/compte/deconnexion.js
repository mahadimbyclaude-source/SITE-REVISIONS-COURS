// Route POST /api/compte/deconnexion : ferme la session de ce navigateur.
import { INDISPONIBLE, base, cookieEffacer, erreur, fermerSession, json, origineValide } from '../../_commun/compte.js';

export async function onRequestPost({ request, env }) {
  if (!origineValide(request)) return erreur(403, 'Requête refusée.');
  const db = await base(env);
  if (!db) return INDISPONIBLE();
  try {
    await fermerSession(request, db);
    return json({ ok: true }, 200, { 'Set-Cookie': cookieEffacer() });
  } catch {
    return INDISPONIBLE();
  }
}
