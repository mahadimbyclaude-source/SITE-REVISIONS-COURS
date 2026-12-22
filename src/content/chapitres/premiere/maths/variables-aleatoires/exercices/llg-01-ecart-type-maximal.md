---
titre: Jusqu’où peut aller un écart-type ?
type: llg
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - variables-aleatoires
  - second-degre
ordre: 1
enonce: |
  Soit $m$ et $M$ deux réels tels que $m < M$, et $X$ une variable aléatoire dont toutes les valeurs appartiennent à l’intervalle $\interff{m}{M}$. On note $\mu = E(X)$.

  1. Soit $a$ un réel. Montrer que $E\bigl((X - a)^2\bigr) = V(X) + (\mu - a)^2$. Pour quelle valeur de $a$ ce nombre est-il minimal ?
  2. En choisissant bien $a$, montrer que $V(X) \leq \dfrac{(M - m)^2}{4}$.
  3. En considérant $E\bigl((M - X)(X - m)\bigr)$, montrer que $V(X) \leq (M - \mu)(\mu - m)$. Cette majoration est-elle meilleure que celle de la question 2 ?
  4. Déterminer toutes les lois de $X$ pour lesquelles $V(X) = \dfrac{(M - m)^2}{4}$.
  5. Dans une classe de $25$ élèves, un devoir est noté sur $20$.
     - **a.** La moyenne est $12$. Quelle est la plus grande valeur possible de l’écart-type des notes ? Donner une répartition des notes pour laquelle elle est atteinte.
     - **b.** Dans une autre classe, le professeur annonce une moyenne de $17$ et un écart-type de $8$. Que peut-on en penser ?
indices:
  - |
    Piste générale : l’espérance d’une variable aléatoire positive est positive. Développe les carrés et les produits, puis utilise $E(\alpha X + \beta) = \alpha\mu + \beta$ et $V(X) = E(X^2) - \mu^2$.
  - |
    Plus précis : pour 2, prends le milieu $a = \dfrac{m + M}{2}$ : à quelle distance maximale de $a$ se trouvent les valeurs de $X$ ? Pour 4, $V(X)$ maximal impose l’égalité à la fois dans la question 2 et dans la question 3.
correction: |
  > **1. Démarche.** On fait apparaître $\mu$ dans $X - a$ pour retrouver la définition de la variance, puis on développe.

  $X - a = (X - \mu) + (\mu - a)$, donc

  $$
  (X - a)^2 = (X - \mu)^2 + 2(\mu - a)(X - \mu) + (\mu - a)^2.
  $$

  On note $x_1$, …, $x_r$ les valeurs de $X$ et $p_1$, …, $p_r$ leurs probabilités. En multipliant cette égalité, écrite pour $x_i$, par $p_i$ et en ajoutant :

  $$
  E\bigl((X - a)^2\bigr) = V(X) + 2(\mu - a)\,E(X - \mu) + (\mu - a)^2.
  $$

  Or $E(X - \mu) = \mu - \mu = 0$. Donc $E\bigl((X - a)^2\bigr) = V(X) + (\mu - a)^2$.

  Ce nombre est supérieur ou égal à $V(X)$, avec égalité si et seulement si $a = \mu$ : il est minimal pour $a = \mu$, et ce minimum est la variance.

  > **2. Démarche.** D’après la question 1, $V(X) \leq E\bigl((X - a)^2\bigr)$ pour **tout** réel $a$. On choisit le $a$ pour lequel $(X - a)^2$ se majore le mieux : le milieu de l’intervalle.

  Soit $a = \dfrac{m + M}{2}$. Toute valeur $x$ de $X$ est comprise entre $m$ et $M$, donc sa distance au milieu est au plus la moitié de la longueur : $|x - a| \leq \dfrac{M - m}{2}$, et $(x - a)^2 \leq \dfrac{(M - m)^2}{4}$. La moyenne pondérée de ces carrés vérifie la même inégalité :

  $$
  V(X) \leq E\bigl((X - a)^2\bigr) \leq \frac{(M - m)^2}{4}.
  $$

  > **3. Démarche.** Le produit $(M - X)(X - m)$ est toujours positif, donc son espérance aussi. Il reste à l’exprimer avec $\mu$ et $V(X)$.

  Pour toute valeur $x$ de $X$, $M - x \geq 0$ et $x - m \geq 0$, donc $E\bigl((M - X)(X - m)\bigr) \geq 0$. En développant, avec $E(X^2) = V(X) + \mu^2$ :

  $$
  \begin{aligned}
  E\bigl((M - X)(X - m)\bigr) &= -E(X^2) + (M + m)\mu - Mm \\
  &= -V(X) - \mu^2 + (M + m)\mu - Mm \\
  &= (M - \mu)(\mu - m) - V(X).
  \end{aligned}
  $$

  Donc $V(X) \leq (M - \mu)(\mu - m)$.

  Pour comparer les deux majorants, on calcule leur différence :

  $$
  \frac{(M - m)^2}{4} - (M - \mu)(\mu - m) = \left(\mu - \frac{m + M}{2}\right)^2 \geq 0.
  $$

  La nouvelle majoration est donc toujours au moins aussi bonne, et strictement meilleure dès que $\mu$ n’est pas le milieu de l’intervalle.

  > **4. Démarche.** On écrit les deux majorations à la suite : si $V(X)$ est égal au plus grand nombre, tous les intermédiaires sont égaux.

  D’après la question 3, $V(X) \leq (M - \mu)(\mu - m) \leq \dfrac{(M - m)^2}{4}$. Si $V(X) = \dfrac{(M - m)^2}{4}$, les deux inégalités sont des égalités.

  - La seconde donne $\left(\mu - \dfrac{m + M}{2}\right)^2 = 0$, donc $\mu = \dfrac{m + M}{2}$.
  - La première donne $E\bigl((M - X)(X - m)\bigr) = 0$. Une somme de termes positifs n’est nulle que si tous sont nuls : pour toute valeur $x$ de $X$ de probabilité non nulle, $(M - x)(x - m) = 0$, donc $x = m$ ou $x = M$.

  On note $p = P(X = M)$, donc $P(X = m) = 1 - p$. Alors $\mu = pM + (1 - p)m = m + p(M - m)$, et $\mu = \dfrac{m + M}{2}$ donne $p = \dfrac{1}{2}$.

  Réciproquement, si $X$ prend les valeurs $m$ et $M$ avec la probabilité $\dfrac{1}{2}$ chacune, alors $\mu = \dfrac{m + M}{2}$, et chaque valeur est à la distance $\dfrac{M - m}{2}$ de $\mu$ : $V(X) = \dfrac{(M - m)^2}{4}$.

  La seule loi possible est donc $P(X = m) = P(X = M) = \dfrac{1}{2}$.

  > **5. Démarche.** On choisit un élève au hasard et on note $X$ sa note : l’espérance de $X$ est la moyenne de la classe, et son écart-type est celui des notes. On applique la question 3 avec $m = 0$ et $M = 20$.

  **a.** $V(X) \leq (20 - 12)(12 - 0) = 96$, donc l’écart-type vaut au plus $\sqrt{96} = 4\sqrt{6} \approx 9{,}8$.

  Cette valeur est atteinte si toutes les notes sont $0$ ou $20$ (cas d’égalité de la question 3). S’il y a $k$ notes égales à $20$, la moyenne est $\dfrac{20k}{25} = 12$, donc $k = 15$. Avec $15$ élèves à $20$ et $10$ élèves à $0$, la variance est bien

  $$
  \frac{15 \times (20 - 12)^2 + 10 \times (0 - 12)^2}{25} = \frac{960 + 1\,440}{25} = 96.
  $$

  **b.** Avec une moyenne de $17$, la variance vaut au plus $(20 - 17)(17 - 0) = 51$, donc l’écart-type vaut au plus $\sqrt{51} \approx 7{,}1$. Un écart-type de $8$ est impossible : le professeur s’est trompé dans l’un des deux nombres.

  **À retenir.** Quand une moyenne est proche d’une extrémité, la dispersion est forcément limitée : $V(X) \leq (M - \mu)(\mu - m)$. Pour démontrer une inégalité sur des espérances, on cherche une quantité toujours positive et on développe son espérance.
---
