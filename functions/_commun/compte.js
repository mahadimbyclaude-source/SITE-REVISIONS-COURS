// Outils communs aux routes /api/compte/* (Cloudflare Pages Functions) : comptes élèves avec un
// pseudo et un mot de passe, sans email, et progression enregistrée dans une base D1.
//
// Il faut une liaison (binding) D1 nommée « DB » sur le projet Pages. Les tables sont créées
// automatiquement à la première requête. Sans liaison, les routes répondent 503.
//
// Sécurité :
// - mot de passe haché avec PBKDF2-SHA256 et un sel par compte ; le mot de passe lui-même n'est
//   jamais stocké ni journalisé. Le nombre d'itérations (60 000 par défaut) se règle avec la
//   variable COMPTES_ITERATIONS (de 10 000 à 100 000, le maximum de Workers) : l'offre gratuite
//   de Cloudflare n'accorde que 10 ms de calcul par requête. Il est enregistré avec chaque mot
//   de passe (« 60000$… ») ; à la connexion suivante, un ancien hachage est refait au réglage actuel ;
// - code de secours (mot de passe oublié) tiré au hasard, montré une seule fois, stocké haché ;
// - session : jeton aléatoire dans un cookie HttpOnly, Secure, SameSite=Lax ; la base n'en garde
//   que l'empreinte (SHA-256) ;
// - requêtes qui modifient quelque chose : en-tête Origin obligatoire, identique au site ;
// - essais limités : 10 échecs de connexion par pseudo en 15 min, 5 essais de code de secours
//   par pseudo en 1 h, 5 comptes créés par connexion internet en 1 h.

/** Clés du localStorage enregistrées dans le compte (voir src/lib/compte/synchro.ts). */
export const CLES_SYNCHRONISEES = ['exercices-faits', 'derniere-visite'];

const TAILLE_MAX_VALEUR = 300_000;
export const TAILLE_MAX_CORPS = 700_000;
const ITERATIONS_DEFAUT = 60_000;
const DUREE_SESSION_S = 365 * 24 * 3600;
const COOKIE = 'session';

export const MINUTE = 60_000;
export const HEURE = 60 * MINUTE;

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS comptes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    pseudo TEXT NOT NULL,
    pseudo_cle TEXT NOT NULL UNIQUE,
    sel TEXT NOT NULL,
    hash TEXT NOT NULL,
    secours TEXT NOT NULL,
    cree_le INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    jeton TEXT PRIMARY KEY,
    compte_id INTEGER NOT NULL,
    expire_le INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS sessions_compte ON sessions (compte_id)`,
  `CREATE TABLE IF NOT EXISTS donnees (
    compte_id INTEGER NOT NULL,
    cle TEXT NOT NULL,
    valeur TEXT NOT NULL,
    maj_le INTEGER NOT NULL,
    PRIMARY KEY (compte_id, cle)
  )`,
  `CREATE TABLE IF NOT EXISTS tentatives (
    cle TEXT PRIMARY KEY,
    nombre INTEGER NOT NULL,
    debut INTEGER NOT NULL
  )`,
  // Points (voir functions/_commun/points.js) : une ligne par compte, recalculée à partir des
  // exercices faits (clé « exercices-faits » de la table donnees). detail = { id: date de validation }.
  `CREATE TABLE IF NOT EXISTS points (
    compte_id INTEGER PRIMARY KEY,
    total INTEGER NOT NULL,
    nb INTEGER NOT NULL,
    atteint_le INTEGER NOT NULL,
    visible INTEGER NOT NULL DEFAULT 1,
    version TEXT NOT NULL,
    detail TEXT NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS points_classement ON points (visible, total DESC, atteint_le, compte_id)`,
  `CREATE INDEX IF NOT EXISTS points_version ON points (version)`,
  `CREATE TABLE IF NOT EXISTS reglages (
    cle TEXT PRIMARY KEY,
    valeur TEXT NOT NULL
  )`,
];

let schemaPret = null;

/** La base D1, tables créées ; null si la liaison « DB » manque ou si la base ne répond pas. */
export async function base(env) {
  const db = env.DB;
  if (!db) return null;
  if (!schemaPret) {
    schemaPret = db.batch(SCHEMA.map((sql) => db.prepare(sql))).catch((e) => {
      schemaPret = null;
      throw e;
    });
  }
  try {
    await schemaPret;
    return db;
  } catch {
    return null;
  }
}

export function json(corps, status = 200, enTetes = {}) {
  return new Response(JSON.stringify(corps), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      ...enTetes,
    },
  });
}

export const erreur = (status, message, enTetes) => json({ erreur: message }, status, enTetes);
export const INDISPONIBLE = () => erreur(503, 'Les comptes sont indisponibles pour le moment.');

/** Requête envoyée par une page du site lui-même (protection contre les requêtes d'autres sites). */
export function origineValide(request) {
  return request.headers.get('Origin') === new URL(request.url).origin;
}

/** Corps JSON (objet) de la requête, ou null s'il est absent, trop gros ou mal formé. */
export async function lireCorps(request, tailleMax = 2_000) {
  try {
    const texte = await request.text();
    if (texte.length > tailleMax) return null;
    const corps = JSON.parse(texte);
    return corps && typeof corps === 'object' && !Array.isArray(corps) ? corps : null;
  } catch {
    return null;
  }
}

/** Pseudo valide : 3 à 24 caractères parmi lettres sans accent, chiffres, « _ », « - » et « . ». */
export function lirePseudo(valeur) {
  if (typeof valeur !== 'string') return null;
  const pseudo = valeur.trim();
  return /^[A-Za-z0-9_.-]{3,24}$/.test(pseudo) ? { pseudo, cle: pseudo.toLowerCase() } : null;
}

export function motDePasseValide(valeur) {
  return typeof valeur === 'string' && valeur.length >= 8 && valeur.length <= 128;
}

// ---------------------------------------------------------------- cryptographie

const encodeur = new TextEncoder();

function versBase64(octets) {
  let s = '';
  for (const o of new Uint8Array(octets)) s += String.fromCharCode(o);
  return btoa(s);
}

function depuisBase64(texte) {
  return Uint8Array.from(atob(texte), (c) => c.charCodeAt(0));
}

function octetsAleatoires(n) {
  return crypto.getRandomValues(new Uint8Array(n));
}

export async function sha256(texte) {
  const empreinte = await crypto.subtle.digest('SHA-256', encodeur.encode(texte));
  return [...new Uint8Array(empreinte)].map((o) => o.toString(16).padStart(2, '0')).join('');
}

/** Comparaison en temps constant (pour des chaînes de même longueur). */
export function egales(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export function nouveauSel() {
  return versBase64(octetsAleatoires(16));
}

/** Nombre d'itérations réglé pour les nouveaux hachages. */
export function iterations(env) {
  const n = Number(env.COMPTES_ITERATIONS);
  return Number.isInteger(n) && n >= 10_000 && n <= 100_000 ? n : ITERATIONS_DEFAUT;
}

/** Hachage enregistré : « <itérations>$<PBKDF2 en base64> ». */
export async function hacherMotDePasse(motDePasse, sel, nombre) {
  const cle = await crypto.subtle.importKey('raw', encodeur.encode(motDePasse), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', hash: 'SHA-256', salt: depuisBase64(sel), iterations: nombre },
    cle,
    256,
  );
  return `${nombre}$${versBase64(bits)}`;
}

/** Vrai si le mot de passe correspond au hachage enregistré. */
export async function motDePasseCorrect(motDePasse, sel, stocke) {
  const nombre = Number(String(stocke).split('$')[0]);
  if (!Number.isInteger(nombre) || nombre < 1_000 || nombre > 100_000) return false;
  return egales(await hacherMotDePasse(motDePasse, sel, nombre), stocke);
}

/** Vrai si le hachage enregistré n'utilise pas le réglage actuel (à refaire). */
export function hachageAncien(stocke, env) {
  return !String(stocke).startsWith(`${iterations(env)}$`);
}

// Code de secours : 12 caractères sans 0/O, 1/I/L, affichés par groupes de 4 (« K7P2-9QFX-M3TA »).
const ALPHABET_CODE = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';

export function nouveauCodeSecours() {
  const octets = octetsAleatoires(12);
  const car = [...octets].map((o) => ALPHABET_CODE[o % ALPHABET_CODE.length]).join('');
  return `${car.slice(0, 4)}-${car.slice(4, 8)}-${car.slice(8)}`;
}

/** Empreinte d'un code de secours tapé par l'élève (majuscules, sans tirets ni espaces). */
export function empreinteCode(code) {
  return sha256(String(code).toUpperCase().replace(/[^A-Z0-9]/g, ''));
}

// ---------------------------------------------------------------- sessions

function lireCookie(request, nom) {
  for (const morceau of (request.headers.get('Cookie') ?? '').split(';')) {
    const [cle, ...reste] = morceau.trim().split('=');
    if (cle === nom) return reste.join('=');
  }
  return null;
}

function cookie(valeur, maxAge) {
  return `${COOKIE}=${valeur}; Path=/; Max-Age=${maxAge}; HttpOnly; Secure; SameSite=Lax`;
}

export const cookieEffacer = () => cookie('', 0);

/** Ouvre une session : renvoie l'en-tête Set-Cookie à joindre à la réponse. */
export async function ouvrirSession(db, compteId) {
  const jeton = versBase64(octetsAleatoires(32)).replace(/[+/=]/g, (c) => ({ '+': '-', '/': '_', '=': '' })[c]);
  await db
    .prepare('INSERT INTO sessions (jeton, compte_id, expire_le) VALUES (?1, ?2, ?3)')
    .bind(await sha256(jeton), compteId, Date.now() + DUREE_SESSION_S * 1000)
    .run();
  return cookie(jeton, DUREE_SESSION_S);
}

/** Le compte connecté ({ id, pseudo, sel, hash }) ou null. */
export async function compteConnecte(request, db) {
  const jeton = lireCookie(request, COOKIE);
  if (!jeton) return null;
  return db
    .prepare(
      `SELECT comptes.id, comptes.pseudo, comptes.sel, comptes.hash FROM sessions
       JOIN comptes ON comptes.id = sessions.compte_id
       WHERE sessions.jeton = ?1 AND sessions.expire_le > ?2`,
    )
    .bind(await sha256(jeton), Date.now())
    .first();
}

export async function fermerSession(request, db) {
  const jeton = lireCookie(request, COOKIE);
  if (jeton) await db.prepare('DELETE FROM sessions WHERE jeton = ?1').bind(await sha256(jeton)).run();
}

/** Ménage : sessions expirées et compteurs d'essais de plus d'un jour. */
export async function nettoyer(db) {
  const maintenant = Date.now();
  await db.batch([
    db.prepare('DELETE FROM sessions WHERE expire_le < ?1').bind(maintenant),
    db.prepare('DELETE FROM tentatives WHERE debut < ?1').bind(maintenant - 24 * HEURE),
  ]);
}

// ---------------------------------------------------------------- limitation des essais

/** Vrai si la clé a déjà atteint `max` essais dans la fenêtre en cours. */
export async function bloque(db, cle, max, fenetre) {
  const ligne = await db.prepare('SELECT nombre, debut FROM tentatives WHERE cle = ?1').bind(cle).first();
  return Boolean(ligne && Date.now() - ligne.debut < fenetre && ligne.nombre >= max);
}

export async function compterEssai(db, cle, fenetre) {
  await db
    .prepare(
      `INSERT INTO tentatives (cle, nombre, debut) VALUES (?1, 1, ?2)
       ON CONFLICT (cle) DO UPDATE SET
         nombre = CASE WHEN ?2 - debut >= ?3 THEN 1 ELSE nombre + 1 END,
         debut = CASE WHEN ?2 - debut >= ?3 THEN ?2 ELSE debut END`,
    )
    .bind(cle, Date.now(), fenetre)
    .run();
}

export async function oublierEssais(db, cle) {
  await db.prepare('DELETE FROM tentatives WHERE cle = ?1').bind(cle).run();
}

/** Identifiant (haché) de la connexion internet, pour limiter les créations de comptes. */
export function cleConnexionInternet(request) {
  return sha256(`ip:${request.headers.get('CF-Connecting-IP') ?? 'local'}`);
}

// ---------------------------------------------------------------- données synchronisées

/** Valide { cles: { cle: texte | null } } : renvoie la liste [cle, valeur] ou null. */
export function lireCles(corps) {
  const cles = corps?.cles;
  if (!cles || typeof cles !== 'object' || Array.isArray(cles)) return null;
  const entrees = Object.entries(cles);
  if (entrees.length === 0) return null;
  for (const [cle, valeur] of entrees) {
    if (!CLES_SYNCHRONISEES.includes(cle)) return null;
    if (valeur !== null && (typeof valeur !== 'string' || valeur.length > TAILLE_MAX_VALEUR)) return null;
  }
  return entrees;
}
