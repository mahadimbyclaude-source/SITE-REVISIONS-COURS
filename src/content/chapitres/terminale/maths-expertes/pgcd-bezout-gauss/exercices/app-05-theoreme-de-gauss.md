---
titre: Appliquer le théorème de Gauss
type: application
notion: Théorème de Gauss
difficulte: Facile
ordre: 5

enonce: |
  1. Soit $n$ un entier tel que $4$ divise $9n$. Montrer que $4$ divise $n$.
  2. Résoudre dans $\Z^2$ l’équation $7x = 12y$.
  3. Soit $n$ un entier tel que $6$ divise $4n$. Peut-on en déduire que $6$ divise $n$ ? Que peut-on dire ?

indices:
  - |
    Le théorème de Gauss : si $a \mid bc$ et $\operatorname{PGCD}(a\,;\,b) = 1$, alors $a \mid c$. Vérifie toujours l’hypothèse sur le PGCD.
  - |
    Pour la question 2, $7$ divise $12y$ et $\operatorname{PGCD}(7\,;\,12) = 1$. Pour la question 3, divise d’abord par $\operatorname{PGCD}(6\,;\,4) = 2$.

correction: |
  > **1. Démarche.** On vérifie que $4$ et $9$ sont premiers entre eux, puis on applique le théorème de Gauss.

  **Étape 1 : hypothèses.** $4$ divise le produit $9 \times n$, et $\operatorname{PGCD}(4\,;\,9) = 1$.

  **Conclusion.** D’après le théorème de Gauss, $4$ divise $n$.

  > **2. Démarche.** On utilise Gauss pour obtenir la forme de $y$, puis on en déduit $x$, et on vérifie.

  **Étape 1 : forme de $y$.** Si $7x = 12y$, alors $7$ divise $12y$. Comme $\operatorname{PGCD}(7\,;\,12) = 1$, le théorème de Gauss donne $7 \mid y$ : $y = 7k$, avec $k \in \Z$.

  **Étape 2 : valeur de $x$.** On remplace : $7x = 12 \times 7k$, donc $x = 12k$.

  **Étape 3 : réciproque.** Pour tout $k \in \Z$, $7 \times 12k = 84k = 12 \times 7k$ : le couple $(12k\,;\,7k)$ est bien solution.

  **Conclusion.** Les solutions sont les couples $(12k\,;\,7k)$, avec $k \in \Z$.

  > **3. Démarche.** $6$ et $4$ ne sont pas premiers entre eux : Gauss ne s’applique pas directement. On simplifie d’abord par leur PGCD.

  **Étape 1 : contre-exemple.** Pour $n = 3$, $4n = 12$ est divisible par $6$, mais $3$ n’est pas divisible par $6$. On ne peut donc pas en déduire que $6 \mid n$. Le théorème de Gauss ne s’applique pas, car $\operatorname{PGCD}(6\,;\,4) = 2$.

  **Étape 2 : ce que l’on peut dire.** $6 \mid 4n$ signifie que $4n = 6k$. On divise par $2$ : $2n = 3k$. Alors $3 \mid 2n$, et $\operatorname{PGCD}(3\,;\,2) = 1$. D’après le théorème de Gauss, $3 \mid n$.

  **Étape 3 : réciproque.** Si $n = 3m$, alors $4n = 12m = 6 \times 2m$, donc $6 \mid 4n$.

  **Conclusion.** Non, on ne peut pas en déduire que $6 \mid n$. En revanche, $6 \mid 4n$ équivaut à $3 \mid n$.

  **À retenir.** Le théorème de Gauss permet d’« enlever » un facteur premier avec le diviseur. Si le facteur n’est pas premier avec le diviseur, on simplifie d’abord par leur PGCD.
---
