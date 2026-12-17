// Route POST /api/compte/inscription : crée un compte { pseudo, motDePasse }, ouvre la session et
// renvoie le code de secours, montré une seule fois. Voir functions/_commun/compte.js.
import {
  HEURE,
  INDISPONIBLE,
  base,
  bloque,
  cleConnexionInternet,
  compterEssai,
  empreinteCode,
  erreur,
  hacherMotDePasse,
  iterations,
  json,
  lireCorps,
  lirePseudo,
  motDePasseValide,
  nettoyer,
  nouveauCodeSecours,
  nouveauSel,
  origineValide,
  ouvrirSession,
} from '../../_commun/compte.js';

export async function onRequestPost({ request, env }) {
  if (!origineValide(request)) return erreur(403, 'Requête refusée.');
  const db = await base(env);
  if (!db) return INDISPONIBLE();

  const corps = await lireCorps(request);
  const id = lirePseudo(corps?.pseudo);
  if (!id) return erreur(400, 'Pseudo invalide : de 3 à 24 caractères, lettres sans accent, chiffres, « _ », « - » ou « . ».');
  if (!motDePasseValide(corps?.motDePasse)) return erreur(400, 'Le mot de passe doit faire au moins 8 caractères.');

  try {
    const cleIp = `inscription:${await cleConnexionInternet(request)}`;
    if (await bloque(db, cleIp, 5, HEURE)) {
      return erreur(429, 'Trop de comptes créés depuis cette connexion. Réessaie dans une heure.');
    }
    const existe = await db.prepare('SELECT 1 FROM comptes WHERE pseudo_cle = ?1').bind(id.cle).first();
    if (existe) return erreur(409, 'Ce pseudo est déjà pris. Choisis-en un autre.');

    const sel = nouveauSel();
    const code = nouveauCodeSecours();
    const resultat = await db
      .prepare(
        `INSERT INTO comptes (pseudo, pseudo_cle, sel, hash, secours, cree_le)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6) ON CONFLICT (pseudo_cle) DO NOTHING`,
      )
      .bind(id.pseudo, id.cle, sel, await hacherMotDePasse(corps.motDePasse, sel, iterations(env)), await empreinteCode(code), Date.now())
      .run();
    if (!resultat.meta.changes) return erreur(409, 'Ce pseudo est déjà pris. Choisis-en un autre.');

    await compterEssai(db, cleIp, HEURE);
    await nettoyer(db);
    const setCookie = await ouvrirSession(db, resultat.meta.last_row_id);
    return json({ pseudo: id.pseudo, codeSecours: code }, 201, { 'Set-Cookie': setCookie });
  } catch {
    return INDISPONIBLE();
  }
}
