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

  $23 = 17 \times 1 + 6$, $17 = 6 \times 2 + 5$, $6 = 5 \times 1 + 1$. Donc

  $$
  1 = 6 - 5 = 6 - (17 - 2 \times 6) = 3 \times 6 - 17 = 3(23 - 17) - 17 = 3 \times 23 - 4 \times 17.
  $$

  $(3\,;\,-4)$ est solution de $23x + 17y = 1$ (vérification : $69 - 68 = 1$).

  > **2. Démarche.** En multipliant par $5$, on obtient une solution de l’équation de second membre $5$.

  $23 \times 15 + 17 \times (-20) = 5$ : $(15\,;\,-20)$ est solution de $(E)$ (vérification : $345 - 340 = 5$).

  > **3. Démarche.** Soustraction, puis théorème de Gauss, puis vérification.

  Si $23x + 17y = 5$, alors $23(x - 15) = -17(y + 20)$. $17$ divise $23(x - 15)$ et est premier avec $23$, donc $17 \mid x - 15$ : $x = 15 + 17k$. En reportant, $23 \times 17k = -17(y + 20)$, d’où $y = -20 - 23k$.

  Réciproquement, $23(15 + 17k) + 17(-20 - 23k) = 345 - 340 = 5$. Les solutions sont les couples $(15 + 17k\,;\,-20 - 23k)$, $k \in \Z$.

  > **4. Démarche.** On cherche $k$ tel que $0 \leq 15 + 17k \leq 16$.

  $k = 0$ donne $x = 15$, qui convient ; $k = -1$ donne $x = -2$ et $k = 1$ donne $x = 32$, qui ne conviennent pas. La solution cherchée est $(15\,;\,-20)$.

  Conclusion : $23 \times 3 + 17 \times (-4) = 1$, et les solutions de $(E)$ sont les $(15 + 17k\,;\,-20 - 23k)$, $k \in \Z$ ; celle avec $0 \leq x \leq 16$ est $(15\,;\,-20)$.

  **À retenir.** Quand aucune solution particulière n’est évidente, l’algorithme d’Euclide remonté donne une solution de $ax + by = 1$ ; il suffit de la multiplier par $c$ pour résoudre $ax + by = c$.
---
