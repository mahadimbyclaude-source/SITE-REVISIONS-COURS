---
titre: Calculer des termes avec une formule
type: application
notion: Calculer des termes
difficulte: Facile
ordre: 1

enonce: |
  1. Soit $(u_n)$ la suite définie sur $\N$ par $u_n = 2n^2 - 3n + 1$. Calculer $u_0$, $u_1$ et $u_4$.
  2. Soit $(v_n)$ la suite définie sur $\N$ par $v_n = \dfrac{n + 1}{n + 2}$. Calculer $v_0$ et $v_3$.

indices:
  - |
    Remplace $n$ par la valeur demandée dans la formule.
  - |
    Pour $u_4$, calcule $2 \times 4^2 - 3 \times 4 + 1$ en faisant d’abord la puissance. Pour $v_3$, remplace $n$ par $3$ au numérateur et au dénominateur.

correction: |
  > **1. Démarche.** La suite est définie par une **formule explicite** : $u_n$ s’exprime directement en fonction de $n$. Pour calculer un terme, on remplace $n$ par sa valeur, sans avoir besoin des termes précédents.

  On remplace $n$ par $0$, puis par $1$, puis par $4$. On calcule les puissances avant les multiplications.

  $$
  \begin{aligned}
  u_0 &= 2 \times 0^2 - 3 \times 0 + 1 \\
  &= 0 - 0 + 1 \\
  &= 1,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  u_1 &= 2 \times 1^2 - 3 \times 1 + 1 \\
  &= 2 - 3 + 1 \\
  &= 0,
  \end{aligned}
  $$

  $$
  \begin{aligned}
  u_4 &= 2 \times 4^2 - 3 \times 4 + 1 \\
  &= 2 \times 16 - 12 + 1 \\
  &= 32 - 12 + 1 \\
  &= 21.
  \end{aligned}
  $$

  **Conclusion.** $u_0 = 1$, $u_1 = 0$ et $u_4 = 21$.

  > **2. Démarche.** C’est encore une formule explicite : on remplace $n$ au numérateur **et** au dénominateur.

  $$
  v_0 = \frac{0 + 1}{0 + 2} = \frac{1}{2},
  $$

  $$
  v_3 = \frac{3 + 1}{3 + 2} = \frac{4}{5}.
  $$

  **Conclusion.** $v_0 = \dfrac{1}{2}$ et $v_3 = \dfrac{4}{5}$.

  **À retenir.** Avec une formule explicite, on peut calculer n’importe quel terme directement, même $u_{1\,000}$. Attention aux priorités : dans $2n^2$, seul $n$ est au carré.
---
