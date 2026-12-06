// Calculatrice en panneau flottant : ouverture depuis toutes les pages, saisie au clavier et
// aux touches, Ans, degrés / radians, erreurs, historique mémorisé, fermeture, téléphone.
import { expect, test, type Page } from '@playwright/test';

const PAGES = [
  '/',
  '/terminale/maths/calcul-integral/exos-controle/',
  '/premiere/physique-chimie/lumiere-ondes-et-photons/',
  '/glossaire/',
  '/annales/',
  '/mes-exercices/',
];

async function ouvrir(page: Page) {
  await page.getByRole('button', { name: 'Calculatrice', exact: true }).click();
  const panneau = page.getByRole('dialog', { name: 'Calculatrice' });
  await expect(panneau).toBeVisible();
  return panneau;
}

test.describe('calculatrice', () => {
  for (const chemin of PAGES) {
    test(`s’ouvre en panneau sur ${chemin}`, async ({ page }) => {
      const erreurs: string[] = [];
      page.on('pageerror', (e) => erreurs.push(e.message));
      await page.goto(chemin);
      const panneau = await ouvrir(page);
      await expect(page.getByLabel('Calcul', { exact: true })).toBeFocused();
      // La page reste utilisable derrière : pas de fenêtre modale.
      expect(await page.evaluate(() => document.querySelector('dialog#calculatrice:modal'))).toBeNull();
      await expect(page.getByRole('button', { name: 'Calculatrice', exact: true })).toBeHidden();
      await panneau.getByRole('button', { name: 'Fermer la calculatrice' }).click();
      await expect(panneau).toBeHidden();
      await expect(page.getByRole('button', { name: 'Calculatrice', exact: true })).toBeFocused();
      expect(erreurs).toEqual([]);
    });
  }

  test('clavier : opérations, Entrée, Ans, erreurs et Échap', async ({ page }) => {
    await page.goto('/terminale/maths/calcul-integral/exos-controle/');
    const panneau = await ouvrir(page);
    const champ = page.getByLabel('Calcul', { exact: true });
    const apercu = panneau.locator('.calc-apercu');

    await page.keyboard.type('2+3*4');
    await expect(champ).toHaveValue('2+3×4');
    await expect(apercu).toHaveText('= 14');
    await page.keyboard.press('Enter');
    await expect(champ).toHaveValue('');
    await expect(panneau.locator('.calc-ligne').last()).toContainText('2+3×4= 14');

    // Un calcul qui commence par un opérateur reprend le résultat précédent.
    await page.keyboard.type('/4');
    await expect(champ).toHaveValue('Ans÷4');
    await expect(apercu).toHaveText('= 3,5');
    await page.keyboard.press('Enter');

    await page.keyboard.type('(1.5-0.5)^2');
    await expect(champ).toHaveValue('(1,5−0,5)^2');
    await expect(apercu).toHaveText('= 1');
    await page.keyboard.press('Escape');
    await expect(panneau).toBeHidden();

    await ouvrir(page);
    await champ.fill('1÷0');
    await page.keyboard.press('Enter');
    await expect(apercu).toHaveText('Division par zéro');
    await expect(apercu).toHaveAttribute('data-erreur', '');
    await expect(panneau.locator('.calc-ligne')).toHaveCount(2);

    await champ.fill('6,022×10^23×2');
    await expect(apercu).toHaveText('= 1,2044×10²⁴');
  });

  test('touches : fonctions, degrés et radians, effacement, historique mémorisé', async ({ page }) => {
    await page.goto('/premiere/physique-chimie/lumiere-ondes-et-photons/');
    const panneau = await ouvrir(page);
    const champ = page.getByLabel('Calcul', { exact: true });
    const apercu = panneau.locator('.calc-apercu');
    const touche = (nom: string) => panneau.locator('.calc-touches').getByRole('button', { name: nom, exact: true });

    await expect(panneau.getByRole('button', { name: 'Unité d’angle : degrés' })).toBeVisible();
    for (const t of ['sin', '3', '0', 'parenthèse fermante']) await touche(t).click();
    await expect(champ).toHaveValue('sin(30)');
    await expect(apercu).toHaveText('= 0,5');

    await panneau.getByRole('button', { name: 'Unité d’angle : degrés' }).click();
    await expect(panneau.getByRole('button', { name: 'Unité d’angle : radians' })).toBeVisible();
    await expect(apercu).toHaveText('= −0,9880316241');

    // La touche d'effacement retire « sin( » d'un bloc.
    await touche('Tout effacer').click();
    for (const t of ['racine carrée', '2', 'égal']) await touche(t).click();
    await expect(panneau.locator('.calc-ligne').last()).toContainText('= 1,414213562');
    for (const t of ['carré', 'égal']) await touche(t).click();
    await expect(panneau.locator('.calc-ligne').last()).toContainText('Ans²= 2');
    for (const t of ['sin', 'Effacer']) await touche(t).click();
    await expect(champ).toHaveValue('');

    // Clic sur un calcul précédent : son résultat revient dans le champ.
    await panneau.locator('.calc-ligne').first().click();
    await expect(champ).toHaveValue('1,414213562');

    // Historique et unité d'angle sont gardés d'une page à l'autre.
    await page.goto('/');
    const panneau2 = await ouvrir(page);
    await expect(panneau2.locator('.calc-ligne')).toHaveCount(2);
    await expect(panneau2.getByRole('button', { name: 'Unité d’angle : radians' })).toBeVisible();
    await panneau2.getByRole('button', { name: 'Effacer l’historique' }).click();
    await expect(panneau2.locator('.calc-ligne')).toHaveCount(0);
  });

  test('tient dans l’écran, en clair et en sombre, sans être indexée', async ({ page }, info) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/terminale/maths/calcul-integral/exos-controle/');
    const panneau = await ouvrir(page);
    const boite = (await panneau.boundingBox())!;
    const vue = page.viewportSize()!;
    expect(boite.x).toBeGreaterThanOrEqual(0);
    expect(boite.x + boite.width).toBeLessThanOrEqual(vue.width + 0.5);
    expect(boite.y).toBeGreaterThanOrEqual(0);
    expect(boite.y + boite.height).toBeLessThanOrEqual(vue.height + 0.5);
    if (info.project.name === 'mobile') expect(boite.width).toBeCloseTo(vue.width, 0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    expect(await panneau.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(23, 34, 51)');
    await expect(panneau).toHaveAttribute('data-pagefind-ignore', 'all');
    await page.getByLabel('Calcul', { exact: true }).fill('sin(45)²');
    await page.screenshot({ path: `test-results/captures/${info.project.name}/calculatrice-sombre.png` });

    await page.emulateMedia({ colorScheme: 'light' });
    expect(await panneau.evaluate((el) => getComputedStyle(el).backgroundColor)).toBe('rgb(255, 255, 255)');
    await expect(panneau.locator('.calc-apercu')).toHaveText('= 0,5');
    await page.screenshot({ path: `test-results/captures/${info.project.name}/calculatrice-clair.png` });
  });
});
