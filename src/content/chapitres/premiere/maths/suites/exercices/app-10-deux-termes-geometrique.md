---
titre: Suite géométrique connue par deux termes
type: application
notion: Suites géométriques
difficulte: Moyen
ordre: 10

enonce: |
  Soit $(u_n)$ une suite géométrique de raison $q$ telle que $u_2 = 12$ et $u_5 = 96$.

  1. Déterminer la raison $q$.
  2. Calculer $u_0$ puis exprimer $u_n$ en fonction de $n$.
  3. Calculer $u_7$.

indices:
  - |
    Relie $u_5$ et $u_2$ avec la formule $u_n = u_p \times q^{n-p}$.
  - |
    $u_5 = u_2 \times q^3$, donc $q^3 = \dfrac{96}{12}$. Quel réel a pour cube $8$ ?

correction: |
  > **1. Démarche.** On connaît deux termes, de rangs $2$ et $5$. Pour passer de $u_2$ à $u_5$, on multiplie $5 - 2 = 3$ fois par $q$ : cela donne une équation d’inconnue $q$.

  Pour une suite géométrique, $u_n = u_p \times q^{n - p}$. Avec $n = 5$ et $p = 2$ :

  $$
  \begin{aligned}
  u_5 = u_2 \times q^3 &\iff 96 = 12 \times q^3 \\
  &\iff q^3 = \frac{96}{12} = 8.
  \end{aligned}
  $$

  La fonction cube est strictement croissante sur $\R$ et $2^3 = 8$ : le seul réel dont le cube vaut $8$ est $2$.

  **Conclusion.** La raison est $q = 2$.

  > **2. Démarche.** On remonte de $u_2$ à $u_0$ avec $u_2 = u_0 \times q^2$, puis on applique la formule $u_n = u_0 \times q^n$.

  $$
  u_0 = \frac{u_2}{q^2} = \frac{12}{2^2} = \frac{12}{4} = 3.
  $$

  **Conclusion.** Pour tout $n \in \N$, $u_n = 3 \times 2^n$.

  *Vérification avec $u_5$ :* $3 \times 2^5 = 3 \times 32 = 96$.

  > **3. Démarche.** On remplace $n$ par $7$ dans la formule.

  $$
  u_7 = 3 \times 2^7 = 3 \times 128 = 384.
  $$

  **À retenir.** Entre $u_p$ et $u_n$, on multiplie $n - p$ fois par la raison. Si l’on obtenait une équation $q^2 = k$ avec $k > 0$, il y aurait **deux** raisons possibles, $\sqrt{k}$ et $-\sqrt{k}$ ; avec un cube, il n’y en a qu’une.
---
