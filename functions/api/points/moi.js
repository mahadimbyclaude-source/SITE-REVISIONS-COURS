// Route /api/points/moi : les points du compte connecté.
// - GET → { pseudo, total, nb, parNiveau, rang, visible, derniers: [{ id, date, points }] } ;
// - PUT { visible } → réglage « Apparaître dans le classement ».
// Voir functions/_commun/points.js.
import {
  INDISPONIBLE,
  base,
  compteConnecte,
  cookieEffacer,
  erreur,
  json,
  lireCorps,
  origineValide,
} from '../../_commun/compte.js';
import {
  TROP_DE_REQUETES,
  limiteAtteinte,
  lireEtat,
  lignePointsAJour,
  profilDe,
  rangDe,
} from '../../_commun/points.js';

const NON_CONNECTE = () => erreur(401, 'Non connecté.', { 'Set-Cookie': cookieEffacer() });

export async function onRequestGet({ request, env }) {
  const db = await base(env);
  if (!db) return INDISPONIBLE();
  try {
    const compte = await compteConnecte(request, db);
    if (!compte) return NON_CONNECTE();
    const ligne = await lignePointsAJour(db, compte.id, await lireEtat(db, compte.id));
    return json({
      pseudo: compte.pseudo,
      total: ligne.total,
      nb: ligne.nb,
      visible: Boolean(ligne.visible),
      rang: await rangDe(db, compte.id, ligne),
      ...profilDe(ligne),
    });
  } catch {
    return INDISPONIBLE();
  }
}

export async function onRequestPut({ request, env }) {
  if (!origineValide(request)) return erreur(403, 'Requête refusée.');
  const db = await base(env);
  if (!db) return INDISPONIBLE();
  const corps = await lireCorps(request, 200);
  if (typeof corps?.visible !== 'boolean') return erreur(400, 'Requête invalide.');
  try {
    const compte = await compteConnecte(request, db);
    if (!compte) return NON_CONNECTE();
    if (await limiteAtteinte(db, compte.id)) return TROP_DE_REQUETES();
    await lignePointsAJour(db, compte.id, await lireEtat(db, compte.id));
    await db.prepare('UPDATE points SET visible = ?1 WHERE compte_id = ?2').bind(corps.visible ? 1 : 0, compte.id).run();
    return json({ visible: corps.visible });
  } catch {
    return INDISPONIBLE();
  }
}
