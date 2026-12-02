// /glossaire.json : contenu HTML de chaque bulle du glossaire (KaTeX rendu au build), par id.
// Fichier statique, chargé par la sélection de texte seulement quand une puce « Définition ? »
// apparaît (voir src/lib/glossaire-selection.ts).
import type { APIRoute } from 'astro';
import { contenusSelection } from '../lib/glossaire';

export const GET: APIRoute = async () =>
  new Response(JSON.stringify(await contenusSelection()), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
