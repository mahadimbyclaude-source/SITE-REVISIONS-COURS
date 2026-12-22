---
titre: La descente infinie
type: llg
difficulte: Très difficile
duree_estimee: 45
chapitres_mobilises:
  - divisibilite-congruences
ordre: 1
enonce: |
  Pour montrer qu’une équation n’a pas de solution en entiers, Fermat utilisait la **descente infinie** : à partir d’une solution, on en fabrique une autre plus petite, puis une autre encore, et ainsi de suite, ce qui est impossible avec des entiers naturels.

  1. Déterminer les restes possibles d’un carré d’entier dans la division euclidienne par $3$, puis par $4$.
  2. Montrer que la seule solution en entiers relatifs de l’équation $x^2 + y^2 = 3z^2$ est $(0\,;\,0\,;\,0)$.
  3. En déduire que, dans un repère orthonormé, le cercle d’équation $x^2 + y^2 = 3$ ne passe par aucun point dont les deux coordonnées sont rationnelles. Est-ce aussi le cas du cercle d’équation $x^2 + y^2 = 2$ ?
  4. Montrer que la seule solution en entiers relatifs de l’équation $x^2 + y^2 + z^2 = 2xyz$ est $(0\,;\,0\,;\,0)$.
indices:
  - |
    Piste générale : pour 2, travaille modulo $3$ pour montrer que $x$ et $y$ sont des multiples de $3$, puis $z$ aussi. Que peut-on dire de $\dfrac{x}{3}$, $\dfrac{y}{3}$ et $\dfrac{z}{3}$ ?
  - |
    Plus précis : pour 4, travaille modulo $4$ pour montrer que $x$, $y$ et $z$ sont tous les trois pairs. En les divisant par $2$, l’équation change un peu : étudie plutôt la famille d’équations $x^2 + y^2 + z^2 = 2^k xyz$, avec $k \geq 1$.
correction: |
  > **1. Démarche.** On dresse le tableau des carrés selon le reste de l’entier.

  Modulo $3$ : si $n \equiv 0$, $n^2 \equiv 0\;[3]$ ; si $n \equiv 1$, $n^2 \equiv 1\;[3]$ ; si $n \equiv 2$, $n^2 \equiv 4 \equiv 1\;[3]$. Les restes possibles sont $0$ et $1$, et le reste est $0$ seulement si $n$ est un multiple de $3$.

  Modulo $4$ : si $n$ est pair, $n = 2k$ et $n^2 = 4k^2 \equiv 0\;[4]$ ; si $n$ est impair, $n = 2k + 1$ et $n^2 = 4(k^2 + k) + 1 \equiv 1\;[4]$. Les restes possibles sont $0$ et $1$, selon la parité de $n$.

  > **2. Démarche.** On montre que, si $(x\,;\,y\,;\,z)$ est solution, les trois entiers sont des multiples de $3$ et que leurs quotients par $3$ forment encore une solution. On peut recommencer sans fin, ce qui n’est possible que pour $0$.

  Soit $(x\,;\,y\,;\,z)$ une solution. Alors $x^2 + y^2 \equiv 0\;[3]$. Chaque carré est congru à $0$ ou à $1$, donc la somme est congrue à $0$, $1$ ou $2$ ; elle n’est congrue à $0$ que si $x^2 \equiv 0$ et $y^2 \equiv 0$. D’après la question 1, $x$ et $y$ sont des multiples de $3$.

  On écrit $x = 3x_1$ et $y = 3y_1$. L’équation devient $9x_1^2 + 9y_1^2 = 3z^2$, soit $z^2 = 3(x_1^2 + y_1^2)$. Donc $z^2 \equiv 0\;[3]$ et $z$ est un multiple de $3$ : $z = 3z_1$. En remplaçant, $9z_1^2 = 3(x_1^2 + y_1^2)$, c’est-à-dire

  $$
  x_1^2 + y_1^2 = 3z_1^2.
  $$

  Ainsi $\left(\dfrac{x}{3}\,;\,\dfrac{y}{3}\,;\,\dfrac{z}{3}\right)$ est encore une solution en entiers. En répétant le raisonnement $n$ fois, on obtient que $x$, $y$ et $z$ sont divisibles par $3^n$, pour tout entier naturel $n$.

  Or un entier non nul $x$ divisible par $3^n$ vérifie $|x| \geq 3^n$, ce qui est faux dès que $n$ est assez grand. Donc $x = 0$, et de même $y = z = 0$. Réciproquement, $(0\,;\,0\,;\,0)$ est bien solution.

  > **3. Démarche.** On réduit les deux coordonnées au même dénominateur : un point rationnel du cercle donnerait une solution non nulle de l’équation de la question 2.

  Supposons que le cercle passe par un point de coordonnées rationnelles. On les écrit avec un dénominateur commun : $\left(\dfrac{p}{r}\,;\,\dfrac{q}{r}\right)$, avec $p$, $q$ et $r$ entiers et $r \geq 1$. Alors $\dfrac{p^2}{r^2} + \dfrac{q^2}{r^2} = 3$, donc $p^2 + q^2 = 3r^2$. D’après la question 2, $r = 0$ : c’est une contradiction. Le cercle ne passe par aucun point à coordonnées rationnelles.

  Ce n’est pas le cas du cercle d’équation $x^2 + y^2 = 2$ : il passe par le point $(1\,;\,1)$.

  > **4. Démarche.** On cherche à diviser $x$, $y$ et $z$ par $2$. Comme le membre de droite est de degré $3$, l’équation ne se reproduit pas à l’identique : on étudie donc toute une famille d’équations à la fois.

  Pour tout entier $k \geq 1$, on note $(E_k)$ l’équation $x^2 + y^2 + z^2 = 2^k xyz$. L’équation de l’énoncé est $(E_1)$.

  **Une solution de $(E_k)$ est formée de nombres pairs.** Soit $(x\,;\,y\,;\,z)$ une solution de $(E_k)$. Comme $k \geq 1$, le membre de droite est pair. Or, d’après la question 1, $x^2 + y^2 + z^2$ est congru modulo $4$ au nombre d’entiers impairs parmi $x$, $y$ et $z$. Ce nombre est donc $0$ ou $2$.

  Supposons qu’il vaille $2$. Alors $x^2 + y^2 + z^2 \equiv 2\;[4]$. Mais le troisième entier est pair, donc $xyz$ est pair et $2^k xyz \equiv 0\;[4]$ : c’est une contradiction. Donc $x$, $y$ et $z$ sont tous les trois pairs.

  **La descente.** On écrit $x = 2x_1$, $y = 2y_1$ et $z = 2z_1$. Alors $4(x_1^2 + y_1^2 + z_1^2) = 2^k \times 8x_1y_1z_1$, donc

  $$
  x_1^2 + y_1^2 + z_1^2 = 2^{k+1}x_1y_1z_1.
  $$

  Ainsi $(x_1\,;\,y_1\,;\,z_1)$ est une solution de $(E_{k+1})$, et le même raisonnement s’applique à elle : ces trois nombres sont pairs à leur tour, et ainsi de suite.

  En partant d’une solution $(x\,;\,y\,;\,z)$ de $(E_1)$ et en répétant $n$ fois, on obtient que $x$, $y$ et $z$ sont divisibles par $2^n$ pour tout entier naturel $n$. Comme à la question 2, cela impose $x = y = z = 0$, et ce triplet est bien solution.

  **À retenir.** La descente infinie suit toujours le même plan : montrer, avec des congruences bien choisies, que les inconnues ont un diviseur commun, diviser, puis retrouver une équation de la même forme. Un entier divisible par $3^n$ pour tout $n$ est forcément nul.
---
