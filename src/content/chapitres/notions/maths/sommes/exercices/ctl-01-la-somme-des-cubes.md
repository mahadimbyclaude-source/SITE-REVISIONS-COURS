---
titre: La somme des cubes
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - sommes
ordre: 1

enonce: |
  Pour tout entier $n \geq 1$, on note $S_1(n) = \displaystyle\sum_{k=1}^{n} k$, $S_2(n) = \displaystyle\sum_{k=1}^{n} k^2$ et $S_3(n) = \displaystyle\sum_{k=1}^{n} k^3$. On rappelle que $S_1(n) = \dfrac{n(n + 1)}{2}$ et $S_2(n) = \dfrac{n(n + 1)(2n + 1)}{6}$.

  **Partie A. Conjecture**

  1. Calculer $S_3(n)$ et $S_1(n)$ pour $n = 1$, $2$, $3$, $4$ et $5$. Présenter les résultats dans un tableau.
  2. Quelle relation semble lier $S_3(n)$ et $S_1(n)$ ?

  **Partie B. Démonstration par télescopage**

  3. Développer $(k + 1)^4 - k^4$.
  4. En sommant l’égalité précédente de $k = 1$ à $k = n$, montrer que

     $$
     (n + 1)^4 - 1 = 4S_3(n) + 6S_2(n) + 4S_1(n) + n.
     $$

  5. En déduire que $S_3(n) = \left(\dfrac{n(n + 1)}{2}\right)^2$. On pourra remarquer que $(n + 1)^4 - 1 - n = (n + 1)\big((n + 1)^3 - 1\big)$.

  **Partie C. Applications**

  6. Calculer $1^3 + 2^3 + \cdots + 20^3$.
  7. Calculer $11^3 + 12^3 + \cdots + 20^3$.

indices:
  - |
    Partie B : $(k + 1)^4 = k^4 + 4k^3 + 6k^2 + 4k + 1$. À gauche, la somme est télescopique ; à droite, on utilise la linéarité.
  - |
    Question 5 : isole $4S_3(n)$, puis factorise tout par $n + 1$ : $6S_2(n) + 4S_1(n) = n(n + 1)(2n + 1) + 2n(n + 1) = n(n + 1)(2n + 3)$.

correction: |
  > **1. Démarche.** On calcule les sommes de proche en proche : chaque somme est la précédente plus un terme.

  Chaque somme est la précédente, plus un terme. Par exemple, $S_3(4) = 36 + 4^3 = 36 + 64 = 100$.

  | $n$ | $1$ | $2$ | $3$ | $4$ | $5$ |
  | --- | --- | --- | --- | --- | --- |
  | $n^3$ | $1$ | $8$ | $27$ | $64$ | $125$ |
  | $S_3(n)$ | $1$ | $9$ | $36$ | $100$ | $225$ |
  | $S_1(n)$ | $1$ | $3$ | $6$ | $10$ | $15$ |

  > **2. Démarche.** On compare les deux lignes : la première ne contient que des carrés.

  $1 = 1^2$, $9 = 3^2$, $36 = 6^2$, $100 = 10^2$ et $225 = 15^2$.

  **Conclusion.** Il semble que $S_3(n) = \big(S_1(n)\big)^2$ pour tout $n \geq 1$.

  > **3. Démarche.** On développe avec la formule du binôme, ou en écrivant $(k + 1)^4 = \big((k + 1)^2\big)^2$.

  **Étape 1 : développement.** On écrit $(k + 1)^4 = \big((k + 1)^2\big)^2 = (k^2 + 2k + 1)^2$ :

  $$
  \begin{aligned}
  (k + 1)^4 &= (k^2 + 2k + 1)(k^2 + 2k + 1) \\
  &= k^4 + 4k^3 + 6k^2 + 4k + 1.
  \end{aligned}
  $$

  **Étape 2 : différence.**

  $$
  (k + 1)^4 - k^4 = 4k^3 + 6k^2 + 4k + 1.
  $$

  > **4. Démarche.** On somme les deux membres de $k = 1$ à $k = n$ : à gauche, télescopage ; à droite, linéarité.

  **Étape 1 : membre de gauche.** La somme est télescopique :

  $$
  \sum_{k=1}^{n} \big((k + 1)^4 - k^4\big) = (n + 1)^4 - 1^4.
  $$

  **Étape 2 : membre de droite.** On utilise la linéarité :

  $$
  \begin{aligned}
  &\ \sum_{k=1}^{n} (4k^3 + 6k^2 + 4k + 1) \\
  =&\ 4\sum_{k=1}^{n} k^3 + 6\sum_{k=1}^{n} k^2 + 4\sum_{k=1}^{n} k + \sum_{k=1}^{n} 1 \\
  =&\ 4S_3(n) + 6S_2(n) + 4S_1(n) + n.
  \end{aligned}
  $$

  **Conclusion.** Les deux membres sont égaux : $(n + 1)^4 - 1 = 4S_3(n) + 6S_2(n) + 4S_1(n) + n$.

  > **5. Démarche.** On isole $4S_3(n)$ et on factorise par $n + 1$, qui apparaît partout.

  **Étape 1 : isoler $4S_3(n)$.** D’après la question 4 :

  $$
  4S_3(n) = (n + 1)^4 - 1 - n - \big(6S_2(n) + 4S_1(n)\big).
  $$

  **Étape 2 : les sommes connues.** On factorise par $n(n + 1)$ :

  $$
  \begin{aligned}
  & 6S_2(n) + 4S_1(n) \\
  =\ & n(n + 1)(2n + 1) + 2n(n + 1) \\
  =\ & n(n + 1)(2n + 3).
  \end{aligned}
  $$

  **Étape 3 : factorisation par $n + 1$.** L’énoncé donne $(n + 1)^4 - 1 - n = (n + 1)\big((n + 1)^3 - 1\big)$, et $(n + 1)^3 - 1 = n^3 + 3n^2 + 3n$. Donc :

  $$
  \begin{aligned}
  4S_3(n) &= (n + 1)(n^3 + 3n^2 + 3n) - n(n + 1)(2n + 3) \\
  &= (n + 1)(n^3 + 3n^2 + 3n - 2n^2 - 3n) \\
  &= (n + 1)(n^3 + n^2) \\
  &= n^2(n + 1)^2.
  \end{aligned}
  $$

  **Conclusion.** On divise par $4$ :

  $$
  \begin{aligned}
  S_3(n) &= \frac{n^2(n + 1)^2}{4} \\
  &= \left(\frac{n(n + 1)}{2}\right)^2.
  \end{aligned}
  $$

  La conjecture $S_3(n) = \big(S_1(n)\big)^2$ est démontrée.

  > **6. Démarche.** On applique la formule avec $n = 20$.

  On applique la formule avec $n = 20$ :

  $$
  \begin{aligned}
  1^3 + 2^3 + \cdots + 20^3 &= \left(\frac{20 \times 21}{2}\right)^2 \\
  &= 210^2 \\
  &= 44\,100.
  \end{aligned}
  $$

  > **7. Démarche.** Relation de Chasles : on retire les cubes de $1$ à $10$.

  **Étape 1 : cubes de $1$ à $10$.**

  $$
  \begin{aligned}
  1^3 + \cdots + 10^3 &= \left(\frac{10 \times 11}{2}\right)^2 \\
  &= 55^2 \\
  &= 3\,025.
  \end{aligned}
  $$

  **Étape 2 : relation de Chasles.** On les retire à la somme de $1$ à $20$ :

  $$
  \begin{aligned}
  11^3 + \cdots + 20^3 &= 44\,100 - 3\,025 \\
  &= 41\,075.
  \end{aligned}
  $$

  **À retenir.** La méthode de la partie B se généralise : en télescopant $(k + 1)^{p+1} - k^{p+1}$, on obtient la somme des puissances $p$-ièmes à partir des sommes des puissances plus petites.
---
