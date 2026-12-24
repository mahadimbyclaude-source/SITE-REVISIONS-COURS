---
titre: Trouver des coefficients de Bézout
type: application
notion: Théorème de Bézout
difficulte: Moyen
ordre: 3

enonce: |
  1. À l’aide de l’algorithme d’Euclide, déterminer $\operatorname{PGCD}(120\,;\,84)$.
  2. En remontant l’algorithme, trouver des entiers $u$ et $v$ tels que $120u + 84v = \operatorname{PGCD}(120\,;\,84)$.
  3. Trouver de même des entiers $u$ et $v$ tels que $23u + 17v = 1$.

indices:
  - |
    Écris chaque division sous la forme « reste $=$ dividende $-$ quotient $\times$ diviseur ».
  - |
    Pars de l’avant-dernière division (celle dont le reste est le PGCD), puis remplace les restes un par un jusqu’à ne plus avoir que les deux nombres de départ.

correction: |
  > **1. Démarche.** Algorithme d’Euclide.

  **Étape 1 : divisions successives.**

  $$
  \begin{aligned}
  120 &= 84 \times 1 + 36 \\
  84 &= 36 \times 2 + 12 \\
  36 &= 12 \times 3 + 0
  \end{aligned}
  $$

  **Conclusion.** Le dernier reste non nul est $12$ : $\operatorname{PGCD}(120\,;\,84) = 12$.

  > **2. Démarche.** On écrit $12$ à partir de la deuxième division, puis on remplace $36$ grâce à la première.

  **Étape 1 : isoler les restes.** Les deux premières divisions donnent $36 = 120 - 84$ et $12 = 84 - 2 \times 36$.

  **Étape 2 : remplacer $36$.**

  $$
  \begin{aligned}
  12 &= 84 - 2 \times (120 - 84) \\
  &= 84 - 2 \times 120 + 2 \times 84 \\
  &= 120 \times (-2) + 84 \times 3.
  \end{aligned}
  $$

  **Conclusion.** On peut prendre $u = -2$ et $v = 3$.

  *Vérification :* $120 \times (-2) + 84 \times 3 = -240 + 252 = 12$.

  > **3. Démarche.** Même méthode avec $23$ et $17$.

  **Étape 1 : divisions et restes isolés.**

  | Division | Reste isolé |
  | --- | --- |
  | $23 = 17 \times 1 + 6$ | $6 = 23 - 17$ |
  | $17 = 6 \times 2 + 5$ | $5 = 17 - 2 \times 6$ |
  | $6 = 5 \times 1 + 1$ | $1 = 6 - 5$ |

  **Étape 2 : remontée.** On part de la dernière ligne et on remplace $5$, puis $6$ :

  $$
  \begin{aligned}
  1 &= 6 - 5 \\
  &= 6 - (17 - 2 \times 6) \\
  &= 3 \times 6 - 17 \\
  &= 3 \times (23 - 17) - 17 \\
  &= 23 \times 3 + 17 \times (-4).
  \end{aligned}
  $$

  **Conclusion.** On peut prendre $u = 3$ et $v = -4$.

  *Vérification :* $23 \times 3 - 17 \times 4 = 69 - 68 = 1$.

  **À retenir.** L’algorithme d’Euclide « remonté » fournit toujours des coefficients de Bézout. Ces coefficients ne sont pas uniques, mais une vérification finale par le calcul est indispensable.
---
