// « Mes exercices » : création, validation, persistance, page « Exercices personnalisés »,
// modification, suppression, sauvegarde et restauration, stockage bloqué, sécurité,
// téléphone et mode sombre.
import { readFileSync } from 'node:fs';
import { expect, test, type Page } from '@playwright/test';
import { load as lireYaml } from 'js-yaml';

const CHAPITRE = 'premiere/maths/derivation';

const APPLICATION = {
  titre: 'Dériver un produit (perso)',
  notion: 'Dériver un produit',
  enonce: 'Dériver $f(x) = x^2\\sqrt{x}$ sur $\\interoo{0}{+\\infty}$.',
  indices: ["Pense à $(uv)' = u'v + uv'$.", 'Prends $u(x) = x^2$ et $v(x) = \\sqrt{x}$.'],
  correction: [
    "On a $f'(x) = 2x\\sqrt{x} + \\dfrac{x^2}{2\\sqrt{x}} = \\dfrac{5}{2}x\\sqrt{x}$, avec $0,5 < 1$.",
    '',
    '$$',
    '\\begin{array}{|c|ccc|}',
    '\\hline',
    "x & 0 & & +\\infty \\\\",
    '\\hline',
    "f'(x) & & + & \\\\",
    '\\hline',
    '\\end{array}',
    '$$',
    '',
    '```python',
    'print("dérivée")',
    '```',
    '',
    '- premier point',
    '- second point',
  ].join('\n'),
};

/** Erreurs JavaScript et messages d'erreur de la console pendant le test. */
function surveillerConsole(page: Page) {
  const erreurs: string[] = [];
  page.on('pageerror', (e) => erreurs.push(`pageerror : ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') erreurs.push(`console : ${m.text()}`);
  });
  return erreurs;
}

async function remplirApplication(page: Page, donnees = APPLICATION) {
  await page.goto('/mes-exercices/editer/');
  await page.locator('#champ-chapitre').selectOption(CHAPITRE);
  await page.locator('#champ-titre').fill(donnees.titre);
  await page.locator('#champ-notion').fill(donnees.notion);
  await page.locator('#champ-difficulte').selectOption('Moyen');
  await page.locator('#champ-enonce').fill(donnees.enonce);
  await page.locator('#champ-indice-0').fill(donnees.indices[0]);
  await page.locator('#champ-indice-1').fill(donnees.indices[1]);
  await page.locator('#champ-correction').fill(donnees.correction);
  await expect(page.locator('[data-validation-titre]')).toHaveText(/Exercice complet/);
}

async function enregistrer(page: Page) {
  await page.locator('[data-enregistrer]').click();
  await expect(page).toHaveURL(/\/mes-exercices\/voir\/\?id=/);
  await expect(page.locator('[data-enregistre]')).toBeVisible();
}

test('éditeur : validation en direct, aperçu fidèle, enregistrement et persistance', async ({ page }) => {
  test.slow(); // long scénario : nombreuses navigations
  const erreurs = surveillerConsole(page);
  await page.goto('/mes-exercices/');
  await expect(page.locator('.perso-vide')).toBeVisible();
  await page.getByRole('link', { name: 'Nouvel exercice' }).click();
  await expect(page).toHaveURL(/\/mes-exercices\/editer\/$/);

  // Formulaire vide : enregistrement impossible, messages clairs.
  await expect(page.locator('[data-enregistrer]')).toBeDisabled();
  await expect(page.locator('[data-validation-liste]')).toContainText('Choisis le chapitre principal.');

  await page.locator('#champ-chapitre').selectOption(CHAPITRE);
  await page.locator('#champ-titre').fill('Titre : interdit');
  await expect(page.locator('[data-validation-liste]')).toContainText('ne doit pas contenir « : »');
  await page.locator('#champ-titre').fill(APPLICATION.titre);
  await page.locator('#champ-notion').fill(APPLICATION.notion);
  await page.locator('#champ-enonce').fill(APPLICATION.enonce);
  await page.locator('#champ-correction').fill(APPLICATION.correction);

  // Un seul indice : refusé.
  await page.locator('#champ-indice-0').fill(APPLICATION.indices[0]);
  await expect(page.locator('[data-validation-liste]')).toContainText('au moins deux indices');
  await expect(page.locator('[data-enregistrer]')).toBeDisabled();
  await page.locator('#champ-indice-1').fill(APPLICATION.indices[1]);
  await expect(page.locator('[data-validation-titre]')).toHaveText(/Exercice complet/);
  await expect(page.locator('[data-enregistrer]')).toBeEnabled();

  // Ajouter puis supprimer un indice.
  await page.locator('[data-ajouter-indice]').click();
  await expect(page.locator('[data-liste-indices] textarea')).toHaveCount(3);
  await expect(page.locator('[data-validation-liste]')).toContainText('Un indice est vide');
  await page.locator('[data-retirer="2"]').click();
  await expect(page.locator('[data-liste-indices] textarea')).toHaveCount(2);

  // Aperçu : même carte que le site, KaTeX, tableau, code, liste ; correction masquée.
  const apercu = page.locator('[data-apercu]');
  await expect(apercu.locator('article.exo .badge--perso')).toHaveText('Perso');
  await expect(apercu.locator('.exo-enonce .katex').first()).toBeVisible();
  await expect(apercu.locator('.correction-contenu')).toBeHidden();
  await expect(apercu.locator('.indice:visible')).toHaveCount(0);
  await apercu.locator('.btn-indice').click();
  await expect(apercu.locator('.indice:visible')).toHaveCount(1);
  await expect(apercu.locator('.indice-label').first()).toHaveText('Indice 1 · piste générale');
  await apercu.locator('details.correction > summary').click();
  await expect(apercu.locator('.correction-contenu .arraycolsep').first()).toBeAttached();
  await expect(apercu.locator('.correction-contenu pre code')).toContainText('print("dérivée")');
  await expect(apercu.locator('.correction-contenu ul > li')).toHaveCount(2);
  await expect(apercu.locator('.katex-error')).toHaveCount(0);

  await enregistrer(page);
  await expect(page.locator('[data-titre]')).toHaveText(APPLICATION.titre);
  await page.reload();
  await expect(page.locator('[data-carte] article.exo')).toBeVisible();
  await page.goto('/mes-exercices/');
  await expect(page.locator('.perso-ligne')).toHaveCount(1);
  await expect(page.locator('.perso-chapitre')).toContainText('Dérivation');
  await expect(page.locator('.perso-ligne-titre')).toHaveText(APPLICATION.titre);
  expect(erreurs).toEqual([]);
});

test('plusieurs chapitres : l’exercice indique ses chapitres utilisés dans « Exercices personnalisés »', async ({ page }) => {
  test.slow(); // plusieurs pages à vérifier
  const erreurs = surveillerConsole(page);
  await page.goto('/mes-exercices/editer/');
  await page.locator('#champ-chapitre').selectOption(CHAPITRE);
  await page.locator('input[name="type"][value="controle"]').check();
  await expect(page.locator('#champ-difficulte option')).toHaveText(['Moyen', 'Difficile', 'Très difficile']);
  await expect(page.locator('#champ-notion')).toBeHidden();
  // Le chapitre principal n'est pas proposé parmi les autres chapitres.
  await expect(page.locator(`[data-mobilises] input[value="${CHAPITRE}"]`)).toHaveCount(0);
  await page.locator('#champ-titre').fill('Étude de $g(x) = x^3 - 3x$');
  await page.locator('#champ-difficulte').selectOption('Difficile');
  await page.locator('#champ-enonce').fill('Étudier les variations de $g$ sur $\\R$.');
  await page.locator('#champ-indice-0').fill("Calcule $g'(x)$.");
  await page.locator('#champ-indice-1').fill("$g'(x) = 3(x - 1)(x + 1)$.");
  await page.locator('#champ-correction').fill('$g$ est croissante, décroissante puis croissante.');
  await expect(page.locator('[data-validation-liste]')).toContainText('durée estimée');
  await page.locator('#champ-duree').fill('40');
  await page.locator('[data-mobilises] input[value="premiere/maths/second-degre"]').check();
  await page.locator('[data-mobilises] input[value="premiere/maths/variations-courbes"]').check();
  await expect(page.locator('[data-validation-titre]')).toHaveText(/Exercice complet/);
  await expect(page.locator('[data-apercu] .exo-mobilises')).toHaveText(
    'Chapitres utilisés : Dérivation + Second degré + Variations et courbes représentatives',
  );
  await enregistrer(page);

  await page.goto('/premiere/maths/exercices-personnalises/');
  const zone = page.locator('[data-exercices-perso]');
  await expect(zone).toBeVisible();
  await expect(zone.locator('h2')).toHaveText('Exos type contrôle');
  const carte = zone.locator('article.exo');
  await expect(carte).toHaveCount(1);
  await expect(carte.locator('.exo-meta')).toContainText('Durée estimée : 40 min');
  await expect(carte.locator('.exo-mobilises a')).toHaveText([
    'Dérivation',
    'Second degré',
    'Variations et courbes représentatives',
  ]);
  await expect(carte.locator('.exo-titre .katex')).toBeVisible();
  // Rien dans les pages de chapitre : ni onglet supplémentaire, ni carte perso.
  for (const chapitre of ['derivation', 'second-degre']) {
    await page.goto(`/premiere/maths/${chapitre}/exos-controle/`);
    await expect(page.locator('.onglets li')).toHaveCount(4);
    await expect(page.locator('article.exo[data-exercice-perso]')).toHaveCount(0);
  }
  expect(erreurs).toEqual([]);
});

test('« Exercices personnalisés » à côté des chapitres : vide, puis avec l’exercice (badge, indices, correction)', async ({ page }) => {
  const erreurs = surveillerConsole(page);
  await page.goto('/premiere/maths/');
  // L'entrée suit la liste des chapitres.
  await page.locator('.chapitre-compact--perso').click();
  await expect(page).toHaveURL(/\/premiere\/maths\/exercices-personnalises\/$/);
  await expect(page.locator('h1')).toHaveText('Exercices personnalisés');
  await expect(page.locator('[data-perso-vide]')).toBeVisible();
  await page.locator('[data-perso-vide]').getByRole('link', { name: 'Créer un exercice' }).click();
  await expect(page).toHaveURL(/\/mes-exercices\/editer\/$/);

  await remplirApplication(page);
  await enregistrer(page);
  await page.goto('/premiere/maths/exercices-personnalises/');
  const zone = page.locator('[data-exercices-perso]');
  await expect(zone).toBeVisible();
  await expect(page.locator('[data-perso-vide]')).toBeHidden();
  await expect(zone.locator('h2')).toHaveText('Exercices d’application');
  const carte = zone.locator('article.exo');
  await expect(carte.locator('.exo-numero')).toContainText('Exercice perso 1');
  await expect(carte.locator('.badge--perso')).toHaveText('Perso');
  await expect(carte.locator('.exo-mobilises')).toHaveText('Chapitres utilisés : Dérivation');
  await expect(carte.locator('.correction-contenu')).toBeHidden();
  await carte.locator('.btn-indice').click();
  await expect(carte.locator('.indice:visible')).toHaveCount(1);
  await expect(carte.locator('.katex-error')).toHaveCount(0);
  // Page non indexée, hors de la recherche.
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', /noindex/);
  await expect(page.locator('[data-pagefind-body]')).toHaveCount(0);
  // Les onglets d'exercices du site ne changent pas.
  await page.goto('/premiere/maths/derivation/exercices-application/');
  await expect(page.locator('article.exo[data-exercice-perso]')).toHaveCount(0);
  expect(erreurs).toEqual([]);
});

test('anciens exercices (un chapitre et des slugs) : toujours lus, avec leurs chapitres utilisés', async ({ page, context }) => {
  await context.addInitScript(() => {
    if (localStorage.getItem('mes-exercices-v1')) return;
    const date = '2026-11-01T10:00:00.000Z';
    localStorage.setItem(
      'mes-exercices-v1',
      JSON.stringify({
        version: 1,
        exercices: [
          {
            id: 'ancien-1',
            chapitre: 'premiere/maths/derivation',
            titre: 'Ancien exercice',
            type: 'controle',
            notion: '',
            difficulte: 'Difficile',
            duree_estimee: 30,
            chapitres_mobilises: ['derivation', 'second-degre'],
            enonce: 'Étudier $x^2$.',
            indices: ['Premier indice.', 'Second indice.'],
            correction: 'Correction.',
            cree_le: date,
            modifie_le: date,
          },
        ],
      }),
    );
  });
  await page.goto('/premiere/maths/exercices-personnalises/');
  const carte = page.locator('[data-exercices-perso] article.exo');
  await expect(carte).toHaveCount(1);
  await expect(carte.locator('.exo-mobilises a')).toHaveText(['Dérivation', 'Second degré']);
  await page.goto('/mes-exercices/');
  await expect(page.locator('.perso-ligne-chapitres')).toHaveText('Chapitres utilisés : Dérivation + Second degré');
});

test('fiche « Écrire un exercice » : symboles expliqués, exemples rendus, liens', async ({ page }) => {
  const erreurs = surveillerConsole(page);
  await page.goto('/mes-exercices/');
  await page.getByRole('link', { name: 'Fiche : écrire un exercice' }).click();
  await expect(page).toHaveURL(/\/mes-exercices\/fiche\/$/);
  await expect(page.locator('h1')).toHaveText('Fiche : écrire un exercice');
  for (const id of ['symboles', 'texte', 'boutons', 'structure', 'erreurs']) {
    await expect(page.locator(`#${id} > h2`)).toBeVisible();
  }
  const symboles = (await page.locator('#symboles .symbole').allInnerTexts()).map((s) => s.trim());
  for (const s of ['$', '$$', '\\', '&', '\\\\', '\\hline', '```', '**']) expect(symboles).toContain(s);
  await expect(page.locator('#symboles .rendu-symbole .katex').first()).toBeVisible();
  await expect(page.locator('#texte .aide-exemple-rendu ol ol > li')).toHaveCount(2);
  await expect(page.locator('#boutons .aide-outil-section')).toHaveCount(7);
  await expect(page.locator('#erreurs tbody tr')).toHaveCount(6);
  await expect(page.locator('.katex-error')).toHaveCount(0);

  // Liens vers la fiche depuis l'éditeur et la page « Exercices personnalisés ».
  await page.goto('/mes-exercices/editer/');
  await expect(page.locator('.chapeau-petit a[href="/mes-exercices/fiche/"]')).toBeVisible();
  await page.goto('/premiere/maths/exercices-personnalises/');
  await expect(page.locator('.liens-perso a[href="/mes-exercices/fiche/"]')).toBeVisible();
  expect(erreurs).toEqual([]);
});

test('modifier puis supprimer un exercice', async ({ page }) => {
  await remplirApplication(page);
  await enregistrer(page);
  await page.goto('/mes-exercices/');
  await page.locator('.perso-ligne').getByRole('link', { name: 'Modifier' }).click();
  await expect(page.locator('[data-titre-page]')).toHaveText('Modifier l’exercice');
  await expect(page.locator('#champ-titre')).toHaveValue(APPLICATION.titre);
  await page.locator('#champ-titre').fill('Titre modifié');
  await enregistrer(page);
  await expect(page.locator('[data-titre]')).toHaveText('Titre modifié');

  await page.goto('/mes-exercices/');
  page.once('dialog', (d) => d.accept());
  await page.locator('.perso-ligne').getByRole('button', { name: 'Supprimer' }).click();
  await expect(page.locator('.perso-ligne')).toHaveCount(0);
  await expect(page.locator('[data-statut]')).toContainText('supprimé');
  await page.goto('/premiere/maths/exercices-personnalises/');
  await expect(page.locator('[data-perso-vide]')).toBeVisible();
});

test('sauvegarde .json puis restauration, avec gestion des conflits', async ({ page }, info) => {
  test.slow(); // long scénario : nombreuses navigations
  await remplirApplication(page);
  await enregistrer(page);
  await page.goto('/mes-exercices/');

  const [telechargement] = await Promise.all([page.waitForEvent('download'), page.locator('[data-exporter]').click()]);
  expect(telechargement.suggestedFilename()).toMatch(/^mes-exercices-\d{4}-\d{2}-\d{2}\.json$/);
  const chemin = info.outputPath('sauvegarde.json');
  await telechargement.saveAs(chemin);
  const sauvegarde = JSON.parse(readFileSync(chemin, 'utf8'));
  expect(sauvegarde.exercices).toHaveLength(1);

  // Stockage vidé, puis restauration.
  await page.evaluate(() => localStorage.clear());
  await page.reload();
  await expect(page.locator('.perso-vide')).toBeVisible();
  await page.locator('[data-importer]').setInputFiles(chemin);
  await expect(page.locator('[data-statut]')).toContainText('1 ajouté');
  await expect(page.locator('.perso-ligne-titre')).toHaveText(APPLICATION.titre);

  // Conflit : l'exercice local a changé depuis la sauvegarde.
  await page.locator('.perso-ligne').getByRole('link', { name: 'Modifier' }).click();
  await expect(page.locator('#champ-titre')).toHaveValue(APPLICATION.titre);
  await page.locator('#champ-titre').fill('Version locale');
  await enregistrer(page);
  await page.goto('/mes-exercices/');
  await page.locator('[data-importer]').setInputFiles(chemin);
  await page.locator('[data-dialogue-conflit] button[value="garder"]').click();
  await expect(page.locator('[data-statut]')).toContainText('conservé');
  await expect(page.locator('.perso-ligne-titre')).toHaveText('Version locale');

  await page.locator('[data-importer]').setInputFiles(chemin);
  await page.locator('[data-dialogue-conflit] button[value="remplacer"]').click();
  await expect(page.locator('[data-statut]')).toContainText('1 remplacé');
  await expect(page.locator('.perso-ligne-titre')).toHaveText(APPLICATION.titre);

  await page.locator('[data-importer]').setInputFiles(chemin);
  await expect(page.locator('[data-statut]')).toContainText('1 déjà présent');
});

test('brouillon enregistré automatiquement et export .md au format du site', async ({ page }, info) => {
  await remplirApplication(page);
  await page.reload();
  await expect(page.locator('[data-bandeau-brouillon]')).toBeVisible();
  await expect(page.locator('#champ-titre')).toHaveValue(APPLICATION.titre);
  await expect(page.locator('#champ-indice-1')).toHaveValue(APPLICATION.indices[1]);

  const [telechargement] = await Promise.all([page.waitForEvent('download'), page.locator('[data-exporter-md]').click()]);
  expect(telechargement.suggestedFilename()).toBe('app-perso-deriver-un-produit-perso.md');
  const chemin = info.outputPath('exercice.md');
  await telechargement.saveAs(chemin);
  const md = readFileSync(chemin, 'utf8');
  const frontmatter = lireYaml(md.match(/^---\n([\s\S]*?)\n---\n/)![1]) as Record<string, unknown>;
  expect(frontmatter).toMatchObject({
    titre: APPLICATION.titre,
    type: 'application',
    notion: APPLICATION.notion,
    difficulte: 'Moyen',
    indices: APPLICATION.indices.map((i) => `${i}\n`),
    enonce: `${APPLICATION.enonce}\n`,
    correction: `${APPLICATION.correction}\n`,
  });

  await page.locator('[data-abandonner-brouillon]').click();
  await expect(page.locator('#champ-titre')).toHaveValue('');
  await page.reload();
  await expect(page.locator('[data-bandeau-brouillon]')).toBeHidden();
});

test('boutons de formules : chaque insertion est expliquée, avec un guide détaillé', async ({ page }) => {
  const erreurs = surveillerConsole(page);
  await page.goto('/mes-exercices/editer/');
  const barre = page.locator('[data-outils-pour="champ-enonce"]');
  const aide = page.locator('[data-outils-pour="champ-enonce"] + [data-aide-outil]');
  await expect(aide).toBeHidden();
  for (const libelle of ['Formule', 'Formule centrée', 'Fraction', 'Système', 'Tableau de variations', 'Code Python']) {
    // Curseur en fin de texte : chaque modèle est inséré à la suite (sinon il entoure la sélection).
    await page.locator('#champ-enonce').evaluate((z: HTMLTextAreaElement) => z.setSelectionRange(z.value.length, z.value.length));
    await barre.getByRole('button', { name: libelle, exact: true }).click();
    await expect(aide).toBeVisible();
    await expect(aide.locator('strong')).toContainText(libelle);
    await expect(aide.getByRole('link', { name: 'Comment ça marche ?' })).toBeVisible();
  }
  await expect(page.locator('#champ-enonce')).toHaveValue(/\\dfrac\{a\}\{b\}/);
  await expect(page.locator('#champ-enonce')).toHaveValue(/```python/);

  // Le lien ouvre le guide sur la section du dernier bouton utilisé.
  const guide = page.locator('#aide-formules');
  await expect(guide).not.toHaveAttribute('open', /.*/);
  await aide.getByRole('link', { name: 'Comment ça marche ?' }).click();
  await expect(guide).toHaveAttribute('open', '');
  await expect(page.locator('#aide-python')).toBeInViewport();

  // Guide : une section par bouton + l'aide-mémoire, exemples rendus sans erreur.
  await expect(guide.locator('.aide-outil-section')).toHaveCount(7);
  await expect(guide.locator('.aide-exemple-rendu .katex').first()).toBeVisible();
  await expect(guide.locator('#aide-variations .aide-exemple-rendu .arraycolsep').first()).toBeAttached();
  await expect(guide.locator('.aide-memoire tbody tr')).toHaveCount(20);
  await expect(guide.locator('.katex-error')).toHaveCount(0);

  await aide.getByRole('button', { name: 'Fermer' }).click();
  await expect(aide).toBeHidden();
  expect(erreurs).toEqual([]);
});

test('formule LaTeX incorrecte : enregistrement refusé', async ({ page }) => {
  await remplirApplication(page);
  await page.locator('#champ-enonce').fill('Calculer $\\frac{1}{$ puis conclure.');
  await expect(page.locator('[data-validation-liste]')).toContainText('Formule LaTeX incorrecte');
  await expect(page.locator('[data-enregistrer]')).toBeDisabled();
});

test('sécurité : le HTML écrit dans un exercice n’est jamais exécuté', async ({ page }) => {
  await remplirApplication(page);
  await page.locator('#champ-enonce').fill(
    [
      'Texte <script>window.__xss = 1</script> normal.',
      '',
      '<img src="x" onerror="window.__xss = 2">',
      '',
      '[un lien](javascript:window.__xss=3) et <iframe src="https://example.com"></iframe>',
    ].join('\n'),
  );
  const apercu = page.locator('[data-apercu]');
  await expect(apercu.locator('.exo-enonce')).toContainText('un lien');
  await expect(apercu.locator('script, iframe, img[onerror], [onerror]')).toHaveCount(0);
  await expect(apercu.locator('a[href^="javascript"]')).toHaveCount(0);
  await apercu.locator('.exo-enonce a', { hasText: 'un lien' }).click().catch(() => {});
  expect(await page.evaluate(() => (window as unknown as { __xss?: number }).__xss)).toBeUndefined();
});

test.describe('stockage bloqué par le navigateur', () => {
  test.beforeEach(async ({ context }) => {
    await context.addInitScript(() => {
      Object.defineProperty(window, 'localStorage', {
        configurable: true,
        get() {
          throw new DOMException('Stockage bloqué', 'SecurityError');
        },
      });
    });
  });

  test('messages clairs, aperçu toujours fonctionnel, chapitres inchangés', async ({ page }) => {
    const erreurs = surveillerConsole(page);
    await page.goto('/mes-exercices/');
    await expect(page.locator('[data-alerte-stockage]')).toBeVisible();
    await expect(page.locator('[data-actions]')).toBeHidden();

    await page.goto('/mes-exercices/editer/');
    await expect(page.locator('[data-alerte-stockage]')).toBeVisible();
    await page.locator('#champ-enonce').fill('Calculer $\\dfrac{1}{2} + \\dfrac{1}{3}$.');
    await expect(page.locator('[data-apercu] .exo-enonce .katex').first()).toBeVisible();
    await expect(page.locator('[data-enregistrer]')).toBeDisabled();

    await page.goto('/mes-exercices/voir/?id=abc');
    await expect(page.locator('[data-message]')).toContainText('bloque le stockage');

    await page.goto('/premiere/maths/exercices-personnalises/');
    await expect(page.locator('[data-perso-bloque]')).toBeVisible();
    await expect(page.locator('[data-perso-vide]')).toBeHidden();
    await page.goto('/premiere/maths/derivation/exercices-application/');
    await expect(page.locator('article.exo').first()).toBeVisible();
    expect(erreurs).toEqual([]);
  });
});

test.describe('mode sombre et téléphone', () => {
  test.use({ colorScheme: 'dark' });

  test('l’éditeur reste clair, lisible et sans débordement', async ({ page }, info) => {
    await remplirApplication(page);
    const couleurs = await page.evaluate(() => ({
      fond: getComputedStyle(document.body).backgroundColor,
      zone: getComputedStyle(document.querySelector('#champ-enonce')!).backgroundColor,
      texte: getComputedStyle(document.querySelector('#champ-enonce')!).color,
    }));
    expect(couleurs.fond).toBe('rgb(255, 255, 255)');
    expect(couleurs.zone).toBe('rgb(255, 255, 255)');
    expect(couleurs.texte).not.toBe('rgb(255, 255, 255)');

    for (const largeur of info.project.name === 'mobile' ? [375, 390] : [1280]) {
      await page.setViewportSize({ width: largeur, height: 900 });
      const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      expect(debordement, `largeur ${largeur}`).toBeLessThanOrEqual(0);
    }
    // Sur téléphone, l'aperçu passe sous le formulaire.
    if (info.project.name === 'mobile') {
      const formulaire = await page.locator('[data-formulaire]').boundingBox();
      const apercu = await page.locator('.editeur-apercu').boundingBox();
      expect(apercu!.y).toBeGreaterThan(formulaire!.y + formulaire!.height - 1);
    }
    await page.screenshot({ path: `test-results/captures/${info.project.name}/editeur-sombre.png`, fullPage: true });
  });
});
