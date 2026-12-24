---
titre: Fermat s’est trompé
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - divisibilite-congruences
  - Suites et récurrence (spé maths)
ordre: 2
enonce: |
  Pour tout entier naturel $n$, on appelle **nombre de Fermat** l’entier $F_n = 2^{2^n} + 1$. Ainsi $F_0 = 3$, $F_1 = 5$, $F_2 = 17$, $F_3 = 257$ et $F_4 = 65\,537$, qui sont tous premiers. En 1640, Fermat affirme que tous les $F_n$ sont premiers. Un siècle plus tard, Euler montre que $F_5 = 4\,294\,967\,297$ est divisible par $641$.

  **Partie A. La découverte d’Euler, sans poser la division**

  1. Vérifier que $641 = 5 \times 2^7 + 1$ et que $641 = 5^4 + 2^4$.
  2. Déduire de la première écriture que $5 \times 2^7 \equiv -1\;[641]$, puis que $5^4 \times 2^{28} \equiv 1\;[641]$.
  3. Déduire de la seconde écriture que $2^4 \equiv -5^4\;[641]$.
  4. En écrivant $2^{32} = 2^4 \times 2^{28}$, montrer que $2^{32} \equiv -1\;[641]$. Conclure.

  **Partie B. Les nombres de Fermat sont premiers entre eux deux à deux**

  5. Montrer que, pour tout entier naturel $n$, $F_{n+1} - 2 = \left(F_n - 2\right)F_n$.
  6. En déduire par récurrence que, pour tout entier $n \geq 1$,
     $$
     F_0 \times F_1 \times \cdots \times F_{n-1} = F_n - 2.
     $$
  7. Soit $m < n$ deux entiers naturels, et $d$ un entier naturel qui divise $F_m$ et $F_n$. Montrer que $d$ divise $2$, puis que $d = 1$.
  8. On admet que tout entier supérieur ou égal à $2$ a au moins un diviseur premier. En choisissant un diviseur premier $p_n$ de chaque $F_n$, montrer qu’il existe une infinité de nombres premiers.
indices:
  - |
    Piste générale : si $a \equiv b\;[n]$, alors $a^k \equiv b^k\;[n]$ et $ac \equiv bc\;[n]$. Pour la partie B, $F_{n+1} - 1 = 2^{2^{n+1}} = \left(2^{2^n}\right)^2 = \left(F_n - 1\right)^2$.
  - |
    Plus précis : élève $5 \times 2^7 \equiv -1$ à la puissance $4$. Puis $2^{32} = 2^4 \times 2^{28} \equiv -5^4 \times 2^{28} \equiv -1\;[641]$. Pour la question 7, $F_m$ est l’un des facteurs du produit $F_0 \times \cdots \times F_{n-1}$, donc $d$ divise $F_n - 2$ ; et les $F_n$ sont impairs.
correction: |
  > **1. Démarche.** Calcul direct.

  $5 \times 2^7 + 1 = 5 \times 128 + 1 = 641$ et $5^4 + 2^4 = 625 + 16 = 641$.

  > **2. Démarche.** On lit la première écriture modulo $641$, puis on l’élève à la puissance $4$.

  $5 \times 2^7 = 641 - 1 \equiv -1\;[641]$. En élevant à la puissance $4$ : $5^4 \times 2^{28} = \left(5 \times 2^7\right)^4 \equiv (-1)^4 = 1\;[641]$.

  > **3. Démarche.** Lecture de la seconde écriture modulo $641$.

  $2^4 = 641 - 5^4 \equiv -5^4\;[641]$.

  > **4. Démarche.** On remplace $2^4$ grâce à la question 3, puis on reconnaît le produit de la question 2.

  $$
  2^{32} = 2^4 \times 2^{28} \equiv -5^4 \times 2^{28} \equiv -1\;[641].
  $$

  Donc $F_5 = 2^{32} + 1 \equiv 0\;[641]$ : $641$ divise $F_5$, qui n’est donc pas premier (on a $F_5 = 641 \times 6\,700\,417$). Fermat s’est trompé.

  > **5. Démarche.** On écrit $F_{n+1} - 1$ comme un carré, puis on factorise une différence de deux carrés.

  **Étape 1 : $F_{n+1} - 1$ est un carré.** On utilise $2^{n+1} = 2 \times 2^n$ :

  $$
  \begin{aligned}
  F_{n+1} - 1 &= 2^{2^{n+1}} \\
  &= 2^{2 \times 2^n} \\
  &= \left(2^{2^n}\right)^2 \\
  &= \left(F_n - 1\right)^2.
  \end{aligned}
  $$

  **Étape 2 : factorisation.** On soustrait $1$, et on reconnaît une différence de deux carrés :

  $$
  \begin{aligned}
  F_{n+1} - 2 &= \left(F_n - 1\right)^2 - 1 \\
  &= \left(F_n - 1 - 1\right)\left(F_n - 1 + 1\right) \\
  &= \left(F_n - 2\right)F_n.
  \end{aligned}
  $$

  **Conclusion.** Pour tout $n$, $F_{n+1} - 2 = F_n\left(F_n - 2\right)$.

  > **6. Démarche.** Récurrence sur $n \geq 1$, l’hérédité étant donnée par la question 5.

  - **Initialisation.** Pour $n = 1$ : $F_0 = 3$ et $F_1 - 2 = 3$.
  - **Hérédité.** Si $F_0 \times \cdots \times F_{n-1} = F_n - 2$, alors $F_0 \times \cdots \times F_{n-1} \times F_n = \left(F_n - 2\right)F_n = F_{n+1} - 2$ d’après la question 5.

  La propriété est vraie pour tout $n \geq 1$.

  > **7. Démarche.** $d$ divise $F_m$, qui est un facteur du produit $F_0 \times \cdots \times F_{n-1}$, donc divise $F_n - 2$ ; comme $d$ divise aussi $F_n$, il divise la différence.

  Comme $m \leq n - 1$, $F_m$ est l’un des facteurs de $F_0 \times \cdots \times F_{n-1} = F_n - 2$, donc $d$, qui divise $F_m$, divise $F_n - 2$. Il divise aussi $F_n$, donc il divise $F_n - \left(F_n - 2\right) = 2$ : $d = 1$ ou $d = 2$.

  Or $F_n = 2^{2^n} + 1$ est impair (car $2^n \geq 1$), donc $2$ ne divise pas $F_n$. Ainsi $d = 1$ : deux nombres de Fermat distincts n’ont pas d’autre diviseur positif commun que $1$.

  > **8. Démarche.** On montre que les $p_n$ sont deux à deux distincts : un même nombre premier ne peut pas diviser deux nombres de Fermat différents.

  Pour tout $n$, $F_n \geq 3$ a un diviseur premier $p_n$. Si $m < n$ et $p_m = p_n$, ce nombre premier diviserait $F_m$ et $F_n$, donc vaudrait $1$ d’après la question 7, ce qui est absurde. Les nombres premiers $p_0, p_1, p_2, \ldots$ sont donc deux à deux distincts : il y en a une infinité.

  **À retenir.** Pour montrer qu’un nombre $p$ divise $N$ sans faire la division, on montre que $N \equiv 0\;[p]$ en partant d’écritures astucieuses de $p$. Pour montrer que deux entiers n’ont que $1$ comme diviseur commun, on montre que tout diviseur commun divise une combinaison très simple, ici $2$.
---
