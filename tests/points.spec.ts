// Points et classement, de bout en bout, avec le vrai serveur et une base D1 de test :
// npm run build, puis npm run test:points (voir playwright.points.config.ts).
// Captures dans test-results/captures-points/ (clair et sombre, ordinateur et téléphone 390 px).
import { expect, request as requeteApi, test, type APIRequestContext, type BrowserContext, type Page } from '@playwright/test';
import { CATALOGUE } from '../src/data/points-catalogue.js';

const BASE = 'http://localhost:8790';
const PAGE_EXOS = '/premiere/maths/suites/exercices-application/';
const CAPTURES = 'test-results/captures-points';
const suffixe = Date.now().toString(36).slice(-5);
const ELEVE = `eleve_${suffixe}`;
const MDP = 'motdepasse-e2e';

// Exercices les plus « chers » : les comptes de remplissage passent devant l'élève testé.
const CHERS = Object.keys(CATALOGUE).sort((a, b) => CATALOGUE[b][0] - CATALOGUE[a][0]);

let ip = 0;
const nouvelleIp = () => `10.1.${Math.floor(++ip / 250)}.${ip % 250}`;

async function api(): Promise<APIRequestContext> {
  return requeteApi.newContext({
    baseURL: BASE,
    extraHTTPHeaders: { Origin: BASE, 'CF-Connecting-IP': nouvelleIp() },
  });
}

test.describe.configure({ mode: 'serial' });

let contexte: BrowserContext;
let page: Page;

async function capture(nom: string, { mobile = false, sombre = false, zone = '' } = {}) {
  await page.setViewportSize(mobile ? { width: 390, height: 844 } : { width: 1280, height: 900 });
  await page.emulateMedia({ colorScheme: sombre ? 'dark' : 'light' });
  await page.evaluate((s) => {
    document.documentElement.dataset.theme = s ? 'dark' : 'light';
  }, sombre);
  // Pas de débordement horizontal (bandeau, tableau).
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  // Bandeau sur une seule ligne, même à 390 px avec le lien « Classement ».
  expect((await page.locator('.entete-interieur').boundingBox())!.height).toBeLessThanOrEqual(61);
  const chemin = `${CAPTURES}/${nom}-${mobile ? 'mobile' : 'ordinateur'}-${sombre ? 'sombre' : 'clair'}.png`;
  if (zone) await page.locator(zone).screenshot({ path: chemin });
  else await page.screenshot({ path: chemin });
}

async function quatreCaptures(nom: string, zone = '') {
  for (const mobile of [false, true]) for (const sombre of [false, true]) await capture(nom, { mobile, sombre, zone });
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ colorScheme: 'light' });
}

test.beforeAll(async ({ browser }) => {
  // 11 comptes de remplissage, chacun avec plus de points que l'élève n'en aura.
  for (let i = 0; i < 11; i++) {
    const r = await api();
    const ins = await r.post('/api/compte/inscription', { data: { pseudo: `top${i}_${suffixe}`, motDePasse: MDP } });
    expect(ins.status(), await ins.text()).toBe(201);
    const ids = CHERS.slice(i, i + 3 + i);
    const put = await r.put('/api/compte/donnees', {
      data: { cles: { 'exercices-faits': JSON.stringify({ version: 1, ids }) } },
    });
    expect(put.status()).toBe(200);
    expect((await put.json()).points).toBeGreaterThan(100);
    await r.dispose();
  }
  contexte = await browser.newContext({ extraHTTPHeaders: { 'CF-Connecting-IP': nouvelleIp() } });
  page = await contexte.newPage();
});

test.afterAll(async () => {
  await contexte?.close();
});

test('déconnecté : badge visible, « Connecte-toi pour gagner des points »', async () => {
  await page.goto(PAGE_EXOS);
  const exo = page.locator('article.exo').first();
  const badge = exo.locator('.badge-points');
  await expect(badge).toBeVisible();
  const points = Number(await exo.locator('input[data-exo-fait]').getAttribute('data-points'));
  expect(points).toBeGreaterThan(0);
  await expect(badge).toHaveText(`+${points} ptsRapporte ${points} points`);
  await expect(badge.locator('.sr-only')).toHaveText(`Rapporte ${points} points`);

  await exo.locator('label.exo-fait').click();
  const annonce = page.locator('.points-annonce');
  await expect(annonce).toContainText('Connecte-toi pour gagner des points');
  await expect(annonce.getByRole('link', { name: 'Se connecter' })).toHaveAttribute('href', '/compte/');
  await expect(page.locator('[data-points-entete]')).toBeHidden();
  await quatreCaptures('exercice-deconnecte');
  // On décoche : le compte partira d'une progression vide.
  await exo.locator('label.exo-fait').click();

  await page.goto('/classement/');
  await expect(page.locator('[data-invite]')).toBeVisible();
  await expect(page.locator('[data-lignes] tr')).toHaveCount(10);
});

test('connexion, cocher (+points), recharger, décocher', async () => {
  await page.goto('/compte/');
  await page.fill('#ins-pseudo', ELEVE);
  await page.fill('#ins-mdp', MDP);
  await page.fill('#ins-mdp2', MDP);
  await page.getByRole('button', { name: 'Créer mon compte' }).click();
  await page.getByRole('button', { name: 'C’est noté' }).click();
  await expect(page.locator('[data-p-total]')).toHaveText('0 point');

  await page.goto(PAGE_EXOS);
  const exo = page.locator('article.exo').first();
  const caseFait = exo.locator('input[data-exo-fait]');
  const points = Number(await caseFait.getAttribute('data-points'));
  await expect(exo.locator('label.exo-fait')).toBeVisible();
  // Clavier : tabulation jusqu'à la case, espace pour cocher.
  await caseFait.focus();
  await page.keyboard.press('Space');
  const annonce = page.locator('.points-annonce');
  await expect(annonce).toContainText(`+${points} points`);
  await expect(annonce).toHaveAttribute('data-type', 'gain');
  await expect(page.locator('[data-points-entete]')).toHaveText(String(points));
  await expect(page.locator('[data-lien-classement]')).toHaveAttribute('title', `Classement — tu as ${points} points`);
  await quatreCaptures('exercice-coche');

  await page.reload();
  await expect(caseFait).toBeChecked();
  await expect(page.locator('[data-points-entete]')).toHaveText(String(points));

  await exo.locator('label.exo-fait').click();
  await expect(annonce).toContainText(`−${points} points`);
  await expect(page.locator('[data-points-entete]')).toHaveText('0');
  await page.reload();
  await expect(caseFait).not.toBeChecked();
  await expect(page.locator('[data-points-entete]')).toHaveText('0');

  // On recoche pour la suite (classement).
  await exo.locator('label.exo-fait').click();
  await expect(page.locator('[data-points-entete]')).toHaveText(String(points));
});

test('le serveur refuse un identifiant inconnu et ignore un nombre de points envoyé', async () => {
  const r = await page.request.post('/api/points/exercice', {
    headers: { Origin: BASE },
    data: { id: 'premiere/maths/suites/exercices/n-existe-pas', fait: true, points: 100000 },
  });
  expect(r.status()).toBe(400);
  const moi = await (await page.request.get('/api/points/moi')).json();
  expect(moi.total).toBeLessThan(200);
});

test('classement : hors du top 10, sa propre ligne avec son rang', async () => {
  await page.goto('/classement/');
  const lignes = page.locator('[data-lignes] tr');
  await expect(lignes).toHaveCount(12);
  await expect(page.locator('[data-lignes] tr.ecart')).toHaveCount(1);
  const moi = page.locator('[data-lignes] tr[aria-current]');
  await expect(moi).toContainText(ELEVE);
  await expect(moi).toContainText('12');
  await expect(page.locator('[data-moi]')).toContainText('Tu es 12e');
  await expect(page.locator('[data-lignes] tr').first()).toContainText(`top10_${suffixe}`);
  await quatreCaptures('classement');
});

test('profil et réglage « Apparaître dans le classement »', async () => {
  await page.goto('/compte/');
  await expect(page.locator('[data-p-rang]')).toHaveText('12e');
  await expect(page.locator('[data-p-nb]')).toHaveText('1');
  await expect(page.locator('[data-p-derniers] li')).toHaveCount(1);
  await expect(page.locator('[data-p-derniers] li a')).toHaveAttribute('href', /\/premiere\/maths\/suites\/exercices-application\/#/);
  await quatreCaptures('compte-points', '[data-points]');

  await page.getByLabel(/Apparaître dans le classement/).uncheck();
  await expect(page.locator('[data-p-message]')).toContainText('Tu n’apparais plus');
  await page.goto('/classement/');
  await expect(page.locator('[data-lignes] tr[aria-current]')).toHaveCount(0);
  await expect(page.locator('[data-lignes] tr')).toHaveCount(10);
  await expect(page.locator('[data-moi]')).toContainText('tu n’apparais pas dans le classement');

  await page.goto('/compte/');
  await page.getByLabel(/Apparaître dans le classement/).check();
  await expect(page.locator('[data-p-rang]')).toHaveText('12e');
});

test('déconnexion : le total disparaît du bandeau', async () => {
  await page.goto('/compte/');
  await page.getByRole('button', { name: 'Se déconnecter' }).click();
  await expect(page.locator('[data-compte-deconnecte]')).toBeVisible();
  await expect(page.locator('[data-points-entete]')).toBeHidden();
  await page.goto('/classement/');
  await expect(page.locator('[data-invite]')).toBeVisible();
});
