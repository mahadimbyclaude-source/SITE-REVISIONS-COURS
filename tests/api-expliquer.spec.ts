// Route POST /api/expliquer (functions/api/expliquer.js), testée sans compte Cloudflare :
// la fonction est appelée directement, avec un faux env.AI.
// npx playwright test tests/api-expliquer.spec.ts --project=ordinateur
import { expect, test } from '@playwright/test';
import { onRequestPost } from '../functions/api/expliquer.js';

const SITE = 'https://site-revisions-cours.pages.dev';
const INDISPONIBLE = "L'assistant est indisponible pour le moment.";

interface Appel {
  modele: string;
  options: { max_tokens: number; messages: { role: string; content: string }[] };
}

/** Faux binding Workers AI : renvoie `resultat` (ou lève `erreur`) et garde les appels. */
function fauxEnv({ resultat = { response: 'ok' } as unknown, erreur = undefined as Error | undefined } = {}) {
  const appels: Appel[] = [];
  return {
    appels,
    env: {
      AI: {
        run: async (modele: string, options: Appel['options']) => {
          appels.push({ modele, options });
          if (erreur) throw erreur;
          return resultat;
        },
      },
    },
  };
}

function requete(corps: unknown, origine: string | null = SITE) {
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (origine) headers.Origin = origine;
  return new Request(`${SITE}/api/expliquer`, {
    method: 'POST',
    headers,
    body: typeof corps === 'string' ? corps : JSON.stringify(corps),
  });
}

async function appeler(req: Request, env: unknown) {
  const r: Response = await onRequestPost({ request: req, env });
  return { status: r.status, type: r.headers.get('Content-Type'), corps: await r.json() };
}

test.describe('route /api/expliquer', () => {
  test.beforeEach(({}, info) => {
    test.skip(info.project.name !== 'ordinateur', 'sans navigateur : un seul projet suffit');
  });

  // Rien ne doit être journalisé (le contenu des questions est privé).
  const journal: unknown[][] = [];
  const methodes = ['log', 'info', 'warn', 'error', 'debug'] as const;
  const originaux = Object.fromEntries(methodes.map((m) => [m, console[m]]));
  test.beforeEach(() => {
    journal.length = 0;
    for (const m of methodes) console[m] = (...args: unknown[]) => journal.push(args);
  });
  test.afterEach(() => {
    for (const m of methodes) console[m] = originaux[m];
    expect(journal).toEqual([]);
  });

  test('403 sans en-tête Origin ou avec une origine inconnue', async () => {
    const { env, appels } = fauxEnv();
    for (const origine of [null, 'https://exemple.com', 'http://localhost:9999', `${SITE}.exemple.com`]) {
      const r = await appeler(requete({ texte: 'mole', chapitre: 'Chimie' }, origine), env);
      expect(r.status, `Origin: ${origine}`).toBe(403);
    }
    expect(appels).toHaveLength(0);
  });

  test('400 avec du JSON invalide ou sans texte', async () => {
    const { env, appels } = fauxEnv();
    for (const corps of ['{texte: ', 'null', '"mole"', { chapitre: 'Chimie' }, { texte: '   ' }, { texte: 42 }]) {
      const r = await appeler(requete(corps), env);
      expect(r.status, `corps : ${JSON.stringify(corps)}`).toBe(400);
    }
    expect(appels).toHaveLength(0);
  });

  test('200 avec { reponse: "ok" } depuis le site en ligne et en local', async () => {
    for (const origine of [SITE, 'http://localhost:8788', 'http://localhost:4321']) {
      const { env, appels } = fauxEnv();
      const r = await appeler(requete({ texte: 'mole', chapitre: 'La mole' }, origine), env);
      expect(r.status).toBe(200);
      expect(r.type).toContain('application/json');
      expect(r.corps).toEqual({ reponse: 'ok' });

      expect(appels).toHaveLength(1);
      const { modele, options } = appels[0];
      expect(modele).toMatch(/^@cf\//);
      expect(options.max_tokens).toBe(300);
      const [systeme, eleve] = options.messages;
      expect(systeme.role).toBe('system');
      expect(systeme.content).toMatch(/lycée/);
      expect(systeme.content).toMatch(/français/);
      expect(systeme.content).toMatch(/3 phrases/);
      expect(systeme.content).toMatch(/je ne sais pas/);
      expect(eleve).toEqual({
        role: 'user',
        content: 'Dans le chapitre « La mole », je ne comprends pas : « mole ». Explique-le.',
      });
    }
  });

  test('le texte est coupé à 300 caractères et le chapitre à 100', async () => {
    const { env, appels } = fauxEnv();
    const r = await appeler(requete({ texte: 'a'.repeat(400), chapitre: 'b'.repeat(150) }), env);
    expect(r.status).toBe(200);
    const question = appels[0].options.messages[1].content;
    expect(question).toContain(`« ${'a'.repeat(300)} »`);
    expect(question).not.toContain('a'.repeat(301));
    expect(question).toContain(`« ${'b'.repeat(100)} »`);
    expect(question).not.toContain('b'.repeat(101));
  });

  test('500 sans binding AI, si le modèle échoue ou ne répond rien, sans détail interne', async () => {
    const corps = { texte: 'mole', chapitre: 'La mole' };
    const cas = [
      ['env sans AI', {}],
      ['env absent', undefined],
      ['erreur du modèle', fauxEnv({ erreur: new Error('détail interne : clé, quota…') }).env],
      ['réponse vide', fauxEnv({ resultat: { response: '' } }).env],
      ['réponse sans texte', fauxEnv({ resultat: {} }).env],
    ] as const;
    for (const [nom, env] of cas) {
      const r = await appeler(requete(corps), env);
      expect(r.status, nom).toBe(500);
      expect(r.corps, nom).toEqual({ reponse: INDISPONIBLE });
    }
  });
});
