// Route GET /api/points/classement : les 10 comptes visibles qui ont le plus de points
// ({ top: [{ rang, pseudo, total }], maj }). Public, sans donnée personnelle autre que le pseudo ;
// calculé au plus une fois toutes les 30 s par instance, et gardé 30 s par les navigateurs.
// Le rang de l'élève connecté est donné par /api/points/moi.
import { INDISPONIBLE, base, json } from '../../_commun/compte.js';
import { topClassement } from '../../_commun/points.js';

export async function onRequestGet({ env }) {
  const db = await base(env);
  if (!db) return INDISPONIBLE();
  try {
    return json(await topClassement(db), 200, { 'Cache-Control': 'public, max-age=30' });
  } catch {
    return INDISPONIBLE();
  }
}
