---
titre: Le cosinus de 20 degrés est irrationnel
type: llg
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - sinus-cosinus
  - suites
  - continuite
ordre: 1
enonce: |
  On rappelle que, pour tous réels $a$ et $b$ :

  $$
  \begin{aligned}
  \cos(a + b) &= \cos a\cos b - \sin a\sin b, \\
  \cos(a - b) &= \cos a\cos b + \sin a\sin b, \\
  \sin(2a) &= 2\sin a\cos a.
  \end{aligned}
  $$

  1. Montrer que $\cos(3\theta) = 4\cos^3\theta - 3\cos\theta$ pour tout réel $\theta$.
  2. En déduire que $2\cos\dfrac{\pi}{9}$ est solution de l’équation $x^3 - 3x - 1 = 0$, puis résoudre cette équation dans $\R$ en exprimant les solutions avec des cosinus.
  3. Montrer que l’équation $x^3 - 3x - 1 = 0$ n’a pas de solution rationnelle. Conclure pour $\cos\dfrac{\pi}{9}$, c’est-à-dire $\cos 20°$.
  4. Soit $\theta$ un réel tel que $\cos\theta$ soit rationnel. Montrer que, pour tout entier naturel $n$, $\cos(n\theta)$ est rationnel. En déduire que $\cos 1°$ est irrationnel.
  5. Les trois nombres $\cos\dfrac{\pi}{9}$, $\cos\dfrac{2\pi}{9}$ et $\cos\dfrac{4\pi}{9}$ sont irrationnels. Que vaut leur produit ?
indices:
  - |
    Piste générale : pour 2, cherche les solutions sous la forme $x = 2\cos\theta$ : l’équation devient $\cos(3\theta) = \dfrac{1}{2}$. Pour 3, raisonne par l’absurde avec une fraction irréductible, et regarde la parité. Pour 5, il manque un sinus pour que tout se simplifie.
  - |
    Plus précis : pour 3, $x = \dfrac{p}{q}$ donne $p^3 - 3pq^2 - q^3 = 0$ : étudie les cas « $p$ et $q$ impairs », « un seul est pair ». Pour 4, exprime $\cos\bigl((n + 1)\theta\bigr) + \cos\bigl((n - 1)\theta\bigr)$. Pour 5, multiplie le produit par $\sin\dfrac{\pi}{9}$ et utilise plusieurs fois $\sin(2a)$.
correction: |
  > **1. Démarche.** On écrit $3\theta = 2\theta + \theta$, puis on élimine les sinus avec $\sin^2\theta = 1 - \cos^2\theta$.

  La première formule, avec $a = b = \theta$, donne $\cos(2\theta) = \cos^2\theta - \sin^2\theta = 2\cos^2\theta - 1$. Alors

  $$
  \begin{aligned}
  \cos(3\theta) &= \cos(2\theta)\cos\theta - \sin(2\theta)\sin\theta \\
  &= (2\cos^2\theta - 1)\cos\theta - 2\sin^2\theta\cos\theta \\
  &= 2\cos^3\theta - \cos\theta - 2(1 - \cos^2\theta)\cos\theta \\
  &= 4\cos^3\theta - 3\cos\theta.
  \end{aligned}
  $$

  > **2. Démarche.** En posant $x = 2\cos\theta$, l’équation devient $2\cos(3\theta) = 1$, que l’on sait résoudre. On obtient trois solutions ; il reste à montrer qu’il n’y en a pas d’autre.

  Si $x = 2\cos\theta$, alors

  $$
  x^3 - 3x - 1 = 8\cos^3\theta - 6\cos\theta - 1 = 2\cos(3\theta) - 1.
  $$

  Pour $\theta = \dfrac{\pi}{9}$, $\cos(3\theta) = \cos\dfrac{\pi}{3} = \dfrac{1}{2}$ : $2\cos\dfrac{\pi}{9}$ est bien solution.

  De même, $\cos(3\theta) = \dfrac{1}{2}$ pour $3\theta = \dfrac{5\pi}{3}$ et $3\theta = \dfrac{7\pi}{3}$, c’est-à-dire $\theta = \dfrac{5\pi}{9}$ et $\theta = \dfrac{7\pi}{9}$. On a donc trois solutions :

  $$
  2\cos\frac{\pi}{9}, \qquad 2\cos\frac{5\pi}{9}, \qquad 2\cos\frac{7\pi}{9}.
  $$

  Elles sont différentes, car la fonction cosinus est strictement décroissante sur $\interff{0}{\pi}$.

  **Il n’y en a pas d’autre.** La fonction $g : x \mapsto x^3 - 3x - 1$ a pour dérivée $3x^2 - 3$, positive sur $\interof{-\infty}{-1}$, négative sur $\interff{-1}{1}$ et positive sur $\interfo{1}{+\infty}$, qui ne s’annule qu’en $-1$ et en $1$. Donc $g$ est strictement monotone sur chacun de ces trois intervalles et s’annule au plus une fois sur chacun : l’équation a au plus trois solutions.

  > **3. Démarche.** On suppose qu’il existe une solution rationnelle, écrite sous forme irréductible, et on montre qu’un nombre impair serait égal à $0$.

  $0$ n’est pas solution. Supposons que $\dfrac{p}{q}$ soit solution, avec $p$ et $q$ entiers sans autre diviseur commun que $1$ et $-1$. En multipliant par $q^3$ :

  $$
  p^3 - 3pq^2 - q^3 = 0.
  $$

  $p$ et $q$ ne sont pas tous les deux pairs.

  - **$p$ et $q$ impairs.** $p^3$, $3pq^2$ et $q^3$ sont impairs : le membre de gauche est la somme ou la différence de trois nombres impairs, donc il est impair.
  - **$p$ pair et $q$ impair.** $p^3$ et $3pq^2$ sont pairs, $q^3$ est impair : le membre de gauche est impair.
  - **$p$ impair et $q$ pair.** $p^3$ est impair, $3pq^2$ et $q^3$ sont pairs : le membre de gauche est impair.

  Dans tous les cas, un nombre impair serait égal à $0$ : c’est une contradiction. L’équation n’a pas de solution rationnelle, donc $2\cos\dfrac{\pi}{9}$ est irrationnel. Si $\cos\dfrac{\pi}{9}$ était rationnel, son double le serait aussi : $\cos\dfrac{\pi}{9} = \cos 20°$ est donc irrationnel.

  > **4. Démarche.** On relie trois cosinus consécutifs, ce qui permet une récurrence portant sur deux rangs à la fois. Pour la conclusion, on utilise la contraposée avec $20 \times 1° = 20°$.

  En ajoutant les deux premières formules rappelées, avec $a = n\theta$ et $b = \theta$ :

  $$
  \cos\bigl((n + 1)\theta\bigr) = 2\cos\theta\cos(n\theta) - \cos\bigl((n - 1)\theta\bigr).
  $$

  Pour $n \geq 1$, on note $P(n)$ : « $\cos\bigl((n - 1)\theta\bigr)$ et $\cos(n\theta)$ sont rationnels ».

  **Initialisation.** $\cos 0 = 1$ et $\cos\theta$ sont rationnels : $P(1)$ est vraie.

  **Hérédité.** Soit $n \geq 1$ tel que $P(n)$ soit vraie. L’égalité ci-dessus exprime $\cos\bigl((n + 1)\theta\bigr)$ avec des produits et des différences de nombres rationnels : c’est un nombre rationnel. Comme $\cos(n\theta)$ l’est aussi, $P(n + 1)$ est vraie.

  **Conclusion.** Pour tout $n \in \N$, $\cos(n\theta)$ est rationnel.

  Si $\cos 1°$ était rationnel, alors $\cos(20 \times 1°) = \cos 20°$ le serait aussi, ce qui contredit la question 3. Donc $\cos 1°$ est irrationnel.

  > **5. Démarche.** Chaque angle est le double du précédent : en multipliant par $\sin\dfrac{\pi}{9}$, la formule $\sin(2a) = 2\sin a\cos a$ s’applique trois fois de suite.

  On note $\Pi = \cos\dfrac{\pi}{9}\cos\dfrac{2\pi}{9}\cos\dfrac{4\pi}{9}$. Alors

  $$
  \begin{aligned}
  8\sin\frac{\pi}{9} \times \Pi &= 4\sin\frac{2\pi}{9}\cos\frac{2\pi}{9}\cos\frac{4\pi}{9} \\
  &= 2\sin\frac{4\pi}{9}\cos\frac{4\pi}{9} = \sin\frac{8\pi}{9}.
  \end{aligned}
  $$

  Or $\sin\dfrac{8\pi}{9} = \sin\left(\pi - \dfrac{\pi}{9}\right) = \sin\dfrac{\pi}{9}$, qui n’est pas nul. En simplifiant, $8\Pi = 1$ :

  $$
  \cos\frac{\pi}{9} \times \cos\frac{2\pi}{9} \times \cos\frac{4\pi}{9} = \frac{1}{8}.
  $$

  Le produit de ces trois nombres irrationnels est rationnel.

  **À retenir.** Pour montrer qu’un nombre est irrationnel, on trouve une équation à coefficients entiers dont il est solution, puis on montre que cette équation n’a pas de solution rationnelle, souvent avec un argument de parité. La propriété se transmet ensuite à d’autres nombres par contraposée.
---
