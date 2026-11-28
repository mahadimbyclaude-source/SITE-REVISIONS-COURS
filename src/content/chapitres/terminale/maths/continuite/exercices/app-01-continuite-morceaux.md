---
titre: Continuité d’une fonction définie par morceaux
type: application
notion: Continuité en un point
difficulte: Facile
ordre: 1

enonce: |
  Soit $f$ la fonction définie sur $\R$ par :

  $$
  f(x) = \begin{cases} x^2 + 1 & \text{si } x \leq 1 \\ 3x - 1 & \text{si } x > 1 \end{cases}
  $$

  1. Justifier que $f$ est continue sur $\interoo{-\infty}{1}$ et sur $\interoo{1}{+\infty}$.
  2. Calculer $f(1)$, $\lim\limits_{x \to 1^-} f(x)$ et $\lim\limits_{x \to 1^+} f(x)$. La fonction $f$ est-elle continue sur $\R$ ?
  3. Même question pour la fonction $g$ définie sur $\R$ par :

  $$
  g(x) = \begin{cases} 2x & \text{si } x < 2 \\ x^2 - 1 & \text{si } x \geq 2 \end{cases}
  $$

indices:
  - |
    Sur chaque intervalle ouvert, la fonction est donnée par un seul polynôme.
  - |
    Au point de raccord, $f$ est continue si la limite à gauche, la limite à droite et la valeur en ce point sont égales. Attention à la formule qui s’applique **en** ce point.

correction: |
  **1.** Sur $\interoo{-\infty}{1}$, $f(x) = x^2 + 1$, et sur $\interoo{1}{+\infty}$, $f(x) = 3x - 1$. Ce sont des polynômes, donc $f$ est continue sur chacun de ces intervalles.

  **2.** Comme $1 \leq 1$, on utilise la première formule : $f(1) = 1^2 + 1 = 2$.

  - À gauche : $\lim\limits_{x \to 1^-} f(x) = \lim\limits_{x \to 1^-} (x^2 + 1) = 2$.
  - À droite : $\lim\limits_{x \to 1^+} f(x) = \lim\limits_{x \to 1^+} (3x - 1) = 2$.

  Les deux limites sont égales à $f(1)$, donc $f$ est continue en $1$. Avec la question 1, $f$ est continue sur $\R$.

  **3.** La fonction $g$ est continue sur $\interoo{-\infty}{2}$ et sur $\interoo{2}{+\infty}$ (polynômes). En $2$, on utilise la seconde formule : $g(2) = 2^2 - 1 = 3$.

  - À gauche : $\lim\limits_{x \to 2^-} g(x) = \lim\limits_{x \to 2^-} 2x = 4$.
  - À droite : $\lim\limits_{x \to 2^+} g(x) = \lim\limits_{x \to 2^+} (x^2 - 1) = 3$.

  La limite à gauche, $4$, est différente de $g(2) = 3$ : $g$ n’est **pas continue en $2$**, donc pas continue sur $\R$. Sa courbe fait un saut en $x = 2$.
---
