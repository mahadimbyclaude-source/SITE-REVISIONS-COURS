// Comptes élèves : page « Mon compte », lien du bandeau et synchronisation de la progression.
// Le site de test est statique (astro preview, sans functions/) : les routes /api/compte/* sont
// remplacées par un faux serveur en mémoire, qui répond comme functions/api/compte/.
import { expect, test, type Page } from '@playwright/test';

const EXOS = '/premiere/maths/second-degre/exos-controle/';

interface FauxServeur {
  connecte: boolean;
  pseudo: string;
  cles: Record<string, string>;
}

async function fauxServeur(page: Page): Promise<FauxServeur> {
  const etat: FauxServeur = { connecte: false, pseudo: 'Eleve', cles: {} };
  await page.route('**/api/compte/**', async (route) => {
    const req = route.request();
    const chemin = new URL(req.url()).pathname.replace('/api/compte/', '');
    const corps = req.postData() ? JSON.parse(req.postData()!) : null;
    const repondre = (status: number, json: unknown) =>
      route.fulfill({ status, contentType: 'application/json; charset=utf-8', body: JSON.stringify(json) });

    if (chemin === 'donnees' && !etat.connecte) return repondre(401, { erreur: 'Non connecté.' });
    if (chemin === 'donnees' && req.method() === 'GET') return repondre(200, { pseudo: etat.pseudo, cles: etat.cles });
    if (chemin === 'donnees' && req.method() === 'PUT') {
      for (const [cle, valeur] of Object.entries(corps.cles as Record<string, string | null>)) {
        if (valeur === null) delete etat.cles[cle];
        else etat.cles[cle] = valeur;
      }
      return repondre(200, { ok: true });
    }
    if (chemin === 'inscription') {
      etat.connecte = true;
      etat.pseudo = corps.pseudo;
      return repondre(201, { pseudo: corps.pseudo, codeSecours: 'ABCD-EFGH-JKMN' });
    }
    if (chemin === 'connexion') {
      if (corps.motDePasse !== 'bon-mot-de-passe') return repondre(401, { erreur: 'Pseudo ou mot de passe incorrect.' });
      etat.connecte = true;
      return repondre(200, { pseudo: etat.pseudo });
    }
    if (chemin === 'deconnexion') {
      etat.connecte = false;
      return repondre(200, { ok: true });
    }
    return repondre(404, { erreur: 'Route inconnue.' });
  });
  return etat;
}

const idsServeur = (s: FauxServeur): string[] => JSON.parse(s.cles['exercices-faits'] ?? '{"ids":[]}').ids;
const idsLocaux = (page: Page): Promise<string[]> =>
  page.evaluate(() => JSON.parse(localStorage.getItem('exercices-faits') ?? '{"ids":[]}').ids);
const caseExo = (page: Page, n: number) => page.getByRole('checkbox', { name: `Fait : Exercice ${n}` });

test.describe('comptes', () => {
  test('sans serveur des comptes : la page le dit, et le lien du bandeau y mène', async ({ page }) => {
    await page.goto('/');
    const lien = page.locator('[data-lien-compte]');
    await expect(lien).toHaveAttribute('title', 'Se connecter');
    await lien.click();
    await expect(page).toHaveURL(/\/compte\/$/);
    await expect(page.getByText('Les comptes ne répondent pas pour le moment.')).toBeVisible();
    await expect(page.locator('[data-compte-deconnecte]')).toBeHidden();
    await expect(page.locator('[data-compte-connecte]')).toBeHidden();
  });

  test('créer un compte : code de secours, et la progression du navigateur passe dans le compte', async ({ page }) => {
    const serveur = await fauxServeur(page);
    await page.goto(EXOS);
    await caseExo(page, 2).check();
    const coche = (await idsLocaux(page))[0];

    await page.goto('/compte/');
    const form = page.locator('[data-form="inscription"]');
    await form.getByLabel('Pseudo').fill('Eleve');
    await form.getByLabel('Mot de passe', { exact: true }).fill('mot-de-passe');
    await form.getByLabel('Mot de passe, encore une fois').fill('autre-chose');
    await form.getByRole('button', { name: 'Créer mon compte' }).click();
    await expect(form.getByRole('alert')).toHaveText('Les deux mots de passe ne sont pas identiques.');

    await form.getByLabel('Mot de passe, encore une fois').fill('mot-de-passe');
    await form.getByRole('button', { name: 'Créer mon compte' }).click();
    await expect(page.locator('[data-code-valeur]')).toHaveText('ABCD-EFGH-JKMN');
    await expect(page.getByRole('heading', { name: 'Compte Eleve' })).toBeVisible();
    const lien = page.locator('[data-lien-compte]');
    await expect(lien).toHaveAttribute('data-connecte', '');
    await expect(lien).toHaveAttribute('title', 'Mon compte (Eleve)');

    // Exercice coché et dernière page vue avant la création du compte : enregistrés dans le compte.
    expect(idsServeur(serveur)).toEqual([coche]);
    expect(JSON.parse(serveur.cles['derniere-visite']).url).toBe(EXOS);
    await page.getByRole('button', { name: 'C’est noté' }).click();
    await expect(page.locator('[data-compte-code]')).toBeHidden();
  });

  test('connecté : une coche part dans le compte, une coche faite ailleurs arrive', async ({ page }) => {
    const serveur = await fauxServeur(page);
    serveur.connecte = true;
    await page.goto('/compte/');
    await expect(page.getByRole('heading', { name: 'Compte Eleve' })).toBeVisible();

    await page.goto(EXOS);
    const id1 = (await caseExo(page, 1).getAttribute('data-exo-fait'))!;
    const id3 = (await caseExo(page, 3).getAttribute('data-exo-fait'))!;
    await caseExo(page, 1).check();
    await expect.poll(() => idsServeur(serveur)).toEqual([id1]);

    // Coché sur un autre appareil : la page suivante le montre.
    serveur.cles['exercices-faits'] = JSON.stringify({ version: 1, ids: [id1, id3].sort() });
    await page.reload();
    await expect(caseExo(page, 3)).toBeChecked();
    await expect(page.locator('[data-progression] [data-progression-texte]')).toContainText('2 exercices faits');

    // Décocher : le compte suit.
    await caseExo(page, 1).uncheck();
    await expect.poll(() => idsServeur(serveur)).toEqual([id3]);
  });

  test('déconnexion puis reconnexion : la progression quitte le navigateur, puis revient', async ({ page }) => {
    const serveur = await fauxServeur(page);
    serveur.connecte = true;
    await page.goto(EXOS);
    const id2 = (await caseExo(page, 2).getAttribute('data-exo-fait'))!;
    serveur.cles['exercices-faits'] = JSON.stringify({ version: 1, ids: [id2] });

    await page.goto('/compte/');
    await page.getByRole('button', { name: 'Se déconnecter' }).click();
    await expect(page.getByText('Déconnexion faite.')).toBeVisible();
    await expect(page.locator('[data-lien-compte]')).not.toHaveAttribute('data-connecte', '');
    expect(await idsLocaux(page)).toEqual([]);
    expect(idsServeur(serveur)).toEqual([id2]);

    const form = page.locator('[data-form="connexion"]');
    await form.getByLabel('Pseudo').fill('eleve');
    await form.getByLabel('Mot de passe').fill('mauvais');
    await form.getByRole('button', { name: 'Se connecter' }).click();
    await expect(form.getByRole('alert')).toHaveText('Pseudo ou mot de passe incorrect.');
    await form.getByLabel('Mot de passe').fill('bon-mot-de-passe');
    await form.getByRole('button', { name: 'Se connecter' }).click();
    await expect(page.getByRole('heading', { name: 'Compte Eleve' })).toBeVisible();
    expect(await idsLocaux(page)).toEqual([id2]);

    await page.goto(EXOS);
    await expect(caseExo(page, 2)).toBeChecked();
  });

  test('bandeau : logo, liens, recherche, compte et thème sur une ligne dès 360 px', async ({ page }) => {
    for (const largeur of [360, 390]) {
      await page.setViewportSize({ width: largeur, height: 780 });
      await page.goto('/');
      const haut = (sel: string) => page.locator(sel).evaluate((e) => e.getBoundingClientRect().top);
      expect(Math.abs((await haut('.logo')) - (await haut('.entete-nav'))), `${largeur} px`).toBeLessThan(20);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    }
  });
});
