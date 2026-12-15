---
titre: Une première équation diophantienne
type: application
notion: Équations diophantiennes
difficulte: Moyen
ordre: 7

enonce: |
  1. L’équation $6x + 9y = 5$ a-t-elle des solutions entières ?
  2. On considère l’équation $(E) : 5x + 3y = 7$, d’inconnues entières $x$ et $y$.
     - **a.** Vérifier que $(2\,;\,-1)$ est une solution de $(E)$.
     - **b.** Montrer que si $(x\,;\,y)$ est solution, alors $5(x - 2) = -3(y + 1)$.
     - **c.** En déduire toutes les solutions de $(E)$.
     - **d.** Déterminer les solutions telles que $x$ et $y$ soient tous les deux strictement positifs.

indices:
  - |
    $ax + by = c$ a des solutions si et seulement si $\operatorname{PGCD}(a\,;\,b)$ divise $c$.
  - |
    D’après l’égalité de la question 2.b, $3$ divise $5(x - 2)$ : applique le théorème de Gauss. N’oublie pas la vérification réciproque.

correction: |
  > **1. Démarche.** On compare $\operatorname{PGCD}(6\,;\,9)$ et le second membre.

  $\operatorname{PGCD}(6\,;\,9) = 3$ divise $6x + 9y$ pour tous entiers $x$, $y$, mais $3$ ne divise pas $5$. L’équation n’a pas de solution entière.

  > **2.a. Démarche.** On remplace.

  $5 \times 2 + 3 \times (-1) = 10 - 3 = 7$ : $(2\,;\,-1)$ est solution.

  > **2.b. Démarche.** On soustrait les deux égalités membre à membre.

  Si $5x + 3y = 7$ et $5 \times 2 + 3 \times (-1) = 7$, alors $5(x - 2) + 3(y + 1) = 0$, soit $5(x - 2) = -3(y + 1)$.

  > **2.c. Démarche.** Le théorème de Gauss donne la forme de $x$, puis on en déduit $y$ et on vérifie.

  $3$ divise $5(x - 2)$ et $\operatorname{PGCD}(3\,;\,5) = 1$, donc $3 \mid x - 2$ : $x = 2 + 3k$ avec $k \in \Z$. Alors $5 \times 3k = -3(y + 1)$, d’où $y + 1 = -5k$ et $y = -1 - 5k$.

  Réciproquement, $5(2 + 3k) + 3(-1 - 5k) = 10 + 15k - 3 - 15k = 7$. Les solutions sont les couples $(2 + 3k\,;\,-1 - 5k)$, $k \in \Z$.

  > **2.d. Démarche.** On traduit les deux conditions sur $k$.

  $x > 0 \iff 2 + 3k > 0 \iff k > -\dfrac{2}{3}$, soit $k \geq 0$. $y > 0 \iff -1 - 5k > 0 \iff k < -\dfrac{1}{5}$, soit $k \leq -1$. Aucun entier $k$ ne vérifie les deux conditions.

  Conclusion : $6x + 9y = 5$ n’a pas de solution ; les solutions de $(E)$ sont les $(2 + 3k\,;\,-1 - 5k)$ avec $k \in \Z$, et aucune n’a ses deux coordonnées strictement positives.

  **À retenir.** Pour $ax + by = c$ avec $\operatorname{PGCD}(a\,;\,b) = 1$ : une solution particulière, une soustraction, le théorème de Gauss, et une vérification. La solution générale est $(x_0 + bk\,;\,y_0 - ak)$.
---
