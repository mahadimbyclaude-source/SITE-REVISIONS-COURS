---
titre: Le théorème de Wilson
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - nombres-premiers
  - pgcd-bezout-gauss
  - divisibilite-congruences
ordre: 2
enonce: |
  Le **théorème de Wilson** affirme : un entier $n \geq 2$ est premier si et seulement si $(n - 1)! \equiv -1\;[n]$.

  **Partie A. Observations**

  1. Vérifier le résultat pour $n = 5$, $n = 6$ et $n = 7$.

  **Partie B. Démonstration du sens direct**

  Soit $p$ un nombre premier, $p \geq 3$.

  2. Soit $a \in \{1, 2, \ldots, p - 1\}$. Montrer qu’il existe un unique $a' \in \{1, 2, \ldots, p - 1\}$ tel que $aa' \equiv 1\;[p]$. On l’appelle l’**inverse** de $a$ modulo $p$.
  3. Montrer que $a' = a$ si et seulement si $a = 1$ ou $a = p - 1$.
  4. En regroupant chaque nombre de $\{2, 3, \ldots, p - 2\}$ avec son inverse, montrer que $2 \times 3 \times \cdots \times (p - 2) \equiv 1\;[p]$, puis que $(p - 1)! \equiv -1\;[p]$. Le résultat est-il vrai pour $p = 2$ ?
  5. Illustrer la question 4 pour $p = 11$ en donnant les couples $\{a, a'\}$.

  **Partie C. La réciproque**

  6. Soit $n \geq 2$ un entier qui n’est pas premier. Montrer que $(n - 1)!$ n’est pas congru à $-1$ modulo $n$. On pourra considérer un diviseur $d$ de $n$ tel que $1 < d < n$.

  **Partie D. Quand −1 est-il un carré modulo p ?**

  7. Soit $p$ un nombre premier tel que $p = 4k + 1$. En associant $j$ et $p - j$ dans le produit $(p - 1)!$, montrer que $\left((2k)!\right)^2 \equiv -1\;[p]$.
  8. Vérifier pour $p = 13$ en calculant le reste de $6!$ modulo $13$.
  9. Soit $p$ un nombre premier tel que $p = 4k + 3$. Montrer, à l’aide du petit théorème de Fermat, qu’il n’existe aucun entier $x$ tel que $x^2 \equiv -1\;[p]$.
indices:
  - |
    Piste générale : $a$ est premier avec $p$ ; le théorème de Bézout donne $u$ tel que $au \equiv 1\;[p]$, et on prend pour $a'$ le reste de $u$ modulo $p$. Pour l’unicité et pour la question 3, utilise que si $p$ divise un produit, il divise l’un des facteurs.
  - |
    Plus précis : $a^2 \equiv 1\;[p]$ signifie que $p$ divise $(a - 1)(a + 1)$. Pour la question 7, $j(p - j) \equiv -j^2\;[p]$, et il y a $2k$ facteurs $-1$. Pour la question 9, si $x^2 \equiv -1$, alors $x^{p-1} = \left(x^2\right)^{2k+1} \equiv -1\;[p]$.
correction: |
  > **1. Démarche.** Calcul des factorielles et de leurs restes.

  - $n = 5$ : $4! = 24 = 5 \times 5 - 1$, donc $4! \equiv -1\;[5]$ ; $5$ est premier.
  - $n = 6$ : $5! = 120 = 6 \times 20$, donc $5! \equiv 0\;[6]$ ; $6$ n’est pas premier.
  - $n = 7$ : $6! = 720 = 7 \times 103 - 1$, donc $6! \equiv -1\;[7]$ ; $7$ est premier.

  > **2. Démarche.** Existence par le théorème de Bézout ($a$ et $p$ sont premiers entre eux), unicité car $p$ premier divisant $a(a' - a'')$ divise $a' - a''$.

  **Existence.** $p$ est premier et ne divise pas $a$ (car $1 \leq a \leq p - 1$) : $\operatorname{PGCD}(a, p) = 1$. D’après le théorème de Bézout, il existe $u$, $v$ tels que $au + pv = 1$, donc $au \equiv 1\;[p]$. Soit $a'$ le reste de $u$ modulo $p$ : $aa' \equiv au \equiv 1\;[p]$. Et $a' \neq 0$, sinon $aa' \equiv 0$.

  **Unicité.** Si $aa' \equiv aa'' \equiv 1\;[p]$ avec $a', a'' \in \{1, \ldots, p - 1\}$, alors $p$ divise $a(a' - a'')$ et ne divise pas $a$, donc il divise $a' - a''$, qui est compris entre $-(p - 2)$ et $p - 2$ : $a' = a''$.

  > **3. Démarche.** $a' = a$ équivaut à $a^2 \equiv 1$, c’est-à-dire à $p \mid (a - 1)(a + 1)$ ; on utilise le lemme d’Euclide.

  **Étape 1 : traduire $a' = a$.**

  $$
  \begin{aligned}
  a' = a &\iff a^2 \equiv 1\;[p] \\
  &\iff p \text{ divise } a^2 - 1 \\
  &\iff p \text{ divise } (a - 1)(a + 1).
  \end{aligned}
  $$

  **Étape 2 : utiliser que $p$ est premier.** D’après le lemme d’Euclide, cela équivaut à « $p$ divise $a - 1$ » ou « $p$ divise $a + 1$ ».

  **Étape 3 : les deux cas**, avec $1 \leq a \leq p - 1$.

  - $0 \leq a - 1 \leq p - 2$ : le seul multiple de $p$ possible est $0$, donc $a = 1$.
  - $2 \leq a + 1 \leq p$ : le seul multiple de $p$ possible est $p$, donc $a = p - 1$.

  **Conclusion.** $a' = a$ si et seulement si $a = 1$ ou $a = p - 1$.

  > **4. Démarche.** Les nombres de $2$ à $p - 2$ se répartissent en paires $\{a, a'\}$ avec $a \neq a'$ ; chaque paire a un produit congru à $1$.

  **Étape 1 : former des paires.** Soit $a \in \{2, \ldots, p - 2\}$ et $a'$ son inverse.

  - D’après la question 3, $a' \neq a$.
  - $a'$ est aussi dans $\{2, \ldots, p - 2\}$ : si $a'$ valait $1$ ou $p - 1$, son inverse $a$ vaudrait $1$ ou $p - 1$.
  - L’inverse de $a'$ est $a$.

  Les éléments de $\{2, \ldots, p - 2\}$ se regroupent donc en paires $\{a, a'\}$ telles que $aa' \equiv 1\;[p]$.

  **Étape 2 : produit des paires.** On multiplie toutes ces paires :

  $$
  2 \times 3 \times \cdots \times (p - 2) \equiv 1\;[p].
  $$

  **Étape 3 : factorielle.** Il reste les facteurs $1$ et $p - 1$ :

  $$
  \begin{aligned}
  (p - 1)! &\equiv 1 \times 1 \times (p - 1)\;[p] \\
  &\equiv -1\;[p].
  \end{aligned}
  $$

  **Étape 4 : cas $p = 2$.** $1! = 1 \equiv -1\;[2]$ : le résultat est encore vrai.

  **Conclusion.** Si $p$ est premier, alors $(p - 1)! \equiv -1\;[p]$.

  > **5. Démarche.** On cherche, pour chaque $a$ de $2$ à $9$, le nombre $a'$ tel que $aa' \equiv 1\;[11]$.

  $2 \times 6 = 12 \equiv 1$, $3 \times 4 = 12 \equiv 1$, $5 \times 9 = 45 = 44 + 1$, $7 \times 8 = 56 = 55 + 1$. Les paires sont $\{2, 6\}$, $\{3, 4\}$, $\{5, 9\}$, $\{7, 8\}$, et $10! \equiv 1 \times 10 \equiv -1\;[11]$.

  > **6. Démarche.** Par l’absurde : un diviseur $d$ de $n$ avec $1 < d < n$ divise $(n - 1)!$ et diviserait $(n - 1)! + 1$.

  On raisonne par l’absurde : on suppose que $n$ n’est pas premier et que $(n - 1)! \equiv -1\;[n]$.

  **Étape 1 : $d$ divise $(n - 1)!$.** Comme $n$ n’est pas premier, il a un diviseur $d$ tel que $1 < d < n$. Alors $2 \leq d \leq n - 1$, donc $d$ est l’un des facteurs de $(n - 1)!$.

  **Étape 2 : $d$ divise $(n - 1)! + 1$.** D’après l’hypothèse, $n$ divise $(n - 1)! + 1$. Comme $d$ divise $n$, $d$ divise aussi $(n - 1)! + 1$.

  **Étape 3 : contradiction.** $d$ divise la différence

  $$
  \left((n - 1)! + 1\right) - (n - 1)! = 1.
  $$

  C’est impossible, car $d > 1$.

  **Conclusion.** Si $(n - 1)! \equiv -1\;[n]$, alors $n$ est premier. Avec la partie B, le théorème de Wilson est démontré.

  > **7. Démarche.** On associe les facteurs $j$ et $p - j$ pour $j$ de $1$ à $2k$ : $p - 1 = 4k$ facteurs, donc $2k$ paires, de produit $j(p - j) \equiv -j^2$.

  $p - 1 = 4k$, donc $(p - 1)! = \displaystyle\prod_{j=1}^{2k} j(p - j)$, car lorsque $j$ va de $1$ à $2k$, $p - j$ va de $p - 1 = 4k$ à $p - 2k = 2k + 1$. Or $j(p - j) \equiv -j^2\;[p]$. Donc

  $$
  \begin{aligned}
  -1 \equiv (p - 1)! \equiv \prod_{j=1}^{2k}\left(-j^2\right) &= (-1)^{2k}\left(\prod_{j=1}^{2k} j\right)^2 \\
  &= \left((2k)!\right)^2\;[p].
  \end{aligned}
  $$

  > **8. Démarche.** $13 = 4 \times 3 + 1$, donc $k = 3$ et $(2k)! = 6!$.

  $6! = 720 = 13 \times 55 + 5$, donc $6! \equiv 5\;[13]$, et $5^2 = 25 = 26 - 1 \equiv -1\;[13]$.

  > **9. Démarche.** Par l’absurde : on calcule $x^{p-1}$ de deux façons, avec $p - 1 = 2(2k + 1)$.

  **Étape 1 : raisonner par l’absurde.** Supposons $x^2 \equiv -1\;[p]$. Alors $p$ ne divise pas $x$ (sinon $0 \equiv -1$). Le petit théorème de Fermat donne $x^{p-1} \equiv 1\;[p]$. Mais $p - 1 = 4k + 2 = 2(2k + 1)$, donc

  $$
  \begin{aligned}
  x^{p-1} &= \left(x^2\right)^{2k+1} \equiv (-1)^{2k+1} \\
  &= -1\;[p].
  \end{aligned}
  $$

  **Étape 2 : contradiction.** On aurait $1 \equiv -1\;[p]$, donc $p$ diviserait $2$, ce qui est faux puisque $p \geq 3$. Ainsi, $-1$ est un carré modulo $p$ quand $p \equiv 1\;[4]$, et n’en est pas un quand $p \equiv 3\;[4]$.

  **À retenir.** Modulo un nombre premier $p$, tout nombre non multiple de $p$ a un inverse (théorème de Bézout), et seuls $1$ et $-1$ sont leurs propres inverses. Regrouper les facteurs d’un produit par paires est une technique efficace pour calculer modulo $p$.
---
