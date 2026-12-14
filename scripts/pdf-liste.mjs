// Liste des PDF d'exercices attendus (un par chapitre et par catégorie non vide), avec l'empreinte
// de tout ce qui les produit. Partagé par scripts/generer-pdf.mjs et scripts/verifier-pdf.mjs.
// Même règles que src/lib/contenu.ts : exercices du dossier du chapitre, sans les exercices perso.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

export const RACINE = fileURLToPath(new URL('..', import.meta.url));
export const DOSSIER_PDF = join(RACINE, 'public', 'pdf');
export const MANIFESTE = join(RACINE, 'src', 'data', 'pdf.json');
const CHAPITRES = join(RACINE, 'src', 'content', 'chapitres');

/** Catégories et segment d'URL (le même que celui de l'onglet, voir src/lib/catalogue.ts). */
export const CATEGORIES = [
  { id: 'application', slug: 'exercices-application' },
  { id: 'controle', slug: 'exos-controle' },
  { id: 'masochiste', slug: 'masochiste' },
];

// Mise en page : modifier un de ces fichiers régénère tous les PDF.
const MISE_EN_PAGE = [
  'src/components/FeuillePdf.astro',
  'src/layouts/Pdf.astro',
  'src/styles/pdf.css',
  'src/lib/pdf.ts',
  'src/pages/impression/[classe]/[matiere]/[chapitre]/[categorie].astro',
  'scripts/generer-pdf.mjs',
];

// Fins de ligne normalisées : même empreinte sous Windows et sur le serveur de Cloudflare.
const lire = async (chemin) => (await readFile(chemin, 'utf8')).replace(/\r\n/g, '\n');

const dossiers = async (chemin) =>
  existsSync(chemin)
    ? (await readdir(chemin, { withFileTypes: true }))
        .filter((e) => e.isDirectory())
        .map((e) => e.name)
        .sort()
    : [];

function frontmatter(texte) {
  const m = texte.match(/^---\n([\s\S]*?)\n---/);
  return m ? (yaml.load(m[1]) ?? {}) : {};
}

/** [{ cle, fichier, url, empreinte }] : cle = « classe/matiere/chapitre/slug-de-categorie ». */
export async function pdfAttendus() {
  const miseEnPage = createHash('sha256');
  for (const f of MISE_EN_PAGE) miseEnPage.update(`${f}\n${await lire(join(RACINE, f))}\n`);
  const empreinteMiseEnPage = miseEnPage.digest('hex');

  const attendus = [];
  for (const classe of await dossiers(CHAPITRES)) {
    for (const matiere of await dossiers(join(CHAPITRES, classe))) {
      // Chapitres de la matière, numérotés dans l'ordre (« Chapitre 5 » dans l'en-tête).
      const chapitres = [];
      for (const slug of await dossiers(join(CHAPITRES, classe, matiere))) {
        const dossier = join(CHAPITRES, classe, matiere, slug);
        const cours = ['cours.mdx', 'cours.md'].map((n) => join(dossier, n)).find(existsSync);
        if (!cours) continue;
        const { titre, ordre } = frontmatter(await lire(cours));
        chapitres.push({ slug, dossier, titre, ordre });
      }
      chapitres.sort((a, b) => a.ordre - b.ordre);
      // Les titres des chapitres apparaissent aussi dans « Chapitres mobilisés ».
      const titres = chapitres.map((c) => `${c.slug}=${c.titre}`).join('\n');

      for (const [i, chapitre] of chapitres.entries()) {
        const dossierExos = join(chapitre.dossier, 'exercices');
        const exos = [];
        if (existsSync(dossierExos)) {
          for (const nom of (await readdir(dossierExos)).sort()) {
            if (!/\.mdx?$/.test(nom) || /^(app|ctl)-perso-/.test(nom)) continue;
            const texte = await lire(join(dossierExos, nom));
            exos.push({ nom, texte, type: texte.match(/^type:\s*(\S+)\s*$/m)?.[1] });
          }
        }
        for (const categorie of CATEGORIES) {
          const fichiers = exos.filter((e) => e.type === categorie.id);
          if (fichiers.length === 0) continue;
          const empreinte = createHash('sha256');
          empreinte.update(`${empreinteMiseEnPage}\n${titres}\n${chapitre.slug}|${chapitre.titre}|${i + 1}\n`);
          for (const e of fichiers) empreinte.update(`${e.nom}\n${e.texte}\n`);
          const cle = `${classe}/${matiere}/${chapitre.slug}/${categorie.slug}`;
          attendus.push({
            cle,
            fichier: join(DOSSIER_PDF, classe, matiere, chapitre.slug, `${categorie.slug}.pdf`),
            url: `/impression/${classe}/${matiere}/${chapitre.slug}/${categorie.id}/`,
            empreinte: empreinte.digest('hex').slice(0, 16),
          });
        }
      }
    }
  }
  return attendus;
}

/** Tous les fichiers .pdf de public/pdf/ (chemins absolus). */
export async function pdfPresents(dossier = DOSSIER_PDF) {
  if (!existsSync(dossier)) return [];
  const resultat = [];
  for (const e of await readdir(dossier, { withFileTypes: true })) {
    const chemin = join(dossier, e.name);
    if (e.isDirectory()) resultat.push(...(await pdfPresents(chemin)));
    else if (e.name.endsWith('.pdf')) resultat.push(chemin);
  }
  return resultat;
}
