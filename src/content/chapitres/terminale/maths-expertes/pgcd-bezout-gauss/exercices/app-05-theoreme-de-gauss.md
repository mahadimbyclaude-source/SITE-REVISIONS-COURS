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

  $\operatorname{PGCD}(4\,;\,9) = 1$ et $4 \mid 9n$. D’après le théorème de Gauss, $4 \mid n$.

  > **2. Démarche.** On utilise Gauss pour obtenir la forme de $y$, puis on en déduit $x$, et on vérifie.

  Si $7x = 12y$, alors $7 \mid 12y$ et $\operatorname{PGCD}(7\,;\,12) = 1$, donc $7 \mid y$ : $y = 7k$ avec $k \in \Z$. Alors $7x = 84k$, soit $x = 12k$.

  Réciproquement, $7 \times 12k = 84k = 12 \times 7k$. Les solutions sont les couples $(12k\,;\,7k)$, $k \in \Z$.

  > **3. Démarche.** $6$ et $4$ ne sont pas premiers entre eux : Gauss ne s’applique pas directement. On simplifie d’abord par leur PGCD.

  On ne peut pas conclure que $6 \mid n$ : par exemple, $n = 3$ donne $4n = 12$, divisible par $6$, alors que $6 \nmid 3$.

  En revanche, $6 \mid 4n$ s’écrit $4n = 6k$, soit $2n = 3k$. Alors $3 \mid 2n$ et $\operatorname{PGCD}(3\,;\,2) = 1$, donc $3 \mid n$. Réciproquement, si $n = 3m$, alors $4n = 12m$ est divisible par $6$. Donc $6 \mid 4n \iff 3 \mid n$.

  Conclusion : $4 \mid n$ ; les solutions de $7x = 12y$ sont les $(12k\,;\,7k)$ ; et $6 \mid 4n$ équivaut à $3 \mid n$, pas à $6 \mid n$.

  **À retenir.** Le théorème de Gauss permet d’« enlever » un facteur premier avec le diviseur. Si le facteur n’est pas premier avec le diviseur, on simplifie d’abord par leur PGCD.
---
