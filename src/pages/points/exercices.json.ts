// /points/exercices.json : pour chaque exercice qui rapporte des points, son titre (HTML, formules
// rendues par KaTeX au build), son adresse et son chapitre. Fichier statique, chargé seulement par
// la section « Mes points » de /compte/ (liste des derniers exercices validés).
// { id: [titreHtml, url, chapitre] }
import type { APIRoute } from 'astro';
import { urlChapitre } from '../../lib/catalogue';
import { ancreExercice, tousLesChapitres } from '../../lib/contenu';
import { echapperHtml, rendreMarkdownEnLigne } from '../../lib/markdown';
import { pointsExercice } from '../../lib/points.js';

export const GET: APIRoute = async () => {
  const sortie: Record<string, [string, string, string]> = {};
  for (const ch of await tousLesChapitres()) {
    for (const onglet of ['application', 'controle', 'masochiste'] as const) {
      for (const exo of ch[onglet]) {
        if (pointsExercice(exo.id) === null) continue;
        const titre = exo.data.titre.includes('$') ? await rendreMarkdownEnLigne(exo.data.titre) : echapperHtml(exo.data.titre);
        sortie[exo.id] = [titre, `${urlChapitre(ch.classe, ch.matiere, ch.slug, onglet)}#${ancreExercice(exo)}`, ch.titre];
      }
    }
  }
  return new Response(JSON.stringify(sortie), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
