// Tests unitaires du système de points : npm run test:unitaires (node --test, sans dépendance).
// Le barème est testé en fonctions pures ; les routes du serveur (functions/) sont appelées
// directement avec une vraie base D1 locale fournie par Miniflare (déjà installé avec wrangler).
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { after, before, beforeEach, describe, test } from 'node:test';
import yaml from 'js-yaml';
import { Miniflare } from 'miniflare';

import { bilanDans, construireCatalogue, lireBareme, pointsDans } from '../../src/lib/points-bareme.js';
import { CATALOGUE, pointsExercice } from '../../src/lib/points.js';
import { oublierCacheClassement, rattraper } from '../../functions/_commun/points.js';
import * as routeDonnees from '../../functions/api/compte/donnees.js';
import * as routeInscription from '../../functions/api/compte/inscription.js';
import * as routeSupprimer from '../../functions/api/compte/supprimer.js';
import * as routeClassement from '../../functions/api/points/classement.js';
import * as routeExercice from '../../functions/api/points/exercice.js';
import * as routeMoi from '../../functions/api/points/moi.js';

const BAREME = { defauts: { Facile: 10, Moyen: 20, Difficile: 40, 'Très difficile': 80 }, surcharges: {} };

// ---------------------------------------------------------------- barème

describe('barème', () => {
  const exos = [
    { id: 'premiere/maths/a/exercices/app-01', difficulte: 'Facile' },
    { id: 'premiere/maths/a/exercices/app-02', difficulte: 'Moyen' },
    { id: 'premiere/maths/a/exercices/ctl-01', difficulte: 'Difficile' },
    { id: 'premiere/maths/a/exercices/mas-01', difficulte: 'Très difficile' },
    { id: 'premiere/maths/a/exercices/app-perso-01', difficulte: 'Facile' },
  ];

  test('valeurs par défaut selon la difficulté', () => {
    const c = construireCatalogue(exos, BAREME);
    assert.equal(pointsDans(c, 'premiere/maths/a/exercices/app-01'), 10);
    assert.equal(pointsDans(c, 'premiere/maths/a/exercices/app-02'), 20);
    assert.equal(pointsDans(c, 'premiere/maths/a/exercices/ctl-01'), 40);
    assert.equal(pointsDans(c, 'premiere/maths/a/exercices/mas-01'), 80);
  });

  test('une surcharge remplace la valeur par défaut', () => {
    const c = construireCatalogue(exos, { ...BAREME, surcharges: { 'premiere/maths/a/exercices/ctl-01': 50 } });
    assert.equal(pointsDans(c, 'premiere/maths/a/exercices/ctl-01'), 50);
    assert.equal(pointsDans(c, 'premiere/maths/a/exercices/app-01'), 10);
  });

  test('exercices personnalisés et identifiants inconnus : aucun point', () => {
    const c = construireCatalogue(exos, BAREME);
    assert.equal(pointsDans(c, 'premiere/maths/a/exercices/app-perso-01'), null);
    assert.equal(pointsDans(c, 'nimporte/quoi'), null);
    assert.equal(pointsDans(c, 'constructor'), null);
    assert.equal(pointsDans(c, 42), null);
  });

  test('surcharge sur un exercice inexistant, barème invalide : erreur claire', () => {
    assert.throws(() => construireCatalogue(exos, { ...BAREME, surcharges: { 'faute/de/frappe': 12 } }), /inexistant/);
    assert.throws(() => lireBareme({ defauts: { ...BAREME.defauts, Moyen: 0 } }), /Moyen/);
    assert.throws(() => lireBareme({ defauts: BAREME.defauts, surcharges: { x: 2.5 } }), /entier/);
  });

  test('total : chaque exercice compte une fois, les inconnus ne comptent pas', () => {
    const c = construireCatalogue(exos, BAREME);
    const b = bilanDans(c, [
      'premiere/maths/a/exercices/app-01',
      'premiere/maths/a/exercices/app-01',
      'premiere/maths/a/exercices/mas-01',
      'premiere/maths/a/exercices/app-perso-01',
      'inconnu',
    ]);
    assert.equal(b.total, 90);
    assert.equal(b.nb, 2);
    assert.deepEqual(b.parNiveau, [1, 0, 0, 1]);
  });

  test('le catalogue généré suit src/data/points.yaml', async () => {
    const bareme = lireBareme(yaml.load(await readFile(new URL('../../src/data/points.yaml', import.meta.url), 'utf8')));
    const [idSurcharge, valeur] = Object.entries(bareme.surcharges)[0];
    assert.equal(pointsExercice(idSurcharge), valeur);
    const sansSurcharge = Object.keys(CATALOGUE).find((id) => !(id in bareme.surcharges));
    const niveau = CATALOGUE[sansSurcharge][1];
    assert.equal(pointsExercice(sansSurcharge), Object.values(bareme.defauts)[niveau - 1]);
    for (const [id, [points]] of Object.entries(CATALOGUE)) {
      const defaut = Object.values(bareme.defauts)[CATALOGUE[id][1] - 1];
      if (!(id in bareme.surcharges)) assert.equal(points, defaut);
    }
  });
});

// ---------------------------------------------------------------- serveur

const ORIGINE = 'http://localhost';
let mf;
let env;
let db;
let ip = 0;

// Exercices réels du catalogue : une liste d'identifiants triés par points croissants.
const IDS = Object.keys(CATALOGUE).sort((a, b) => CATALOGUE[a][0] - CATALOGUE[b][0] || (a < b ? -1 : 1));
const pts = (id) => CATALOGUE[id][0];

function requete(chemin, { methode = 'GET', corps, cookie, origine = ORIGINE, enTetes = {} } = {}) {
  return new Request(`${ORIGINE}${chemin}`, {
    method: methode,
    headers: {
      ...(origine ? { Origin: origine } : {}),
      ...(cookie ? { Cookie: cookie } : {}),
      ...(corps ? { 'Content-Type': 'application/json' } : {}),
      ...enTetes,
    },
    body: corps ? JSON.stringify(corps) : undefined,
  });
}

async function appeler(handler, chemin, options) {
  const r = await handler({ request: requete(chemin, options), env });
  return { statut: r.status, corps: await r.json(), enTetes: r.headers };
}

/** Crée un compte et renvoie { id, cookie }. */
async function nouveauCompte(pseudo) {
  ip += 1;
  const r = await appeler(routeInscription.onRequestPost, '/api/compte/inscription', {
    methode: 'POST',
    corps: { pseudo, motDePasse: 'motdepasse-test' },
    enTetes: { 'CF-Connecting-IP': `10.0.0.${ip}` },
  });
  assert.equal(r.statut, 201, JSON.stringify(r.corps));
  const cookie = r.enTetes.get('Set-Cookie').split(';')[0];
  const ligne = await db.prepare('SELECT id FROM comptes WHERE pseudo = ?1').bind(pseudo).first();
  return { id: ligne.id, cookie };
}

const cocher = (compte, id, fait = true) =>
  appeler(routeExercice.onRequestPost, '/api/points/exercice', { methode: 'POST', corps: { id, fait }, cookie: compte.cookie });

const moi = (compte) => appeler(routeMoi.onRequestGet, '/api/points/moi', { cookie: compte.cookie });

const blob = (ids) => JSON.stringify({ version: 1, ids });

describe('serveur', () => {
  before(async () => {
    mf = new Miniflare({
      modules: true,
      script: 'export default { fetch() { return new Response("") } }',
      d1Databases: { DB: 'points-tests' },
    });
    db = await mf.getD1Database('DB');
    env = { DB: db, COMPTES_ITERATIONS: '10000' };
  });

  after(async () => {
    await mf?.dispose();
  });

  beforeEach(async () => {
    // Tables créées par la première requête (base()), vidées entre deux tests.
    await appeler(routeClassement.onRequestGet, '/api/points/classement');
    for (const table of ['comptes', 'sessions', 'donnees', 'tentatives', 'points', 'reglages']) {
      await db.prepare(`DELETE FROM ${table}`).run();
    }
    oublierCacheClassement();
  });

  test('cocher rapporte les points de l’exercice, une seule fois (requête rejouée)', async () => {
    const c = await nouveauCompte('eleve1');
    const id = IDS.at(-1);
    let r = await cocher(c, id);
    assert.equal(r.statut, 200);
    assert.equal(r.corps.total, pts(id));
    assert.equal(r.corps.change, true);
    r = await cocher(c, id);
    assert.equal(r.corps.total, pts(id));
    assert.equal(r.corps.change, false);
    r = await cocher(c, IDS[0]);
    assert.equal(r.corps.total, pts(id) + pts(IDS[0]));
    // La liste « exercices-faits » du compte (synchronisation) est à jour.
    const d = await appeler(routeDonnees.onRequestGet, '/api/compte/donnees', { cookie: c.cookie });
    assert.deepEqual(JSON.parse(d.corps.cles['exercices-faits']).ids, [id, IDS[0]].sort());
    assert.equal(d.corps.points, pts(id) + pts(IDS[0]));
  });

  test('décocher retire les points ; cocher-décocher en boucle ne rapporte rien', async () => {
    const c = await nouveauCompte('eleve2');
    const id = IDS[5];
    for (let i = 0; i < 5; i++) {
      await cocher(c, id, true);
      await cocher(c, id, false);
    }
    const r = await moi(c);
    assert.equal(r.corps.total, 0);
    assert.equal(r.corps.nb, 0);
    assert.equal(await db.prepare('SELECT COUNT(*) AS n FROM donnees').first('n'), 0);
  });

  test('identifiant inconnu ou exercice personnalisé : rejeté (400), rien n’est écrit', async () => {
    const c = await nouveauCompte('eleve3');
    for (const id of ['premiere/maths/inexistant/exercices/app-01', 'premiere/maths/suites/exercices/app-perso-01', '__proto__']) {
      const r = await cocher(c, id);
      assert.equal(r.statut, 400, id);
    }
    const r = await appeler(routeExercice.onRequestPost, '/api/points/exercice', {
      methode: 'POST',
      corps: { id: IDS[0], fait: 'oui', points: 1000 },
      cookie: c.cookie,
    });
    assert.equal(r.statut, 400);
    assert.equal((await moi(c)).corps.total, 0);
  });

  test('sans session ou depuis un autre site : refusé', async () => {
    let r = await appeler(routeExercice.onRequestPost, '/api/points/exercice', { methode: 'POST', corps: { id: IDS[0], fait: true } });
    assert.equal(r.statut, 401);
    const c = await nouveauCompte('eleve4');
    r = await appeler(routeExercice.onRequestPost, '/api/points/exercice', {
      methode: 'POST',
      corps: { id: IDS[0], fait: true },
      cookie: c.cookie,
      origine: 'https://autre-site.example',
    });
    assert.equal(r.statut, 403);
  });

  test('limite : au-delà de 60 changements par minute, 429', async () => {
    const c = await nouveauCompte('eleve5');
    for (let i = 0; i < 60; i++) assert.equal((await cocher(c, IDS[i])).statut, 200);
    const r = await cocher(c, IDS[60]);
    assert.equal(r.statut, 429);
    assert.equal((await moi(c)).corps.nb, 60);
  });

  test('reprise de l’existant : les exercices déjà faits comptent, sans doublon', async () => {
    const c = await nouveauCompte('ancien');
    const ids = [IDS[0], IDS[0], IDS.at(-1), 'premiere/maths/suites/exercices/app-perso-01', 'ancien/identifiant'];
    await db
      .prepare("INSERT INTO donnees (compte_id, cle, valeur, maj_le) VALUES (?1, 'exercices-faits', ?2, 1000)")
      .bind(c.id, blob(ids))
      .run();
    const d = await appeler(routeDonnees.onRequestGet, '/api/compte/donnees', { cookie: c.cookie });
    assert.equal(d.corps.points, pts(IDS[0]) + pts(IDS.at(-1)));
    const r = await moi(c);
    assert.equal(r.corps.nb, 2);
    assert.equal(r.corps.derniers[0].date, 1000);
    // Les identifiants sans points restent dans la liste synchronisée.
    assert.equal(JSON.parse(d.corps.cles['exercices-faits']).ids.length, 5);
  });

  test('synchronisation (PUT donnees) : total recalculé à partir de la liste envoyée', async () => {
    const c = await nouveauCompte('eleve6');
    const put = (ids) =>
      appeler(routeDonnees.onRequestPut, '/api/compte/donnees', {
        methode: 'PUT',
        corps: { cles: { 'exercices-faits': blob(ids) } },
        cookie: c.cookie,
      });
    let r = await put([IDS[1], IDS[2], IDS[2]]);
    assert.equal(r.corps.points, pts(IDS[1]) + pts(IDS[2]));
    r = await put([IDS[2]]);
    assert.equal(r.corps.points, pts(IDS[2]));
    // Même liste renvoyée : pas de nouveau calcul, pas de compteur de limite.
    const avant = await db.prepare('SELECT nombre FROM tentatives').first('nombre');
    r = await put([IDS[2]]);
    assert.equal(r.corps.points, pts(IDS[2]));
    assert.equal(await db.prepare('SELECT nombre FROM tentatives').first('nombre'), avant);
  });

  test('classement : top 10, égalités départagées par la date, comptes masqués exclus', async () => {
    const comptes = [];
    for (let i = 0; i < 13; i++) comptes.push(await nouveauCompte(`joueur${String(i).padStart(2, '0')}`));
    // Totaux décroissants : joueur00 a le plus de points ; joueur03 et joueur04 sont à égalité.
    for (const [i, c] of comptes.entries()) {
      const n = i === 4 ? 13 - 3 : 13 - i;
      for (const id of IDS.slice(0, n)) await cocher(c, id);
    }
    // Égalité : joueur04 a atteint ce total AVANT joueur03, il passe devant.
    await db.prepare('UPDATE points SET atteint_le = 100 WHERE compte_id = ?1').bind(comptes[4].id).run();
    await db.prepare('UPDATE points SET atteint_le = 200 WHERE compte_id = ?1').bind(comptes[3].id).run();
    // joueur01 se masque.
    const r = await appeler(routeMoi.onRequestPut, '/api/points/moi', {
      methode: 'PUT',
      corps: { visible: false },
      cookie: comptes[1].cookie,
    });
    assert.equal(r.statut, 200);

    const cl = await appeler(routeClassement.onRequestGet, '/api/points/classement');
    assert.match(cl.enTetes.get('Cache-Control'), /max-age=30/);
    const pseudos = cl.corps.top.map((l) => l.pseudo);
    assert.equal(pseudos.length, 10);
    assert.deepEqual(pseudos.slice(0, 4), ['joueur00', 'joueur02', 'joueur04', 'joueur03']);
    assert.ok(!pseudos.includes('joueur01'));
    assert.deepEqual(cl.corps.top.map((l) => l.rang), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    for (const l of cl.corps.top) assert.deepEqual(Object.keys(l).sort(), ['pseudo', 'rang', 'total']);

    // Hors du top 10 : rang donné par /moi ; masqué : pas de rang, mais les points restent.
    const dernier = await moi(comptes[12]);
    assert.equal(dernier.corps.rang, 12);
    const masque = await moi(comptes[1]);
    assert.equal(masque.corps.rang, null);
    assert.equal(masque.corps.visible, false);
    assert.ok(masque.corps.total > 0);
  });

  test('changement de barème : totaux recalculés (à la lecture et par lots)', async () => {
    const a = await nouveauCompte('baremeA');
    const b = await nouveauCompte('baremeB');
    await cocher(a, IDS[0]);
    await cocher(b, IDS[0]);
    await db.prepare("UPDATE points SET total = 999, version = 'ancien'").run();
    // A revient sur le site : recalcul immédiat.
    assert.equal((await moi(a)).corps.total, pts(IDS[0]));
    // B ne revient pas : le calcul du classement le rattrape.
    oublierCacheClassement();
    const cl = await appeler(routeClassement.onRequestGet, '/api/points/classement');
    assert.deepEqual(cl.corps.top.map((l) => l.total), [pts(IDS[0]), pts(IDS[0])]);
    assert.equal(await rattraper(db), 0);
    assert.ok(await db.prepare("SELECT valeur FROM reglages WHERE cle = 'points_version'").first('valeur'));
  });

  test('classement et rang : requêtes servies par l’index points_classement', async () => {
    const plan = async (sql) =>
      (await db.prepare(`EXPLAIN QUERY PLAN ${sql}`).all()).results.map((l) => l.detail).join(' | ');
    const top = await plan(
      `SELECT comptes.pseudo, points.total FROM points JOIN comptes ON comptes.id = points.compte_id
       WHERE points.visible = 1 AND points.total > 0
       ORDER BY points.total DESC, points.atteint_le ASC, points.compte_id ASC LIMIT 10`,
    );
    assert.match(top, /USING (COVERING )?INDEX points_classement/);
    assert.doesNotMatch(top, /TEMP B-TREE/);
    const rang = await plan(
      `SELECT COUNT(*) FROM points WHERE visible = 1 AND total >= 50
       AND (total > 50 OR atteint_le < 5 OR (atteint_le = 5 AND compte_id < 3))`,
    );
    assert.match(rang, /INDEX points_classement \(visible=\? AND total>\?\)/);
    // Rattrapage : lignes d'un ancien barème par l'index, comptes sans ligne par la clé primaire.
    const anciens = await plan(`SELECT compte_id FROM points WHERE version < 'x' OR version > 'x' LIMIT 50`);
    assert.match(anciens, /INDEX points_version/);
    const sans = await plan(
      `SELECT d.compte_id FROM donnees d WHERE d.compte_id > 10 AND d.cle = 'exercices-faits'
       AND NOT EXISTS (SELECT 1 FROM points p WHERE p.compte_id = d.compte_id) ORDER BY d.compte_id LIMIT 50`,
    );
    assert.match(sans, /SEARCH d USING (PRIMARY KEY|(COVERING )?INDEX sqlite_autoindex_donnees_1) \(compte_id>\?\)/);
  });

  test('rattrapage par lots : tous les comptes sont repris, en quelques appels', async () => {
    const n = 120;
    await db.batch(
      Array.from({ length: n }, (_, i) =>
        db
          .prepare("INSERT INTO donnees (compte_id, cle, valeur, maj_le) VALUES (?1, 'exercices-faits', ?2, 5)")
          .bind(i + 1, blob(IDS.slice(0, (i % 5) + 1))),
      ),
    );
    let appels = 0;
    while ((await rattraper(db)) > 0) appels += 1;
    assert.equal(appels, Math.ceil(n / 50));
    assert.equal(await db.prepare('SELECT COUNT(*) AS n FROM points').first('n'), n);
    const l = await db.prepare('SELECT total, nb FROM points WHERE compte_id = 5').first();
    assert.equal(l.nb, 5);
    assert.equal(l.total, IDS.slice(0, 5).reduce((s, id) => s + pts(id), 0));
    // Barème changé : toutes les lignes sont recalculées, puis plus rien à faire.
    await db.prepare("UPDATE points SET version = 'ancien', total = 0").run();
    await db.prepare("DELETE FROM reglages").run();
    while ((await rattraper(db)) > 0);
    assert.equal(await db.prepare("SELECT COUNT(*) AS n FROM points WHERE version = 'ancien' OR total = 0").first('n'), 0);
  });

  test('supprimer le compte efface ses points', async () => {
    const c = await nouveauCompte('partant');
    await cocher(c, IDS[0]);
    const r = await appeler(routeSupprimer.onRequestPost, '/api/compte/supprimer', {
      methode: 'POST',
      corps: { motDePasse: 'motdepasse-test' },
      cookie: c.cookie,
    });
    assert.equal(r.statut, 200);
    assert.equal(await db.prepare('SELECT COUNT(*) AS n FROM points').first('n'), 0);
  });
});
