---
titre: La file au guichet
type: olympiade
theme: Probabilités
difficulte: Très difficile
duree_estimee: 60
ordre: 8
enonce: |
  Une place de cinéma coûte $5$ euros. Dans la file, il y a $2n$ personnes : $n$ d’entre elles ont un billet de $5$ euros et les $n$ autres ont un billet de $10$ euros. Elles se présentent dans un ordre au hasard, et la caisse est vide au départ. On cherche la probabilité $p_n$ que le caissier puisse toujours rendre la monnaie.

  On note M (monter) une personne qui a un billet de $5$ euros, et D (descendre) une personne qui a un billet de $10$ euros. Une file est donc un mot formé de $n$ lettres M et $n$ lettres D. Tous ces mots sont équiprobables. La **hauteur** après quelques personnes est le nombre de M moins le nombre de D.

  1. Pour $n = 2$, écrire les six mots possibles et calculer $p_2$.
  2. Expliquer pourquoi le caissier peut toujours rendre la monnaie si et seulement si la hauteur n’est jamais égale à $-1$. On dit alors que le mot est **bon** ; sinon, il est **mauvais**.
  3. Soit un mot mauvais. On repère le premier moment où la hauteur vaut $-1$, et on échange tous les M et tous les D situés **après** ce moment. Montrer que l’on obtient un mot formé de $n - 1$ lettres M et $n + 1$ lettres D.
  4. Montrer que l’on obtient ainsi **tous** les mots formés de $n - 1$ lettres M et $n + 1$ lettres D, chacun une seule fois.
  5. On note $U$ le nombre de mots formés de $n$ lettres M et $n$ lettres D, et $V$ le nombre de mots formés de $n - 1$ lettres M et $n + 1$ lettres D. En comptant de deux façons les transformations d’un M en D, montrer que $n \times U = (n + 1) \times V$.
  6. En déduire que $p_n = \dfrac{1}{n + 1}$. Quelle est la probabilité pour une file de $100$ personnes ?
indices:
  - |
    Piste générale : la hauteur est le nombre de billets de $5$ euros dans la caisse. Dessine quelques mots comme des chemins qui montent et descendent. Un mauvais chemin passe sous l’axe.
  - |
    Plus précis : pour la question 3, compte les M et les D avant et après le premier passage à $-1$. Pour la question 4, fais la transformation inverse : un mot qui a deux D de plus que de M passe forcément par la hauteur $-1$.
correction: |
  > **1. Démarche.** On écrit tous les mots formés de deux M et deux D, et on suit la caisse pour chacun.

  - MMDD : la caisse a deux billets de $5$, puis les rend. C’est bon.
  - MDMD : chaque billet reçu est aussitôt rendu. C’est bon.
  - MDDM : la troisième personne a un billet de $10$ et la caisse n’a plus de billet de $5$. C’est mauvais.
  - DMMD, DMDM et DDMM : la première personne bloque déjà la file. C’est mauvais.

  **Conclusion.** Deux mots sur six sont bons : $p_2 = \dfrac{2}{6} = \dfrac{1}{3}$.

  > **2. Démarche.** On relie la hauteur au nombre de billets de $5$ euros disponibles.

  **Étape 1 : la caisse.** Une personne M apporte un billet de $5$ euros. Une personne D donne un billet de $10$ euros et repart avec un billet de $5$ euros. Tant que tout se passe bien, la caisse contient donc un nombre de billets de $5$ euros égal à la hauteur.

  **Étape 2 : le blocage.** Le caissier est bloqué quand une personne D arrive alors que la hauteur est $0$. Juste après elle, la hauteur vaudrait $-1$. Inversement, la hauteur change de $1$ à chaque personne : pour devenir négative, elle doit d’abord passer par $-1$, ce qui correspond à un blocage.

  **Conclusion.** Le caissier peut toujours rendre la monnaie si et seulement si la hauteur ne vaut jamais $-1$.

  > **3. Démarche.** On compte les lettres avant et après le premier passage à $-1$.

  **Étape 1 : avant ce moment, inclus.** La hauteur vaut $-1$ : il y a $i$ lettres M et $i + 1$ lettres D, pour un certain entier $i$.

  **Étape 2 : après ce moment.** Il reste $n - i$ lettres M et $n - (i + 1) = n - i - 1$ lettres D.

  **Étape 3 : après l’échange.** La fin du mot contient maintenant $n - i - 1$ lettres M et $n - i$ lettres D. Au total :

  - lettres M : $i + (n - i - 1) = n - 1$ ;
  - lettres D : $(i + 1) + (n - i) = n + 1$.

  **Conclusion.** Le nouveau mot est formé de $n - 1$ lettres M et $n + 1$ lettres D.

  > **4. Démarche.** On montre que la transformation se fait aussi en sens inverse, sans aucun choix.

  **Étape 1 : un passage obligé.** Soit un mot formé de $n - 1$ lettres M et $n + 1$ lettres D. Sa hauteur finale est $(n - 1) - (n + 1) = -2$. Comme elle change de $1$ à chaque lettre et part de $0$, elle passe forcément par $-1$.

  **Étape 2 : l’échange inverse.** On repère le premier passage à $-1$ et on échange les lettres situées après. Avant ce moment, il y a $i$ lettres M et $i + 1$ lettres D. Le même comptage qu’à la question 3 donne un mot de $n$ lettres M et $n$ lettres D. Ce mot est mauvais, car sa hauteur passe par $-1$.

  **Étape 3 : les deux échanges s’annulent.** L’échange ne modifie pas le début du mot : le premier passage à $-1$ reste au même endroit. Échanger deux fois redonne donc le mot de départ.

  **Conclusion.** Chaque mot de $n - 1$ lettres M et $n + 1$ lettres D correspond à un seul mot mauvais, et inversement. Le nombre de mots mauvais est donc égal à $V$.

  > **5. Démarche.** On compte les couples formés d’un mot de départ et d’un M que l’on transforme en D. On les compte ensuite à partir du mot d’arrivée.

  **Étape 1 : à partir du départ.** On choisit un mot de $n$ lettres M et $n$ lettres D ($U$ possibilités), puis l’un de ses $n$ M, que l’on transforme en D. Cela fait $n \times U$ transformations.

  **Étape 2 : à partir de l’arrivée.** Le mot obtenu a $n - 1$ lettres M et $n + 1$ lettres D ($V$ possibilités). La lettre transformée est l’un de ses $n + 1$ D. Si on la remet à M, on retrouve le mot de départ. Cela fait $(n + 1) \times V$ transformations.

  **Conclusion.** On a compté les mêmes transformations, donc $n \times U = (n + 1) \times V$.

  > **6. Démarche.** On calcule la probabilité qu’un mot soit mauvais, puis on passe au contraire.

  **Étape 1 : la probabilité d’un mauvais mot.** Il y a $U$ mots en tout, tous équiprobables, et $V$ mots mauvais. D’après la question 5 :

  $$
  \frac{V}{U} = \frac{n}{n + 1}
  $$

  **Étape 2 : le contraire.**

  $$
  \begin{aligned}
  p_n &= 1 - \frac{n}{n + 1} \\
  &= \frac{1}{n + 1}
  \end{aligned}
  $$

  **Étape 3 : une file de $100$ personnes.** On a $2n = 100$, donc $n = 50$ et $p_{50} = \dfrac{1}{51} \approx 0{,}02$.

  **Conclusion.** $p_n = \dfrac{1}{n + 1}$, ce qui redonne bien $p_2 = \dfrac{1}{3}$. Pour $100$ personnes, il n’y a qu’environ $2$ chances sur $100$ que tout se passe bien.

  **À retenir.** Deux idées magnifiques à garder : le **principe de réflexion** (échanger la fin d’un chemin pour le transformer en un autre) et le **double comptage** (compter les mêmes objets de deux façons). Bravo : si tu as compris cet exercice, tu es prêt pour les olympiades.
---
