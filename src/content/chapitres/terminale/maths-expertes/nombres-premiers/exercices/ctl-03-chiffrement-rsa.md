---
titre: Un chiffrement RSA miniature
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - nombres-premiers
  - pgcd-bezout-gauss
  - divisibilite-congruences
ordre: 3

enonce: |
  Le chiffrement RSA repose sur deux nombres premiers. On prend ici $p = 7$ et $q = 11$, et on pose $n = pq = 77$.

  Un message est un entier $m$ tel que $0 \leq m < 77$. On le chiffre en calculant le reste $c$ de $m^7$ modulo $77$, et on le déchiffre en calculant le reste de $c^{43}$ modulo $77$.

  **Partie A. La clé.**

  1. Calculer $(p - 1)(q - 1)$, puis vérifier que $7 \times 43 \equiv 1\;[60]$.
  2. Expliquer comment trouver $43$ à partir de $7$ et $60$ grâce au théorème de Bézout.

  **Partie B. Un exemple.**

  3. Montrer que $5^3 \equiv -29\;[77]$, puis que $5^6 \equiv -6\;[77]$. En déduire que le message $m = 5$ est chiffré en $c = 47$.
  4. Pour déchiffrer, on calcule $x$, le reste de $47^{43}$ modulo $77$.
     - **a.** À l’aide du petit théorème de Fermat, montrer que $x \equiv 5\;[7]$.
     - **b.** Montrer de même que $x \equiv 5\;[11]$.
     - **c.** En déduire que $x = 5$.

  **Partie C. Pourquoi ça marche.**

  Soit $m$ un entier quelconque.

  5. Montrer que $m^{301} \equiv m\;[7]$. On distinguera le cas où $7$ divise $m$.
  6. Montrer de même que $m^{301} \equiv m\;[11]$.
  7. En déduire que $\left(m^7\right)^{43} \equiv m\;[77]$ : le déchiffrement redonne toujours le message.

indices:
  - |
    $(p - 1)(q - 1) = 60$ et $7 \times 43 = 301 = 5 \times 60 + 1$. Les restes $x \equiv 5\;[7]$ et $x \equiv 5\;[11]$ signifient que $7$ et $11$ divisent $x - 5$.
  - |
    Modulo $7$ : $47 \equiv 5$ et $5^6 \equiv 1$ ; or $43 = 6 \times 7 + 1$. Modulo $11$ : $47 \equiv 3$, $3^{10} \equiv 1$ et $43 = 10 \times 4 + 3$.
  - |
    Pour la partie C, $301 = 6 \times 50 + 1 = 10 \times 30 + 1$. Si $7 \nmid m$, $m^{301} = \left(m^6\right)^{50} m$.

correction: |
  **Partie A.**

  > **1. Démarche.** Calcul direct.

  **Étape 1 : produit.** $(p - 1)(q - 1) = 6 \times 10 = 60$.

  **Étape 2 : congruence.** $7 \times 43 = 301 = 5 \times 60 + 1$.

  **Conclusion.** $7 \times 43 \equiv 1\;[60]$.

  > **2. Démarche.** $43$ est un inverse de $7$ modulo $60$ : il provient d’une relation de Bézout.

  **Étape 1 : existence.** $\operatorname{PGCD}(7\,;\,60) = 1$. D’après le théorème de Bézout, il existe des entiers $u$ et $v$ tels que $7u + 60v = 1$. Alors $7u \equiv 1\;[60]$ : $u$ est un inverse de $7$ modulo $60$.

  **Étape 2 : algorithme d’Euclide.**

  $$
  \begin{aligned}
  60 &= 7 \times 8 + 4 \\
  7 &= 4 \times 1 + 3 \\
  4 &= 3 \times 1 + 1
  \end{aligned}
  $$

  **Étape 3 : remontée.**

  $$
  \begin{aligned}
  1 &= 4 - 3 \\
  &= 4 - (7 - 4) = 2 \times 4 - 7 \\
  &= 2 \times (60 - 7 \times 8) - 7 \\
  &= 60 \times 2 + 7 \times (-17).
  \end{aligned}
  $$

  **Conclusion.** $7 \times (-17) \equiv 1\;[60]$. On ajoute $60$ pour obtenir un exposant positif : $-17 + 60 = 43$.

  **Partie B.**

  > **3. Démarche.** On calcule les puissances de $5$ modulo $77$ en réduisant à chaque étape.

  **Étape 1 : puissance $3$.** $5^3 = 125$ et $125 - 2 \times 77 = -29$, donc $5^3 \equiv -29\;[77]$.

  **Étape 2 : puissance $6$.** $5^6 = \left(5^3\right)^2 \equiv (-29)^2 = 841\;[77]$. Or $841 = 11 \times 77 - 6$, donc $5^6 \equiv -6\;[77]$.

  **Étape 3 : puissance $7$.** $5^7 = 5^6 \times 5 \equiv -30 \equiv 47\;[77]$.

  **Conclusion.** Comme $0 \leq 47 < 77$, le message $5$ est chiffré en $c = 47$.

  > **4.a. Démarche.** On réduit $47$ modulo $7$, puis on applique Fermat ($7$ premier, ne divise pas $5$).

  **Étape 1 : réduire $47$ modulo $7$.** $47 = 6 \times 7 + 5$. De plus, $x \equiv 47^{43}\;[77]$ et $7$ divise $77$, donc $x \equiv 47^{43} \equiv 5^{43}\;[7]$.

  **Étape 2 : théorème de Fermat.** $7$ est premier et ne divise pas $5$, donc $5^6 \equiv 1\;[7]$. Comme $43 = 6 \times 7 + 1$ :

  $$
  5^{43} = \left(5^6\right)^7 \times 5 \equiv 5\;[7].
  $$

  **Conclusion.** $x \equiv 5\;[7]$.

  > **4.b. Démarche.** Même méthode modulo $11$.

  **Étape 1 : réduire $47$ modulo $11$.** $47 = 4 \times 11 + 3$, donc $x \equiv 3^{43}\;[11]$.

  **Étape 2 : théorème de Fermat.** $11$ est premier et ne divise pas $3$, donc $3^{10} \equiv 1\;[11]$. Comme $43 = 10 \times 4 + 3$ :

  $$
  3^{43} = \left(3^{10}\right)^4 \times 3^3 \equiv 27 \equiv 5\;[11].
  $$

  **Conclusion.** $x \equiv 5\;[11]$.

  > **4.c. Démarche.** $7$ et $11$ divisent $x - 5$ et sont premiers entre eux : corollaire de Gauss.

  **Étape 1 : divisibilité par $77$.** $7$ et $11$ divisent $x - 5$, et ils sont premiers entre eux. D’après le corollaire du théorème de Gauss, $77$ divise $x - 5$.

  **Étape 2 : encadrement.** $x$ est un reste modulo $77$ : $0 \leq x \leq 76$, donc $-5 \leq x - 5 \leq 71$. Le seul multiple de $77$ dans cet intervalle est $0$.

  **Conclusion.** $x = 5$ : on retrouve bien le message de départ.

  **Partie C.**

  > **5. Démarche.** Deux cas selon que $7$ divise $m$ ou non ; dans le second, on utilise $301 = 6 \times 50 + 1$.

  **Cas 1 : $7$ divise $m$.** Alors $m \equiv 0$ et $m^{301} \equiv 0\;[7]$, donc $m^{301} \equiv m\;[7]$.

  **Cas 2 : $7$ ne divise pas $m$.** D’après le petit théorème de Fermat, $m^6 \equiv 1\;[7]$. Comme $301 = 6 \times 50 + 1$ :

  $$
  m^{301} = \left(m^6\right)^{50} \times m \equiv m\;[7].
  $$

  **Conclusion.** Dans tous les cas, $m^{301} \equiv m\;[7]$.

  > **6. Démarche.** Même raisonnement avec $301 = 10 \times 30 + 1$.

  **Cas 1 : $11$ divise $m$.** Alors $m \equiv 0$ et $m^{301} \equiv 0\;[11]$, donc $m^{301} \equiv m\;[11]$.

  **Cas 2 : $11$ ne divise pas $m$.** D’après le petit théorème de Fermat, $m^{10} \equiv 1\;[11]$. Comme $301 = 10 \times 30 + 1$ :

  $$
  m^{301} = \left(m^{10}\right)^{30} \times m \equiv m\;[11].
  $$

  **Conclusion.** Dans tous les cas, $m^{301} \equiv m\;[11]$.

  > **7. Démarche.** On combine les deux congruences avec le corollaire de Gauss.

  **Étape 1 : exposant.** $\left(m^7\right)^{43} = m^{7 \times 43} = m^{301}$.

  **Étape 2 : divisibilité par $77$.** D’après les questions 5 et 6, $7$ et $11$ divisent $m^{301} - m$. Ils sont premiers entre eux, donc $77$ divise $m^{301} - m$ :

  $$
  \left(m^7\right)^{43} \equiv m\;[77].
  $$

  **Étape 3 : déchiffrement.** Si $c$ est le reste de $m^7$ modulo $77$, alors $c^{43} \equiv \left(m^7\right)^{43} \equiv m\;[77]$. Comme $0 \leq m < 77$, le reste de $c^{43}$ est exactement $m$.

  **Conclusion.** Le déchiffrement redonne toujours le message initial.

  **À retenir.** Le RSA combine les trois outils du chapitre : Bézout pour l’exposant de déchiffrement, le petit théorème de Fermat modulo chaque nombre premier, et le corollaire de Gauss pour recoller les congruences modulo $pq$.
---
