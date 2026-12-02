// Glossaire : bulles <Terme> (souris, toucher, clavier), page /glossaire (recherche, filtres,
// ancres), « Définition ? » sur une sélection de texte et, hors du glossaire, « Demander à l’IA »
// (route /api/expliquer interceptée). Captures en thème clair et sombre
// dans test-results/captures/<projet>/glossaire-*.png.
import { expect, test, type Locator, type Page } from '@playwright/test';

const COURS_MOLE = '/premiere/physique-chimie/quantite-de-matiere/';
const LATEX_BRUT = /\\[a-zA-Z]{2,}|\$|⟦|⟧/;

/** La bulle est entièrement dans la fenêtre (marge comprise). */
async function attendreDansLaFenetre(page: Page, bulle: Locator) {
  const boite = await bulle.boundingBox();
  const vue = page.viewportSize()!;
  expect(boite).not.toBeNull();
  expect(boite!.x).toBeGreaterThanOrEqual(0);
  expect(boite!.y).toBeGreaterThanOrEqual(0);
  expect(boite!.x + boite!.width).toBeLessThanOrEqual(vue.width);
  expect(boite!.y + boite!.height).toBeLessThanOrEqual(vue.height);
}

/** Contenu attendu d'une bulle « Masse molaire ». */
async function verifierBulleMasseMolaire(bulle: Locator) {
  await expect(bulle).toBeVisible();
  await expect(bulle.locator('.gl-terme')).toHaveText('Masse molaire');
  await expect(bulle.locator('.gl-unite .katex')).toHaveCount(1);
  await expect(bulle.locator('.gl-formule .katex-display')).toHaveCount(1);
  await expect(bulle.locator('a.gl-lien').first()).toHaveAttribute('href', COURS_MOLE);
  expect(await bulle.innerText()).not.toMatch(LATEX_BRUT);
}

test.describe('mot du glossaire dans un cours', () => {
  const terme = (page: Page, id: string) => page.locator(`.terme[data-terme="${id}"]`);

  test('balisage : bouton, bulle role="tooltip" reliée par aria-describedby', async ({ page }) => {
    await page.goto(COURS_MOLE);
    for (const [id, texte] of [
      ['M', 'masse molaire'],
      ['n', 'quantité de matière'],
    ]) {
      const bouton = terme(page, id).locator('button.terme-declencheur');
      await expect(bouton).toHaveText(texte);
      const idBulle = await bouton.getAttribute('aria-describedby');
      expect(idBulle).toBeTruthy();
      await expect(page.locator(`#${idBulle}`)).toHaveAttribute('role', 'tooltip');
      await expect(page.locator(`#${idBulle}`)).toBeHidden();
    }
    // Pas d'espace parasite entre le mot et la ponctuation qui suit (« masse molaire. »).
    const apres = await terme(page, 'M').evaluate((t) => t.nextSibling?.textContent?.charAt(0));
    expect(apres).toBe('.');
  });

  test('ordinateur : la bulle s’ouvre au survol et se ferme quand on s’éloigne', async ({ page }, info) => {
    test.skip(info.project.name !== 'ordinateur', 'survol à la souris');
    await page.goto(COURS_MOLE);
    const bouton = terme(page, 'M').locator('button');
    const bulle = terme(page, 'M').locator('[role="tooltip"]');
    await bouton.scrollIntoViewIfNeeded();
    await bouton.hover();
    await verifierBulleMasseMolaire(bulle);
    await attendreDansLaFenetre(page, bulle);
    await page.screenshot({ path: `test-results/captures/${info.project.name}/glossaire-bulle-clair.png` });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.screenshot({ path: `test-results/captures/${info.project.name}/glossaire-bulle-sombre.png` });
    await page.emulateMedia({ colorScheme: 'light' });

    await page.mouse.move(5, 5);
    await expect(bulle).toBeHidden();
  });

  test('téléphone 390 px : un toucher ouvre la bulle, sans sortir de l’écran', async ({ page }, info) => {
    test.skip(info.project.name !== 'mobile', 'toucher');
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(COURS_MOLE);
    const bouton = terme(page, 'M').locator('button');
    const bulle = terme(page, 'M').locator('[role="tooltip"]');
    await bouton.scrollIntoViewIfNeeded();
    await bouton.tap();
    await verifierBulleMasseMolaire(bulle);
    await attendreDansLaFenetre(page, bulle);
    const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(debordement).toBeLessThanOrEqual(0);
    await page.screenshot({ path: `test-results/captures/${info.project.name}/glossaire-bulle-clair.png` });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.screenshot({ path: `test-results/captures/${info.project.name}/glossaire-bulle-sombre.png` });
    await page.emulateMedia({ colorScheme: 'light' });

    // Un toucher ailleurs ferme la bulle.
    await page.locator('h1').tap();
    await expect(bulle).toBeHidden();
  });

  test('clavier : focus, Entrée, Tab dans la bulle, puis Échap', async ({ page }, info) => {
    test.skip(info.project.name !== 'ordinateur', 'clavier');
    await page.goto(COURS_MOLE);
    const bouton = terme(page, 'M').locator('button');
    const bulle = terme(page, 'M').locator('[role="tooltip"]');

    await bouton.focus();
    await expect(bulle).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(bulle).toBeHidden();
    await expect(bouton).toBeFocused();

    await page.keyboard.press('Enter');
    await expect(bulle).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(bulle.locator('a.gl-lien').first()).toBeFocused();
    await expect(bulle).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(bulle).toBeHidden();
    await expect(bouton).toBeFocused();
  });

  test('une seule bulle ouverte à la fois', async ({ page }, info) => {
    test.skip(info.project.name !== 'ordinateur', 'clavier');
    await page.goto(COURS_MOLE);
    await terme(page, 'n').locator('button').focus();
    await expect(terme(page, 'n').locator('[role="tooltip"]')).toBeVisible();
    await terme(page, 'M').locator('button').focus();
    await expect(terme(page, 'M').locator('[role="tooltip"]')).toBeVisible();
    await expect(terme(page, 'n').locator('[role="tooltip"]')).toBeHidden();
  });

  test('sans JavaScript, le mot s’affiche comme le reste du texte', async ({ browser }) => {
    const contexte = await browser.newContext({ javaScriptEnabled: false });
    const page = await contexte.newPage();
    await page.goto(COURS_MOLE);
    const t = page.locator('.terme[data-terme="M"]');
    await expect(t.locator('button')).toHaveText('masse molaire');
    await expect(t.locator('[role="tooltip"]')).toBeHidden();
    const style = await t.locator('button').evaluate((b) => {
      const s = getComputedStyle(b);
      const p = getComputedStyle(b.closest('p')!);
      return { deco: s.textDecorationLine, fond: s.backgroundColor, police: s.fontSize === p.fontSize };
    });
    expect(style).toEqual({ deco: 'none', fond: 'rgba(0, 0, 0, 0)', police: true });
    await contexte.close();
  });
});

test.describe('page /glossaire', () => {
  test('recherche instantanée, filtres et compteur', async ({ page }, info) => {
    await page.goto('/glossaire/');
    const champ = page.getByLabel('Chercher un mot, un symbole ou une unité');
    const visibles = page.locator('[data-gl-entree]:visible');
    const total = await page.locator('[data-gl-entree]').count();
    expect(total).toBeGreaterThan(100);
    await expect(visibles).toHaveCount(total);

    await champ.fill('masse molaire');
    await expect(page.locator('#M')).toBeVisible();
    expect(await visibles.count()).toBeLessThan(10);

    // Sans accent ni majuscule, par symbole Unicode, par alias.
    await champ.fill('QUANTITE de matiere');
    await expect(page.locator('#n')).toBeVisible();
    await champ.fill('Δ');
    await expect(page.locator('#discriminant')).toBeVisible();
    await champ.fill('dioptrie');
    await expect(page.locator('#vergence')).toBeVisible();
    await champ.fill('zzzz');
    await expect(visibles).toHaveCount(0);
    await expect(page.locator('[data-gl-aucun]')).toBeVisible();

    await champ.fill('');
    await page.getByRole('group', { name: 'Filtrer par catégorie' }).getByRole('button', { name: 'Physique-chimie' }).click();
    expect(await page.locator('[data-gl-entree]:visible:not([data-categorie="physique-chimie"])').count()).toBe(0);
    await page.getByRole('group', { name: 'Filtrer par classe' }).getByRole('button', { name: 'Terminale' }).click();
    expect(await page.locator('[data-gl-entree]:visible:not([data-classe="terminale"])').count()).toBe(0);
    await expect(page.locator('[data-gl-compte]')).toContainText('sur');

    expect(await page.locator('main').innerText()).not.toMatch(LATEX_BRUT);
    const debordement = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(debordement).toBeLessThanOrEqual(0);

    await page.getByRole('group', { name: 'Filtrer par catégorie' }).getByRole('button', { name: 'Toutes' }).click();
    await page.getByRole('group', { name: 'Filtrer par classe' }).getByRole('button', { name: 'Toutes' }).click();
    await champ.fill('molaire');
    await page.screenshot({ path: `test-results/captures/${info.project.name}/glossaire-page-clair.png` });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.screenshot({ path: `test-results/captures/${info.project.name}/glossaire-page-sombre.png` });
  });

  test('ancre /glossaire/#M et lien « Glossaire » dans la navigation', async ({ page }) => {
    await page.goto('/glossaire/#M');
    await expect(page.locator('#M')).toBeInViewport();
    await expect(page.locator('.entete-nav a[href="/glossaire/"]')).toHaveAttribute('aria-current', 'page');

    await page.goto('/');
    await page.locator('.entete-nav a', { hasText: 'Glossaire' }).click();
    await expect(page).toHaveURL(/\/glossaire\/$/);
    await expect(page.locator('h1')).toHaveText('Glossaire');
  });

  test('le glossaire est trouvé par la recherche du site', async ({ page }) => {
    await page.goto('/premiere/maths/derivation/');
    await page.locator('[data-ouvrir-recherche]').first().click();
    await page.locator('#recherche-champ').fill('vergence');
    await expect(page.locator('.resultat-chapitre', { hasText: 'Glossaire' }).first()).toBeVisible();
  });
});

test.describe('sélection de texte', () => {
  /** Sélectionne la première occurrence du texte dans le contenu (hors bouton <Terme>). */
  async function selectionner(page: Page, texte: string) {
    await page.evaluate((cherche) => {
      const zone = document.querySelector('#contenu .prose')!;
      const parcours = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) =>
          n.parentElement?.closest('button, .terme-bulle, .katex, h2, h3') || !n.textContent?.includes(cherche)
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT,
      });
      const noeud = parcours.nextNode() as Text;
      const debut = noeud.textContent!.indexOf(cherche);
      noeud.parentElement!.scrollIntoView({ block: 'center' });
      const plage = document.createRange();
      plage.setStart(noeud, debut);
      plage.setEnd(noeud, debut + cherche.length);
      const sel = getSelection()!;
      sel.removeAllRanges();
      sel.addRange(plage);
    }, texte);
  }

  test('« masse molaire » sélectionné → puce « Définition ? » → bulle', async ({ page }, info) => {
    const requetes: string[] = [];
    page.on('request', (r) => requetes.push(r.url()));
    await page.goto(COURS_MOLE);
    await selectionner(page, 'masse molaire');
    const puce = page.getByRole('button', { name: 'Définition ?' });
    await expect(puce).toBeVisible();
    await puce.click();
    const bulle = page.locator('#glossaire-bulle-selection');
    await verifierBulleMasseMolaire(bulle);
    await attendreDansLaFenetre(page, bulle);
    // Seul le fichier statique du site est chargé, aucun service extérieur.
    const origine = new URL(page.url()).origin;
    expect(requetes.filter((u) => new URL(u).pathname.endsWith('.json'))).toEqual([`${origine}/glossaire.json`]);
    expect(requetes.every((u) => u.startsWith(origine) || u.startsWith('data:'))).toBe(true);
    await page.screenshot({ path: `test-results/captures/${info.project.name}/glossaire-selection-clair.png` });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.screenshot({ path: `test-results/captures/${info.project.name}/glossaire-selection-sombre.png` });

    await page.keyboard.press('Escape');
    await expect(bulle).toBeHidden();
  });

  test('symbole à plusieurs sens (formule $F$) : liste, entrée du chapitre en premier', async ({ page }) => {
    await page.goto('/premiere/physique-chimie/lentilles-et-images/');
    // Sélection d'une formule KaTeX entière : on lit son code LaTeX.
    await page.evaluate(() => {
      const formule = [...document.querySelectorAll('#contenu .prose .katex')].find(
        (k) => k.querySelector('annotation')?.textContent === 'F',
      )!;
      formule.scrollIntoView({ block: 'center' });
      const plage = document.createRange();
      plage.selectNodeContents(formule.querySelector('.katex-html')!);
      getSelection()!.removeAllRanges();
      getSelection()!.addRange(plage);
    });
    await page.getByRole('button', { name: 'Définition ?' }).click();
    const bulle = page.locator('#glossaire-bulle-selection');
    await expect(bulle.locator('.gl-terme')).toHaveText('Plusieurs définitions');
    const choix = bulle.locator('.gl-choix button');
    expect(await choix.count()).toBeGreaterThan(1);
    await expect(choix.first()).toHaveText('Foyer objet et foyer image');
    await choix.first().click();
    await expect(bulle.locator('.gl-terme')).toHaveText('Foyer objet et foyer image');
    await attendreDansLaFenetre(page, bulle);
  });

  test('la sélection est ignorée dans la recherche du site', async ({ page }) => {
    await page.goto(COURS_MOLE);
    await page.locator('[data-ouvrir-recherche]').first().click();
    const champ = page.locator('#recherche-champ');
    // Mot du glossaire ou mot inconnu : ni « Définition ? » ni « Demander à l’IA ».
    for (const texte of ['masse molaire', 'impossible']) {
      await champ.fill(texte);
      await champ.selectText();
      await page.waitForTimeout(600);
      await expect(page.locator('.gl-puce')).toBeHidden();
    }
  });
});

// Assistant IA (route /api/expliquer, interceptée : aucun appel réel à Cloudflare).
test.describe('sélection hors du glossaire : « Demander à l’IA »', () => {
  const IA = 'Demander à l’IA';
  const INDISPONIBLE = 'L’assistant est indisponible pour le moment.';
  const NOTE = 'Réponse générée par une IA, à vérifier dans le cours.';

  async function selectionner(page: Page, texte: string) {
    await page.evaluate((cherche) => {
      const zone = document.querySelector('#contenu .prose')!;
      const parcours = document.createTreeWalker(zone, NodeFilter.SHOW_TEXT, {
        acceptNode: (n) =>
          n.parentElement?.closest('button, .terme-bulle, .katex, h2, h3') || !n.textContent?.includes(cherche)
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_ACCEPT,
      });
      const noeud = parcours.nextNode() as Text;
      const debut = noeud.textContent!.indexOf(cherche);
      noeud.parentElement!.scrollIntoView({ block: 'center' });
      const plage = document.createRange();
      plage.setStart(noeud, debut);
      plage.setEnd(noeud, debut + cherche.length);
      getSelection()!.removeAllRanges();
      getSelection()!.addRange(plage);
    }, texte);
  }

  /** Intercepte /api/expliquer : chaque appel est noté, puis reçoit la réponse donnée. */
  async function intercepter(
    page: Page,
    repondre: (n: number) => { status?: number; corps?: unknown; delai?: number; couper?: boolean },
  ) {
    const appels: { corps: unknown; methode: string; type: string | null; debut: number; fin?: number }[] = [];
    await page.route('**/api/expliquer', async (route) => {
      const req = route.request();
      const appel = { corps: req.postDataJSON(), methode: req.method(), type: req.headers()['content-type'] ?? null, debut: Date.now() } as (typeof appels)[number];
      appels.push(appel);
      const { status = 200, corps = { reponse: 'ok' }, delai = 0, couper = false } = repondre(appels.length);
      if (delai) await new Promise((fin) => setTimeout(fin, delai));
      appel.fin = Date.now();
      if (couper) await route.abort('internetdisconnected');
      else await route.fulfill({ status, contentType: 'application/json', body: JSON.stringify(corps) });
    });
    return appels;
  }

  test('mot du glossaire : « Définition ? », pas de bouton IA ni de requête', async ({ page }) => {
    const appels = await intercepter(page, () => ({}));
    await page.goto(COURS_MOLE);
    await selectionner(page, 'masse molaire');
    await expect(page.getByRole('button', { name: 'Définition ?' })).toBeVisible();
    await expect(page.getByRole('button', { name: IA })).toHaveCount(0);
    await page.getByRole('button', { name: 'Définition ?' }).click();
    await verifierBulleMasseMolaire(page.locator('#glossaire-bulle-selection'));
    expect(appels).toHaveLength(0);
  });

  test('mot inconnu : bouton IA, « Réflexion en cours… », réponse en texte brut', async ({ page }, info) => {
    const appels = await intercepter(page, () => ({
      corps: { reponse: 'Ici, <b>impossible</b> veut dire qu’on ne peut pas.\nC’est tout.' },
      delai: 600,
    }));
    await page.goto(COURS_MOLE);
    await selectionner(page, 'impossible');
    const puce = page.getByRole('button', { name: IA });
    await expect(puce).toBeVisible();
    await puce.click();

    const bulle = page.locator('#glossaire-bulle-selection');
    await expect(bulle.locator('.gl-ia-reponse')).toHaveText('Réflexion en cours…');
    await expect(puce).toBeDisabled();
    await expect(bulle.locator('.gl-ia-reponse')).toContainText('<b>impossible</b> veut dire');
    await expect(puce).toBeEnabled();
    // Texte brut : le HTML de la réponse n'est jamais interprété.
    await expect(bulle.locator('b')).toHaveCount(0);
    await expect(bulle.locator('.gl-ia-note')).toHaveText(NOTE);
    await expect(bulle.locator('.gl-ia-question')).toHaveText('« impossible »');
    await attendreDansLaFenetre(page, bulle);

    expect(appels).toHaveLength(1);
    expect(appels[0].methode).toBe('POST');
    expect(appels[0].type).toContain('application/json');
    expect(appels[0].corps).toEqual({ texte: 'impossible', chapitre: (await page.locator('h1').innerText()).trim() });
    await page.screenshot({ path: `test-results/captures/${info.project.name}/assistant-ia-clair.png` });
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.screenshot({ path: `test-results/captures/${info.project.name}/assistant-ia-sombre.png` });

    // Même question : la réponse déjà reçue est réaffichée sans nouvelle requête.
    await page.keyboard.press('Escape');
    await expect(bulle).toBeHidden();
    await puce.click();
    await expect(bulle.locator('.gl-ia-note')).toBeVisible();
    expect(appels).toHaveLength(1);
  });

  test('403, 404 (route absente), 429, 500 ou réseau coupé : message poli', async ({ page }) => {
    const cas = [
      { nom: '403', status: 403 },
      { nom: '429', status: 429 },
      { nom: '500', status: 500, corps: { reponse: 'détail interne' } },
      { nom: '200 sans réponse', status: 200, corps: {} },
      { nom: 'réseau coupé', couper: true },
      { nom: '404 : route absente (astro preview, sans les Pages Functions)' },
    ];
    for (const c of cas) {
      await page.unrouteAll();
      if (!c.nom.startsWith('404')) await intercepter(page, () => c);
      await page.goto(COURS_MOLE);
      await selectionner(page, 'impossible');
      await page.getByRole('button', { name: IA }).click();
      const bulle = page.locator('#glossaire-bulle-selection');
      await expect(bulle.locator('.gl-ia-reponse'), c.nom).toHaveText(INDISPONIBLE);
      await expect(bulle.locator('.gl-ia-note'), c.nom).toHaveCount(0);
      // La page continue de marcher : le glossaire répond toujours.
      await selectionner(page, 'masse molaire');
      await page.getByRole('button', { name: 'Définition ?' }).click();
      await expect(bulle.locator('.gl-terme'), c.nom).toHaveText('Masse molaire');
    }
  });

  test('deux clics rapides : une seule requête, puis 3 s de pause avant la suivante', async ({ page }) => {
    const appels = await intercepter(page, (n) => ({ corps: { reponse: `Réponse ${n}` }, delai: 800 }));
    await page.goto(COURS_MOLE);
    await selectionner(page, 'impossible');
    const puce = page.getByRole('button', { name: IA });
    await puce.click();
    await puce.click({ force: true });
    await puce.click({ force: true });
    const bulle = page.locator('#glossaire-bulle-selection');
    await expect(bulle.locator('.gl-ia-reponse')).toHaveText('Réponse 1');
    expect(appels).toHaveLength(1);

    // Autre mot inconnu tout de suite après : la requête attend la fin de la pause.
    await selectionner(page, 'pratique');
    await page.waitForTimeout(400);
    await puce.click();
    await expect(bulle.locator('.gl-ia-question')).toHaveText('« pratique »');
    await expect(bulle.locator('.gl-ia-reponse')).toHaveText('Réponse 2', { timeout: 10_000 });
    expect(appels).toHaveLength(2);
    expect(appels[1].debut - appels[0].fin!).toBeGreaterThanOrEqual(2800);
  });

  test('pas de bouton pour une sélection de plus de 300 caractères', async ({ page }) => {
    const appels = await intercepter(page, () => ({}));
    await page.goto(COURS_MOLE);
    const longueur = await page.evaluate(() => {
      // Paragraphes qui se suivent, jusqu'à dépasser largement 300 caractères visibles.
      const paragraphes = [...document.querySelectorAll<HTMLElement>('#contenu .prose p')];
      let dernier = 0;
      let total = 0;
      while (total < 400 && dernier < paragraphes.length - 1) total += paragraphes[dernier++].innerText.length;
      paragraphes[0].scrollIntoView({ block: 'start' });
      const plage = document.createRange();
      plage.setStartBefore(paragraphes[0]);
      plage.setEndAfter(paragraphes[dernier - 1]);
      getSelection()!.removeAllRanges();
      getSelection()!.addRange(plage);
      return getSelection()!.toString().length;
    });
    expect(longueur).toBeGreaterThan(300);
    await page.waitForTimeout(600);
    await expect(page.locator('.gl-puce')).toBeHidden();
    expect(appels).toHaveLength(0);
  });
});
