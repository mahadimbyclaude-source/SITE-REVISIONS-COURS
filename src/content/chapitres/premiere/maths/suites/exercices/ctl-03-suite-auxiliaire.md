---
titre: Suite auxiliaire géométrique
type: controle
difficulte: Difficile
duree_estimee: 35
chapitres_mobilises:
  - suites
  - Puissances (Seconde)
ordre: 3

enonce: |
  Soit $(u_n)$ la suite définie par $u_0 = 1$ et, pour tout $n \in \N$, $u_{n+1} = 2u_n + 3$. On pose $v_n = u_n + 3$.

  1. Calculer $u_1$ et $u_2$.
  2. Montrer que $(v_n)$ est une suite géométrique dont on précisera la raison et le premier terme.
  3. En déduire que $u_n = 2^{n+2} - 3$ pour tout $n \in \N$.
  4. Montrer que $(u_n)$ est strictement croissante.
  5. Déterminer le plus petit entier $n$ tel que $u_n > 1000$.
  6. Montrer que $u_0 + u_1 + \cdots + u_n = 2^{n+3} - 3n - 7$.

indices:
  - |
    Pour montrer qu’une suite est géométrique, exprime $v_{n+1}$ en fonction de $v_n$.
  - |
    $v_{n+1} = u_{n+1} + 3 = 2u_n + 6 = 2(u_n + 3)$. Pour la question 5, les puissances de $2$ utiles sont $2^9 = 512$ et $2^{10} = 1024$.
  - |
    Pour la question 6, sépare la somme : $\sum u_k = \sum v_k - 3(n+1)$, puis utilise la somme d’une suite géométrique de raison $2$.

correction: |
  > **1. Démarche.** La suite est définie par récurrence : on calcule les termes l’un après l’autre.

  $$
  u_1 = 2u_0 + 3 = 2 \times 1 + 3 = 5,
  $$

  $$
  u_2 = 2u_1 + 3 = 2 \times 5 + 3 = 13.
  $$

  > **2. Démarche.** Pour montrer que $(v_n)$ est géométrique, on exprime $v_{n+1}$ en fonction de $v_n$. On suit toujours le même chemin : définition de $v_{n+1}$, puis relation de récurrence de $(u_n)$, puis factorisation pour faire apparaître $u_n + 3$.

  **Étape 1 : calcul de $v_{n+1}$.** Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  v_{n+1} &= u_{n+1} + 3 && \text{(définition de } v_{n+1}) \\
  &= (2u_n + 3) + 3 && \text{(récurrence)} \\
  &= 2u_n + 6 \\
  &= 2(u_n + 3) && \text{(on factorise par } 2) \\
  &= 2v_n.
  \end{aligned}
  $$

  **Étape 2 : premier terme.** $v_0 = u_0 + 3 = 1 + 3 = 4$.

  **Conclusion.** $(v_n)$ est géométrique, de raison $2$ et de premier terme $4$.

  > **3. Démarche.** On écrit la formule explicite de $(v_n)$, puis on revient à $(u_n)$ grâce à $v_n = u_n + 3$, c’est-à-dire $u_n = v_n - 3$.

  Pour tout $n \in \N$, comme $4 = 2^2$ :

  $$
  v_n = 4 \times 2^n = 2^2 \times 2^n = 2^{n+2}.
  $$

  **Conclusion.** Pour tout $n \in \N$, $u_n = v_n - 3 = 2^{n+2} - 3$.

  *Vérification :* pour $n = 2$, $2^4 - 3 = 16 - 3 = 13$, ce qui correspond bien à $u_2$.

  > **4. Démarche.** On étudie le signe de $u_{n+1} - u_n$ avec la formule explicite. On factorise les puissances de $2$.

  Pour tout $n \in \N$ :

  $$
  \begin{aligned}
  u_{n+1} - u_n &= (2^{n+3} - 3) - (2^{n+2} - 3) \\
  &= 2^{n+3} - 2^{n+2} \\
  &= 2^{n+2} \times 2 - 2^{n+2} \\
  &= 2^{n+2} > 0.
  \end{aligned}
  $$

  **Conclusion.** La suite $(u_n)$ est strictement croissante.

  > **5. Démarche.** On isole la puissance de $2$, puis on la compare aux puissances de $2$ que l’on connaît.

  $$
  \begin{aligned}
  & u_n > 1\,000 \\
  \iff\ & 2^{n+2} - 3 > 1\,000 \\
  \iff\ & 2^{n+2} > 1\,003.
  \end{aligned}
  $$

  Or $2^9 = 512$ et $2^{10} = 1\,024$, donc $2^9 < 1\,003 < 2^{10}$. Les puissances de $2$ augmentent avec l’exposant : la condition est vérifiée si et seulement si $n + 2 \geq 10$, soit $n \geq 8$.

  **Conclusion.** Le plus petit entier qui convient est $n = 8$.

  *Vérification :* $u_7 = 2^9 - 3 = 509 \leq 1\,000$ et $u_8 = 2^{10} - 3 = 1\,021 > 1\,000$.

  > **6. Démarche.** On remplace chaque $u_k$ par $v_k - 3$. La somme se sépare en deux : une somme géométrique, et le nombre $-3$ répété $n + 1$ fois.

  **Étape 1 : on sépare la somme.** De $0$ à $n$, il y a $n + 1$ termes, donc

  $$
  \begin{aligned}
  u_0 + \cdots + u_n &= (v_0 - 3) + \cdots + (v_n - 3) \\
  &= (v_0 + \cdots + v_n) - 3(n + 1).
  \end{aligned}
  $$

  **Étape 2 : somme géométrique.** $(v_n)$ a pour raison $2$ et pour premier terme $4$ :

  $$
  \begin{aligned}
  v_0 + \cdots + v_n &= 4 \times \frac{1 - 2^{n+1}}{1 - 2} \\
  &= 4(2^{n+1} - 1) \\
  &= 2^2 \times 2^{n+1} - 4 \\
  &= 2^{n+3} - 4.
  \end{aligned}
  $$

  **Étape 3 : on rassemble.**

  $$
  \begin{aligned}
  u_0 + \cdots + u_n &= 2^{n+3} - 4 - 3(n + 1) \\
  &= 2^{n+3} - 4 - 3n - 3 \\
  &= 2^{n+3} - 3n - 7.
  \end{aligned}
  $$

  *Vérification pour $n = 2$ :* $1 + 5 + 13 = 19$ et $2^5 - 6 - 7 = 32 - 13 = 19$.

  **À retenir.** Une suite auxiliaire sert à se ramener à une suite connue. Le plan est toujours le même : $v_{n+1}$ en fonction de $v_n$, formule explicite de $(v_n)$, puis retour à $(u_n)$.
---
