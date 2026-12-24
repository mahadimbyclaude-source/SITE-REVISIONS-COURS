---
titre: Sommes qui ne commencent pas au premier terme
type: application
notion: Sommes de termes
difficulte: Moyen
ordre: 13

enonce: |
  1. Soit $u_n = 3n + 1$. Calculer $S = u_5 + u_6 + \cdots + u_{15}$.
  2. Calculer $T = 2 + 4 + 8 + \cdots + 1024$.

indices:
  - |
    Commence par compter le nombre de termes de la somme.
  - |
    De $u_5$ à $u_{15}$, il y a $15 - 5 + 1$ termes. Pour $T$, observe que $1024 = 2^{10}$ et factorise par $2$.

correction: |
  > **1. Démarche.** $(u_n)$ est arithmétique, car $u_n = 3n + 1$ est de la forme $u_0 + nr$, avec $r = 3$. On applique la formule « nombre de termes $\times$ moyenne du premier et du dernier », en comptant bien à partir de $u_5$.

  **Étape 1 : nombre de termes.** De $u_5$ à $u_{15}$, il y a $15 - 5 + 1 = 11$ termes.

  **Étape 2 : premier et dernier termes de la somme.**

  $$
  u_5 = 3 \times 5 + 1 = 16,
  $$

  $$
  u_{15} = 3 \times 15 + 1 = 46.
  $$

  **Étape 3 : somme.**

  $$
  \begin{aligned}
  S &= 11 \times \frac{u_5 + u_{15}}{2} \\
  &= 11 \times \frac{16 + 46}{2} \\
  &= 11 \times 31 \\
  &= 341.
  \end{aligned}
  $$

  **Conclusion.** $S = 341$.

  > **2. Démarche.** Les termes sont des puissances de $2$, mais la somme commence à $2$ et non à $1$. On factorise par $2$ pour se ramener à la formule du cours, qui commence à $q^0 = 1$.

  **Étape 1 : on reconnaît les puissances.** $2 = 2^1$, $4 = 2^2$, $8 = 2^3$, …, $1\,024 = 2^{10}$.

  **Étape 2 : on factorise par $2$.** Chaque exposant diminue de $1$ :

  $$
  T = 2 \times (1 + 2 + 2^2 + \cdots + 2^9).
  $$

  **Étape 3 : on applique la formule** avec $q = 2$ et $n = 9$ :

  $$
  \begin{aligned}
  T &= 2 \times \frac{1 - 2^{10}}{1 - 2} \\
  &= 2 \times \frac{1 - 1\,024}{-1} \\
  &= 2 \times 1\,023 \\
  &= 2\,046.
  \end{aligned}
  $$

  **Conclusion.** $T = 2\,046$.

  **À retenir.** Quand une somme géométrique ne commence pas à $1$, on met son premier terme en facteur. On peut aussi retenir la formule générale : $\text{premier terme} \times \dfrac{1 - q^{\text{nombre de termes}}}{1 - q}$.
---
