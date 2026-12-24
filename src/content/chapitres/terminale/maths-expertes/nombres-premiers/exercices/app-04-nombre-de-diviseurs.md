---
titre: Compter et lister des diviseurs
type: application
notion: Diviseurs et décomposition
difficulte: Moyen
ordre: 4

enonce: |
  1. Donner le nombre de diviseurs positifs de $360$, puis de $1001$.
  2. Lister les diviseurs positifs de $72$ à l’aide d’un tableau à double entrée.
  3. Déterminer le plus petit entier naturel ayant exactement $6$ diviseurs positifs.
  4. Montrer qu’un entier $n \geq 2$ a un nombre impair de diviseurs positifs si et seulement si c’est un carré parfait.

indices:
  - |
    Si $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$, le nombre de diviseurs est $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.
  - |
    Pour la question 3, $6 = 6$ ou $6 = 2 \times 3$ : $n = p^5$ ou $n = p^2 q$ avec $p \neq q$ premiers. Pour la question 4, un produit est impair si et seulement si tous ses facteurs le sont.

correction: |
  > **1. Démarche.** On décompose, puis on applique la formule $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.

  **Pour $360$.** $360 = 2^3 \times 3^2 \times 5^1$. On ajoute $1$ à chaque exposant, puis on multiplie :

  $$
  \begin{aligned}
  (3 + 1)(2 + 1)(1 + 1) &= 4 \times 3 \times 2 \\
  &= 24.
  \end{aligned}
  $$

  **Pour $1\,001$.** $1\,001 = 7^1 \times 11^1 \times 13^1$ :

  $$
  (1 + 1)(1 + 1)(1 + 1) = 8.
  $$

  **Conclusion.** $360$ a $24$ diviseurs positifs, et $1\,001$ en a $8$.

  > **2. Démarche.** Les diviseurs de $72 = 2^3 \times 3^2$ sont les $2^a 3^b$ avec $0 \leq a \leq 3$ et $0 \leq b \leq 2$.

  **Étape 1 : forme des diviseurs.** $72 = 2^3 \times 3^2$ : ses diviseurs sont les nombres $2^a \times 3^b$, avec $0 \leq a \leq 3$ et $0 \leq b \leq 2$.

  **Étape 2 : tableau.**

  | | $2^0$ | $2^1$ | $2^2$ | $2^3$ |
  | --- | --- | --- | --- | --- |
  | $3^0$ | $1$ | $2$ | $4$ | $8$ |
  | $3^1$ | $3$ | $6$ | $12$ | $24$ |
  | $3^2$ | $9$ | $18$ | $36$ | $72$ |

  **Conclusion.** $72$ a $4 \times 3 = 12$ diviseurs positifs : $1$, $2$, $3$, $4$, $6$, $8$, $9$, $12$, $18$, $24$, $36$ et $72$.

  > **3. Démarche.** On écrit $6$ comme produit de facteurs $\alpha_i + 1 \geq 2$, et on choisit les plus petits nombres premiers avec les plus grands exposants.

  **Étape 1 : formes possibles.** Le nombre de diviseurs est un produit de facteurs $\alpha_i + 1 \geq 2$. Or $6 = 6$ ou $6 = 3 \times 2$ :

  - un seul facteur : $\alpha_1 = 5$, donc $n = p^5$ ;
  - deux facteurs : $\alpha_1 = 2$ et $\alpha_2 = 1$, donc $n = p^2 q$, avec $p$ et $q$ premiers distincts.

  **Étape 2 : plus petites valeurs.**

  - Le plus petit $p^5$ est $2^5 = 32$.
  - Le plus petit $p^2 q$ est $2^2 \times 3 = 12$, car $3^2 \times 2 = 18$ est plus grand.

  **Conclusion.** Le plus petit entier ayant exactement $6$ diviseurs positifs est $12$. Ses diviseurs sont $1$, $2$, $3$, $4$, $6$ et $12$.

  > **4. Démarche.** On traduit la parité du produit $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.

  On écrit $n = p_1^{\alpha_1} \cdots p_k^{\alpha_k}$. Le nombre de ses diviseurs est $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.

  **Étape 1 : produit impair.** Un produit d’entiers est impair si et seulement si tous ses facteurs sont impairs.

  **Étape 2 : traduction.** $\alpha_i + 1$ est impair si et seulement si $\alpha_i$ est pair.

  **Étape 3 : carré parfait.** Tous les exposants $\alpha_i$ sont pairs si et seulement si $n$ est un carré parfait.

  **Conclusion.** $n$ a un nombre impair de diviseurs positifs si et seulement si $n$ est un carré parfait.

  **À retenir.** Les diviseurs de $p_1^{\alpha_1} \cdots p_k^{\alpha_k}$ s’obtiennent en choisissant indépendamment chaque exposant entre $0$ et $\alpha_i$ : d’où leur nombre $(\alpha_1 + 1) \cdots (\alpha_k + 1)$.
---
