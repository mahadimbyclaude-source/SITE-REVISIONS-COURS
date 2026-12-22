// Animations pas à pas (/animations/…) : lecture, étapes, voix et manipulation libre.
import { expect, test, type Page } from '@playwright/test';

const PAGE = '/animations/cercle-trigonometrique/';

const TOUTES = [
  { url: PAGE, cours: ['/premiere/maths/trigonometrie/'] },
  { url: '/animations/produit-scalaire/', cours: ['/premiere/maths/produit-scalaire/'] },
  { url: '/animations/droites-plans-espace/', cours: ['/terminale/maths/vecteurs-droites-plans-espace/', '/terminale/maths/orthogonalite-espace/'] },
];

async function ouvrir(page: Page, url = PAGE) {
  const erreurs: string[] = [];
  page.on('pageerror', (e) => erreurs.push(e.message));
  page.on('console', (m) => m.type() === 'error' && erreurs.push(m.text()));
  await page.goto(url);
  await expect(page.locator('.anim')).toHaveAttribute('data-pret', '');
  return erreurs;
}

const titre = (page: Page) => page.locator('.anim-texte--actif h2');

/** Place la lecture à un instant (en secondes), comme avec la barre de temps. */
const placer = (page: Page, secondes: number) =>
  page.locator('[data-anim-temps]').evaluate((barre: HTMLInputElement, t) => {
    barre.value = String(t);
    barre.dispatchEvent(new Event('input', { bubbles: true }));
  }, secondes);

/** Début de l'étape n (à partir de 0), en secondes. */
const debut = (page: Page, n: number) =>
  page
    .locator('[data-anim-texte]')
    .evaluateAll((textes, n) => textes.slice(0, n).reduce((t, e) => t + Number((e as HTMLElement).dataset.duree), 0), n);

/** Garde la voix sous la main : window.voix est l'élément audio du lecteur. */
const suivreVoix = (page: Page) =>
  page.addInitScript(() => {
    const Origine = window.Audio;
    window.Audio = function (this: unknown, ...args: [string?]) {
      const audio = new Origine(...args);
      (window as unknown as { voix: HTMLAudioElement }).voix = audio;
      return audio;
    } as unknown as typeof Audio;
  });
const etat = (page: Page) =>
  page.evaluate(() => {
    const { voix } = window as unknown as { voix: HTMLAudioElement };
    const temps = Number(document.querySelector<HTMLInputElement>('[data-anim-temps]')!.value);
    return { enLecture: !voix.paused, duree: voix.duration, voix: voix.currentTime, temps };
  });

test('le cours de trigonométrie mène à l’animation, qui se lance et passe à l’étape suivante', async ({ page }) => {
  await page.goto('/premiere/maths/trigonometrie/');
  await page.locator('.lien-animation').click();
  await expect(page).toHaveURL(new RegExp(`${PAGE}$`));
  await page.locator('[data-anim-lancer]').click();
  await expect(page.locator('.anim')).toHaveAttribute('data-lecture', '');
  await placer(page, (await debut(page, 1)) - 0.5);
  await expect(titre(page)).toHaveText('Un nombre x devient un point M', { timeout: 5000 });
  await page.locator('[data-anim-lecture]').click();
  await expect(page.locator('.anim')).not.toHaveAttribute('data-lecture', '');
  const temps = await page.locator('[data-anim-temps]').inputValue();
  await page.waitForTimeout(300);
  expect(await page.locator('[data-anim-temps]').inputValue()).toBe(temps);
});

test('boutons, clavier et liste mènent aux étapes ; la fin laisse la main à l’élève', async ({ page }) => {
  const erreurs = await ouvrir(page);
  await page.locator('[data-anim-suivante]').click();
  await page.locator('[data-anim-suivante]').click();
  await expect(titre(page)).toHaveText('Le cosinus');
  await page.keyboard.press('ArrowRight');
  await expect(titre(page)).toHaveText('Le sinus');
  await page.keyboard.press('ArrowLeft');
  await expect(titre(page)).toHaveText('Le cosinus');
  await page.getByRole('button', { name: 'Pourquoi « co » ?' }).click();
  await expect(titre(page)).toHaveText('Pourquoi « co » ?');
  await expect(page.locator('.anim')).toHaveAttribute('data-lecture', '');
  const fin = Number(await page.locator('[data-anim-temps]').getAttribute('max'));
  await placer(page, fin - 0.4);
  await expect(titre(page)).toHaveText('À toi de jouer', { timeout: 5000 });
  await expect(page.locator('.anim')).not.toHaveAttribute('data-lecture', '');
  await expect(page.locator('[data-curseur]')).toBeVisible();
  expect(erreurs).toEqual([]);
});

for (const { url, cours } of TOUTES) {
  test(`${url} : chaque instant se dessine sans erreur, la voix dure autant que l’image`, async ({ page }) => {
    const erreurs = await ouvrir(page, url);
    const total = Number(await page.locator('[data-anim-temps]').getAttribute('max'));
    const defauts = await page.evaluate((total) => {
      const barre = document.querySelector<HTMLInputElement>('[data-anim-temps]')!;
      const scene = document.querySelector<HTMLElement>('.anim-scene')!;
      const defauts: string[] = [];
      for (let t = 0; t < total; t += 0.25) {
        barre.value = String(t);
        barre.dispatchEvent(new Event('input'));
        if (/NaN|Infinity|undefined/.test(scene.innerHTML)) defauts.push(`${t} s : valeur invalide`);
      }
      return defauts;
    }, total);
    expect(defauts).toEqual([]);
    const duree = await page.evaluate(async () => {
      const son = await (await fetch(document.querySelector<HTMLElement>('.anim')!.dataset.voix!)).arrayBuffer();
      return (await new OfflineAudioContext(1, 1, 44100).decodeAudioData(son)).duration;
    });
    expect(Math.abs(duree - total)).toBeLessThan(0.15);
    expect(erreurs).toEqual([]);
  });

  test(`${url} : proposée en haut du cours`, async ({ page }) => {
    for (const adresse of cours) {
      await page.goto(adresse);
      await expect(page.locator(`.lien-animation[href="${url}"]`)).toBeVisible();
    }
  });
}

test('manipulation libre : valeurs exactes, longueurs à cacher, point M à déplacer', async ({ page }) => {
  await ouvrir(page);
  await placer(page, 1000);
  const curseur = page.locator('[data-curseur]');
  const valeur = (nom: string) => page.locator(`[data-valeur="${nom}"] [data-nombre]`);
  const regler = async (degres: number, attendues: Record<string, string>) => {
    await curseur.fill(String(degres));
    for (const [nom, texte] of Object.entries(attendues)) await expect(valeur(nom), `${nom} à ${degres}°`).toHaveText(texte);
  };
  await regler(60, { cos: '0,50', sin: '0,87', tan: '1,73', cot: '0,58', sec: '2,00', csc: '1,15' });
  await regler(-120, { cos: '−0,50', sin: '−0,87', tan: '1,73', cot: '0,58', sec: '−2,00', csc: '−1,15' });
  await regler(90, { cos: '0,00', sin: '1,00', tan: 'indéfinie', cot: '0,00', sec: 'indéfinie', csc: '1,00' });
  await regler(0, { cos: '1,00', sin: '0,00', tan: '0,00', cot: 'indéfinie', sec: '1,00', csc: 'indéfinie' });

  await curseur.fill('45');
  const trait = page.locator('.a-longueur--cot');
  // Un trait horizontal a une hauteur nulle : toBeVisible() le croirait caché.
  await expect(trait).not.toHaveCSS('display', 'none');
  await page.locator('[data-valeur="cot"]').click();
  await expect(trait).toHaveCSS('display', 'none');
  await expect(page.locator('[data-valeur="cot"]')).toHaveAttribute('aria-pressed', 'false');

  // M à gauche du cercle : l'angle vaut 180°.
  await page.locator('[data-anim-svg]').evaluate((svg) => svg.scrollIntoView());
  const cadre = (await page.locator('[data-anim-svg]').boundingBox())!;
  const echelle = cadre.width / 460;
  await page.mouse.move(cadre.x + 278 * echelle, cadre.y + 145 * echelle);
  await page.mouse.down();
  await page.mouse.move(cadre.x + 60 * echelle, cadre.y + 236 * echelle, { steps: 5 });
  await page.mouse.up();
  await expect(page.locator('[data-angle-degres]')).toHaveText(/^−?180°$/);
  await expect(valeur('cos')).toHaveText('−1,00');
});

test('produit scalaire, manipulation libre : valeurs, signe et point C à déplacer', async ({ page }) => {
  const erreurs = await ouvrir(page, '/animations/produit-scalaire/');
  await placer(page, 1000);
  const valeur = (nom: string) => page.locator(`[data-ps="${nom}"]`);
  const regler = async (angle: number, longueur: number, produit: string, ah: string, signe: RegExp) => {
    await page.locator('[data-curseur="angle"]').fill(String(angle));
    await page.locator('[data-curseur="longueur"]').fill(String(longueur));
    await expect(valeur('produit')).toHaveText(produit);
    await expect(valeur('ah')).toHaveText(ah);
    await expect(valeur('signe')).toHaveText(signe);
  };
  await regler(60, 3, '6', '1,50', /^positif/);
  await regler(90, 2, '0', '0', /^nul/);
  await regler(120, 3, '−6', '1,50', /^négatif/);
  await regler(0, 1.5, '6', '1,50', /^positif/);
  await regler(-90, 3, '0', '0', /^nul/);
  await regler(180, 3, '−12', '3', /^négatif/);
  await expect(page.locator('.anim-formule')).toContainText('= −12');
  await regler(50, 3, '7,71', '1,93', /^positif/);
  await expect(page.locator('.anim-formule')).toContainText('≈ 7,7');

  // C deux unités au-dessus de A : les vecteurs sont orthogonaux.
  await page.locator('[data-anim-svg]').evaluate((svg) => svg.scrollIntoView());
  const cadre = (await page.locator('[data-anim-svg]').boundingBox())!;
  const echelle = Math.min(cadre.width / 460, cadre.height / 420);
  const [gauche, haut] = [cadre.x + (cadre.width - 460 * echelle) / 2, cadre.y + (cadre.height - 420 * echelle) / 2];
  await page.mouse.move(gauche + 280 * echelle, haut + 150 * echelle);
  await page.mouse.down();
  await page.mouse.move(gauche + 200 * echelle, haut + 94 * echelle, { steps: 5 });
  await page.mouse.up();
  await expect(valeur('angle')).toHaveText('90°');
  await expect(valeur('ac')).toHaveText('2');
  await expect(valeur('produit')).toHaveText('0');
  expect(erreurs).toEqual([]);
});

test('espace : la figure tourne à tout moment ; M est dans le plan quand l’équation est vérifiée', async ({ page }) => {
  const erreurs = await ouvrir(page, '/animations/droites-plans-espace/');
  const svg = page.locator('[data-anim-svg]');
  const arete = () => page.locator('.a-arete').nth(1).getAttribute('d');
  const tourner = async () => {
    await svg.evaluate((e) => e.scrollIntoView());
    const cadre = (await svg.boundingBox())!;
    await page.mouse.move(cadre.x + cadre.width * 0.4, cadre.y + cadre.height * 0.4);
    await page.mouse.down();
    await page.mouse.move(cadre.x + cadre.width * 0.6, cadre.y + cadre.height * 0.4, { steps: 4 });
    await page.mouse.up();
  };
  // Pendant une étape, en pause : la rotation reste, puis s'efface à l'étape suivante.
  await placer(page, (await debut(page, 1)) + 5);
  const avant = await arete();
  await tourner();
  expect(await arete()).not.toBe(avant);
  await placer(page, (await debut(page, 3)) + 1);
  await placer(page, (await debut(page, 1)) + 5);
  expect(await arete()).toBe(avant);

  await placer(page, 1000);
  const valeur = (nom: string) => page.locator(`[data-espace="${nom}"]`);
  const regler = async (x: number, y: number, z: number, produit: string, distance: string, ou: RegExp) => {
    for (const [nom, v] of Object.entries({ x, y, z })) await page.locator(`[data-curseur="${nom}"]`).fill(String(v));
    await expect(valeur('produit')).toHaveText(produit);
    await expect(valeur('distance')).toHaveText(distance);
    await expect(valeur('ou')).toHaveText(ou);
  };
  await regler(1, 1, 1, '2', '1,15', /du côté de G/);
  await regler(0.2, 0.3, 0.5, '0', '0', /dans le plan/);
  await regler(0, 0, 0, '−1', '0,58', /du côté de A/);
  await expect(page.locator('.a-plan')).not.toHaveCSS('display', 'none');
  await page.locator('[data-partie="plan"]').click();
  await expect(page.locator('.a-plan')).toHaveCSS('display', 'none');
  await expect(page.locator('[data-partie="plan"]')).toHaveAttribute('aria-pressed', 'false');
  const tour = await page.locator('[data-curseur="tour"]').inputValue();
  await tourner();
  await expect(page.locator('[data-curseur="tour"]')).not.toHaveValue(tour);
  expect(erreurs).toEqual([]);
});

test('voix : image et son avancent ensemble, même après un saut', async ({ page }) => {
  await suivreVoix(page);
  const erreurs = await ouvrir(page);
  const bouton = page.locator('[data-anim-voix]');
  await expect(bouton).toHaveAttribute('aria-pressed', 'true');
  expect((await etat(page)).enLecture).toBe(false);
  await page.locator('[data-anim-lancer]').click();
  const ensemble = async (a: number) => {
    await expect.poll(async () => (await etat(page)).temps, { timeout: 15000 }).toBeGreaterThan(a);
    const e = await etat(page);
    expect(e.enLecture).toBe(true);
    expect(Math.abs(e.voix - e.temps)).toBeLessThan(0.25);
    return e;
  };
  const { duree } = await ensemble(1);
  // Le fichier dure exactement le temps de l'animation.
  expect(Math.abs(duree - (await debut(page, 12)))).toBeLessThan(0.15);
  const six = await debut(page, 6);
  await placer(page, six - 0.7);
  await ensemble(six + 0.3);
  await expect(titre(page)).toHaveText('La tangente');

  // En pause, la voix se tait ; coupée, l'image continue seule.
  await page.locator('[data-anim-lecture]').click();
  expect((await etat(page)).enLecture).toBe(false);
  await bouton.click();
  await page.locator('[data-anim-lecture]').click();
  const avant = (await etat(page)).temps;
  await expect.poll(async () => (await etat(page)).temps).toBeGreaterThan(avant + 0.5);
  expect((await etat(page)).enLecture).toBe(false);

  // La fin de la voix mène à la manipulation libre.
  await bouton.click();
  await placer(page, duree - 0.8);
  await expect(titre(page)).toHaveText('À toi de jouer', { timeout: 8000 });
  expect((await etat(page)).enLecture).toBe(false);

  // Le choix est retenu d'une visite à l'autre.
  await bouton.click();
  await page.reload();
  await expect(bouton).toHaveAttribute('aria-pressed', 'false');
  expect(erreurs).toEqual([]);
});

test('voix introuvable : l’animation se lit quand même', async ({ page }) => {
  await page.route('**/*.mp3', (route) => route.abort());
  await page.goto(PAGE);
  await expect(page.locator('.anim')).toHaveAttribute('data-pret', '');
  await page.locator('[data-anim-lancer]').click();
  await expect.poll(async () => Number(await page.locator('[data-anim-temps]').inputValue()), { timeout: 8000 }).toBeGreaterThan(0.5);
});

test('réglage « réduire les animations » : l’image ne bouge pas de cadre', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await ouvrir(page);
  for (const n of [2, 5, 7, 11]) {
    await placer(page, (await debut(page, n)) + 5);
    await expect(page.locator('[data-anim-svg]')).toHaveAttribute('viewBox', '0.00 0.00 460.00 420.00');
  }
});
