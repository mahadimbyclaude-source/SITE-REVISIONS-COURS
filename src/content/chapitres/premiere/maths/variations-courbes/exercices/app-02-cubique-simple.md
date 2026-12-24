---
titre: Étudier une fonction de degré 3
type: application
notion: Tableau de variations
difficulte: Facile
ordre: 2

enonce: |
  Soit $f(x) = x^3 - 3x^2$ définie sur $\R$.

  1. Montrer que $f'(x) = 3x(x - 2)$.
  2. Dresser le tableau de signes de $f'(x)$.
  3. Dresser le tableau de variations de $f$ en précisant les valeurs de $f$ en $0$ et en $2$.

indices:
  - |
    Piste générale : dérive terme à terme puis factorise par $3x$.
  - |
    Plus précis : $f'(x)$ est un trinôme de coefficient dominant positif, donc positif à l’extérieur des racines $0$ et $2$.

correction: |
  > **1. Démarche.** On dérive terme à terme, avec $(x^3)' = 3x^2$ et $(x^2)' = 2x$, puis on met $3x$ en facteur.

  $f$ est dérivable sur $\R$ et

  $$
  \begin{aligned}
  f'(x) &= 3x^2 - 3 \times 2x \\
  &= 3x^2 - 6x \\
  &= 3x \times x - 3x \times 2 \\
  &= 3x(x - 2).
  \end{aligned}
  $$

  > **2. Démarche.** $f'(x)$ est un trinôme du second degré, déjà factorisé : on lit ses racines, puis on applique la règle du signe.

  **Étape 1 : racines.** $3x(x - 2) = 0 \iff x = 0$ ou $x = 2$.

  **Étape 2 : signe.** Le coefficient de $x^2$ est $3 > 0$ : le trinôme est positif à l’extérieur de ses racines et négatif entre elles.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & 0 & & 2 & & +\infty \\
  \hline
  3x & & - & 0 & + & | & + & \\
  x - 2 & & - & | & - & 0 & + & \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** On déduit les variations du signe de $f'$, et on calcule les valeurs demandées.

  **Étape 1 : valeurs.** $f(0) = 0^3 - 3 \times 0^2 = 0$ et $f(2) = 2^3 - 3 \times 2^2 = 8 - 12 = -4$.

  **Étape 2 : tableau.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & 0 & & 2 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & 0 & & & & \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & & & & & -4 & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est croissante sur $\interof{-\infty}{0}$, décroissante sur $\interff{0}{2}$, puis croissante sur $\interfo{2}{+\infty}$.

  **À retenir.** On factorise toujours la dérivée avant d’étudier son signe : le signe d’un produit est facile à trouver, celui d’une somme ne l’est pas.
---
