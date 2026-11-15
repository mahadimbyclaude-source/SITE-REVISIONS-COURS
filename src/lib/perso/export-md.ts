// Export d'un exercice perso au format des fichiers du site
// (src/content/chapitres/<classe>/<matière>/<chapitre>/exercices/*.md).
import { slugifier } from '../texte';
import { chapitresUtilises } from './chapitres';
import type { ExercicePerso } from './types';

const chaineYaml = (s: string) => `'${s.replace(/'/g, "''")}'`;

/** Bloc YAML « | » : chaque ligne indentée, les lignes vides gardées. */
function blocLitteral(texte: string, indentation: number) {
  const lignes = texte.replace(/\r\n?/g, '\n').replace(/\s+$/, '').split('\n');
  // Un bloc « | » ne peut pas commencer par une ligne plus indentée que les suivantes.
  const premiere = lignes.findIndex((l) => l.trim());
  if (premiere >= 0) lignes[premiere] = lignes[premiere].trimStart();
  const marge = ' '.repeat(indentation);
  return lignes.map((l) => (l.trim() ? marge + l : '')).join('\n');
}

export function exerciceEnMarkdown(exo: ExercicePerso) {
  // Sur le site, chapitres_mobilises contient des slugs de la même classe et matière
  // que le chapitre où se trouve le fichier (le chapitre principal).
  const [classe, matiere] = exo.chapitre.split('/');
  const slugs = chapitresUtilises(exo)
    .filter((cle) => cle.startsWith(`${classe}/${matiere}/`))
    .map((cle) => cle.split('/')[2]);

  const l: string[] = [
    '---',
    `# Fichier à placer dans src/content/chapitres/${exo.chapitre}/exercices/`,
    `titre: ${chaineYaml(exo.titre.trim())}`,
    `type: ${exo.type}`,
  ];
  if (exo.type === 'application') l.push(`notion: ${chaineYaml(exo.notion.trim())}`);
  l.push(`difficulte: ${exo.difficulte}`);
  if (exo.type === 'controle') l.push(`duree_estimee: ${exo.duree_estimee}`);
  if (exo.type === 'controle' || slugs.length > 1) {
    l.push('chapitres_mobilises:');
    for (const slug of slugs) l.push(`  - ${slug}`);
  }
  l.push('enonce: |', blocLitteral(exo.enonce, 2), 'indices:');
  for (const indice of exo.indices.filter((i) => i.trim())) l.push('  - |', blocLitteral(indice, 4));
  l.push('correction: |', blocLitteral(exo.correction, 2), '---', '');

  // Le préfixe « app-perso- » / « ctl-perso- » range l'exercice dans la page
  // « Exercices personnalisés » de la matière (voir estExercicePerso dans src/lib/contenu.ts).
  const prefixe = exo.type === 'application' ? 'app' : 'ctl';
  const nom = `${prefixe}-perso-${slugifier(exo.titre).slice(0, 50).replace(/-$/, '') || 'exercice'}.md`;
  return { nom, contenu: l.join('\n') };
}

/** Message affiché après l'export : où placer le fichier pour publier l'exercice. */
export function consignePublication(exo: ExercicePerso, nom: string) {
  return (
    `Fichier « ${nom} » téléchargé. Pour publier l’exercice pour tous : place-le dans ` +
    `src/content/chapitres/${exo.chapitre}/exercices/, puis mets le site en ligne (commit et push). ` +
    'Il apparaîtra dans « Exercices personnalisés », à côté des chapitres.'
  );
}
