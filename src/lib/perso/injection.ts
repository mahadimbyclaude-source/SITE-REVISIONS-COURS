// Page « Exercices personnalisés » d'une matière (ex. /premiere/maths/exercices-personnalises/) :
// affiche, dans le navigateur, les exercices perso qui utilisent un chapitre de cette matière.
// Chaque carte indique les chapitres utilisés. Le rendu (Markdown, KaTeX) n'est chargé que
// s'il y a quelque chose à afficher.
import { chapitresUtilises } from './chapitres';
import { lireExercices, stockageDisponible } from './stockage';

export async function remplirExercicesPerso() {
  const zone = document.querySelector<HTMLElement>('[data-exercices-perso]');
  if (!zone) return;
  if (!stockageDisponible()) {
    document.querySelector<HTMLElement>('[data-perso-bloque]')!.hidden = false;
    return;
  }
  const prefixe = `${zone.dataset.classe}/${zone.dataset.matiere}/`;
  const exercices = lireExercices().filter((e) => chapitresUtilises(e).some((c) => c.startsWith(prefixe)));
  if (!exercices.length) {
    document.querySelector<HTMLElement>('[data-perso-vide]')!.hidden = false;
    return;
  }

  const [{ htmlCartePerso }, { lireCatalogue }, { activerIndices }] = await Promise.all([
    import('./carte'),
    import('./catalogue'),
    import('../indices'),
  ]);
  const catalogue = lireCatalogue();
  // Dans l'ordre des chapitres (chapitre principal), puis du plus ancien au plus récent.
  const rang = (cle: string) => {
    const i = catalogue.findIndex((c) => c.cle === cle);
    return i < 0 ? catalogue.length : i;
  };
  exercices.sort((a, b) => rang(a.chapitre) - rang(b.chapitre) || a.cree_le.localeCompare(b.cree_le));

  let numero = 0;
  const groupe = (titre: string, type: string) => {
    const exos = exercices.filter((e) => e.type === type);
    return exos.length
      ? `<section aria-label="${titre}"><h2 class="titre-notion">${titre}</h2><div class="exercices">` +
          exos.map((e) => htmlCartePerso(e, catalogue, `Exercice perso ${++numero}`)).join('') +
          '</div></section>'
      : '';
  };
  zone.innerHTML = groupe('Exercices d’application', 'application') + groupe('Exos type contrôle', 'controle');
  zone.hidden = false;
  activerIndices(zone);
}
