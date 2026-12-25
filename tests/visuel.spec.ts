// Test visuel : chaque page du site construit est ouverte dans un vrai navigateur
// (mobile et ordinateur), avec tous les indices et toutes les corrections dépliés.
// On vérifie qu'aucune formule ne s'affiche en LaTeX brut, que KaTeX a bien rendu
// chaque formule, que rien ne déborde horizontalement, puis on enregistre une capture
// pleine page dans test-results/captures/ pour relecture.
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { expect, test, type Page } from '@playwright/test';
import { FORMULAIRE_RETOURS } from '../src/lib/catalogue';

const DIST = path.resolve('dist');

function pages(dossier = DIST): string[] {
  return readdirSync(dossier, { withFileTypes: true }).flatMap((e) => {
    if (e.isDirectory()) return e.name === 'pagefind' || e.name === '_astro' ? [] : pages(path.join(dossier, e.name));
    if (e.name !== 'index.html') return [];
    // Page de redirection (« /notions/ » mène à « /notions/maths/ ») : rien à afficher.
    if (readFileSync(path.join(dossier, e.name), 'utf8').startsWith('<!doctype html><title>Redirecting')) return [];
    const rel = path.relative(DIST, dossier).split(path.sep).join('/');
    return [rel ? `/${rel}/` : '/'];
  });
}

// Exercices du site (les cartes perso de « Mes exercices » ont leurs propres tests).
const EXO_SITE = 'article.exo:not([data-exercice-perso])';

const LATEX_BRUT = /\\[a-zA-Z]{2,}|\$|⟦|⟧/;

async function toutDeplier(page: Page) {
  // Indices : un clic par indice, jusqu'à ce que le bouton soit désactivé.
  for (const bouton of await page.locator(`${EXO_SITE} .btn-indice`).all()) {
    while (await bouton.isEnabled()) await bouton.click();
  }
  // Corrections, démonstrations, sommaire.
  await page.evaluate(() => document.querySelectorAll('details').forEach((d) => (d.open = true)));
}

const liste = pages();
test('le site construit contient des pages', () => {
  expect(liste.length, 'Lancer « npm run build » avant le test visuel.').toBeGreaterThan(0);
});

for (const url of liste) {
  test(`rendu des formules : ${url}`, async ({ page }, info) => {
    // Pages d'exercices : beaucoup de cartes à vérifier une par une, donc plus de temps.
    // Glossaire : page très longue, dont la capture pleine page prend du temps.
    test.slow(/\/(exercices-application|exos-controle|masochiste|exercices-personnalises|glossaire)\/$|^\/(llg|olympiades)\/./.test(url), 'page longue');
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);

    // 0. Avant toute action : corrections fermées, indices masqués, et un clic
    //    sur « Indice » n'affiche qu'un seul indice. Durée affichée sur les exos type contrôle.
    for (const exo of await page.locator(EXO_SITE).all()) {
      await expect(exo.locator('details.correction')).not.toHaveAttribute('open', /.*/);
      await expect(exo.locator('.correction-contenu')).toBeHidden();
      await expect(exo.locator('.indice:visible')).toHaveCount(0);
    }
    const premierExo = page.locator(EXO_SITE).filter({ has: page.locator('.btn-indice') }).first();
    if (await premierExo.count()) {
      await premierExo.locator('.btn-indice').click();
      await expect(premierExo.locator('.indice:visible')).toHaveCount(1);
    }
    if (/\/exos-controle\/$/.test(url)) {
      for (const exo of await page.locator(EXO_SITE).all()) {
        await expect(exo.locator('.exo-meta')).toContainText('Durée estimée');
      }
    }

    await toutDeplier(page);

    // 1. Aucune erreur de syntaxe KaTeX.
    await expect(page.locator('.katex-error')).toHaveCount(0);

    // 2. Aucun LaTeX brut dans le texte visible (indices et corrections dépliés).
    //    Le code et les zones de saisie (aide de l'éditeur « Mes exercices ») sont exclus.
    const texte = await page.evaluate(() => {
      const exclus = [...document.querySelectorAll<HTMLElement>('code, pre, textarea')];
      const affichages = exclus.map((el) => el.style.display);
      exclus.forEach((el) => (el.style.display = 'none'));
      const visible = document.body.innerText;
      exclus.forEach((el, i) => (el.style.display = affichages[i]));
      return visible;
    });
    const brut = texte.match(LATEX_BRUT);
    expect(brut, `LaTeX brut visible : « ${texte.slice(Math.max(0, (brut?.index ?? 0) - 40), (brut?.index ?? 0) + 40)} »`).toBeNull();

    // 3. Chaque formule a un rendu visuel non vide, avec les polices KaTeX.
    //    Les bulles du glossaire, fermées par défaut, sont vérifiées dans glossaire.spec.ts.
    const vides = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>('.katex-html')]
        .filter((el) => !el.closest('.terme-bulle'))
        .filter((el) => el.getBoundingClientRect().width === 0)
        .map((el) => el.closest('.katex')?.querySelector('annotation')?.textContent ?? '?'),
    );
    expect(vides, 'Formules sans rendu visuel').toEqual([]);
    // Les flèches et accents dessinés en SVG (\vec, \overrightarrow, \widehat…) sont visibles.
    const svgVides = await page.evaluate(() =>
      [...document.querySelectorAll<SVGElement>('.katex-html svg')]
        .filter((el) => !el.closest('.terme-bulle'))
        .filter((el) => el.getBoundingClientRect().width === 0)
        .map((el) => el.closest('.katex')?.querySelector('annotation')?.textContent ?? '?'),
    );
    expect(svgVides, 'Accents ou flèches KaTeX invisibles').toEqual([]);
    if (await page.locator('.katex').count()) {
      // La police peut ne commencer à charger qu'au dépliage (guide de l'éditeur) : on la demande.
      const policeChargee = await page.evaluate(async () => {
        await document.fonts.load('16px KaTeX_Main');
        return document.fonts.check('16px KaTeX_Main');
      });
      expect(policeChargee).toBe(true);
    }

    // 4. Les formules larges défilent dans leur cadre : la page ne déborde pas.
    const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(debordement, 'La page déborde horizontalement').toBeLessThanOrEqual(0);

    // 5. Lien vers le formulaire de retours : dans le pied de page, et sous chaque exercice,
    //    nouvel onglet sécurisé, « Page concernée » préremplie avec l'URL complète.
    const urlPage = new URL(page.url());
    const pageCourante = urlPage.origin + urlPage.pathname;
    const verifierLien = async (lien: ReturnType<Page['locator']>, attendu: string) => {
      await expect(lien).toHaveAttribute('target', '_blank');
      await expect(lien).toHaveAttribute('rel', 'noopener noreferrer');
      const href = async () => new URL((await lien.getAttribute('href'))!);
      expect((await href()).origin + (await href()).pathname).toBe(FORMULAIRE_RETOURS.url);
      // L'URL complète est posée par un script après le chargement : on lui laisse le temps.
      await expect.poll(async () => (await href()).searchParams.get(FORMULAIRE_RETOURS.champs.page)).toBe(attendu);
    };
    const pied = page.locator('footer a[data-retour]');
    await expect(pied).toHaveCount(1);
    await expect(pied).toHaveText(/Signaler une erreur ou faire une suggestion/);
    await verifierLien(pied, pageCourante);
    for (const exo of await page.locator(EXO_SITE).all()) {
      const lien = exo.locator('a[data-retour]');
      await expect(lien).toHaveCount(1);
      await expect(lien).toHaveText(/Une erreur dans cet exercice\s?\?\s?Signale-la/);
      await verifierLien(lien, `${pageCourante}#${await exo.getAttribute('id')}`);
    }

    const nom = url === '/' ? 'accueil' : url.replace(/^\/|\/$/g, '').replace(/\//g, '__');
    await page.screenshot({ path: `test-results/captures/${info.project.name}/${nom}.png`, fullPage: true });
  });
}

test.describe('parcours : accueil, puis Première, puis Mathématiques, puis chapitre', () => {
  test('accueil : le choix de la classe vient d’abord, sans bandeau ni liste de chapitres', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.encart-en-avant')).toHaveCount(0);
    await expect(page.locator('.chapitres-compacts')).toHaveCount(0);
    const titres = (await page.locator('main h2').allInnerTexts()).map((t) => t.trim());
    expect(titres).toEqual(['Choisis ta classe', 'Comment travailler un chapitre', 'S’entraîner sur de vrais sujets']);

    // Terminale : carte active dès qu'un chapitre est en ligne.
    // Carte choisie par son titre : l'accroche de la carte « Notions » cite aussi Première et Terminale.
    const terminale = page.locator('main a.carte', { has: page.locator('.carte-titre', { hasText: 'Terminale' }) });
    await expect(terminale).toHaveAttribute('href', '/terminale/');
    await expect(terminale).toContainText(/\d+ chapitres? en ligne/);
    await terminale.click();
    await expect(page).toHaveURL(/\/terminale\/$/);
    await expect(page.locator('h1')).toHaveText('Terminale · Spécialité');
    // Toutes les matières de Terminale ont des chapitres : plus de carte « Bientôt disponible ».
    await expect(page.locator('main .carte--bientot')).toHaveCount(0);
    const physiqueTerminale = page.locator('main a.carte', { hasText: 'Physique-chimie' });
    await expect(physiqueTerminale).toHaveAttribute('href', '/terminale/physique-chimie/');
    await expect(physiqueTerminale).toContainText('17 chapitres en ligne');
    const mathsTerminale = page.locator('main a.carte', { hasText: 'Mathématiques' });
    await expect(mathsTerminale).toHaveAttribute('href', '/terminale/maths/');
    await mathsTerminale.click();
    await expect(page.locator('ol.chapitres-compacts .chapitre-compact', { hasText: 'Suites et récurrence' })).toHaveAttribute(
      'href',
      '/terminale/maths/suites/',
    );
    await page.goto('/');

    // Menu du haut inchangé.
    await expect(page.locator('header a[href="/annales/"]')).toBeVisible();
    await expect(page.locator('header [data-ouvrir-recherche]')).toBeVisible();
  });

  test('Notions : une carte à côté des classes, qui mène directement à la liste des notions', async ({ page }) => {
    await page.goto('/');
    const notions = page.locator('main a.carte', { hasText: 'Notions' });
    await expect(notions).toHaveAttribute('href', '/notions/maths/');
    await expect(notions).toContainText('4 notions en ligne');
    await notions.click();

    await expect(page).toHaveURL(/\/notions\/maths\/$/);
    await expect(page.locator('h1')).toHaveText('Notions');
    const fil = (await page.locator('.fil li').allInnerTexts()).map((t) => t.replace('›', '').trim());
    expect(fil).toEqual(['Accueil', 'Notions']);
    const liens = page.locator('ol.chapitres-compacts .chapitre-compact');
    await expect(liens).toHaveCount(4);
    await expect(liens.first()).toHaveAttribute('href', '/notions/maths/sommes/');
    await expect(liens.nth(1)).toHaveAttribute('href', '/notions/maths/systemes-equations/');
    await expect(liens.nth(2)).toHaveAttribute('href', '/notions/maths/quantificateurs/');
    await expect(liens.nth(3)).toHaveAttribute('href', '/notions/maths/implication/');

    // Page d'une notion : pas d'étape « Maths » dans le fil, pas de numéro de chapitre, les cinq onglets.
    await liens.first().click();
    await expect(page).toHaveURL(/\/notions\/maths\/sommes\/$/);
    const filNotion = (await page.locator('.fil li').allInnerTexts()).map((t) => t.replace('›', '').trim());
    expect(filNotion).toEqual(['Accueil', 'Notions', 'Les sommes et le symbole Σ']);
    await expect(page.locator('.fil a', { hasText: 'Notions' })).toHaveAttribute('href', '/notions/maths/');
    await expect(page.locator('.chapitre-entete .surtitre')).toHaveText(/^Notions · Maths$/i);
    await expect(page.locator('.onglets a')).toHaveText([
      'Cours',
      'Fiche de révision',
      'Exercices d’application',
      'Exos type contrôle',
      'Masochiste',
    ]);
  });

  test('Première : choix de la matière, trois cartes de même taille', async ({ page }) => {
    await page.goto('/');
    await page.locator('main a.carte', { has: page.locator('.carte-titre', { hasText: 'Première' }) }).click();

    await expect(page).toHaveURL(/\/premiere\/$/);
    await expect(page.locator('h1')).toHaveText('Première · Spécialité');
    await expect(page.locator('.chapeau')).toHaveText('Choisis une matière.');
    await expect(page.locator('.encart-en-avant')).toHaveCount(0);
    await expect(page.locator('.chapitres-compacts')).toHaveCount(0);
    await expect(page.getByText('Autres matières')).toHaveCount(0);

    const cartes = page.locator('main .grille-cartes .carte');
    await expect(cartes).toHaveCount(3);
    const maths = cartes.filter({ hasText: 'Mathématiques' });
    await expect(maths).toHaveAttribute('href', '/premiere/maths/');
    await expect(maths).toContainText(/\d+ chapitres? en ligne/);
    const physique = cartes.filter({ hasText: 'Physique-chimie' });
    await expect(physique).toHaveAttribute('href', '/premiere/physique-chimie/');
    await expect(physique).toContainText(/\d+ chapitres? en ligne/);
    const si = cartes.filter({ hasText: 'Sciences de l’ingénieur' });
    await expect(si).toHaveAttribute('href', '/premiere/sciences-ingenieur/');
    await expect(si).toContainText(/\d+ chapitres? en ligne/);

    // Même taille sur ordinateur (côte à côte), même largeur sur téléphone (l'une sous l'autre).
    const [a, b, c] = [await maths.boundingBox(), await physique.boundingBox(), await si.boundingBox()];
    for (const autre of [b, c]) {
      expect(Math.abs(a!.width - autre!.width)).toBeLessThanOrEqual(1);
      expect(Math.abs(a!.height - autre!.height)).toBeLessThanOrEqual(1);
    }
  });

  test('Mathématiques : bandeau puis liste numérotée des chapitres', async ({ page }) => {
    await page.goto('/premiere/');
    const carte = page.locator('main a.carte', { hasText: 'Mathématiques' });
    const nbChapitres = Number((await carte.innerText()).match(/(\d+) chapitres? en ligne/)![1]);
    await carte.click();

    await expect(page).toHaveURL(/\/premiere\/maths\/$/);
    await expect(page.locator('h1')).toHaveText('Mathématiques · Première');
    const fil = (await page.locator('.fil li').allInnerTexts()).map((t) => t.replace('›', '').trim());
    expect(fil).toEqual(['Accueil', 'Première', 'Maths']);
    await expect(page.locator('.fil a', { hasText: 'Première' })).toHaveAttribute('href', '/premiere/');

    const encart = page.locator('.encart-en-avant');
    await expect(encart).toContainText('Prépare l’épreuve anticipée de maths');
    await expect(encart.getByRole('link', { name: 'Réviser les automatismes' })).toHaveAttribute(
      'href',
      '/premiere/maths/automatismes/',
    );
    await expect(encart.getByRole('link', { name: 'Voir les sujets zéro' })).toHaveAttribute('href', '/annales/#premiere');
    await expect(page.getByRole('heading', { name: 'Chapitres de Première · Maths' })).toBeVisible();

    // Ordre : titre, bandeau, liste.
    const dansLOrdre = await page.evaluate(() => {
      const els = ['h1', '.encart-en-avant', '.chapitres-compacts'].map((s) => document.querySelector(s)!);
      return els.every((el, i) => i === 0 || Boolean(els[i - 1].compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING));
    });
    expect(dansLOrdre).toBe(true);

    // Autant de chapitres que sur la carte Mathématiques, numérotés 1, 2, 3…
    await expect(page.locator('ol.chapitres-compacts > li')).toHaveCount(nbChapitres);
    const numeros = (await page.locator('ol.chapitres-compacts .chapitre-numero').allInnerTexts()).map(Number);
    expect(numeros).toEqual(Array.from({ length: nbChapitres }, (_, i) => i + 1));
    // Juste après la liste : l'entrée « Exercices personnalisés ».
    await expect(page.locator('ol.chapitres-compacts + ul .chapitre-compact--perso')).toHaveAttribute(
      'href',
      '/premiere/maths/exercices-personnalises/',
    );
    const automatismes = page.locator('.chapitre-compact', { hasText: 'Automatismes' });
    await expect(automatismes).toHaveClass(/chapitre-compact--en-avant/);
    await expect(automatismes).toContainText('Sans calculatrice');

    // Le bouton « retour » du navigateur ramène au choix de la matière.
    await page.goBack();
    await expect(page).toHaveURL(/\/premiere\/$/);
    await expect(page.locator('.chapeau')).toHaveText('Choisis une matière.');
  });

  test('boutons du bandeau : automatismes et sujets zéro', async ({ page }) => {
    await page.goto('/premiere/maths/');
    await page.locator('.encart-en-avant').getByRole('link', { name: 'Réviser les automatismes' }).click();
    await expect(page.locator('h1')).toHaveText('Automatismes');
    await page.goto('/premiere/maths/');
    await page.locator('.encart-en-avant').getByRole('link', { name: 'Voir les sujets zéro' }).click();
    await expect(page).toHaveURL(/\/annales\/#premiere$/);
    await expect(page.locator('#premiere h2')).toContainText('Première');
  });

  test('page de chapitre : le fil d’Ariane ramène à Maths puis à Première', async ({ page }) => {
    await page.goto('/premiere/maths/');
    await page.locator('.chapitre-compact', { hasText: 'Dérivation' }).click();
    await expect(page).toHaveURL(/\/premiere\/maths\/derivation\/$/);

    await page.locator('.fil a', { hasText: 'Maths' }).click();
    await expect(page).toHaveURL(/\/premiere\/maths\/$/);
    await expect(page.locator('h1')).toHaveText('Mathématiques · Première');

    await page.goto('/premiere/maths/derivation/fiche/');
    await page.locator('.fil a', { hasText: 'Première' }).click();
    await expect(page).toHaveURL(/\/premiere\/$/);
    await expect(page.locator('h1')).toHaveText('Première · Spécialité');
  });

  test('téléphone 390 px : rien ne déborde sur l’accueil, Première et Mathématiques', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const url of ['/', '/premiere/', '/premiere/maths/']) {
      await page.goto(url);
      const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(debordement, url).toBeLessThanOrEqual(0);
    }
  });
});

test.describe('recherche', () => {
  async function chercher(page: Page, requete: string) {
    await page.goto('/premiere/maths/derivation/');
    await page.locator('[data-ouvrir-recherche]').first().click();
    await page.locator('#recherche-champ').fill(requete);
    await expect(page.locator('.recherche-etat')).not.toBeEmpty();
  }

  test('résultats avec chapitre, onglet, extrait et formules rendues', async ({ page }, info) => {
    await chercher(page, 'discriminant');
    const resultats = page.locator('.resultat');
    await expect(resultats.first()).toBeVisible();
    await expect(resultats.first().locator('.resultat-chapitre')).not.toBeEmpty();
    await expect(resultats.first().locator('.resultat-onglet')).not.toBeEmpty();
    await expect(resultats.first().locator('.resultat-extrait').first()).not.toBeEmpty();
    expect(await page.locator('.recherche-resultats .katex').count()).toBeGreaterThan(0);
    const texte = await page.locator('.recherche-resultats').innerText();
    expect(texte).not.toMatch(LATEX_BRUT);
    await page.screenshot({ path: `test-results/captures/${info.project.name}/recherche.png` });
  });

  // Quand un mot est absent de l'index, Pagefind se rabat sur le plus long préfixe connu
  // (« litres » → « lit ») : on vérifie donc que le mot lui-même n'apparaît dans aucun extrait.
  async function textesResultats(page: Page) {
    await page.waitForTimeout(300);
    return (await page.locator('.recherche-resultats').innerText()).toLowerCase();
  }

  test('témoin : un mot de l’énoncé est bien trouvé', async ({ page }) => {
    // « carton » apparaît dans l'énoncé de l'exercice de la boîte.
    await chercher(page, 'carton');
    expect(await textesResultats(page)).toContain('carton');
  });

  for (const [requete, chapitre] of [
    ['exponentielle', 'Fonction exponentielle'],
    ['produit scalaire', 'Produit scalaire'],
    ['trigonométrie', 'Trigonométrie'],
    ['probabilités conditionnelles', 'Probabilités conditionnelles'],
    ['jeu équitable', 'Variables aléatoires réelles'],
    ['rendement global', 'Puissances et énergies'],
    ['automatismes', 'Automatismes'],
    ['courbes représentatives', 'Variations et courbes représentatives'],
    ['volume molaire', 'La mole et la quantité de matière'],
    ['intégration par parties', 'Calcul intégral'],
    ['représentation paramétrique', 'Vecteurs, droites et plans de l’espace'],
    ['vecteur normal', 'Orthogonalité et distances dans l’espace'],
    ['triangle de Pascal', 'Combinatoire et dénombrement'],
    ['schéma de Bernoulli', 'Loi binomiale'],
    ['Bienaymé-Tchebychev', 'Sommes de variables aléatoires et loi des grands nombres'],
    ['relation de conjugaison', 'Lentilles minces et images'],
    ['synthèse soustractive', 'Couleurs et vision'],
  ]) {
    test(`la recherche « ${requete} » trouve le chapitre ${chapitre}`, async ({ page }) => {
      await chercher(page, requete);
      await expect(page.locator('.resultat-chapitre', { hasText: chapitre }).first()).toBeVisible();
    });
  }

  test('les corrections ne sont pas indexées', async ({ page }) => {
    // « jupiterocentrique » n'apparaît que dans une correction (« télescopique » est désormais dans le cours sur les sommes).
    await chercher(page, 'jupiterocentrique');
    expect(await textesResultats(page)).not.toContain('jupiterocentrique');
  });

  test('les indices ne sont pas indexés', async ({ page }) => {
    // « équidistants » n'apparaît que dans un indice.
    await chercher(page, 'équidistants');
    expect(await textesResultats(page)).not.toContain('équidistants');
  });
});

test.describe('tri des exercices par difficulté', () => {
  // Niveaux de difficulté (1 = Facile … 4 = Très difficile) des cartes visibles, dans l'ordre affiché.
  const niveaux = (page: Page) =>
    page
      .locator(`${EXO_SITE}:visible`)
      .evaluateAll((els) => els.map((e) => Number((e as HTMLElement).dataset.difficulte)));
  const croissant = (t: number[]) => [...t].sort((a, b) => a - b);

  test('exos type contrôle : du plus facile, du plus difficile, puis retour à l’ordre du chapitre', async ({ page }) => {
    await page.goto('/premiere/maths/suites/exos-controle/');
    const menu = page.getByLabel('Trier les exercices');
    await expect(menu).toBeVisible();
    await expect(menu).toHaveValue('chapitre');
    const ids = () => page.locator(EXO_SITE).evaluateAll((els) => els.map((e) => e.id));
    const ordreChapitre = await ids();

    await menu.selectOption('facile');
    const montee = await niveaux(page);
    expect(montee).toHaveLength(ordreChapitre.length);
    expect(new Set(montee).size).toBeGreaterThan(1);
    expect(montee).toEqual(croissant(montee));

    await menu.selectOption('difficile');
    const descente = await niveaux(page);
    expect(descente).toEqual(croissant(descente).reverse());

    await menu.selectOption('chapitre');
    expect(await ids()).toEqual(ordreChapitre);
  });

  test('exercices d’application : liste à plat pendant le tri, notions ensuite, choix mémorisé', async ({ page }) => {
    await page.goto('/premiere/maths/suites/exercices-application/');
    const menu = page.getByLabel('Trier les exercices');
    const total = await page.locator(EXO_SITE).count();
    const premierChapitre = await page.locator(EXO_SITE).first().getAttribute('id');

    // Une correction ouverte reste ouverte quand les cartes changent de place.
    const exo = page.locator('#app-07-deux-termes-arithmetique');
    await exo.locator('details.correction summary').click();

    await menu.selectOption('facile');
    await expect(page.locator('.titre-notion:visible')).toHaveCount(0);
    await expect(page.locator('[data-notions]')).toBeHidden();
    await expect(page.locator(`[data-liste-triee] ${EXO_SITE}`)).toHaveCount(total);
    const montee = await niveaux(page);
    expect(montee).toEqual(croissant(montee));
    await expect(exo.locator('details.correction')).toHaveAttribute('open', '');

    // Le choix est retenu d'une page à l'autre.
    await page.reload();
    await expect(menu).toHaveValue('facile');
    await expect(page.locator('.titre-notion:visible')).toHaveCount(0);

    await menu.selectOption('chapitre');
    await expect(page.locator('.titre-notion').first()).toBeVisible();
    await expect(page.locator('[data-notions]')).toBeVisible();
    await expect(page.locator(`[data-liste-triee] ${EXO_SITE}`)).toHaveCount(0);
    await expect(page.locator(EXO_SITE).first()).toHaveAttribute('id', premierChapitre!);
    await page.reload();
    await expect(menu).toHaveValue('chapitre');
  });
});

test.describe('exercices faits', () => {
  const progression = (page: Page) => page.locator('[data-progression] [data-progression-texte]');

  test('cocher un exercice : carte marquée, compteur à jour, choix retenu au rechargement', async ({ page }) => {
    await page.goto('/premiere/maths/second-degre/exos-controle/');
    const total = await page.locator(EXO_SITE).count();
    await expect(progression(page)).toHaveText(`0 exercice fait sur ${total}`);

    const exo = page.locator(EXO_SITE).nth(1);
    const caseFait = page.getByRole('checkbox', { name: 'Fait : Exercice 2' });
    await expect(caseFait).not.toBeChecked();
    await caseFait.check();
    await expect(exo).toHaveAttribute('data-fait', '');
    await expect(progression(page)).toHaveText(`1 exercice fait sur ${total}`);
    await page.getByRole('checkbox', { name: 'Fait : Exercice 3' }).check();
    await expect(progression(page)).toHaveText(`2 exercices faits sur ${total}`);

    // Le choix est retenu d'une visite à l'autre.
    await page.reload();
    await expect(caseFait).toBeChecked();
    await expect(exo).toHaveAttribute('data-fait', '');
    await expect(progression(page)).toHaveText(`2 exercices faits sur ${total}`);

    // Décocher : la carte redevient normale.
    await caseFait.uncheck();
    await expect(exo).not.toHaveAttribute('data-fait');
    await expect(progression(page)).toHaveText(`1 exercice fait sur ${total}`);

    // Le tri par difficulté déplace les cartes sans perdre les coches.
    await page.getByLabel('Trier les exercices').selectOption('difficile');
    await expect(page.getByRole('checkbox', { name: 'Fait : Exercice 3' })).toBeChecked();
    await expect(progression(page)).toHaveText(`1 exercice fait sur ${total}`);
  });

  test('tout cocher : le compteur le dit', async ({ page }) => {
    await page.goto('/premiere/maths/derivation/exos-controle/');
    const total = await page.locator(EXO_SITE).count();
    for (const caseFait of await page.locator(`${EXO_SITE} input[data-exo-fait]`).all()) await caseFait.check();
    await expect(progression(page)).toHaveText(`Tous les exercices sont faits (${total} sur ${total})`);
  });
});

// Chapitres qui ont un onglet « Masochiste » (exos très difficiles), ajoutés par lots.
const CHAPITRES_MASOCHISTES = [
  'premiere/maths/second-degre',
  'premiere/maths/suites',
  'premiere/maths/probabilites-conditionnelles',
  'premiere/maths/derivation',
  'premiere/maths/variables-aleatoires',
  'premiere/maths/exponentielle',
  'premiere/maths/trigonometrie',
  'premiere/maths/produit-scalaire',
  'premiere/maths/variations-courbes',
  'terminale/maths/suites',
  'terminale/maths/limites-fonctions',
  'terminale/maths/continuite',
  'terminale/maths/derivation-convexite',
  'terminale/maths/logarithme',
  'terminale/maths/sinus-cosinus',
  'terminale/maths/primitives-equations-differentielles',
  'terminale/maths/calcul-integral',
  'terminale/maths/denombrement',
  'terminale/maths/loi-binomiale',
  'terminale/maths/sommes-variables-aleatoires',
  'terminale/maths/vecteurs-droites-plans-espace',
  'terminale/maths/orthogonalite-espace',
  'terminale/maths-expertes/nombres-complexes-algebrique',
  'terminale/maths-expertes/nombres-complexes-geometrie',
  'terminale/maths-expertes/nombres-complexes-exponentielle',
  'terminale/maths-expertes/divisibilite-congruences',
  'terminale/maths-expertes/pgcd-bezout-gauss',
  'terminale/maths-expertes/nombres-premiers',
  'terminale/maths-expertes/calcul-matriciel',
  'terminale/maths-expertes/graphes-et-chaines-de-markov',
  'premiere/physique-chimie/cohesion-et-solubilite',
  'premiere/physique-chimie/couleurs-et-vision',
  'premiere/physique-chimie/dosages',
  'premiere/physique-chimie/energie-electrique',
  'premiere/physique-chimie/energie-mecanique',
  'premiere/physique-chimie/evolution-systeme-chimique',
  'premiere/physique-chimie/fluides-au-repos',
  'premiere/physique-chimie/interactions-et-champs',
  'premiere/physique-chimie/lentilles-et-images',
  'premiere/physique-chimie/lewis-et-geometrie',
  'premiere/physique-chimie/lumiere-ondes-et-photons',
  'premiere/physique-chimie/molecules-organiques',
  'premiere/physique-chimie/mouvement-et-forces',
  'premiere/physique-chimie/ondes-mecaniques',
  'premiere/physique-chimie/oxydo-reduction',
  'premiere/physique-chimie/quantite-de-matiere',
  'premiere/physique-chimie/synthese-et-combustions',
  'notions/maths/sommes',
  'notions/maths/systemes-equations',
  'notions/maths/quantificateurs',
  'notions/maths/implication',
];

test.describe('onglet « Masochiste »', () => {
  for (const chapitre of CHAPITRES_MASOCHISTES) {
    test(`${chapitre} : dernier onglet, que des exercices très difficiles`, async ({ page }) => {
      await page.goto(`/${chapitre}/`);
      const onglets = page.locator('.onglets a');
      await expect(onglets.last()).toHaveText('Masochiste');
      await onglets.filter({ hasText: 'Masochiste' }).click();
      await expect(page).toHaveURL(new RegExp(`/${chapitre}/masochiste/$`));
      // L'URL change avant la fin du chargement : on attend la page complète avant de compter les exos.
      await page.waitForLoadState();
      await expect(page.locator('.onglets a[aria-current="page"]')).toHaveText('Masochiste');
      await expect(page.locator('.onglet-intro')).toContainText('Pour ceux qui aiment souffrir');

      const exos = page.locator(EXO_SITE);
      await expect(exos.first()).toBeVisible();
      const total = await exos.count();
      expect(total).toBeGreaterThanOrEqual(3);
      await expect(page.locator('[data-progression] [data-progression-texte]')).toHaveText(`0 exercice fait sur ${total}`);
      for (const exo of await exos.all()) {
        await expect(exo).toHaveAttribute('data-difficulte', '4');
        await expect(exo.locator('.badge').first()).toContainText('Très difficile');
        // Correction au format des exos type contrôle : démarche d'abord, « À retenir » à la fin.
        const correction = exo.locator('.correction-contenu');
        await expect(correction.locator('blockquote').first()).toContainText('Démarche');
        await expect(correction).toContainText('À retenir');
      }
    });
  }

  test('les autres chapitres n’ont pas d’onglet « Masochiste »', async ({ page }) => {
    for (const url of ['/premiere/maths/automatismes/', '/premiere/sciences-ingenieur/puissances-et-energies/']) {
      await page.goto(url);
      await expect(page.locator('.onglets a', { hasText: 'Masochiste' })).toHaveCount(0);
      const reponse = await page.goto(`${url}masochiste/`);
      expect(reponse?.status(), url).toBe(404);
    }
  });

  test('cinq onglets : une ligne sur ordinateur, le dernier sur toute la largeur sur téléphone', async ({ page }, info) => {
    await page.goto('/premiere/maths/exponentielle/masochiste/');
    const boites = await page
      .locator('.onglets li')
      .evaluateAll((els) => els.map((e) => e.getBoundingClientRect()).map((r) => ({ y: Math.round(r.y), largeur: r.width })));
    expect(boites).toHaveLength(5);
    if (info.project.name === 'ordinateur') {
      expect(new Set(boites.map((b) => b.y)).size).toBe(1);
    } else {
      // Deux colonnes, puis « Masochiste » seul sur la dernière ligne, en pleine largeur.
      expect(boites[4].y).toBeGreaterThan(boites[3].y);
      expect(boites[4].largeur).toBeGreaterThan(1.8 * boites[0].largeur);
    }
    const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(debordement).toBeLessThanOrEqual(0);
  });
});

test('plus d’onglet « Exos bordel » : les anciennes pages n’existent plus', async ({ page }) => {
  for (const chapitre of ['variables-aleatoires', 'second-degre', 'derivation', 'suites']) {
    await page.goto(`/premiere/maths/${chapitre}/`);
    await expect(page.locator('.onglets a', { hasText: 'Exos bordel' })).toHaveCount(0);
    const reponse = await page.goto(`/premiere/maths/${chapitre}/exos-bordel/`);
    expect(reponse?.status(), chapitre).toBe(404);
  }
});

test.describe('schémas du cours', () => {
  test('La mole : neuf schémas lisibles, légendes avec formules rendues', async ({ page }) => {
    await page.goto('/premiere/physique-chimie/quantite-de-matiere/');
    const schemas = page.locator('figure.schema');
    await expect(schemas).toHaveCount(9);
    const largeurPage = await page.evaluate(() => document.documentElement.clientWidth);
    for (const schema of await schemas.all()) {
      // Le dessin occupe une largeur lisible, sans dépasser de la page.
      const boite = (await schema.locator('svg').first().boundingBox())!;
      expect(boite.width).toBeGreaterThan(250);
      expect(boite.x + boite.width).toBeLessThanOrEqual(largeurPage);
      // Légende présente, sans nom de commande LaTeX resté visible (\mathrm perdu, par exemple).
      const legende = await schema.locator('figcaption').innerText();
      expect(legende.length).toBeGreaterThan(20);
      expect(legende).not.toMatch(/mathrm|\|\$/);
    }
    // Les formules des légendes sont rendues par KaTeX.
    await expect(schemas.first().locator('figcaption .katex').first()).toBeVisible();
  });

  // Derniers chapitres de maths : graphiques, figures de l'espace, arbres et diagrammes.
  for (const [url, nombre] of [
    ['/premiere/maths/variables-aleatoires/', 4],
    ['/premiere/sciences-ingenieur/puissances-et-energies/', 4],
    ['/premiere/sciences-ingenieur/mouvements-et-cinematique/', 3],
    ['/premiere/sciences-ingenieur/actions-mecaniques-et-statique/', 3],
    ['/premiere/sciences-ingenieur/circuits-electriques/', 3],
    ['/premiere/sciences-ingenieur/information-numerique/', 3],
    ['/terminale/sciences-ingenieur/dynamique/', 3],
    ['/terminale/sciences-ingenieur/resistance-des-materiaux/', 3],
    ['/terminale/sciences-ingenieur/systemes-asservis/', 3],
    ['/terminale/sciences-ingenieur/reseaux-et-transmission/', 3],
    ...[
      'acides-et-bases',
      'methodes-physiques-d-analyse',
      'titrages',
      'cinetique-chimique',
      'transformations-nucleaires',
      'sens-d-evolution-et-piles',
      'force-des-acides-et-des-bases',
      'electrolyse',
      'synthese-organique',
      'decrire-un-mouvement',
      'mouvement-dans-un-champ-uniforme',
      'satellites-et-planetes',
      'mecanique-des-fluides',
      'thermodynamique',
      'phenomenes-ondulatoires',
      'lunette-et-photons',
      'circuit-rc',
    ].map((dossier) => [`/terminale/physique-chimie/${dossier}/`, 3] as const),
    ['/terminale/maths/calcul-integral/', 4],
    ['/terminale/maths/vecteurs-droites-plans-espace/', 3],
    ['/terminale/maths/orthogonalite-espace/', 3],
    ['/terminale/maths/denombrement/', 2],
    ['/terminale/maths/loi-binomiale/', 2],
    ['/terminale/maths/sommes-variables-aleatoires/', 1],
    // Courbes, droites, cercles et cercle trigonométrique.
    ['/premiere/maths/automatismes/', 2],
    ['/premiere/maths/second-degre/', 3],
    ['/premiere/maths/derivation/', 3],
    ['/premiere/maths/variations-courbes/', 2],
    ['/premiere/maths/exponentielle/', 2],
    ['/premiere/maths/suites/', 2],
    ['/premiere/maths/produit-scalaire/', 4],
    ['/premiere/maths/trigonometrie/', 6],
    ['/terminale/maths/suites/', 2],
    ['/terminale/maths/limites-fonctions/', 2],
    ['/terminale/maths/continuite/', 2],
    ['/terminale/maths/derivation-convexite/', 3],
    ['/terminale/maths/logarithme/', 2],
    ['/terminale/maths/sinus-cosinus/', 5],
    ['/terminale/maths/primitives-equations-differentielles/', 3],
    // Rubrique « Notions ».
    ['/notions/maths/sommes/', 3],
    ['/notions/maths/systemes-equations/', 3],
    ['/notions/maths/quantificateurs/', 3],
    ['/notions/maths/implication/', 3],
  ] as const) {
    test(`${url} : ${nombre} schéma(s) lisible(s), légendes avec formules rendues`, async ({ page }) => {
      await page.goto(url);
      const schemas = page.locator('figure.schema');
      await expect(schemas).toHaveCount(nombre);
      const largeurPage = await page.evaluate(() => document.documentElement.clientWidth);
      for (const schema of await schemas.all()) {
        const boite = (await schema.locator('svg').first().boundingBox())!;
        expect(boite.width).toBeGreaterThan(250);
        expect(boite.x + boite.width).toBeLessThanOrEqual(largeurPage);
        const legende = await schema.locator('figcaption').innerText();
        expect(legende.length).toBeGreaterThan(20);
        expect(legende).not.toMatch(LATEX_BRUT);
        await expect(schema.locator('figcaption .katex').first()).toBeVisible();
      }
    });
  }

  // Physique : optique et couleurs (certaines légendes n'ont pas de formule).
  for (const [url, nombre] of [
    ['/premiere/physique-chimie/lentilles-et-images/', 6],
    ['/premiere/physique-chimie/couleurs-et-vision/', 7],
  ] as const) {
    test(`${url} : ${nombre} schémas lisibles, sans LaTeX brut dans les légendes`, async ({ page }) => {
      await page.goto(url);
      const schemas = page.locator('figure.schema');
      await expect(schemas).toHaveCount(nombre);
      const largeurPage = await page.evaluate(() => document.documentElement.clientWidth);
      for (const schema of await schemas.all()) {
        const boite = (await schema.locator('svg').first().boundingBox())!;
        expect(boite.width).toBeGreaterThan(250);
        expect(boite.x + boite.width).toBeLessThanOrEqual(largeurPage);
        const legende = await schema.locator('figcaption').innerText();
        expect(legende.length).toBeGreaterThan(20);
        expect(legende).not.toMatch(LATEX_BRUT);
      }
      await expect(schemas.first().locator('figcaption .katex').first()).toBeVisible();
    });
  }

  test('les flèches de vecteurs des légendes gardent le rendu de KaTeX, même en sombre', async ({ page }) => {
    // Les styles du dessin ne doivent pas toucher les petits SVG de KaTeX (\overrightarrow, \sqrt) :
    // sinon ils prennent toute la largeur et le fond clair, et deviennent des pavés blancs.
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/premiere/maths/produit-scalaire/');
    const fleche = page.locator('figure.schema figcaption .katex svg').first();
    await expect(fleche).toBeVisible();
    const style = await fleche.evaluate((svg) => {
      const calcule = getComputedStyle(svg);
      return { fond: calcule.backgroundColor, largeur: svg.getBoundingClientRect().width };
    });
    expect(style.fond).toBe('rgba(0, 0, 0, 0)');
    expect(style.largeur).toBeLessThan(60);
  });
});

test.describe('thème sombre', () => {
  const COURS = '/premiere/physique-chimie/lumiere-ondes-et-photons/';
  const fondPage = (page: Page) => page.evaluate(() => getComputedStyle(document.body).backgroundColor);

  test('suit le système par défaut, puis le bouton du bandeau, et mémorise le choix', async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: 'light' });
    await page.goto(COURS);
    const bouton = page.getByRole('button', { name: 'Mode sombre' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(bouton).toHaveAttribute('aria-pressed', 'false');
    expect(await fondPage(page)).toBe('rgb(255, 255, 255)');

    // Sans choix mémorisé, le thème suit le réglage du système, même en cours de visite.
    await page.emulateMedia({ colorScheme: 'dark' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');

    // Le bouton bascule et le choix survit au rechargement, même contre le système.
    await bouton.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(bouton).toHaveAttribute('aria-pressed', 'true');
    expect(await fondPage(page)).toBe('rgb(14, 22, 34)');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.getByRole('button', { name: 'Mode sombre' })).toHaveAttribute('aria-pressed', 'true');

    // En sombre : texte clair, schémas sur fond clair avec leur palette d'origine.
    const couleurs = await page.evaluate(() => {
      const svg = document.querySelector('.schema svg')!;
      return {
        texte: getComputedStyle(document.querySelector('.prose')!).color,
        fondSchema: getComputedStyle(svg).backgroundColor,
        texteSchema: getComputedStyle(svg.querySelector('text')!).fill,
      };
    });
    expect(couleurs.texte).toBe('rgb(227, 232, 239)');
    expect(couleurs.fondSchema).toBe('rgb(245, 247, 251)');
    expect(couleurs.texteSchema).toBe('rgb(24, 33, 47)');
    const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(debordement).toBeLessThanOrEqual(0);
    await page.screenshot({ path: `test-results/captures/${info.project.name}/theme-sombre-cours.png`, fullPage: true });

    await page.emulateMedia({ colorScheme: 'dark' });
    await page.getByRole('button', { name: 'Mode sombre' }).click();
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  });

  test('système en sombre : la page s’ouvre directement en sombre', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await fondPage(page)).toBe('rgb(14, 22, 34)');
  });
});

test.describe('rubrique « LLG » : exercices du niveau des grands lycées', () => {
  const NIVEAUX = [
    { slug: 'premiere', nom: 'Première', matiere: '/premiere/maths/', nb: 10 },
    { slug: 'terminale', nom: 'Terminale', matiere: '/terminale/maths/', nb: 13 },
    { slug: 'maths-expertes', nom: 'Maths expertes', matiere: '/terminale/maths-expertes/', nb: 8 },
  ];

  test('accueil : une carte qui mène au choix du niveau', async ({ page }) => {
    await page.goto('/');
    const carte = page.locator('main a.carte', { has: page.locator('.carte-titre', { hasText: 'LLG' }) });
    await expect(carte).toHaveAttribute('href', '/llg/');
    await expect(carte).toContainText('31 exercices en ligne');
    await carte.click();
    await expect(page).toHaveURL(/\/llg\/$/);
    const niveaux = page.locator('main a.carte');
    await expect(niveaux).toHaveCount(3);
    for (const [i, { slug, nom, nb }] of NIVEAUX.entries()) {
      await expect(niveaux.nth(i)).toHaveAttribute('href', `/llg/${slug}/`);
      await expect(niveaux.nth(i).locator('.carte-titre')).toHaveText(nom);
      await expect(niveaux.nth(i)).toContainText(`${nb} exercices`);
    }
    // Les exercices ne sont pas présentés comme de vrais sujets de ces lycées.
    await expect(page.locator('main')).toContainText('aucun lien avec ces établissements');
  });

  for (const { slug, nom, matiere, nb } of NIVEAUX) {
    test(`${nom} : exercices difficiles, par chapitre, avec durée, indices, correction et PDF`, async ({ page, request }) => {
      // Entrée depuis la liste des chapitres de la matière.
      await page.goto(matiere);
      await page.locator('.chapitre-compact--llg').click();
      await expect(page).toHaveURL(new RegExp(`/llg/${slug}/$`));

      const exos = page.locator(EXO_SITE);
      await expect(exos).toHaveCount(nb);
      for (const exo of await exos.all()) {
        await expect(exo.locator('.exo-meta')).toContainText(/Difficile|Très difficile/);
        await expect(exo.locator('.exo-meta')).toContainText('Durée estimée');
        await expect(exo.locator('.btn-indice')).toHaveCount(1);
        await expect(exo.locator('.correction-contenu')).toContainText('À retenir.');
        await expect(exo.locator('.correction-contenu blockquote').first()).toContainText('Démarche.');
      }
      // Chaque lien du sommaire mène à un chapitre de la page.
      const ancres = await page
        .locator('ul.notions a')
        .evaluateAll((liens) => liens.map((a) => Boolean(document.querySelector(a.getAttribute('href')!))));
      expect(ancres.length).toBeGreaterThan(0);
      expect(ancres.every(Boolean)).toBe(true);

      const lien = page.locator('a[data-pdf]');
      await expect(lien).toHaveAttribute('href', `/pdf/llg/${slug}.pdf`);
      const reponse = await request.get(`/pdf/llg/${slug}.pdf`);
      expect(reponse.status()).toBe(200);
      expect((await reponse.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });
  }

  test('les exercices LLG ne sont pas dans les onglets des chapitres', async ({ page }) => {
    for (const onglet of ['exercices-application', 'exos-controle', 'masochiste']) {
      await page.goto(`/terminale/maths/suites/${onglet}/`);
      await expect(page.locator(EXO_SITE).first()).toBeVisible();
      await expect(page.locator('main')).not.toContainText('La moyenne finit toujours par suivre');
    }
    // Pas d'entrée « LLG » dans une matière sans exercice de la rubrique.
    await page.goto('/premiere/physique-chimie/');
    await expect(page.locator('.chapitre-compact--llg')).toHaveCount(0);
  });
});

test.describe('rubrique « Road to Olympiades » : préparation aux Olympiades de Première', () => {
  const ETAPES = [10, 10, 10, 10, 10, 8];

  test('accueil et Première : on arrive à la liste des étapes', async ({ page }) => {
    await page.goto('/');
    const carte = page.locator('main a.carte', { has: page.locator('.carte-titre', { hasText: 'Road to Olympiades' }) });
    await expect(carte).toHaveAttribute('href', '/olympiades/');
    await expect(carte).toContainText('58 exercices en ligne');

    await page.goto('/premiere/maths/');
    await page.locator('.chapitre-compact--olympiades').click();
    await expect(page).toHaveURL(/\/olympiades\/$/);
    const etapes = page.locator('.olympiades-etapes a.chapitre-compact');
    await expect(etapes).toHaveCount(6);
    for (const i of ETAPES.keys()) await expect(etapes.nth(i)).toHaveAttribute('href', `/olympiades/etape-${i + 1}/`);
    await expect(etapes.last()).toContainText('Exercices 51 à 58');
    // Les exercices ne sont pas présentés comme des sujets officiels.
    await expect(page.locator('main')).toContainText('ce ne sont pas des sujets officiels');

    // La rubrique concerne les maths de Première : pas d'entrée ailleurs.
    await page.goto('/terminale/maths/');
    await expect(page.locator('.chapitre-compact--olympiades')).toHaveCount(0);
  });

  for (const [jour, texte] of [
    ['2027-03-01T10:00:00+01:00', /9/],
    ['2027-03-10T07:00:00+01:00', /./],
    ['2027-03-11T10:00:00+01:00', null],
  ] as const) {
    test(`compte à rebours, vu le ${jour.slice(0, 10)}`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(jour));
      await page.goto('/olympiades/');
      const jours = page.locator('[data-jours]');
      if (texte) await expect(jours).toHaveText(texte);
      else await expect(jours).toBeHidden();
    });
  }

  for (const [i, nb] of ETAPES.entries()) {
    test(`étape ${i + 1} : exercices dans l’ordre, thème, durée, indices, correction et PDF`, async ({ page, request }) => {
      await page.goto(`/olympiades/etape-${i + 1}/`);
      await expect(page.locator('ul.outils li')).not.toHaveCount(0);
      const exos = page.locator(EXO_SITE);
      await expect(exos).toHaveCount(nb);
      for (const exo of await exos.all()) {
        const meta = exo.locator('.exo-meta');
        await expect(meta).toContainText('Thème');
        await expect(meta).toContainText('Durée estimée');
        await expect(exo.locator('.btn-indice')).toHaveCount(1);
        await expect(exo.locator('.correction-contenu')).toContainText('À retenir.');
        await expect(exo.locator('.correction-contenu blockquote').first()).toContainText('Démarche.');
      }

      // La difficulté ne redescend jamais au cours d'une étape.
      const difficultes = await exos.evaluateAll((l) => l.map((e) => Number((e as HTMLElement).dataset.difficulte)));
      expect(difficultes).toEqual([...difficultes].sort((a, b) => a - b));

      const lien = page.locator('a[data-pdf]');
      await expect(lien).toHaveAttribute('href', `/pdf/olympiades/etape-${i + 1}.pdf`);
      const reponse = await request.get(`/pdf/olympiades/etape-${i + 1}.pdf`);
      expect(reponse.status()).toBe(200);
      expect((await reponse.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });
  }
});

test.describe('PDF des cours, des fiches et des exercices', () => {
  const ONGLETS_PDF = [
    { url: '/terminale/maths/logarithme/', pdf: '/pdf/terminale/maths/logarithme/cours.pdf' },
    { url: '/premiere/maths/suites/fiche/', pdf: '/pdf/premiere/maths/suites/fiche.pdf' },
    { url: '/premiere/physique-chimie/dosages/fiche/', pdf: '/pdf/premiere/physique-chimie/dosages/fiche.pdf' },
    { url: '/premiere/physique-chimie/quantite-de-matiere/', pdf: '/pdf/premiere/physique-chimie/quantite-de-matiere/cours.pdf' },
    { url: '/premiere/maths/second-degre/exercices-application/', pdf: '/pdf/premiere/maths/second-degre/exercices-application.pdf' },
    { url: '/terminale/maths/logarithme/exos-controle/', pdf: '/pdf/terminale/maths/logarithme/exos-controle.pdf' },
    { url: '/terminale/maths/logarithme/masochiste/', pdf: '/pdf/terminale/maths/logarithme/masochiste.pdf' },
    { url: '/premiere/physique-chimie/dosages/exos-controle/', pdf: '/pdf/premiere/physique-chimie/dosages/exos-controle.pdf' },
  ];

  for (const { url, pdf } of ONGLETS_PDF) {
    test(`${url} : bouton « Télécharger en PDF »`, async ({ page, request }) => {
      await page.goto(url);
      const lien = page.locator('a[data-pdf]');
      await expect(lien).toBeVisible();
      await expect(lien).toHaveText('Télécharger en PDF');
      await expect(lien).toHaveAttribute('href', pdf);
      await expect(lien).toHaveAttribute('download', / - .+\.pdf$/);
      await expect(page.locator('.onglet-pdf')).toContainText(/\d+ pages? à imprimer/);
      const reponse = await request.get(pdf);
      expect(reponse.status()).toBe(200);
      expect(reponse.headers()['content-type']).toContain('application/pdf');
      expect((await reponse.body()).subarray(0, 5).toString()).toBe('%PDF-');
    });
  }

  test('chaque cours, chaque fiche et chaque onglet d’exercices non vide propose son PDF', () => {
    const lire = (url: string) => readFileSync(path.join(DIST, url, 'index.html'), 'utf8');
    const cours = pages().filter(
      (p) => /^\/[^/]+\/[^/]+\/[^/]+\/$/.test(p) && lire(p).includes('aria-label="Onglets du chapitre"'),
    );
    expect(cours.length).toBeGreaterThan(40);
    for (const url of cours) expect(lire(url), url).toContain('data-pdf');
    const fiches = pages().filter((p) => /\/fiche\/$/.test(p) && !p.startsWith('/mes-exercices/'));
    expect(fiches.length).toBe(cours.length);
    for (const url of fiches) expect(lire(url), url).toContain('data-pdf');
    const onglets = pages().filter((p) => /\/(exercices-application|exos-controle|masochiste)\/$/.test(p));
    expect(onglets.length).toBeGreaterThan(80);
    for (const url of onglets) {
      const html = lire(url);
      if (!/<article class="exo[ "]/.test(html)) continue;
      expect(html, url).toContain('data-pdf');
    }
  });

  test('les pages d’impression ne sont pas publiées', async ({ page }) => {
    const reponse = await page.goto('/impression/terminale/maths/logarithme/masochiste/');
    expect(reponse?.status()).toBe(404);
  });
});
