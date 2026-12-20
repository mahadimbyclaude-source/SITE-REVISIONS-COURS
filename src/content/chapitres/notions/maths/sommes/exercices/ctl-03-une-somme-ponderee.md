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

  $S_1 = 2$, $S_2 = 2 + 8 = 10$, $S_3 = 10 + 24 = 34$, $S_4 = 34 + 64 = 98$.

  > **2. Démarche.** On multiplie chaque terme par $2$, puis on change d’indice avec $j = k + 1$.

  $2S_n = \displaystyle\sum_{k=1}^{n} k \times 2^{k+1}$. Avec $j = k + 1$, donc $k = j - 1$, l’indice $j$ va de $2$ à $n + 1$ : $2S_n = \displaystyle\sum_{j=2}^{n+1} (j - 1)\,2^j$.

  > **3. Démarche.** On met les deux sommes sur les mêmes indices : on isole le dernier terme de $2S_n$ (pour $j = n + 1$) et le premier terme de $S_n$ (pour $j = 1$).

  $$
  2S_n = \sum_{j=2}^{n} (j - 1)\,2^j + n\,2^{n+1}, \qquad S_n = 1 \times 2^1 + \sum_{j=2}^{n} j\,2^j.
  $$

  Par différence, $S_n = 2S_n - S_n = n\,2^{n+1} + \displaystyle\sum_{j=2}^{n} \big((j - 1) - j\big)\,2^j - 2 = n\,2^{n+1} - \sum_{j=2}^{n} 2^j - 2$.

  > **4. Démarche.** On calcule la somme géométrique restante.

  $\displaystyle\sum_{j=2}^{n} 2^j = \sum_{j=0}^{n} 2^j - 1 - 2 = 2^{n+1} - 4$. Donc

  $$
  S_n = n\,2^{n+1} - 2^{n+1} + 4 - 2 = (n - 1)\,2^{n+1} + 2.
  $$

  Vérification : $n = 1$ donne $0 + 2 = 2$, $n = 2$ donne $8 + 2 = 10$, $n = 3$ donne $32 + 2 = 34$, $n = 4$ donne $96 + 2 = 98$.

  > **5. Démarche.** On calcule $f(k + 1) - f(k)$ en factorisant par $2^k$, puis on identifie les coefficients.

  $f(k + 1) - f(k) = \big(a(k + 1) + b\big)\,2^{k+1} - (ak + b)\,2^k = (2ak + 2a + 2b - ak - b)\,2^k = (ak + 2a + b)\,2^k$.

  Pour obtenir $k \times 2^k$, il suffit d’identifier le coefficient de $k$ et le terme constant :

  $$
  \begin{cases} a = 1 \\ 2a + b = 0 \end{cases}
  \iff
  \begin{cases} a = 1 \\ b = -2 \end{cases}
  $$

  Avec $f(k) = (k - 2)\,2^k$ : $f(k + 1) - f(k) = (k - 1)\,2^{k+1} - (k - 2)\,2^k = (2k - 2 - k + 2)\,2^k = k \times 2^k$.

  > **6. Démarche.** La somme est télescopique : il reste $f(n + 1) - f(1)$.

  $S_n = \displaystyle\sum_{k=1}^{n} \big(f(k + 1) - f(k)\big) = f(n + 1) - f(1) = (n - 1)\,2^{n+1} - (-1) \times 2 = (n - 1)\,2^{n+1} + 2$.

  > **7. Démarche.** On applique la formule avec $n = 10$.

  $\displaystyle\sum_{k=1}^{10} k \times 2^k = 9 \times 2^{11} + 2 = 9 \times 2\,048 + 2 = 18\,434$.

  **À retenir.** Pour une somme du type « polynôme en $k$ fois $q^k$ », deux méthodes marchent : calculer $qS_n - S_n$ après un changement d’indice, ou chercher une primitive discrète $f(k) = P(k)\,q^k$ telle que $f(k + 1) - f(k)$ soit le terme général.
---
