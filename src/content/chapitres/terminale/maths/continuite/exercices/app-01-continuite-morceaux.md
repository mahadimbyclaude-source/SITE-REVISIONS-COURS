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
  > **1. Démarche.** Sur chacun des deux intervalles **ouverts**, $f$ est donnée par une seule formule. Il suffit de reconnaître une fonction de référence.

  - Sur $\interoo{-\infty}{1}$, $f(x) = x^2 + 1$ : c’est un polynôme.
  - Sur $\interoo{1}{+\infty}$, $f(x) = 3x - 1$ : c’est aussi un polynôme.

  **Conclusion.** Les polynômes sont continus sur $\R$, donc $f$ est continue sur $\interoo{-\infty}{1}$ et sur $\interoo{1}{+\infty}$.

  > **2. Démarche.** Il reste à étudier le point de raccord $x = 1$. La fonction est continue en $1$ si la limite à gauche et la limite à droite sont toutes les deux égales à $f(1)$.

  **Étape 1 : valeur en $1$.** Comme $1 \leq 1$, on utilise la première formule : $f(1) = 1^2 + 1 = 2$.

  **Étape 2 : limites à gauche et à droite.** À gauche de $1$, on utilise la première formule ; à droite, la seconde.

  $$
  \begin{aligned}
  \lim_{x \to 1^-} f(x) &= \lim_{x \to 1^-} (x^2 + 1) \\
  &= 1 + 1 \\
  &= 2 \\
  \lim_{x \to 1^+} f(x) &= \lim_{x \to 1^+} (3x - 1) \\
  &= 3 - 1 \\
  &= 2
  \end{aligned}
  $$

  **Étape 3 : comparaison.** Les deux limites valent $2 = f(1)$, donc $f$ est continue en $1$.

  **Conclusion.** Avec la question 1, $f$ est continue sur $\R$.

  > **3. Démarche.** On suit exactement le même plan pour $g$, avec le raccord en $x = 2$. Attention, cette fois c’est la seconde formule qui contient la valeur $x = 2$.

  **Étape 1 : hors du raccord.** Sur $\interoo{-\infty}{2}$ et sur $\interoo{2}{+\infty}$, $g$ est un polynôme, donc $g$ est continue.

  **Étape 2 : valeur en $2$.** Comme $2 \geq 2$, $g(2) = 2^2 - 1 = 3$.

  **Étape 3 : limites à gauche et à droite.**

  $$
  \begin{aligned}
  \lim_{x \to 2^-} g(x) &= \lim_{x \to 2^-} 2x = 4 \\
  \lim_{x \to 2^+} g(x) &= \lim_{x \to 2^+} (x^2 - 1) = 3
  \end{aligned}
  $$

  La limite à gauche ($4$) est différente de $g(2) = 3$.

  **Conclusion.** $g$ n’est pas continue en $2$, donc elle n’est pas continue sur $\R$. Sa courbe fait un saut en $x = 2$ : on doit lever le crayon.

  **À retenir.** Pour une fonction définie par morceaux, on justifie la continuité sur les intervalles ouverts, puis on compare **trois** nombres au point de raccord : limite à gauche, limite à droite, valeur de la fonction.
---
