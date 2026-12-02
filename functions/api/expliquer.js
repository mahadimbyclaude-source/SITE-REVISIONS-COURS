// Route POST /api/expliquer (Cloudflare Pages Functions) : courte explication par l'IA d'un mot
// ou d'un symbole sélectionné dans un cours, quand le glossaire n'a rien
// (voir src/lib/glossaire-selection.ts).
//
// Il faut une liaison (binding) Workers AI nommée « AI » sur le projet Pages. Sans elle, la route
// répond 500 « L'assistant est indisponible pour le moment. ».
// Le contenu des questions n'est jamais journalisé, et les erreurs internes ne sont jamais
// renvoyées au navigateur.

// Modèle Workers AI utilisé (liste : https://developers.cloudflare.com/workers-ai/models/).
const MODELE = "@cf/meta/llama-3.2-3b-instruct";

// En-tête Origin autorisés : il n'a jamais de « / » final.
const ORIGINES_AUTORISEES = [
  "https://site-revisions-cours.pages.dev", // site en ligne
  "http://localhost:8788", // test en local (wrangler pages dev)
  "http://localhost:4321", // astro dev
];

const LONGUEUR_TEXTE = 300;
const LONGUEUR_CHAPITRE = 100;
const INDISPONIBLE = "L'assistant est indisponible pour le moment.";

const CONSIGNE =
  "Tu es un tuteur de lycée en maths et physique-chimie. Réponds en français, en 3 phrases maximum, simplement. Si tu n'es pas sûr, dis « je ne sais pas ».";

function json(corps, status = 200) {
  return new Response(JSON.stringify(corps), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

/** Chaîne nettoyée et coupée ; chaîne vide si la valeur n'est pas du texte. */
function texteLimite(valeur, longueur) {
  return typeof valeur === "string" ? valeur.trim().slice(0, longueur) : "";
}

export async function onRequestPost({ request, env }) {
  // 1. Seul le site (et le développement local) peut appeler cette route.
  const origine = request.headers.get("Origin");
  if (!origine || !ORIGINES_AUTORISEES.includes(origine)) {
    return json({ reponse: "Origine non autorisée." }, 403);
  }

  // 2. Lire et limiter ce qu'on reçoit.
  let donnees;
  try {
    donnees = await request.json();
  } catch {
    return json({ reponse: "Requête invalide." }, 400);
  }
  if (!donnees || typeof donnees !== "object") {
    return json({ reponse: "Requête invalide." }, 400);
  }
  const texte = texteLimite(donnees.texte, LONGUEUR_TEXTE);
  const chapitre = texteLimite(donnees.chapitre, LONGUEUR_CHAPITRE);
  if (!texte) return json({ reponse: "Aucun texte reçu." }, 400);

  // 3. Appeler le modèle.
  if (!env || !env.AI) return json({ reponse: INDISPONIBLE }, 500);
  try {
    const resultat = await env.AI.run(MODELE, {
      max_tokens: 300,
      messages: [
        { role: "system", content: CONSIGNE },
        {
          role: "user",
          content: `Dans le chapitre « ${chapitre} », je ne comprends pas : « ${texte} ». Explique-le.`,
        },
      ],
    });
    const reponse = typeof resultat?.response === "string" ? resultat.response.trim() : "";
    if (!reponse) return json({ reponse: INDISPONIBLE }, 500);
    return json({ reponse });
  } catch {
    // Pas de journalisation : l'erreur pourrait contenir la question.
    return json({ reponse: INDISPONIBLE }, 500);
  }
}
