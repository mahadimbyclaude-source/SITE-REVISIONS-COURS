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

  **Étape 1 : divisibilité du premier membre.** $6x + 9y = 3(2x + 3y)$ : pour tous entiers $x$ et $y$, ce nombre est un multiple de $3$.

  **Étape 2 : comparaison.** $5$ n’est pas un multiple de $3$.

  **Conclusion.** L’équation $6x + 9y = 5$ n’a pas de solution entière.

  > **2.a. Démarche.** On remplace.

  $5 \times 2 + 3 \times (-1) = 10 - 3 = 7$.

  **Conclusion.** $(2\,;\,-1)$ est une solution de $(E)$.

  > **2.b. Démarche.** On soustrait les deux égalités membre à membre.

  On écrit les deux égalités, puis on les soustrait membre à membre :

  $$
  \begin{cases} 5x + 3y = 7 \\ 5 \times 2 + 3 \times (-1) = 7 \end{cases}
  $$

  $$
  5(x - 2) + 3(y + 1) = 0.
  $$

  **Conclusion.** $5(x - 2) = -3(y + 1)$.

  > **2.c. Démarche.** Le théorème de Gauss donne la forme de $x$, puis on en déduit $y$ et on vérifie.

  **Étape 1 : forme de $x$.** D’après la question 2.b, $3$ divise $5(x - 2)$. Comme $\operatorname{PGCD}(3\,;\,5) = 1$, le théorème de Gauss donne $3 \mid x - 2$ : $x = 2 + 3k$, avec $k \in \Z$.

  **Étape 2 : valeur de $y$.** On remplace $x - 2$ par $3k$ :

  $$
  \begin{aligned}
  5 \times 3k &= -3(y + 1) \\
  y + 1 &= -5k \\
  y &= -1 - 5k
  \end{aligned}
  $$

  **Étape 3 : réciproque.** $5(2 + 3k) + 3(-1 - 5k) = 10 + 15k - 3 - 15k = 7$.

  **Conclusion.** Les solutions de $(E)$ sont les couples $(2 + 3k\,;\,-1 - 5k)$, avec $k \in \Z$.

  > **2.d. Démarche.** On traduit les deux conditions sur $k$.

  **Étape 1 : condition sur $x$.** $2 + 3k > 0 \iff k > -\dfrac{2}{3}$. Comme $k$ est entier, $k \geq 0$.

  **Étape 2 : condition sur $y$.** $-1 - 5k > 0 \iff k < -\dfrac{1}{5}$. Comme $k$ est entier, $k \leq -1$.

  **Conclusion.** Aucun entier $k$ ne vérifie les deux conditions : $(E)$ n’a pas de solution avec $x$ et $y$ strictement positifs.

  **À retenir.** Pour $ax + by = c$ avec $\operatorname{PGCD}(a\,;\,b) = 1$ : une solution particulière, une soustraction, le théorème de Gauss, et une vérification. La solution générale est $(x_0 + bk\,;\,y_0 - ak)$.
---
