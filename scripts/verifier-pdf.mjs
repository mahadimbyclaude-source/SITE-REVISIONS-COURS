// Vérifie, à la fin de « npm run build » (donc aussi sur Cloudflare), que chaque PDF d'exercices
// existe et correspond aux exercices et à la mise en page actuels. Sinon le build échoue :
// « npm run pdf » régénère les PDF qui ne sont plus à jour (voir scripts/generer-pdf.mjs).
import { existsSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { relative } from 'node:path';
import { MANIFESTE, RACINE, pdfAttendus, pdfPresents } from './pdf-liste.mjs';

const attendus = await pdfAttendus();
const manifeste = existsSync(MANIFESTE) ? JSON.parse(await readFile(MANIFESTE, 'utf8')) : {};
const problemes = [];

for (const a of attendus) {
  if (!existsSync(a.fichier)) problemes.push(`${a.cle}.pdf manquant`);
  else if (manifeste[a.cle]?.empreinte !== a.empreinte) problemes.push(`${a.cle}.pdf pas à jour`);
}
const fichiers = new Set(attendus.map((a) => a.fichier));
for (const f of await pdfPresents()) {
  if (!fichiers.has(f)) problemes.push(`${relative(RACINE, f)} ne correspond à aucun chapitre`);
}
for (const cle of Object.keys(manifeste)) {
  if (!attendus.some((a) => a.cle === cle)) problemes.push(`src/data/pdf.json : « ${cle} » en trop`);
}

if (problemes.length > 0) {
  console.error(
    `✗ PDF d'exercices : ${problemes.length} problème(s). Lance « npm run pdf » pour les régénérer.\n- ` +
      problemes.slice(0, 40).join('\n- ') +
      (problemes.length > 40 ? `\n- … et ${problemes.length - 40} autres` : ''),
  );
  process.exit(1);
}
console.log(`✓ PDF : ${attendus.length} PDF d'exercices à jour.`);
