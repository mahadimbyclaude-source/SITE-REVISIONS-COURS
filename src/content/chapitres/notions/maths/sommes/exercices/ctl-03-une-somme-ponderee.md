---
titre: Une somme pondérée par les puissances de 2
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - sommes
  - Suites (Première)
ordre: 3

enonce: |
  Pour tout entier $n \geq 1$, on pose $S_n = \displaystyle\sum_{k=1}^{n} k \times 2^k = 1 \times 2 + 2 \times 4 + \cdots + n \times 2^n$.

  1. Calculer $S_1$, $S_2$, $S_3$ et $S_4$.

  **Partie A. Une première méthode : décaler l’indice**

  2. Montrer que $2S_n = \displaystyle\sum_{j=2}^{n+1} (j - 1)\,2^j$.
  3. En calculant $2S_n - S_n$, montrer que $S_n = n \times 2^{n+1} - \displaystyle\sum_{j=2}^{n} 2^j - 2$.
  4. En déduire que $S_n = (n - 1)\,2^{n+1} + 2$. Vérifier avec la question 1.

  **Partie B. Une seconde méthode : télescoper**

  5. On cherche deux réels $a$ et $b$ tels que la fonction $f$ définie par $f(k) = (ak + b)\,2^k$ vérifie $f(k + 1) - f(k) = k \times 2^k$ pour tout entier $k$. Montrer que $a = 1$ et $b = -2$ conviennent.
  6. Retrouver l’expression de $S_n$.

  **Partie C. Application**

  7. Calculer $\displaystyle\sum_{k=1}^{10} k \times 2^k$.

indices:
  - |
    Partie A : multiplie chaque terme par $2$ et pose $j = k + 1$. Dans $2S_n - S_n$, regroupe les termes de même puissance $2^j$ pour $j$ entre $2$ et $n$ : il reste $(j - 1) - j = -1$ devant $2^j$.
  - |
    Partie B : $f(k + 1) - f(k) = \big(2a(k + 1) + 2b - ak - b\big)\,2^k = (ak + 2a + b)\,2^k$. Identifie avec $k \times 2^k$. Puis $S_n = f(n + 1) - f(1)$.

correction: |
  > **1. Démarche.** On ajoute les termes un par un.

  Chaque somme est la précédente, plus un terme :

  $$
  \begin{aligned}
  S_1 &= 1 \times 2 = 2 \\
  S_2 &= 2 + 2 \times 4 = 10 \\
  S_3 &= 10 + 3 \times 8 = 34 \\
  S_4 &= 34 + 4 \times 16 = 98
  \end{aligned}
  $$

  > **2. Démarche.** On multiplie chaque terme par $2$, puis on change d’indice avec $j = k + 1$.

  **Étape 1 : multiplication par $2$.** On fait entrer le facteur $2$ dans la somme :

  $$
  2S_n = \sum_{k=1}^{n} k \times 2 \times 2^k = \sum_{k=1}^{n} k \times 2^{k+1}.
  $$

  **Étape 2 : changement d’indice.** On pose $j = k + 1$, donc $k = j - 1$. Quand $k$ va de $1$ à $n$, $j$ va de $2$ à $n + 1$.

  **Conclusion.**

  $$
  2S_n = \sum_{j=2}^{n+1} (j - 1)\,2^j.
  $$

  > **3. Démarche.** On met les deux sommes sur les mêmes indices : on isole le dernier terme de $2S_n$ (pour $j = n + 1$) et le premier terme de $S_n$ (pour $j = 1$).

  **Étape 1 : mettre les deux sommes sur les mêmes indices.** On isole le terme $j = n + 1$ de $2S_n$, et le terme $j = 1$ de $S_n$ :

  $$
  \begin{aligned}
  2S_n &= \sum_{j=2}^{n} (j - 1)\,2^j + n \times 2^{n+1} \\
  S_n &= 2 + \sum_{j=2}^{n} j \times 2^j
  \end{aligned}
  $$

  **Étape 2 : soustraction.** On regroupe les deux sommes, avec $(j - 1) - j = -1$ :

  $$
  \begin{aligned}
  S_n &= 2S_n - S_n \\
  &= n \times 2^{n+1} + \sum_{j=2}^{n} \big((j - 1) - j\big)\,2^j - 2 \\
  &= n \times 2^{n+1} - \sum_{j=2}^{n} 2^j - 2.
  \end{aligned}
  $$

  *Remarque :* pour $n = 1$, la somme de $j = 2$ à $j = 1$ n’a aucun terme : elle est nulle.

  > **4. Démarche.** On calcule la somme géométrique restante.

  **Étape 1 : somme géométrique.** On retire les termes $j = 0$ et $j = 1$, égaux à $1$ et $2$ :

  $$
  \begin{aligned}
  \sum_{j=2}^{n} 2^j &= \sum_{j=0}^{n} 2^j - 1 - 2 \\
  &= (2^{n+1} - 1) - 3 \\
  &= 2^{n+1} - 4.
  \end{aligned}
  $$

  **Étape 2 : remplacement.**

  $$
  \begin{aligned}
  S_n &= n \times 2^{n+1} - (2^{n+1} - 4) - 2 \\
  &= n \times 2^{n+1} - 2^{n+1} + 2 \\
  &= (n - 1)\,2^{n+1} + 2.
  \end{aligned}
  $$

  *Vérification :*

  | $n$ | $1$ | $2$ | $3$ | $4$ |
  | --- | --- | --- | --- | --- |
  | $(n - 1)\,2^{n+1} + 2$ | $0 + 2 = 2$ | $8 + 2 = 10$ | $32 + 2 = 34$ | $96 + 2 = 98$ |

  On retrouve les valeurs de la question 1.

  > **5. Démarche.** On calcule $f(k + 1) - f(k)$ en factorisant par $2^k$, puis on identifie les coefficients.

  **Étape 1 : calcul de $f(k + 1) - f(k)$.** On factorise par $2^k$, avec $2^{k+1} = 2 \times 2^k$ :

  $$
  \begin{aligned}
  f(k + 1) - f(k) &= \big(a(k + 1) + b\big)\,2^{k+1} - (ak + b)\,2^k \\
  &= \big(2ak + 2a + 2b - ak - b\big)\,2^k \\
  &= (ak + 2a + b)\,2^k.
  \end{aligned}
  $$

  **Étape 2 : identification.** On veut obtenir $k \times 2^k$. Il suffit que $ak + 2a + b = k$ pour tout $k$ :

  $$
  \begin{cases} a = 1 \\ 2a + b = 0 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = -2 \end{cases}
  $$

  **Conclusion.** $a = 1$ et $b = -2$ conviennent : $f(k) = (k - 2)\,2^k$.

  *Vérification :* $(k - 1)\,2^{k+1} - (k - 2)\,2^k = (2k - 2 - k + 2)\,2^k = k \times 2^k$.

  > **6. Démarche.** La somme est télescopique : il reste $f(n + 1) - f(1)$.

  La somme est télescopique : il reste $f(n + 1) - f(1)$. Or $f(n + 1) = (n - 1)\,2^{n+1}$ et $f(1) = (1 - 2) \times 2 = -2$ :

  $$
  \begin{aligned}
  S_n &= \sum_{k=1}^{n} \big(f(k + 1) - f(k)\big) \\
  &= f(n + 1) - f(1) \\
  &= (n - 1)\,2^{n+1} + 2.
  \end{aligned}
  $$

  **Conclusion.** On retrouve l’expression de la question 4.

  > **7. Démarche.** On applique la formule avec $n = 10$.

  On applique la formule avec $n = 10$ :

  $$
  \begin{aligned}
  \sum_{k=1}^{10} k \times 2^k &= 9 \times 2^{11} + 2 \\
  &= 9 \times 2\,048 + 2 \\
  &= 18\,434.
  \end{aligned}
  $$

  **À retenir.** Pour une somme du type « polynôme en $k$ fois $q^k$ », deux méthodes marchent : calculer $qS_n - S_n$ après un changement d’indice, ou chercher une primitive discrète $f(k) = P(k)\,q^k$ telle que $f(k + 1) - f(k)$ soit le terme général.
---
