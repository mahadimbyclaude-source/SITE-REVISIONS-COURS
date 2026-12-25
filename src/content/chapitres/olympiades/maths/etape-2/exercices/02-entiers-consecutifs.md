---
titre: Des entiers qui se suivent
type: olympiade
theme: Arithmétique
difficulte: Moyen
duree_estimee: 20
ordre: 2
enonce: |
  1. Montrer que le produit de deux entiers consécutifs est toujours pair.
  2. Montrer que le produit de trois entiers consécutifs est toujours un multiple de $6$.
  3. En déduire que, pour tout entier $n$, le nombre $n^3 - n$ est un multiple de $6$.
  4. Montrer que, si $n$ est un entier impair, alors $n^2 - 1$ est un multiple de $8$.
indices:
  - |
    Piste générale : parmi deux entiers qui se suivent, l’un est pair. Que peut-on dire de trois entiers qui se suivent ? Pour la question 3, factorise.
  - |
    Plus précis : $n^3 - n = n(n^2 - 1) = (n - 1)n(n + 1)$. Pour la question 4, écris $n = 2k + 1$, développe, et reconnais le produit de deux entiers consécutifs.
correction: |
  > **1. Démarche.** Dans la suite des entiers, un nombre pair et un nombre impair alternent.

  Parmi deux entiers consécutifs, l’un des deux est pair. Un produit qui contient un facteur pair est pair.

  **Conclusion.** Le produit de deux entiers consécutifs est toujours pair.

  > **2. Démarche.** Être un multiple de $6$, c’est être un multiple de $2$ et de $3$, car $2$ et $3$ sont des nombres premiers différents. On montre les deux séparément.

  **Étape 1 : multiple de $2$.** Parmi trois entiers consécutifs, il y en a au moins un pair. Le produit est donc un multiple de $2$.

  **Étape 2 : multiple de $3$.** Les multiples de $3$ reviennent tous les trois entiers. Parmi trois entiers consécutifs, il y en a donc exactement un. Le produit est un multiple de $3$.

  **Conclusion.** Le produit est un multiple de $2$ et de $3$, donc de $6$.

  *Exemple :* $7 \times 8 \times 9 = 504 = 6 \times 84$.

  > **3. Démarche.** On factorise $n^3 - n$ le plus possible, avec l’identité $a^2 - b^2 = (a - b)(a + b)$.

  $$
  \begin{aligned}
  n^3 - n &= n(n^2 - 1) \\
  &= n(n - 1)(n + 1)
  \end{aligned}
  $$

  C’est le produit des trois entiers consécutifs $n - 1$, $n$ et $n + 1$.

  **Conclusion.** D’après la question 2, $n^3 - n$ est un multiple de $6$ pour tout entier $n$.

  > **4. Démarche.** On traduit « $n$ est impair » par une écriture : $n = 2k + 1$, avec $k$ entier. On développe, puis on utilise la question 1.

  **Étape 1 : développer.**

  $$
  \begin{aligned}
  n^2 - 1 &= (2k + 1)^2 - 1 \\
  &= 4k^2 + 4k + 1 - 1 \\
  &= 4k(k + 1)
  \end{aligned}
  $$

  **Étape 2 : utiliser la question 1.** Le produit $k(k + 1)$ de deux entiers consécutifs est pair : il s’écrit $2m$, avec $m$ entier. Donc $n^2 - 1 = 4 \times 2m = 8m$.

  **Conclusion.** Si $n$ est impair, alors $n^2 - 1$ est un multiple de $8$.

  **À retenir.** Pour montrer une divisibilité, on **factorise**, puis on cherche des entiers consécutifs. Et chaque fois qu’un entier est impair, on peut écrire $2k + 1$ et calculer.
---
