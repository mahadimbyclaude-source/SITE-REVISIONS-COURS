---
titre: Le théorème de la corde universelle
type: masochiste
difficulte: Très difficile
duree_estimee: 55
chapitres_mobilises:
  - continuite
  - Trigonométrie (Première)
ordre: 1
enonce: |
  **Partie A. Un point fixe**

  1. Soit $f$ une fonction continue sur $\interff{0}{1}$ telle que $0 \leq f(x) \leq 1$ pour tout $x \in \interff{0}{1}$. Montrer qu’il existe un réel $c \in \interff{0}{1}$ tel que $f(c) = c$. Interpréter graphiquement.

  **Partie B. Des cordes horizontales**

  Dans cette partie, $f$ est une fonction continue sur $\interff{0}{1}$ telle que $f(0) = f(1)$. Pour $h \in \interof{0}{1}$, on dit que la courbe de $f$ admet une **corde horizontale de longueur $h$** s’il existe un réel $c \in \interff{0}{1 - h}$ tel que $f(c + h) = f(c)$.

  2. Montrer que la courbe de $f$ admet une corde horizontale de longueur $\dfrac{1}{2}$.
  3. Soit $n \geq 2$ un entier. Pour $x \in \interff{0}{1 - \frac{1}{n}}$, on pose $g(x) = f\left(x + \dfrac{1}{n}\right) - f(x)$.
     1. Montrer que $g(0) + g\left(\dfrac{1}{n}\right) + g\left(\dfrac{2}{n}\right) + \cdots + g\left(\dfrac{n - 1}{n}\right) = 0$.
     2. En déduire que, parmi ces $n$ nombres, l’un est positif ou nul et un autre est négatif ou nul, puis que la courbe de $f$ admet une corde horizontale de longueur $\dfrac{1}{n}$.
  4. **Application.** Une coureuse parcourt $10$ km en $50$ minutes, à vitesse variable. On note $d(t)$ la distance parcourue, en km, au bout de $t$ minutes, et on admet que $d$ est continue sur $\interff{0}{50}$.
     1. Pour $s \in \interff{0}{1}$, on pose $f(s) = d(50s) - 10s$. Montrer que $f$ est continue sur $\interff{0}{1}$ et que $f(0) = f(1)$.
     2. En déduire qu’il existe une période de $10$ minutes pendant laquelle elle parcourt exactement $2$ km, et une période de $25$ minutes pendant laquelle elle parcourt exactement $5$ km.

  **Partie C. Le résultat est faux pour d’autres longueurs**

  5. Soit $f$ la fonction définie sur $\interff{0}{1}$ par $f(x) = \sin^2\left(\dfrac{5\pi x}{2}\right) - x$.
     1. Montrer que $f$ est continue sur $\interff{0}{1}$ et que $f(0) = f(1)$.
     2. Montrer que, pour tout $x \in \interff{0}{\frac{3}{5}}$, $f\left(x + \dfrac{2}{5}\right) - f(x) = -\dfrac{2}{5}$. Conclure.
  6. **Une coureuse paradoxale.** Pour $t \in \interff{0}{50}$, on pose $d(t) = \dfrac{9t}{50} + \sin^2\left(\dfrac{\pi t}{20}\right)$, et on admet que $d$ est croissante : la coureuse avance toujours.
     1. Vérifier que $d(0) = 0$ et $d(50) = 10$.
     2. Montrer que, sur **n’importe quelle** période de $20$ minutes, elle parcourt exactement $3{,}6$ km. Pourquoi n’est-ce pas contradictoire avec sa vitesse moyenne de $4$ km toutes les $20$ minutes ?
indices:
  - |
    Piste générale : à chaque question, introduis une fonction auxiliaire continue qui s’annule exactement quand on obtient ce qu’on cherche ($f(x) - x$, puis $f(x + h) - f(x)$), et applique le théorème des valeurs intermédiaires entre deux points où elle prend des valeurs de signes contraires.
  - |
    Plus précis : pour 3.a, $g\left(\dfrac{k}{n}\right) = f\left(\dfrac{k + 1}{n}\right) - f\left(\dfrac{k}{n}\right)$, et les termes de la somme se simplifient deux à deux. Pour 5.b et 6.b, utilise $\sin(\theta + \pi) = -\sin\theta$.
correction: |
  > **1. Démarche.** On cherche un zéro de la fonction continue $x \mapsto f(x) - x$, en regardant son signe aux bornes.

  Soit $\psi(x) = f(x) - x$ sur $\interff{0}{1}$. $\psi$ est continue (différence de fonctions continues), $\psi(0) = f(0) \geq 0$ et $\psi(1) = f(1) - 1 \leq 0$. Le réel $0$ est compris entre $\psi(1)$ et $\psi(0)$ : d’après le théorème des valeurs intermédiaires, il existe $c \in \interff{0}{1}$ tel que $\psi(c) = 0$, c’est-à-dire $f(c) = c$.

  Graphiquement, la courbe de $f$, qui va du bord gauche au bord droit du carré $\interff{0}{1} \times \interff{0}{1}$ sans lever le crayon, coupe forcément la diagonale d’équation $y = x$.

  > **2. Démarche.** On applique le théorème des valeurs intermédiaires à $g(x) = f\left(x + \dfrac{1}{2}\right) - f(x)$, dont les valeurs en $0$ et en $\dfrac{1}{2}$ sont opposées.

  Pour $x \in \interff{0}{\frac{1}{2}}$, on pose $g(x) = f\left(x + \dfrac{1}{2}\right) - f(x)$. Comme $x + \dfrac{1}{2} \in \interff{\frac{1}{2}}{1}$, $g$ est bien définie, et elle est continue (composée et différence de fonctions continues). De plus :

  $$
  g(0) + g\left(\frac{1}{2}\right) = f\left(\frac{1}{2}\right) - f(0) + f(1) - f\left(\frac{1}{2}\right) = f(1) - f(0) = 0.
  $$

  Donc $g(0)$ et $g\left(\dfrac{1}{2}\right)$ sont opposés : $0$ est compris entre eux. D’après le théorème des valeurs intermédiaires, il existe $c \in \interff{0}{\frac{1}{2}}$ tel que $g(c) = 0$, c’est-à-dire $f\left(c + \dfrac{1}{2}\right) = f(c)$.

  > **3.a. Démarche.** Somme télescopique : chaque valeur de $f$ apparaît une fois avec le signe $+$ et une fois avec le signe $-$, sauf $f(1)$ et $f(0)$.

  $$
  \begin{aligned}
  g(0) + g\left(\frac{1}{n}\right) + \cdots + g\left(\frac{n - 1}{n}\right) &= \left[f\left(\frac{1}{n}\right) - f(0)\right] + \left[f\left(\frac{2}{n}\right) - f\left(\frac{1}{n}\right)\right] + \cdots + \left[f(1) - f\left(\frac{n - 1}{n}\right)\right] \\
  &= f(1) - f(0) = 0.
  \end{aligned}
  $$

  > **3.b. Démarche.** Une somme nulle ne peut pas avoir tous ses termes strictement positifs, ni tous strictement négatifs. On applique ensuite le théorème des valeurs intermédiaires entre deux de ces points.

  Si les $n$ nombres $g\left(\dfrac{k}{n}\right)$ étaient tous strictement positifs, leur somme serait strictement positive : c’est impossible. Il existe donc un entier $j$ tel que $g\left(\dfrac{j}{n}\right) \leq 0$. De même, il existe un entier $i$ tel que $g\left(\dfrac{i}{n}\right) \geq 0$.

  - Si $i = j$, alors $g\left(\dfrac{i}{n}\right) = 0$ et $c = \dfrac{i}{n}$ convient.
  - Sinon, la fonction $g$ est continue sur $\interff{0}{1 - \frac{1}{n}}$, et $0$ est compris entre $g\left(\dfrac{i}{n}\right)$ et $g\left(\dfrac{j}{n}\right)$. D’après le théorème des valeurs intermédiaires, appliqué sur l’intervalle d’extrémités $\dfrac{i}{n}$ et $\dfrac{j}{n}$, il existe $c$ dans cet intervalle tel que $g(c) = 0$.

  Dans les deux cas, $c \in \interff{0}{1 - \frac{1}{n}}$ et $f\left(c + \dfrac{1}{n}\right) = f(c)$ : la courbe admet une corde horizontale de longueur $\dfrac{1}{n}$.

  > **4.a. Démarche.** On vérifie les hypothèses de la partie B pour cette nouvelle fonction.

  $s \mapsto 50s$ est continue et envoie $\interff{0}{1}$ dans $\interff{0}{50}$, et $d$ est continue sur $\interff{0}{50}$ : par composition, $s \mapsto d(50s)$ est continue, et $f$ aussi par différence. $f(0) = d(0) - 0 = 0$ et $f(1) = d(50) - 10 = 10 - 10 = 0$.

  > **4.b. Démarche.** On traduit une corde horizontale de longueur $\dfrac{1}{5}$, puis de longueur $\dfrac{1}{2}$, en termes de distance parcourue.

  D’après la question 3 avec $n = 5$, il existe $c \in \interff{0}{\frac{4}{5}}$ tel que $f\left(c + \dfrac{1}{5}\right) = f(c)$, c’est-à-dire $d(50c + 10) - 10c - 2 = d(50c) - 10c$. En posant $t = 50c \in \interff{0}{40}$ : $d(t + 10) - d(t) = 2$. Entre les minutes $t$ et $t + 10$, elle parcourt exactement $2$ km.

  De même, avec la question 2 : il existe $t \in \interff{0}{25}$ tel que $d(t + 25) - d(t) = 5$.

  > **5.a. Démarche.** On utilise la continuité des fonctions usuelles, puis $\sin\left(\dfrac{5\pi}{2}\right) = \sin\left(2\pi + \dfrac{\pi}{2}\right) = 1$.

  $x \mapsto \dfrac{5\pi x}{2}$ est affine, donc continue, et la fonction sinus est continue sur $\R$ : par composition puis produit, $x \mapsto \sin^2\left(\dfrac{5\pi x}{2}\right)$ est continue, et $f$ aussi. $f(0) = \sin^2(0) - 0 = 0$ et $f(1) = \sin^2\left(\dfrac{5\pi}{2}\right) - 1 = 1 - 1 = 0$.

  > **5.b. Démarche.** Décaler $x$ de $\dfrac{2}{5}$ ajoute $\pi$ à l’angle, ce qui change le sinus en son opposé et ne change pas son carré.

  $\dfrac{5\pi}{2}\left(x + \dfrac{2}{5}\right) = \dfrac{5\pi x}{2} + \pi$, et $\sin(\theta + \pi) = -\sin\theta$, donc $\sin^2\left(\dfrac{5\pi x}{2} + \pi\right) = \sin^2\left(\dfrac{5\pi x}{2}\right)$. Ainsi :

  $$
  f\left(x + \frac{2}{5}\right) - f(x) = -\left(x + \frac{2}{5}\right) + x = -\frac{2}{5} \neq 0.
  $$

  La courbe de $f$, continue et telle que $f(0) = f(1)$, n’a **aucune** corde horizontale de longueur $\dfrac{2}{5}$. Le résultat de la partie B ne vaut donc que pour certaines longueurs : celles de la forme $\dfrac{1}{n}$.

  > **6.a. Démarche.** Calcul direct.

  $d(0) = 0 + \sin^2(0) = 0$ et $d(50) = 9 + \sin^2\left(\dfrac{5\pi}{2}\right) = 9 + 1 = 10$.

  > **6.b. Démarche.** Même calcul qu’en 5.b : décaler $t$ de $20$ ajoute $\pi$ à l’angle.

  Pour $t \in \interff{0}{30}$, $\dfrac{\pi(t + 20)}{20} = \dfrac{\pi t}{20} + \pi$, donc $\sin^2\left(\dfrac{\pi(t + 20)}{20}\right) = \sin^2\left(\dfrac{\pi t}{20}\right)$ et :

  $$
  d(t + 20) - d(t) = \frac{9 \times 20}{50} = \frac{18}{5} = 3{,}6.
  $$

  Sur toute période de $20$ minutes, elle parcourt $3{,}6$ km, alors que sa moyenne est de $4$ km pour $20$ minutes. Ce n’est pas contradictoire : $50$ minutes ne se découpent pas en périodes de $20$ minutes, car $50$ n’est pas un multiple de $20$. Avec $10$ minutes (un cinquième de la course), en revanche, la question 4 garantit une période où la moyenne est exactement respectée.

  **À retenir.** Pour montrer qu’une équation a une solution sans savoir la résoudre, on l’écrit sous la forme $g(x) = 0$ avec $g$ continue, et on cherche deux points où $g$ prend des valeurs de signes contraires : une somme nulle fournit toujours un terme positif ou nul et un terme négatif ou nul. Le théorème des valeurs intermédiaires donne l’existence, mais il faut une construction explicite pour montrer qu’un résultat est faux.
---
