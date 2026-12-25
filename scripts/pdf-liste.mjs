// Liste des PDF attendus (le cours et la fiche de chaque chapitre, et chaque catégorie d'exercices non vide),
// avec l'empreinte de tout ce qui les produit. Partagé par scripts/generer-pdf.mjs et
// scripts/verifier-pdf.mjs. Même règles que src/lib/contenu.ts : exercices du dossier du
// chapitre, sans les exercices perso.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { readdir, readFile } from 'node:fs/promises';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import yaml from 'js-yaml';

export const RACINE = fileURLToPath(new URL('..', import.meta.url));
export const DOSSIER_PDF = join(RACINE, 'public', 'pdf');
export const MANIFESTE = join(RACINE, 'src', 'data', 'pdf.json');
const CHAPITRES = join(RACINE, 'src', 'content', 'chapitres');

/** Catégories et nom du fichier PDF (le même que l'onglet, voir src/lib/pdf.ts). */
export const CATEGORIES = [
  { id: 'cours', slug: 'cours' },
  { id: 'fiche', slug: 'fiche' },
  { id: 'application', slug: 'exercices-application' },
  { id: 'controle', slug: 'exos-controle' },
  { id: 'masochiste', slug: 'masochiste' },
];

/** Rubrique LLG : un PDF par niveau, avec les exercices « type: llg » de ses chapitres (voir src/lib/llg.ts). */
const NIVEAUX_LLG = [
  { slug: 'premiere', classe: 'premiere', matiere: 'maths' },
  { slug: 'terminale', classe: 'terminale', matiere: 'maths' },
  { slug: 'maths-expertes', classe: 'terminale', matiere: 'maths-expertes' },
];

/** Rubrique « Road to Olympiades » : un PDF par dossier olympiades/maths/etape-N (voir src/lib/olympiades.ts). */
const DOSSIER_OLYMPIADES = join(CHAPITRES, 'olympiades', 'maths');

// Mise en page : modifier un de ces fichiers régénère les PDF concernés.
const MISE_EN_PAGE_COMMUNE = [
  'src/layouts/Pdf.astro',
  'src/styles/pdf.css',
  'src/lib/pdf.ts',
  'src/pages/impression/[classe]/[matiere]/[chapitre]/[categorie].astro',
  'scripts/generer-pdf.mjs',
];
const MISE_EN_PAGE_EXERCICES = ['src/components/FeuillePdf.astro'];
const MISE_EN_PAGE_LLG = [
  'src/components/FeuilleLlgPdf.astro',
  'src/pages/impression/llg/[niveau].astro',
  'src/lib/llg.ts',
];
const MISE_EN_PAGE_OLYMPIADES = [
  'src/components/FeuilleOlympiadesPdf.astro',
  'src/pages/impression/olympiades/[etape].astro',
  'src/lib/olympiades.ts',
];
// Le cours et la fiche utilisent aussi les encadrés, les mots du glossaire et les schémas
// (dessins importés par le .mdx, ajoutés à l'empreinte de chaque cours et de chaque fiche).
const MISE_EN_PAGE_COURS = [
  'src/components/CoursPdf.astro',
  'src/components/Bloc.astro',
  'src/components/Terme.astro',
  'src/components/Schema.astro',
  'src/styles/schemas.css',
  'src/data/glossaire.yaml',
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

/** Fichiers importés (chemins relatifs), récursivement : schémas d'un cours et leurs outils. */
async function importsRelatifs(fichier, vus = new Set()) {
  const texte = await lire(fichier);
  for (const [, chemin] of texte.matchAll(/^import\s+(?:[\w{}\s,*]+\s+from\s+)?'(\.[^']+)';/gm)) {
    const base = resolve(dirname(fichier), chemin);
    const cible = ['', '.ts', '.mjs', '.js', '.astro'].map((ext) => base + ext).find((c) => existsSync(c) && !c.endsWith('.css'));
    if (cible && !vus.has(cible)) {
      vus.add(cible);
      await importsRelatifs(cible, vus);
    }
  }
  return vus;
}

function frontmatter(texte) {
  const m = texte.match(/^---\n([\s\S]*?)\n---/);
  return m ? (yaml.load(m[1]) ?? {}) : {};
}

/** [{ cle, fichier, url, empreinte }] : cle = « classe/matiere/chapitre/slug-de-categorie », « llg/niveau » ou « olympiades/etape ». */
export async function pdfAttendus() {
  const empreinteFichiers = async (fichiers) => {
    const h = createHash('sha256');
    for (const f of fichiers) h.update(`${f}\n${await lire(join(RACINE, f))}\n`);
    return h.digest('hex');
  };
  const commune = await empreinteFichiers(MISE_EN_PAGE_COMMUNE);
  const miseEnPage = {
    cours: `${commune}\n${await empreinteFichiers(MISE_EN_PAGE_COURS)}`,
    exercices: `${commune}\n${await empreinteFichiers(MISE_EN_PAGE_EXERCICES)}`,
    llg: `${commune}\n${await empreinteFichiers(MISE_EN_PAGE_LLG)}`,
    olympiades: `${commune}\n${await empreinteFichiers(MISE_EN_PAGE_OLYMPIADES)}`,
  };

  const attendus = [];
  for (const classe of await dossiers(CHAPITRES)) {
    for (const matiere of await dossiers(join(CHAPITRES, classe))) {
      // Chapitres de la matière, numérotés dans l'ordre (« Chapitre 5 » dans l'en-tête).
      const chapitres = [];
      for (const slug of await dossiers(join(CHAPITRES, classe, matiere))) {
        const dossier = join(CHAPITRES, classe, matiere, slug);
        const cours = ['cours.mdx', 'cours.md'].map((n) => join(dossier, n)).find(existsSync);
        if (!cours) continue;
        const texteCours = await lire(cours);
        const { titre, ordre } = frontmatter(texteCours);
        chapitres.push({ slug, dossier, titre, ordre, cours, texteCours });
      }
      chapitres.sort((a, b) => a.ordre - b.ordre);
      // Les titres des chapitres apparaissent aussi dans « Chapitres mobilisés ».
      const titres = chapitres.map((c) => `${c.slug}=${c.titre}`).join('\n');
      // Exercices LLG de la matière, dans l'ordre des chapitres.
      const exosLlg = [];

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
        exosLlg.push(...exos.filter((e) => e.type === 'llg'));
        // Cours et fiche : le .mdx, les schémas qu'il importe et leurs outils (repères, fractions…).
        const avecSchemas = async (nom, chemin, texte) => {
          const liste = [{ nom, texte }];
          for (const fichier of [...(await importsRelatifs(chemin))].sort()) {
            liste.push({ nom: relative(RACINE, fichier).replace(/\\/g, '/'), texte: await lire(fichier) });
          }
          return liste;
        };
        const coursEtSchemas = await avecSchemas('cours', chapitre.cours, chapitre.texteCours);
        const cheminFiche = ['fiche.mdx', 'fiche.md'].map((n) => join(chapitre.dossier, n)).find(existsSync);
        const ficheEtSchemas = cheminFiche ? await avecSchemas('fiche', cheminFiche, await lire(cheminFiche)) : [];

        for (const categorie of CATEGORIES) {
          const fichiers =
            categorie.id === 'cours'
              ? coursEtSchemas
              : categorie.id === 'fiche'
                ? ficheEtSchemas
                : exos.filter((e) => e.type === categorie.id);
          if (fichiers.length === 0) continue;
          const empreinte = createHash('sha256');
          const mise = categorie.id === 'cours' || categorie.id === 'fiche' ? miseEnPage.cours : miseEnPage.exercices;
          empreinte.update(`${mise}\n${titres}\n${chapitre.slug}|${chapitre.titre}|${i + 1}\n`);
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

      const niveau = NIVEAUX_LLG.find((n) => n.classe === classe && n.matiere === matiere);
      if (niveau && exosLlg.length > 0) {
        const empreinte = createHash('sha256').update(`${miseEnPage.llg}\n${titres}\n`);
        for (const e of exosLlg) empreinte.update(`${e.nom}\n${e.texte}\n`);
        attendus.push({
          cle: `llg/${niveau.slug}`,
          fichier: join(DOSSIER_PDF, 'llg', `${niveau.slug}.pdf`),
          url: `/impression/llg/${niveau.slug}/`,
          empreinte: empreinte.digest('hex').slice(0, 16),
        });
      }
    }
  }

  // Les exercices sont numérotés d'une étape à l'autre : le numéro du premier entre dans l'empreinte.
  let premier = 1;
  for (const etape of await dossiers(DOSSIER_OLYMPIADES)) {
    const dossier = join(DOSSIER_OLYMPIADES, etape, 'exercices');
    const noms = existsSync(dossier) ? (await readdir(dossier)).filter((n) => /\.mdx?$/.test(n)).sort() : [];
    if (noms.length === 0) continue;
    const empreinte = createHash('sha256').update(`${miseEnPage.olympiades}\n${premier}\n`);
    for (const nom of noms) empreinte.update(`${nom}\n${await lire(join(dossier, nom))}\n`);
    attendus.push({
      cle: `olympiades/${etape}`,
      fichier: join(DOSSIER_PDF, 'olympiades', `${etape}.pdf`),
      url: `/impression/olympiades/${etape}/`,
      empreinte: empreinte.digest('hex').slice(0, 16),
    });
    premier += noms.length;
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
