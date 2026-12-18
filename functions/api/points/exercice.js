// Route POST /api/points/exercice : { id, fait } → coche ou décoche « Fait » sur un exercice du
// site, dans le compte connecté, et renvoie le nouveau total de points calculé par le serveur.
// Le navigateur n'envoie jamais de points. Rejouer la même requête ne change rien (idempotent).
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
  CLE_FAITS,
  TROP_DE_REQUETES,
  blobDepuisIds,
  calculerLigne,
  idsDuBlob,
  lireEtat,
  limiteAtteinte,
  pointsExercice,
  requeteEcrireLigne,
  VERSION_BAREME,
} from '../../_commun/points.js';

export async function onRequestPost({ request, env }) {
  if (!origineValide(request)) return erreur(403, 'Requête refusée.');
  const db = await base(env);
  if (!db) return INDISPONIBLE();

  const corps = await lireCorps(request, 1_000);
  const id = corps?.id;
  const fait = corps?.fait;
  if (typeof id !== 'string' || typeof fait !== 'boolean') return erreur(400, 'Requête invalide.');
  const points = pointsExercice(id);
  if (points === null) return erreur(400, 'Exercice inconnu : il ne rapporte pas de points.');

  try {
    const compte = await compteConnecte(request, db);
    if (!compte) return erreur(401, 'Non connecté.', { 'Set-Cookie': cookieEffacer() });
    if (await limiteAtteinte(db, compte.id)) return TROP_DE_REQUETES();

    const etat = await lireEtat(db, compte.id);
    const ids = new Set(idsDuBlob(etat.faits?.valeur));
    const avant = ids.has(id);
    if (avant === fait && etat.ligne?.version === VERSION_BAREME) {
      return json({ id, fait, points, total: etat.ligne.total, nb: etat.ligne.nb, change: false });
    }
    if (fait) ids.add(id);
    else ids.delete(id);

    const maintenant = Date.now();
    const valeur = blobDepuisIds([...ids]);
    const ligne = calculerLigne([...ids], etat.ligne, maintenant, { garderDate: avant === fait });
    await db.batch([
      valeur === null
        ? db.prepare('DELETE FROM donnees WHERE compte_id = ?1 AND cle = ?2').bind(compte.id, CLE_FAITS)
        : db
            .prepare(
              `INSERT INTO donnees (compte_id, cle, valeur, maj_le) VALUES (?1, ?2, ?3, ?4)
               ON CONFLICT (compte_id, cle) DO UPDATE SET valeur = ?3, maj_le = ?4`,
            )
            .bind(compte.id, CLE_FAITS, valeur, maintenant),
      requeteEcrireLigne(db, compte.id, ligne),
    ]);
    return json({ id, fait, points, total: ligne.total, nb: ligne.nb, change: avant !== fait });
  } catch {
    return INDISPONIBLE();
  }
}
