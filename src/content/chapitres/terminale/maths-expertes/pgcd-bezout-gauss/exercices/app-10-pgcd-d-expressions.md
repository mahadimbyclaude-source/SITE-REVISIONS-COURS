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

  **Étape 1 : éliminer $n$.**

  $$
  \begin{aligned}
  2a - b &= 2(n + 3) - (2n + 1) \\
  &= 2n + 6 - 2n - 1 \\
  &= 5.
  \end{aligned}
  $$

  **Étape 2 : divisibilité.** $d$ divise $a$ et $b$, donc il divise la combinaison linéaire $2a - b = 5$.

  **Conclusion.** $d$ divise $5$ : $d = 1$ ou $d = 5$.

  > **2. Démarche.** $d = 5$ équivaut à « $5$ divise $a$ et $b$ ». On traduit avec des congruences.

  **Sens direct.** Si $d = 5$, alors $5$ divise $a = n + 3$, donc $n + 3 \equiv 0\;[5]$ et $n \equiv -3 \equiv 2\;[5]$.

  **Réciproque.** Si $n \equiv 2\;[5]$, alors :

  $$
  \begin{aligned}
  a &= n + 3 \equiv 5 \equiv 0\;[5] \\
  b &= 2n + 1 \equiv 5 \equiv 0\;[5]
  \end{aligned}
  $$

  $5$ est donc un diviseur commun à $a$ et $b$, ce qui donne $d \geq 5$. Comme $d = 1$ ou $d = 5$, on obtient $d = 5$.

  **Conclusion.** $d = 5$ si et seulement si $n \equiv 2\;[5]$.

  > **3. Démarche.** On regarde le reste de $n$ modulo $5$, puis on contrôle sur les valeurs.

  **Pour $n = 7$.** $7 \equiv 2\;[5]$, donc $d = 5$.

  *Vérification :* $a = 10$ et $b = 15$, dont le PGCD est $5$.

  **Pour $n = 8$.** $8 \equiv 3\;[5]$, donc $d \neq 5$ et $d = 1$.

  *Vérification :* $a = 11$ et $b = 17$ sont premiers entre eux.

  > **4. Démarche.** Une fraction est irréductible si et seulement si le numérateur et le dénominateur sont premiers entre eux.

  La fraction est irréductible si et seulement si son numérateur et son dénominateur sont premiers entre eux, c’est-à-dire $d = 1$. D’après les questions 1 et 2, c’est le cas si et seulement si $n \not\equiv 2\;[5]$.

  **Conclusion.** La fraction $\dfrac{n + 3}{2n + 1}$ est irréductible si et seulement si $n$ n’est pas congru à $2$ modulo $5$.

  **À retenir.** Pour le PGCD de deux expressions en $n$, on élimine $n$ par une combinaison linéaire : le PGCD divise la constante obtenue. Il reste à déterminer, avec des congruences, quand chaque diviseur de cette constante est atteint.
---
