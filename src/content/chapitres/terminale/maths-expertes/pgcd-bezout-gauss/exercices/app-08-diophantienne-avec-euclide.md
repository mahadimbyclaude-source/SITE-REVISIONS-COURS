---
titre: Équation diophantienne et algorithme d’Euclide
type: application
notion: Équations diophantiennes
difficulte: Moyen
ordre: 8

enonce: |
  1. À l’aide de l’algorithme d’Euclide, trouver une solution particulière de l’équation $23x + 17y = 1$.
  2. En déduire une solution particulière de $(E) : 23x + 17y = 5$.
  3. Résoudre $(E)$ dans $\Z^2$.
  4. Déterminer la solution de $(E)$ telle que $0 \leq x \leq 16$.

indices:
  - |
    $23 = 17 + 6$, $17 = 2 \times 6 + 5$, $6 = 5 + 1$ : remonte ces égalités pour écrire $1$ comme combinaison de $23$ et $17$.
  - |
    Multiplie la solution de la question 1 par $5$. Pour la solution générale, soustrais, puis applique le théorème de Gauss avec $\operatorname{PGCD}(17\,;\,23) = 1$.

correction: |
  > **1. Démarche.** On remonte l’algorithme d’Euclide.

  **Étape 1 : algorithme d’Euclide.**

  $$
  \begin{aligned}
  23 &= 17 \times 1 + 6 \\
  17 &= 6 \times 2 + 5 \\
  6 &= 5 \times 1 + 1
  \end{aligned}
  $$

  **Étape 2 : remontée.** On remplace $5$ par $17 - 2 \times 6$, puis $6$ par $23 - 17$ :

  $$
  \begin{aligned}
  1 &= 6 - 5 \\
  &= 6 - (17 - 2 \times 6) \\
  &= 3 \times 6 - 17 \\
  &= 3 \times (23 - 17) - 17 \\
  &= 23 \times 3 + 17 \times (-4).
  \end{aligned}
  $$

  **Conclusion.** $(3\,;\,-4)$ est une solution de $23x + 17y = 1$.

  *Vérification :* $69 - 68 = 1$.

  > **2. Démarche.** En multipliant par $5$, on obtient une solution de l’équation de second membre $5$.

  On multiplie l’égalité $23 \times 3 + 17 \times (-4) = 1$ par $5$ :

  $$
  23 \times 15 + 17 \times (-20) = 5.
  $$

  **Conclusion.** $(15\,;\,-20)$ est une solution particulière de $(E)$.

  *Vérification :* $345 - 340 = 5$.

  > **3. Démarche.** Soustraction, puis théorème de Gauss, puis vérification.

  **Étape 1 : soustraction.** Si $(x\,;\,y)$ est solution de $(E)$ :

  $$
  \begin{cases} 23x + 17y = 5 \\ 23 \times 15 + 17 \times (-20) = 5 \end{cases}
  $$

  On soustrait : $23(x - 15) + 17(y + 20) = 0$, donc $23(x - 15) = -17(y + 20)$.

  **Étape 2 : théorème de Gauss.** $17$ divise $23(x - 15)$ et $\operatorname{PGCD}(17\,;\,23) = 1$, donc $17 \mid x - 15$ : $x = 15 + 17k$, avec $k \in \Z$.

  **Étape 3 : valeur de $y$.** $23 \times 17k = -17(y + 20)$, donc $y + 20 = -23k$ et $y = -20 - 23k$.

  **Étape 4 : réciproque.** $23(15 + 17k) + 17(-20 - 23k) = 345 + 391k - 340 - 391k = 5$.

  **Conclusion.** Les solutions de $(E)$ sont les couples $(15 + 17k\,;\,-20 - 23k)$, avec $k \in \Z$.

  > **4. Démarche.** On cherche $k$ tel que $0 \leq 15 + 17k \leq 16$.

  **Étape 1 : encadrement.**

  $$
  \begin{aligned}
  & 0 \leq 15 + 17k \leq 16 \\
  \iff\ & -15 \leq 17k \leq 1 \\
  \iff\ & -\frac{15}{17} \leq k \leq \frac{1}{17}.
  \end{aligned}
  $$

  Le seul entier possible est $k = 0$.

  **Conclusion.** La solution cherchée est $(15\,;\,-20)$.

  **À retenir.** Quand aucune solution particulière n’est évidente, l’algorithme d’Euclide remonté donne une solution de $ax + by = 1$ ; il suffit de la multiplier par $c$ pour résoudre $ax + by = c$.
---
