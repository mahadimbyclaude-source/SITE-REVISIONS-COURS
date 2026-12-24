---
titre: La courbe logistique
type: masochiste
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - exponentielle
  - derivation
  - second-degre
ordre: 3
enonce: |
  Soit $f$ la fonction définie sur $\R$ par

  $$
  f(x) = \frac{1}{1 + \mathrm{e}^{-x}},
  $$

  et $\mathcal{C}$ sa courbe dans un repère. Cette courbe en forme de S, dite **logistique**, modélise de nombreuses croissances qui finissent par ralentir : populations, épidémies, diffusion d’une nouveauté.

  1. Premières propriétés.
     1. Justifier que $f$ est définie sur $\R$ et que $0 < f(x) < 1$ pour tout réel $x$.
     2. Montrer que, pour tout réel $x$, $f(x) = \dfrac{\mathrm{e}^{x}}{\mathrm{e}^{x} + 1}$.
     3. Montrer que, pour tout réel $x$, $f(-x) = 1 - f(x)$. En déduire que le point $\Omega\left(0 \,;\, \dfrac{1}{2}\right)$ est le milieu du segment $[MM']$, où $M$ et $M'$ sont les points de $\mathcal{C}$ d’abscisses $x$ et $-x$. Interpréter graphiquement.
  2. Variations.
     1. Montrer que $f'(x) = \dfrac{\mathrm{e}^{-x}}{\left(1 + \mathrm{e}^{-x}\right)^2}$ et en déduire le sens de variation de $f$.
     2. Montrer que, pour tout réel $x$, $f'(x) = f(x)\bigl(1 - f(x)\bigr)$.
  3. Où la courbe est-elle la plus raide ?
     1. Montrer que, pour tout réel $y$, $y(1 - y) \leq \dfrac{1}{4}$, avec égalité si et seulement si $y = \dfrac{1}{2}$.
     2. En déduire que $f'(x) \leq \dfrac{1}{4}$ pour tout réel $x$, avec égalité seulement pour $x = 0$.
  4. Tangente au point $\Omega$.
     1. Déterminer une équation de la tangente $T$ à $\mathcal{C}$ au point d’abscisse $0$.
     2. Soit $d$ la fonction définie sur $\R$ par $d(x) = f(x) - \left(\dfrac{x}{4} + \dfrac{1}{2}\right)$. Étudier les variations de $d$, puis en déduire la position de $\mathcal{C}$ par rapport à $T$.
  5. Application : une population de bactéries. Le nombre de bactéries d’une culture, en millions, est modélisé au bout de $t$ heures ($t \geq 0$) par
     $$
     N(t) = \frac{10}{1 + \mathrm{e}^{5 - t}}.
     $$
     1. Vérifier que $N(t) = 10 f(t - 5)$. Combien y a-t-il de bactéries au départ (arrondir au millier) ?
     2. Exprimer $N'(t)$ à l’aide de $f'$. À quel instant la vitesse de croissance $N'(t)$ est-elle maximale ? Combien y a-t-il alors de bactéries ?
     3. À l’aide de la calculatrice, déterminer à partir de quelle heure entière la population dépasse $99\,\%$ de $10$ millions.
indices:
  - |
    Piste générale : $f$ est de la forme $\dfrac{1}{v}$, et $\left(\dfrac{1}{v}\right)' = -\dfrac{v'}{v^2}$. Pour 1.b, multiplie le numérateur et le dénominateur par $\mathrm{e}^{x}$. Pour 1.c, calcule $f(-x)$ et $1 - f(x)$ séparément, puis compare.
  - |
    Plus précis : $\dfrac{1}{4} - y(1 - y)$ est un carré. Pour 4.b, $d'(x) = f'(x) - \dfrac{1}{4}$, dont tu viens de trouver le signe. Pour 5.b, $t \mapsto f(t - 5)$ est de la forme $t \mapsto f(at + b)$. Pour 5.c, l’inéquation $N(t) \geq 9{,}9$ se ramène à $\mathrm{e}^{5 - t} \leq \dfrac{1}{99}$.
correction: |
  > **1.a. Démarche.** Une exponentielle est strictement positive : le dénominateur est donc strictement supérieur à $1$.

  Pour tout réel $x$, $\mathrm{e}^{-x} > 0$, donc $1 + \mathrm{e}^{-x} > 1$ : le dénominateur ne s’annule pas et $f$ est définie sur $\R$. L’inverse d’un nombre strictement supérieur à $1$ est strictement compris entre $0$ et $1$ : $0 < f(x) < 1$.

  > **1.b. Démarche.** On multiplie le numérateur et le dénominateur par $\mathrm{e}^{x}$, et on utilise $\mathrm{e}^{x}\,\mathrm{e}^{-x} = 1$.

  $$
  f(x) = \frac{\mathrm{e}^{x}}{\mathrm{e}^{x}\left(1 + \mathrm{e}^{-x}\right)} = \frac{\mathrm{e}^{x}}{\mathrm{e}^{x} + 1}.
  $$

  > **1.c. Démarche.** On calcule les deux membres séparément. Pour le milieu, on fait la demi-somme des coordonnées.

  **Étape 1 : comparer $f(-x)$ et $1 - f(x)$.** $f(-x) = \dfrac{1}{1 + \mathrm{e}^{x}}$, et avec 1.b : $1 - f(x) = \dfrac{\mathrm{e}^{x} + 1 - \mathrm{e}^{x}}{\mathrm{e}^{x} + 1} = \dfrac{1}{\mathrm{e}^{x} + 1}$. Donc $f(-x) = 1 - f(x)$.

  **Étape 2 : milieu de $[MM']$.** Le milieu de $[MM']$, avec $M\bigl(x \,;\, f(x)\bigr)$ et $M'\bigl(-x \,;\, f(-x)\bigr)$, a pour coordonnées

  $$
  \left(\frac{x + (-x)}{2} \,;\, \frac{f(x) + f(-x)}{2}\right) = \left(0 \,;\, \frac{1}{2}\right).
  $$

  **Conclusion.** C’est le point $\Omega$, pour tout $x$ : la courbe $\mathcal{C}$ est **symétrique par rapport au point $\Omega$**.

  > **2.a. Démarche.** On dérive $f = \dfrac{1}{v}$ avec $v(x) = 1 + \mathrm{e}^{-x}$, donc $v'(x) = -\mathrm{e}^{-x}$.

  $$
  f'(x) = -\frac{v'(x)}{v(x)^2} = \frac{\mathrm{e}^{-x}}{\left(1 + \mathrm{e}^{-x}\right)^2}.
  $$

  Le numérateur et le dénominateur sont strictement positifs : $f'(x) > 0$ et $f$ est strictement croissante sur $\R$.

  > **2.b. Démarche.** On calcule $1 - f(x)$ à partir de la forme de départ, puis on multiplie par $f(x)$.

  $1 - f(x) = \dfrac{1 + \mathrm{e}^{-x} - 1}{1 + \mathrm{e}^{-x}} = \dfrac{\mathrm{e}^{-x}}{1 + \mathrm{e}^{-x}}$, donc

  $$
  \begin{aligned}
  f(x)\bigl(1 - f(x)\bigr) &= \frac{1}{1 + \mathrm{e}^{-x}} \times \frac{\mathrm{e}^{-x}}{1 + \mathrm{e}^{-x}} \\
  &= \frac{\mathrm{e}^{-x}}{\left(1 + \mathrm{e}^{-x}\right)^2} \\
  &= f'(x).
  \end{aligned}
  $$

  > **3.a. Démarche.** On étudie le signe de la différence $\dfrac{1}{4} - y(1 - y)$, qui est un trinôme en $y$ ; on reconnaît une identité remarquable.

  $$
  \begin{aligned}
  \frac{1}{4} - y(1 - y) &= y^2 - y + \frac{1}{4} \\
  &= \left(y - \frac{1}{2}\right)^2 \geq 0,
  \end{aligned}
  $$

  avec égalité si et seulement si $y = \dfrac{1}{2}$. (On peut aussi dire que le trinôme $y \mapsto y(1 - y)$ atteint son maximum en son sommet, d’abscisse $\dfrac{1}{2}$.)

  > **3.b. Démarche.** On applique 3.a avec $y = f(x)$, grâce à la relation de 2.b.

  $f'(x) = f(x)\bigl(1 - f(x)\bigr) \leq \dfrac{1}{4}$, avec égalité si et seulement si $f(x) = \dfrac{1}{2}$, c’est-à-dire $1 + \mathrm{e}^{-x} = 2$, soit $\mathrm{e}^{-x} = 1$, soit $x = 0$.

  La pente de la courbe est maximale au point $\Omega$ : c’est là que la croissance est la plus rapide.

  > **4.a. Démarche.** On applique $y = f'(0)(x - 0) + f(0)$.

  $f(0) = \dfrac{1}{2}$ et $f'(0) = \dfrac{1}{4}$, donc $T : y = \dfrac{x}{4} + \dfrac{1}{2}$.

  > **4.b. Démarche.** On dérive $d$ : sa dérivée $f'(x) - \dfrac{1}{4}$ est négative d’après 3.b. Avec $d(0) = 0$, on obtient le signe de $d$.

  $d'(x) = f'(x) - \dfrac{1}{4} \leq 0$, et ne s’annule qu’en $0$ : $d$ est strictement décroissante sur $\R$. Comme $d(0) = \dfrac{1}{2} - \dfrac{1}{2} = 0$ :

  - pour $x < 0$, $d(x) > 0$ : $\mathcal{C}$ est **au-dessus** de $T$ ;
  - pour $x > 0$, $d(x) < 0$ : $\mathcal{C}$ est **en dessous** de $T$.

  La tangente **traverse** la courbe au point $\Omega$.

  > **5.a. Démarche.** On remplace $x$ par $t - 5$ dans l’expression de $f$.

  **Étape 1 : expression.** On remplace $x$ par $t - 5$ :

  $$
  \begin{aligned}
  10 f(t - 5) &= \frac{10}{1 + \mathrm{e}^{-(t - 5)}} \\
  &= \frac{10}{1 + \mathrm{e}^{5 - t}} \\
  &= N(t).
  \end{aligned}
  $$

  **Étape 2 : valeur au départ.** Pour $t = 0$ :

  $$
  N(0) = \frac{10}{1 + \mathrm{e}^{5}} \approx 0{,}0669.
  $$

  **Conclusion.** $N(t) = 10 f(t - 5)$, et il y a environ $0{,}067$ million de bactéries au départ, soit environ $67\,000$.

  > **5.b. Démarche.** On dérive $t \mapsto f(t - 5)$ comme une fonction de la forme $t \mapsto f(at + b)$ avec $a = 1$, puis on utilise 3.b.

  $N'(t) = 10 \times 1 \times f'(t - 5) = 10 f'(t - 5)$. D’après 3.b, $f'(t - 5)$ est maximal quand $t - 5 = 0$, soit $t = 5$. La vitesse de croissance est maximale au bout de $5$ heures, et vaut alors $N'(5) = \dfrac{10}{4} = 2{,}5$ millions de bactéries par heure.

  À cet instant, $N(5) = 10 f(0) = 5$ millions : la croissance est la plus rapide quand la population atteint la **moitié** de sa valeur limite, $10$ millions.

  > **5.c. Démarche.** On transforme l’inéquation $N(t) \geq 9{,}9$ en une comparaison d’exponentielles, puis on utilise des valeurs approchées.

  **Étape 1 : isoler l’exponentielle.**

  $$
  \begin{aligned}
  & N(t) \geq 9{,}9 \\
  \iff\ & 1 + \mathrm{e}^{5 - t} \leq \frac{10}{9{,}9} = \frac{100}{99} \\
  \iff\ & \mathrm{e}^{5 - t} \leq \frac{1}{99}.
  \end{aligned}
  $$

  **Étape 2 : trouver la première heure entière qui convient.** La fonction $t \mapsto \mathrm{e}^{5 - t}$ est décroissante. Or $\dfrac{1}{99} \approx 0{,}0101$, $\mathrm{e}^{5 - 9} = \mathrm{e}^{-4} \approx 0{,}0183$ et $\mathrm{e}^{5 - 10} = \mathrm{e}^{-5} \approx 0{,}0067$. L’inéquation est donc fausse pour $t = 9$ et vraie pour tout $t \geq 10$.

  **Conclusion.** La population dépasse $99\,\%$ de $10$ millions à partir de $10$ heures.

  *Vérification :* $N(9) \approx 9{,}82$ et $N(10) \approx 9{,}93$.

  **À retenir.** Pour trouver le maximum d’une dérivée sans dériver une seconde fois, on peut l’exprimer à l’aide de la fonction elle-même : ici $f' = f(1 - f)$, et le trinôme $y(1 - y)$ est maximal en son sommet. Pour situer une courbe par rapport à une tangente, on étudie le **signe de la différence** $f(x) - y_{T}$.
---
