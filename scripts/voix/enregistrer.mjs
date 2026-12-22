// Enregistre la voix d'une animation : npm run voix -- cercle-trigonometrique
// Lit les phrases de src/lib/animations/<slug>/etapes.ts et écrit, à côté, voix.mp3 (tout le texte à la
// suite) et voix.json (durée de chaque étape et début de chaque phrase, qui règlent aussi le dessin).
//
// La voix est « Estelle » de Pocket TTS (Kyutai, modèle CC BY 4.0, voix CC0). L'outil tourne sur
// l'ordinateur, rien n'est envoyé. Installation, une seule fois, hors du projet :
//   py -m venv %USERPROFILE%\voix-animations\venv
//   %USERPROFILE%\voix-animations\venv\Scripts\pip install pocket-tts==4.0.1 "tokenizers<0.23" soundfile
// Autre dossier : variable d'environnement VOIX_DOSSIER.
import { spawnSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join, resolve } from 'node:path';
import { build } from 'esbuild';
import { prononcer } from './prononcer.mjs';

const slug = process.argv[2];
const dossier = resolve('src/lib/animations', slug ?? '');
const outil = process.env.VOIX_DOSSIER ?? join(homedir(), 'voix-animations');
const python = join(outil, 'venv', 'Scripts', 'python.exe');
if (!slug || !existsSync(join(dossier, 'etapes.ts'))) throw new Error('Usage : npm run voix -- <slug de l’animation>');
if (!existsSync(python)) throw new Error(`Outil de voix absent (${python}) : voir le haut de scripts/voix/enregistrer.mjs.`);

const json = join(dossier, 'voix.json');
if (!existsSync(json)) await writeFile(json, '{ "etapes": [] }\n');
const { outputFiles } = await build({ entryPoints: [join(dossier, 'etapes.ts')], bundle: true, write: false, format: 'esm' });
const module = await import(`data:text/javascript;base64,${Buffer.from(outputFiles[0].text).toString('base64')}`);
const animation = Object.values(module).find((a) => a?.slug === slug);

await mkdir(join(outil, 'prises'), { recursive: true });
const demande = join(outil, 'demande.json');
const etapes = animation.etapes.map((e) => e.voix.map((texte) => ({ texte, dit: prononcer(texte) })));
await writeFile(demande, JSON.stringify({ outil, etapes, mp3: join(dossier, 'voix.mp3'), json }));
const { status } = spawnSync(python, [resolve('scripts/voix/enregistrer.py'), demande], {
  stdio: 'inherit',
  env: { ...process.env, HF_HOME: join(outil, 'modeles'), HF_HUB_DISABLE_TELEMETRY: '1', HF_HUB_DISABLE_SYMLINKS_WARNING: '1', PYTHONUTF8: '1' },
});
process.exit(status ?? 1);
