---
titre: Appliquer deux fois la même fonction
type: llg
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - continuite
  - derivation-convexite
ordre: 1
enonce: |
  Dans tout l’exercice, $f$ est une fonction **continue** sur $\R$. Un **point fixe** de $f$ est un réel $x$ tel que $f(x) = x$.

  1. On suppose que, pour tout $x \in \interff{0}{1}$, $f(x) \in \interff{0}{1}$. Montrer que $f$ admet un point fixe dans $\interff{0}{1}$.
  2. On suppose qu’il existe un réel $a$ tel que $f\bigl(f(a)\bigr) = a$. Montrer que $f$ admet un point fixe.

  On **admet** le résultat suivant : si une fonction continue sur $\R$ ne prend jamais deux fois la même valeur, alors elle est strictement croissante sur $\R$ ou strictement décroissante sur $\R$.

  3. Existe-t-il une fonction $f$, continue sur $\R$, telle que $f\bigl(f(x)\bigr) = -x$ pour tout réel $x$ ?
  4. On suppose que $f\bigl(f(x)\bigr) = x$ pour tout réel $x$, et que $f$ n’est pas la fonction $x \mapsto x$.
     - **a.** Montrer que $f$ est strictement décroissante sur $\R$.
     - **b.** Montrer que $f$ admet un unique point fixe.
     - **c.** Donner un exemple d’une telle fonction qui n’est pas une fonction affine.
indices:
  - |
    Piste générale : un point fixe de $f$ est un zéro de $x \mapsto f(x) - x$. Pour 2, suppose que $f$ n’a pas de point fixe : que dire du signe de $f(x) - x$ ? Pour 3 et 4, montre d’abord que $f$ ne prend jamais deux fois la même valeur.
  - |
    Plus précis : pour 2, si $f(x) > x$ pour tout réel $x$, applique cette inégalité à $x = a$, puis à $x = f(a)$. Pour 3, quel est le sens de variation de $f \circ f$ lorsque $f$ est strictement monotone ? Pour 4.c, essaie une fonction affine par morceaux, avec deux pentes différentes de part et d’autre de $0$.
correction: |
  > **1. Démarche.** On étudie la différence $g(x) = f(x) - x$ : on cherche un changement de signe pour appliquer le théorème des valeurs intermédiaires.

  La fonction $g : x \mapsto f(x) - x$ est continue sur $\interff{0}{1}$, comme différence de fonctions continues. De plus, $g(0) = f(0) \geq 0$ et $g(1) = f(1) - 1 \leq 0$, car $f(0)$ et $f(1)$ appartiennent à $\interff{0}{1}$. D’après le théorème des valeurs intermédiaires, il existe $c \in \interff{0}{1}$ tel que $g(c) = 0$, c’est-à-dire $f(c) = c$.

  > **2. Démarche.** On raisonne par l’absurde : sans point fixe, $f(x) - x$ garde un signe constant, et appliquer $f$ deux fois éloigne toujours dans le même sens.

  Supposons que $f$ n’ait pas de point fixe. La fonction $g : x \mapsto f(x) - x$ est continue sur $\R$ et ne s’annule jamais. D’après le théorème des valeurs intermédiaires, elle garde un signe constant (si elle prenait une valeur positive et une valeur négative, elle s’annulerait entre les deux).

  - **Si $g(x) > 0$ pour tout $x$**, c’est-à-dire $f(x) > x$ : avec $x = f(a)$, puis $x = a$,

  $$
  f\bigl(f(a)\bigr) > f(a) > a,
  $$

  ce qui contredit $f\bigl(f(a)\bigr) = a$.

  - **Si $g(x) < 0$ pour tout $x$**, on obtient de même $f\bigl(f(a)\bigr) < f(a) < a$ : contradiction.

  Donc $f$ admet un point fixe.

  > **3. Démarche.** On suppose qu’une telle fonction existe. Elle ne prend jamais deux fois la même valeur, donc elle est strictement monotone. Mais composer deux fois une fonction strictement monotone donne toujours une fonction croissante, et $x \mapsto -x$ est décroissante.

  Supposons que $f$ existe. Si $f(x) = f(y)$, alors $f\bigl(f(x)\bigr) = f\bigl(f(y)\bigr)$, donc $-x = -y$ et $x = y$. Ainsi $f$ ne prend jamais deux fois la même valeur : d’après le résultat admis, elle est strictement monotone.

  Soit $x < y$.

  - Si $f$ est strictement croissante, $f(x) < f(y)$, puis $f\bigl(f(x)\bigr) < f\bigl(f(y)\bigr)$.
  - Si $f$ est strictement décroissante, $f(x) > f(y)$, puis, en appliquant encore $f$, $f\bigl(f(x)\bigr) < f\bigl(f(y)\bigr)$.

  Dans les deux cas, $-x < -y$, c’est-à-dire $x > y$ : c’est une contradiction. Il n’existe pas de telle fonction.

  > **4.a. Démarche.** Le même argument montre que $f$ est strictement monotone. Il reste à écarter le cas croissant, en montrant qu’il obligerait $f$ à être la fonction $x \mapsto x$.

  Si $f(x) = f(y)$, alors $x = f\bigl(f(x)\bigr) = f\bigl(f(y)\bigr) = y$. Donc $f$ est strictement monotone.

  Supposons $f$ strictement croissante. Comme $f$ n’est pas la fonction $x \mapsto x$, il existe un réel $x$ tel que $f(x) \neq x$.

  - Si $f(x) > x$, alors $f\bigl(f(x)\bigr) > f(x)$, c’est-à-dire $x > f(x)$ : contradiction.
  - Si $f(x) < x$, alors $f\bigl(f(x)\bigr) < f(x)$, c’est-à-dire $x < f(x)$ : contradiction.

  Donc $f$ est strictement décroissante sur $\R$.

  > **4.b. Démarche.** L’existence vient de la question 2. L’unicité vient de la stricte monotonie de $f(x) - x$.

  **Existence.** Tout réel $a$ vérifie $f\bigl(f(a)\bigr) = a$ : d’après la question 2, $f$ admet un point fixe.

  **Unicité.** Les fonctions $f$ et $x \mapsto -x$ sont strictement décroissantes, donc leur somme $x \mapsto f(x) - x$ l’est aussi. Elle s’annule au plus une fois.

  Donc $f$ admet un unique point fixe.

  > **4.c. Démarche.** On cherche une fonction décroissante, de point fixe $0$, qui multiplie par $-2$ d’un côté. Pour revenir au point de départ, elle doit diviser par $-2$ de l’autre.

  Soit $f$ la fonction définie par

  $$
  f(x) = \begin{cases} -2x & \text{si } x \geq 0 \\[1mm] -\dfrac{x}{2} & \text{si } x < 0 \end{cases}
  $$

  Elle est continue sur $\R$ : c’est évident en dehors de $0$, et les deux expressions tendent vers $0 = f(0)$ en $0$.

  - Si $x > 0$, alors $f(x) = -2x < 0$, donc $f\bigl(f(x)\bigr) = -\dfrac{-2x}{2} = x$.
  - Si $x < 0$, alors $f(x) = -\dfrac{x}{2} > 0$, donc $f\bigl(f(x)\bigr) = -2 \times \left(-\dfrac{x}{2}\right) = x$.
  - Si $x = 0$, $f\bigl(f(0)\bigr) = f(0) = 0$.

  Cette fonction convient, et elle n’est pas affine.

  Sa courbe est symétrique par rapport à la droite d’équation $y = x$ : c’est le cas de toutes les fonctions telles que $f\bigl(f(x)\bigr) = x$, car si $(x\,;\,y)$ est sur la courbe, $(y\,;\,x)$ y est aussi.

  **À retenir.** Une fonction continue qui ne s’annule pas garde un signe constant : c’est la forme la plus utile du théorème des valeurs intermédiaires dans les démonstrations. Et une hypothèse sur $f \circ f$ se lit d’abord comme une information sur $f$ : elle ne prend jamais deux fois la même valeur.
---
