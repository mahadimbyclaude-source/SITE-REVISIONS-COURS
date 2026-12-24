---
titre: Une fonction de degré 4
type: application
notion: Extremums, signe de la dérivée
difficulte: Moyen
ordre: 7

enonce: |
  Soit $f(x) = x^4 - 2x^2$ définie sur $\R$.

  1. Montrer que $f'(x) = 4x(x - 1)(x + 1)$.
  2. Dresser le tableau de signes de $f'(x)$ puis le tableau de variations de $f$.
  3. Déterminer les extremums locaux de $f$.

indices:
  - |
    Piste générale : $f'(x) = 4x^3 - 4x$. Factorise par $4x$ puis reconnais une identité remarquable.
  - |
    Plus précis : le tableau de signes a trois facteurs ($4x$, $x - 1$, $x + 1$) et donc quatre intervalles.

correction: |
  > **1. Démarche.** On dérive terme à terme, avec $(x^4)' = 4x^3$. On factorise ensuite par $4x$, puis on reconnaît une identité remarquable.

  $f$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f'(x) &= 4x^3 - 2 \times 2x \\
  &= 4x^3 - 4x \\
  &= 4x(x^2 - 1) \\
  &= 4x(x - 1)(x + 1).
  \end{aligned}
  $$

  > **2. Démarche.** $f'(x)$ est un produit de trois facteurs : on place le signe de chacun dans un tableau, puis on applique la règle des signes, colonne par colonne.

  **Étape 1 : tableau de signes.** Les facteurs s’annulent en $0$, $1$ et $-1$.

  $$
  \begin{array}{|c|ccccccccc|}
  \hline
  x & -\infty & & -1 & & 0 & & 1 & & +\infty \\
  \hline
  4x & & - & | & - & 0 & + & | & + & \\
  x - 1 & & - & | & - & | & - & 0 & + & \\
  x + 1 & & - & 0 & + & | & + & | & + & \\
  \hline
  f'(x) & & - & 0 & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  **Étape 2 : valeurs.** $f(-1) = 1 - 2 = -1$, $f(0) = 0$ et $f(1) = 1 - 2 = -1$.

  **Étape 3 : tableau de variations.**

  $$
  \begin{array}{|c|ccccccccc|}
  \hline
  x & -\infty & & -1 & & 0 & & 1 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & 0 & - & 0 & + & \\
  \hline
   & & & & & 0 & & & & \\
  f & & \searrow & & \nearrow & & \searrow & & \nearrow & \\
   & & & -1 & & & & -1 & & \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** On repère chaque changement de sens de variation.

  - En $x = -1$ et en $x = 1$ : $f$ passe de décroissante à croissante, donc elle admet un **minimum local** égal à $-1$. C’est même le minimum de $f$ sur $\R$.
  - En $x = 0$ : $f$ passe de croissante à décroissante, donc elle admet un **maximum local** égal à $0$.

  *Remarque :* le tableau est symétrique, car $f$ est paire : $f(-x) = f(x)$.

  **À retenir.** Avec trois facteurs, un tableau de signes complet évite les erreurs : un produit est négatif quand il y a un nombre **impair** de facteurs négatifs.
---
