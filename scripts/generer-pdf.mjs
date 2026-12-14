// Génère les PDF d'exercices (un par chapitre et par catégorie) dans public/pdf/ et met à jour
// le manifeste src/data/pdf.json (empreinte et nombre de pages).
//
//   npm run pdf                                  refait seulement les PDF qui ne sont plus à jour
//   npm run pdf -- --tout                        les refait tous
//   npm run pdf -- terminale/maths/logarithme    seulement ce chapitre (s'il n'est plus à jour)
//
// Le script lance son propre serveur Astro avec PDF_IMPRESSION=1 (pages /impression/…), puis
// imprime chaque page en A4. Sous Windows, il utilise Microsoft Edge déjà installé (comme les
// tests Playwright) ; ailleurs : PW_CHANNEL=chrome, ou « npx playwright install chromium ».
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { chromium } from '@playwright/test';
import { MANIFESTE, RACINE, pdfAttendus, pdfPresents } from './pdf-liste.mjs';

const PORT = 4331;
const EN_PARALLELE = 4;
const tout = process.argv.includes('--tout');
const filtre = process.argv.slice(2).find((a) => !a.startsWith('--'));

const attendus = await pdfAttendus();
const manifeste = existsSync(MANIFESTE) ? JSON.parse(await readFile(MANIFESTE, 'utf8')) : {};

// PDF et entrées du manifeste qui ne correspondent plus à aucun chapitre.
const fichiersAttendus = new Set(attendus.map((a) => a.fichier));
for (const f of await pdfPresents()) {
  if (!fichiersAttendus.has(f)) {
    await rm(f);
    console.log(`Supprimé : ${relative(RACINE, f)}`);
  }
}
for (const cle of Object.keys(manifeste)) {
  if (!attendus.some((a) => a.cle === cle)) delete manifeste[cle];
}

const aFaire = attendus.filter(
  (a) =>
    (!filtre || a.cle.startsWith(filtre)) &&
    (tout || manifeste[a.cle]?.empreinte !== a.empreinte || !existsSync(a.fichier)),
);

async function ecrireManifeste() {
  const trie = Object.fromEntries(Object.keys(manifeste).sort().map((cle) => [cle, manifeste[cle]]));
  await writeFile(MANIFESTE, `${JSON.stringify(trie, null, 2)}\n`);
}

if (aFaire.length === 0) {
  await ecrireManifeste();
  console.log(`✓ Les ${attendus.length} PDF d'exercices sont à jour.`);
  process.exit(0);
}

console.log(`${aFaire.length} PDF à générer sur ${attendus.length}. Démarrage du serveur…`);

const serveur = spawn(process.execPath, [join(RACINE, 'node_modules', 'astro', 'astro.js'), 'dev', '--port', String(PORT)], {
  cwd: RACINE,
  env: { ...process.env, PDF_IMPRESSION: '1', ASTRO_TELEMETRY_DISABLED: '1' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let journal = '';
// Astro prend un autre port si celui-ci est occupé : on lit l'adresse qu'il annonce.
const adresse = await new Promise((resolve, reject) => {
  const delai = setTimeout(() => reject(new Error(`Le serveur Astro n'a pas démarré :\n${journal}`)), 120_000);
  const lireSortie = (morceau) => {
    journal += morceau;
    const m = journal.replace(/\x1b\[[0-9;]*m/g, '').match(/http:\/\/localhost:(\d+)/);
    if (m) {
      clearTimeout(delai);
      resolve(`http://localhost:${m[1]}`);
    }
  };
  serveur.stdout.on('data', lireSortie);
  serveur.stderr.on('data', lireSortie);
  serveur.on('exit', (code) => reject(new Error(`Le serveur Astro s'est arrêté (code ${code}) :\n${journal}`)));
});

const echapper = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const channel = process.env.PW_CHANNEL ?? (process.platform === 'win32' ? 'msedge' : undefined);
const navigateur = await chromium.launch({ channel });
let faits = 0;
let echecs = 0;

async function imprimer(a) {
  const page = await navigateur.newPage();
  try {
    await page.goto(adresse + a.url, { waitUntil: 'load', timeout: 180_000 });
    await page.waitForFunction(() => document.documentElement.dataset.pret === 'oui', null, { timeout: 60_000 });
    const erreurs = await page.locator('.katex-error').count();
    if (erreurs > 0) throw new Error(`${erreurs} formule(s) KaTeX en erreur`);
    const pied = await page.evaluate(() => document.documentElement.dataset.pied ?? '');
    const pdf = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '15mm', right: '16mm', bottom: '18mm', left: '16mm' },
      displayHeaderFooter: true,
      headerTemplate: '<span></span>',
      footerTemplate:
        '<div style="width:100%;margin:0 16mm;padding-top:2mm;border-top:0.5pt solid #c9d0db;display:flex;' +
        "justify-content:space-between;font-family:system-ui,'Segoe UI',Arial,sans-serif;font-size:8pt;color:#4a5160\">" +
        `<span>${echapper(pied)}</span>` +
        '<span>Page <span class="pageNumber"></span> sur <span class="totalPages"></span></span></div>',
    });
    await mkdir(dirname(a.fichier), { recursive: true });
    await writeFile(a.fichier, pdf);
    const pages = (pdf.toString('latin1').match(/\/Type\s*\/Page(?![a-zA-Z])/g) ?? []).length;
    manifeste[a.cle] = { empreinte: a.empreinte, pages };
    console.log(`[${++faits}/${aFaire.length}] ${a.cle}.pdf : ${pages} pages`);
  } catch (e) {
    echecs++;
    console.error(`✗ ${a.cle} : ${e.message.split('\n')[0]}`);
  } finally {
    await page.close();
  }
}

try {
  const file = [...aFaire];
  await Promise.all(
    Array.from({ length: EN_PARALLELE }, async () => {
      while (file.length) await imprimer(file.shift());
    }),
  );
} finally {
  await navigateur.close();
  serveur.kill();
  await ecrireManifeste();
}

if (echecs > 0) {
  console.error(`✗ ${echecs} PDF n'ont pas pu être générés.`);
  process.exit(1);
}
const aJour = attendus.filter((a) => manifeste[a.cle]?.empreinte === a.empreinte && existsSync(a.fichier)).length;
console.log(`✓ ${faits} PDF générés ; ${aJour} PDF d'exercices à jour sur ${attendus.length}.`);
// Le serveur Astro peut garder des processus ouverts : on termine explicitement.
process.exit(0);
