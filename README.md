# Révisions Spé

Site statique de révisions de spécialité (lycée général) : cours, fiche de révision, exercices d’application, exos type contrôle et exercices « Masochiste », avec indices progressifs et corrections. Construit avec [Astro](https://astro.build), formules rendues par [KaTeX](https://katex.org), recherche par [Pagefind](https://pagefind.app), hébergé gratuitement sur Cloudflare Pages.

Matières : Mathématiques (Première et Terminale), Maths expertes (Terminale), Physique-chimie et Sciences de l’ingénieur. À côté des classes, la rubrique « Notions » (`/notions/maths/`) rassemble des outils de calcul et de raisonnement utiles en Première comme en Terminale (les sommes et le symbole Σ, les systèmes d’équations, les quantificateurs ∀ et ∃, l’implication et l’équivalence), avec les mêmes onglets que les chapitres. La rubrique « LLG » (`/llg/`) propose des exercices du niveau des grands lycées (Louis-le-Grand, Henri-IV…), regroupés par niveau : Première, Terminale et Maths expertes. La rubrique « Road to Olympiades » (`/olympiades/`) prépare aux Olympiades de mathématiques de Première, en six étapes de difficulté croissante, de l’échauffement à deux olympiades blanches. Une classe ou une matière sans chapitre s’affiche « Bientôt disponible » ; elle s’active automatiquement dès qu’on ajoute du contenu.

Sans compte, le navigateur retient (localStorage) les exercices cochés « Fait », la dernière page de chapitre vue (bouton « Reprendre là où tu en étais » sur l’accueil) et les préférences d’affichage (tri, « Masquer les exercices faits », mode sombre). La page d’une matière affiche la progression de chaque chapitre dès qu’un exercice est coché. Avec un compte (pseudo et mot de passe, sans email, page `/compte/`), les exercices faits et la dernière page vue suivent l’élève sur tous ses appareils : voir *Comptes élèves*.

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm install` | Installe les dépendances (Node 20.3 minimum, Node 22 conseillé) |
| `npm run dev` | Serveur de développement sur <http://localhost:4321> (la recherche n’y fonctionne pas) |
| `npm run build` | Construit le site dans `dist/`, crée l’index de recherche, puis vérifie toutes les formules et les PDF |
| `npm run preview` | Sert le site construit, recherche comprise |
| `npm run dev:pages` | Construit le site puis le sert avec les fonctions serveur (comptes, assistant) et une base D1 locale, sur <http://localhost:8788> |
| `npm run test:visuel` | Test visuel dans un vrai navigateur (après `npm run build`) |
| `npm run test:unitaires` | Tests unitaires des points (barème, serveur avec une base D1 locale) |
| `npm run test:points` | Points et classement de bout en bout, avec le vrai serveur (après `npm run build`) |
| `npm run pdf` | Régénère les PDF (cours, fiches et exercices) qui ne sont plus à jour (à lancer après toute modification d’un cours, d’une fiche, d’un schéma ou d’un exercice) |

## Ajouter du contenu

Tout le contenu est dans `src/content/chapitres/<classe>/<matière>/<chapitre>/` :

```
src/content/chapitres/premiere/maths/second-degre/
├── cours.mdx                      → onglet « Cours » (son frontmatter décrit le chapitre)
├── fiche.mdx                      → onglet « Fiche de révision »
└── exercices/
    ├── app-01-forme-canonique.md  → type: application → onglet « Exercices d’application »
    ├── ctl-01-equation-parametre.md → type: controle  → onglet « Exos type contrôle »
    ├── mas-01-….md                → type: masochiste → onglet « Masochiste » (affiché seulement s’il y en a)
    └── llg-01-….md                → type: llg → rubrique « LLG » (/llg/<niveau>/), pas dans les onglets du chapitre
```

Un exercice `llg` est rangé dans le dossier de son chapitre, mais il s’affiche seulement dans la rubrique « LLG », sous le titre de ce chapitre, et ne compte pas dans la progression du chapitre. Les niveaux sont décrits dans `src/lib/llg.ts` et dans `scripts/pdf-liste.mjs` (un PDF par niveau). Ces exercices sont écrits pour le site : ne pas recopier de vrais sujets de ces lycées.

Les exercices de la rubrique « Road to Olympiades » sont rangés à part, dans `src/content/chapitres/olympiades/maths/etape-N/exercices/` (`type: olympiade`, avec un `theme` et un `ordre` obligatoires). Il n’y a pas de `cours.mdx` dans ces dossiers : ils ne forment donc pas de chapitres. Les étapes (nom, objectif, boîte à outils), la date de l’épreuve et celle des inscriptions sont dans `src/lib/olympiades.ts` : **à mettre à jour chaque année**. Il y a un PDF par étape. Ces exercices sont écrits pour le site : ne pas recopier de vrais sujets.

Les animations pas à pas (`/animations/<slug>/`, le cercle trigonométrique, le produit scalaire, les droites et plans de l’espace) se lisent comme une vidéo : lecture, pause, étapes, voix enregistrée, puis manipulation libre. Elles sont dessinées en direct en SVG, sans fichier vidéo ; leurs mouvements sont calés sur les phrases de la voix. Après un changement du texte parlé, `npm run voix -- <slug>` refait l'enregistrement (outil à installer une fois, voir `scripts/voix/enregistrer.mjs`). La liste et la marche à suivre pour en ajouter une sont dans `src/lib/animations/catalogue.ts` ; un lien apparaît tout seul en haut du cours des chapitres indiqués (le cours et son PDF ne changent pas).

Pour mettre un chapitre en avant sur la page de sa matière (comme les Automatismes sur `/premiere/maths/`, pour l’épreuve anticipée), ajoute-le à `CHAPITRES_EN_AVANT` dans `src/lib/catalogue.ts`.

**Ajouter un chapitre = créer un dossier avec ces fichiers.** Aucune autre modification : la liste des chapitres, les onglets, la navigation et la recherche se mettent à jour seuls. Les classes possibles sont `premiere`, `terminale` et `notions` (rubrique « Notions », maths seulement, sans numéro de chapitre), les matières `maths`, `maths-expertes` (Terminale seulement), `physique-chimie` et `sciences-ingenieur` (voir `src/lib/catalogue.ts`).

### Le cours (`cours.mdx`)

```mdx
---
titre: Second degré
ordre: 1                 # position dans la liste des chapitres
description: Forme canonique, discriminant, racines…
---

## Titre de section

<Bloc type="definition" titre="Discriminant">

Le **discriminant** est $\Delta = b^2 - 4ac$.

</Bloc>
```

Types de `<Bloc>` : `definition`, `propriete`, `theoreme`, `methode`, `exemple`, `remarque`, `attention`, `demonstration` (repliable). Laisser une ligne vide après la balise ouvrante et avant la balise fermante. La fiche (`fiche.mdx`) s’écrit de la même façon.

### Un exercice (`exercices/*.md`)

Un fichier par exercice ; tout est dans le frontmatter. `enonce`, chaque indice et `correction` sont du Markdown avec LaTeX (utiliser `|` pour écrire sur plusieurs lignes).

```yaml
---
titre: Calculer le discriminant et résoudre
type: application            # application | controle | masochiste | llg | olympiade
notion: Discriminant et racines   # application : regroupe les exercices par notion
difficulte: Facile           # application : Facile | Moyen
                             # controle    : Moyen | Difficile | Très difficile
                             # masochiste  : Très difficile
                             # llg         : Difficile | Très difficile
                             # olympiade   : Facile | Moyen | Difficile | Très difficile
duree_estimee: 40            # minutes — obligatoire pour un exo type contrôle, masochiste, llg ou olympiade
chapitres_mobilises:         # obligatoire pour un exo type contrôle, masochiste ou llg
  - derivation               # slug d’un chapitre → lien vers ce chapitre
  - Fonctions (Seconde)      # ou texte libre
theme: Arithmétique          # olympiade seulement, à la place des chapitres : liste dans src/content.config.ts
ordre: 3                     # ordre d’affichage : facultatif, sauf pour un exo olympiade
enonce: |
  Résoudre $3x^2 - 5x - 2 = 0$.
indices:                     # au moins deux, du plus général au plus précis
  - |
    Identifie $a$, $b$ et $c$.
  - |
    $\Delta = b^2 - 4ac$, puis $x_{1,2} = \dfrac{-b \pm \sqrt{\Delta}}{2a}$.
correction: |
  $\Delta = 49$, donc …
---
```

Ces règles sont vérifiées au build : un exercice d’application « Difficile » ou un exo type contrôle sans durée fait échouer `npm run build` avec un message clair.

## Écrire les formules

- Toute expression mathématique est en LaTeX : `$…$` dans le texte, `$$…$$` pour une formule centrée.
- Fractions : `\frac{a}{b}` (ou `\dfrac` dans le texte), **jamais** `a/b`.
- Virgule décimale : écrire `$0,25$` ; elle est automatiquement collée (`0{,}25`). Pour une liste de nombres, utiliser le point-virgule : `\{1\,;\,2\}`.
- Raccourcis disponibles : `\R`, `\N`, `\Z`, `\Q` et les intervalles à la française `\interoo{-\infty}{-1}` → ]−∞ ; −1[, `\interff`, `\interof`, `\interfo` (o = ouvert, f = fermé).
- Tableaux de signes et de variations : `\begin{array}…\end{array}` dans un bloc `$$` (voir les exemples dans les cours). Les formules larges défilent horizontalement sur téléphone.
- Les titres peuvent contenir une formule entre `$…$` : sections (`##`), encadrés (`titre="Suite $(\mathrm{e}^{an})$"`), exercices (`titre:`) et notions (`notion:`). Jamais de formule en texte simple (`e^(2x)`, `f(x) = k`).
- Seule exception : la `description` d’un chapitre reste en texte simple (elle sert aussi de résumé pour les moteurs de recherche), donc sans formule.
- Indices : inutile de commencer par « Piste générale : » ou « Plus précis : ». Si c’est le cas, le site s’en sert comme étiquette de l’indice au lieu de le répéter.

## Vérifications automatiques

1. **`scripts/verifier-formules.mjs`** (lancé à la fin de `npm run build`, donc aussi sur Cloudflare) : parcourt chaque page de `dist/` et échoue s’il trouve une erreur KaTeX, du LaTeX brut visible (`$`, `\frac`…), une fraction écrite avec `/`, un nombre décimal avec un point, ou un indice/une correction indexé par la recherche. Un site avec une formule cassée n’est donc jamais déployé.
2. **`tests/visuel.spec.ts`** (Playwright) : ouvre chaque page en format téléphone et ordinateur, déplie tous les indices et corrections, vérifie le rendu KaTeX, l’absence de LaTeX brut et de débordement horizontal, teste la recherche, puis enregistre des captures pleine page dans `test-results/captures/`. Sous Windows, il utilise Microsoft Edge déjà installé ; ailleurs : `PW_CHANNEL=chrome npm run test:visuel` ou `npx playwright install chromium`.
3. **`scripts/verifier-pdf.mjs`** (aussi à la fin de `npm run build`) : échoue si un PDF manque ou n’est plus à jour (voir *PDF des cours, des fiches et des exercices*).

## Recherche

Pagefind indexe uniquement le contenu des onglets de chapitre (cours, fiche, énoncés). Les **indices et corrections ne sont pas indexés**. Chaque résultat affiche le chapitre, l’onglet et un extrait dont les formules sont rendues par KaTeX. Raccourcis : `/` ou `Ctrl+K`.

## PDF des cours, des fiches et des exercices

Les onglets *Cours* et *Fiche de révision*, et chaque onglet *Exercices d’application*, *Exos type contrôle* et *Masochiste* proposent un bouton **Télécharger en PDF** (A4). Le PDF du cours contient tout le cours, démonstrations dépliées et schémas compris ; celui de la fiche, la fiche avec ses tableaux et schémas ; celui d’une catégorie d’exercices, tous les énoncés puis tous les corrigés (sans les indices).

- Les PDF sont rangés dans `public/pdf/<classe>/<matière>/<chapitre>/<cours, fiche ou onglet>.pdf` et **versionnés** : le serveur de build de Cloudflare n’a pas de navigateur pour les fabriquer.
- `npm run pdf` les génère sur l’ordinateur (Microsoft Edge sous Windows) : il lance un serveur Astro avec `PDF_IMPRESSION=1`, qui ajoute les pages `/impression/…` (mise en page : `src/components/CoursPdf.astro`, `src/components/FeuillePdf.astro`, `src/layouts/Pdf.astro`, `src/styles/pdf.css`), puis les imprime. Seuls les PDF dont le contenu ou la mise en page ont changé sont refaits (`npm run pdf -- --tout` pour tout refaire).
- Le manifeste `src/data/pdf.json` garde l’empreinte et le nombre de pages de chaque PDF. À la fin de `npm run build`, `scripts/verifier-pdf.mjs` fait échouer le build si un PDF manque ou ne correspond plus au contenu : **après avoir modifié un cours, une fiche, un schéma ou un exercice, lancer `npm run pdf` avant de publier.**

## Comptes élèves

Un élève peut créer un compte avec un **pseudo et un mot de passe**, sans email ni nom (page `/compte/`, lien rond du bandeau). Le site marche toujours sans compte : le compte sert seulement à retrouver sa progression sur un autre appareil.

- **Ce qui est enregistré** : le pseudo, le mot de passe haché (PBKDF2-SHA256 avec un sel par compte ; jamais le mot de passe lui-même), et deux clés du localStorage : `exercices-faits` et `derniere-visite`. Les préférences d’affichage restent propres à chaque appareil.
- **Synchronisation** (`src/lib/compte/synchro.ts`) : à chaque page, le navigateur lit le compte ; chaque modification part 1,5 s plus tard (ou en quittant la page). À la connexion, la progression du navigateur et celle du compte sont réunies ; à la déconnexion, elle reste dans le compte et quitte le navigateur.
- **Mot de passe oublié** : un code de secours (« K7P2-9QFX-M3TA ») est montré une seule fois à la création du compte ; il permet de choisir un nouveau mot de passe, puis il est remplacé. Sans lui, le compte ne peut pas être récupéré.
- **Serveur** : Cloudflare Pages Functions dans `functions/api/compte/` (inscription, connexion, déconnexion, données, secours, suppression), outils communs dans `functions/_commun/compte.js`, base **D1** dont les tables sont créées à la première requête. Session dans un cookie `HttpOnly`, `Secure`, `SameSite=Lax` ; requêtes refusées si l’en-tête `Origin` n’est pas celui du site ; essais limités (10 échecs de connexion par pseudo en 15 min, 5 essais de code de secours par pseudo en 1 h, 5 comptes créés par connexion internet en 1 h).

Mise en service sur Cloudflare (une seule fois) :

1. **Workers & Pages → D1 → Créer une base de données**, par exemple `revisions-comptes`.
2. Dans le projet Pages : **Paramètres → Liaisons → Ajouter → Base de données D1**, nom de la variable **`DB`**, puis choisir la base. Le faire pour la production (et pour les prévisualisations si on veut y tester les comptes).
3. Redéployer (un `git push`, ou « Réessayer le déploiement »). Sans la liaison `DB`, la page `/compte/` indique que les comptes ne répondent pas, et le reste du site marche normalement.

Le hachage du mot de passe coûte du temps de calcul ; l’offre gratuite de Cloudflare accorde 10 ms par requête et renvoie l’erreur 1102 si une fonction dépasse régulièrement. Le nombre d’itérations vaut 60 000 par défaut ; on peut le régler entre 10 000 et 100 000 avec la variable d’environnement **`COMPTES_ITERATIONS`** du projet Pages (plus bas si des connexions échouent avec l’erreur 1102, plus haut avec l’offre payante). Il est enregistré avec chaque mot de passe : les comptes existants continuent de marcher, et leur hachage est refait au nouveau réglage à la connexion suivante.

En local, `npm run dev:pages` fournit une base D1 locale (dans `.wrangler/`, non versionné). Les tests Playwright (`tests/comptes.spec.ts`) remplacent le serveur par un faux serveur en mémoire.

### Points et classement

Avec un compte, chaque exercice coché « Fait » rapporte des points selon sa difficulté (badge « +20 pts » sur l’exercice) ; le total s’affiche dans le bandeau (lien « Classement », la coupe), le détail dans `/compte/`, et `/classement/` montre les dix meilleurs (pseudo seulement ; chacun peut s’en retirer dans `/compte/`).

- **Barème** : `src/data/points.yaml` (points par difficulté et surcharges par exercice). `scripts/generer-points.mjs`, lancé au début de `npm run build` et de `npm run dev`, en tire `src/data/points-catalogue.js` (à ne pas modifier). `npm run points:proposer` affiche les surcharges proposées par l’heuristique (`-- --ecrire` remplace celles du fichier).
- **Serveur** : le navigateur n’envoie que l’identifiant de l’exercice (`POST /api/points/exercice`) ; le total est **recalculé** à partir de la liste des exercices faits du compte, jamais ajouté (`functions/_commun/points.js`, table `points` créée automatiquement). Routes : `/api/points/exercice`, `/api/points/moi` (profil, réglage du classement), `/api/points/classement` (top 10, en cache 30 s).
- **Après un changement de barème** : redéployer. Les totaux sont recalculés tout seuls (à la visite suivante de chaque élève, et par lots de 50 comptes quand le classement est recalculé).
- **Tests** : `npm run test:unitaires` (barème et serveur, avec une base D1 locale fournie par Miniflare) ; `npm run test:points` après `npm run build` (de bout en bout, avec le vrai serveur et une base de test vidée à chaque lancement ; captures dans `test-results/captures-points/`).

## Déployer sur Cloudflare Pages

1. Créer un dépôt GitHub et y pousser ce dossier.
2. Dans le tableau de bord Cloudflare : **Workers & Pages → Créer → Pages → Se connecter à Git**, puis choisir le dépôt.
3. Paramètres de build :
   - Préréglage : **Astro**
   - Commande de build : `npm run build`
   - Répertoire de sortie : `dist`
4. Enregistrer et déployer. Chaque `git push` sur la branche principale redéploie le site ; chaque autre branche obtient une URL de prévisualisation.
5. Pour les comptes élèves : créer la base D1 et la liaison `DB` (voir *Comptes élèves*).

La version de Node utilisée par Cloudflare est fixée par `.nvmrc` (Node 22). La commande `npm run build` donne 6 Go de mémoire à Astro (`--max-old-space-size=6144`) : avec tout le contenu, la compilation dépasse les 4 Go accordés par défaut par Node.

## Arborescence du code

```
src/
├── content.config.ts         schémas des collections (cours, fiches, exercices)
├── content/chapitres/        tout le contenu
├── data/annales.ts           liens vers Éduscol et l’APMEP
├── data/pdf.json             manifeste des PDF (écrit par npm run pdf)
├── lib/
│   ├── catalogue.ts          classes, matières, onglets
│   ├── contenu.ts            assemblage des chapitres
│   ├── markdown.ts           rendu Markdown + KaTeX des champs d’exercice
│   ├── pdf.ts                PDF des chapitres : catégories et lien de téléchargement
│   ├── exercices-faits.ts    cases « Fait », compteur et « Masquer les exercices faits »
│   ├── progression.ts        progression par chapitre et bouton « Reprendre »
│   ├── compte/               comptes élèves : appels au serveur et synchronisation de la progression
│   ├── extrait.ts            rendu KaTeX des extraits de recherche
│   └── math/                 options KaTeX et plugins remark/rehype partagés
├── components/               Bloc, Exercice (indices + correction), Recherche…
├── layouts/Base.astro        (Pdf.astro : pages à imprimer en PDF)
├── pages/                    accueil, annales, classe, matière, onglets de chapitre, impression/ (PDF)
└── styles/global.css         design (bleu foncé, accents jaunes) ; schemas.css (schémas), pdf.css (PDF)
functions/                    Cloudflare Pages Functions : api/expliquer.js (assistant), api/compte/ (comptes)
```
