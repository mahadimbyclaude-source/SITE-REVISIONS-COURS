---
titre: Découper une somme avec la relation de Chasles
type: application
notion: Règles de calcul
difficulte: Moyen
ordre: 4

enonce: |
  1. Calculer $\displaystyle\sum_{k=11}^{50} k$.
  2. Montrer que pour tout $n \geq 1$, $\displaystyle\sum_{k=n+1}^{2n} k = \frac{n(3n + 1)}{2}$. Vérifier pour $n = 2$.
  3. Calculer $\displaystyle\sum_{k=5}^{12} 2^k$.

indices:
  - |
    Une somme qui commence à $k = m + 1$ est la différence de deux sommes qui commencent à $k = 1$ (ou à $k = 0$) : $\displaystyle\sum_{k=m+1}^{n} a_k = \sum_{k=1}^{n} a_k - \sum_{k=1}^{m} a_k$.
  - |
    Pour la question 3, utilise $\displaystyle\sum_{k=0}^{n} 2^k = 2^{n+1} - 1$.

correction: |
  > **1. Démarche.** On écrit la somme comme une différence de deux sommes qui partent de $1$, puis on applique la formule $\dfrac{n(n + 1)}{2}$.

  **Étape 1 : relation de Chasles.** La somme de $1$ à $50$ est la somme de $1$ à $10$, plus celle de $11$ à $50$. Donc :

  $$
  \sum_{k=11}^{50} k = \sum_{k=1}^{50} k - \sum_{k=1}^{10} k.
  $$

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  \sum_{k=11}^{50} k &= \frac{50 \times 51}{2} - \frac{10 \times 11}{2} \\
  &= 1\,275 - 55 \\
  &= 1\,220.
  \end{aligned}
  $$

  *Attention :* on retire les termes jusqu’à $10$, et non jusqu’à $11$, car le terme $11$ fait partie de la somme cherchée.

  > **2. Démarche.** Même idée, avec $2n$ à la place de $50$ et $n$ à la place de $10$.

  **Étape 1 : relation de Chasles.** On retire la somme de $1$ à $n$ à la somme de $1$ à $2n$ :

  $$
  \begin{aligned}
  \sum_{k=n+1}^{2n} k &= \sum_{k=1}^{2n} k - \sum_{k=1}^{n} k \\
  &= \frac{2n(2n + 1)}{2} - \frac{n(n + 1)}{2} \\
  &= \frac{4n^2 + 2n - n^2 - n}{2} \\
  &= \frac{3n^2 + n}{2} \\
  &= \frac{n(3n + 1)}{2}.
  \end{aligned}
  $$

  **Étape 2 : vérification pour $n = 2$.** La somme va de $3$ à $4$ : $3 + 4 = 7$. La formule donne $\dfrac{2 \times 7}{2} = 7$.

  > **3. Démarche.** On retire les termes de $k = 0$ à $k = 4$ à la somme géométrique de $k = 0$ à $k = 12$.

  **Étape 1 : relation de Chasles.** On complète la somme pour qu’elle commence à $k = 0$, puis on retire les termes de $k = 0$ à $k = 4$ :

  $$
  \sum_{k=5}^{12} 2^k = \sum_{k=0}^{12} 2^k - \sum_{k=0}^{4} 2^k.
  $$

  **Étape 2 : somme géométrique.** Pour tout entier $n$, $\displaystyle\sum_{k=0}^{n} 2^k = \frac{1 - 2^{n+1}}{1 - 2} = 2^{n+1} - 1$. Donc :

  $$
  \begin{aligned}
  \sum_{k=5}^{12} 2^k &= (2^{13} - 1) - (2^5 - 1) \\
  &= 2^{13} - 2^5 \\
  &= 8\,192 - 32 \\
  &= 8\,160.
  \end{aligned}
  $$

  **À retenir.** Quand une somme ne commence pas là où la formule l’attend, on la complète puis on retire les termes en trop : c’est la relation de Chasles.
---
