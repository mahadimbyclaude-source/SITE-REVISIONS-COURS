---
titre: PGCD de deux expressions en n
type: application
notion: PGCD
difficulte: Moyen
ordre: 10

enonce: |
  Soit $n$ un entier naturel. On pose $a = n + 3$, $b = 2n + 1$ et $d = \operatorname{PGCD}(a\,;\,b)$.

  1. Montrer que $d$ divise $5$. Quelles sont les valeurs possibles de $d$ ?
  2. Montrer que $d = 5$ si et seulement si $n \equiv 2\;[5]$.
  3. Calculer $d$ pour $n = 7$ et pour $n = 8$.
  4. Pour quelles valeurs de $n$ la fraction $\dfrac{n + 3}{2n + 1}$ est-elle irréductible ?

indices:
  - |
    $d$ divise toute combinaison linéaire de $a$ et $b$ : élimine $n$ avec $2a - b$.
  - |
    $d = 5$ si et seulement si $5$ divise $a$ et $b$. Montre que $5 \mid n + 3 \iff n \equiv 2\;[5]$, puis vérifie qu’alors $5 \mid 2n + 1$.

correction: |
  > **1. Démarche.** On élimine $n$ par une combinaison linéaire.

  $2a - b = 2n + 6 - 2n - 1 = 5$. Comme $d$ divise $a$ et $b$, il divise $5$. Les diviseurs positifs de $5$ sont $1$ et $5$ : $d = 1$ ou $d = 5$.

  > **2. Démarche.** $d = 5$ équivaut à « $5$ divise $a$ et $b$ ». On traduit avec des congruences.

  Si $d = 5$, alors $5 \mid n + 3$, soit $n \equiv -3 \equiv 2\;[5]$.

  Réciproquement, si $n \equiv 2\;[5]$ : $a = n + 3 \equiv 5 \equiv 0\;[5]$ et $b = 2n + 1 \equiv 5 \equiv 0\;[5]$. Donc $5$ divise $a$ et $b$, et $5 \leq d$. Comme $d \in \{1, 5\}$, $d = 5$.

  > **3. Démarche.** On regarde le reste de $n$ modulo $5$, puis on contrôle sur les valeurs.

  $n = 7 \equiv 2\;[5]$ : $d = 5$. En effet, $a = 10$ et $b = 15$, de PGCD $5$.

  $n = 8 \equiv 3\;[5]$ : $d = 1$. En effet, $a = 11$ et $b = 17$ sont premiers entre eux.

  > **4. Démarche.** Une fraction est irréductible si et seulement si le numérateur et le dénominateur sont premiers entre eux.

  $\dfrac{n + 3}{2n + 1}$ est irréductible $\iff d = 1 \iff n \not\equiv 2\;[5]$.

  Conclusion : $\operatorname{PGCD}(n + 3\,;\,2n + 1)$ vaut $5$ si $n \equiv 2\;[5]$ et $1$ sinon ; la fraction $\dfrac{n + 3}{2n + 1}$ est irréductible exactement quand $n$ n’est pas congru à $2$ modulo $5$.

  **À retenir.** Pour le PGCD de deux expressions en $n$, on élimine $n$ par une combinaison linéaire : le PGCD divise la constante obtenue. Il reste à déterminer, avec des congruences, quand chaque diviseur de cette constante est atteint.
---
