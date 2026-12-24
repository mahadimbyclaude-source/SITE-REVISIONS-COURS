---
titre: 'Variations avec $\cos x$ et $x$'
type: application
notion: Variations d’une fonction trigonométrique
difficulte: Moyen
ordre: 9

enonce: |
  Soit $f(x) = \cos x + \dfrac{x}{2}$ définie sur $\interff{0}{\pi}$.

  1. Calculer $f'(x)$.
  2. Résoudre $f'(x) = 0$ sur $\interff{0}{\pi}$.
  3. Dresser le tableau de variations de $f$ avec les valeurs exactes.

indices:
  - |
    Piste générale : $f'(x) = -\sin x + \dfrac{1}{2}$. Son signe dépend de la comparaison de $\sin x$ avec $\dfrac{1}{2}$.
  - |
    Plus précis : $\sin x = \dfrac{1}{2}$ pour $x = \dfrac{\pi}{6}$ ou $x = \dfrac{5\pi}{6}$. Entre ces deux valeurs, $\sin x > \dfrac{1}{2}$.

correction: |
  > **1. Démarche.** On dérive terme à terme. La dérivée de $\dfrac{x}{2} = \dfrac{1}{2}x$ est $\dfrac{1}{2}$.

  $f$ est dérivable sur $\interff{0}{\pi}$ et

  $$
  f'(x) = -\sin x + \frac{1}{2} = \frac{1}{2} - \sin x.
  $$

  > **2. Démarche.** On se ramène à une équation trigonométrique simple.

  $$
  f'(x) = 0 \iff \sin x = \frac{1}{2}.
  $$

  On sait que $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$. Sur $\interff{0}{\pi}$, l’autre angle de même sinus est $\pi - \dfrac{\pi}{6} = \dfrac{5\pi}{6}$.

  **Conclusion.** $f'(x) = 0$ pour $x = \dfrac{\pi}{6}$ et pour $x = \dfrac{5\pi}{6}$.

  > **3. Démarche.** On cherche le signe de $f'(x) = \dfrac{1}{2} - \sin x$ : il est positif quand $\sin x < \dfrac{1}{2}$. On calcule ensuite les valeurs exactes de $f$ aux bornes et aux points trouvés.

  **Étape 1 : signe de $f'$.** Sur le cercle, entre $0$ et $\pi$, l’ordonnée dépasse $\dfrac{1}{2}$ quand $x$ est entre $\dfrac{\pi}{6}$ et $\dfrac{5\pi}{6}$. Donc $f'(x) < 0$ entre ces deux valeurs, et $f'(x) > 0$ de part et d’autre.

  **Étape 2 : valeurs de $f$.**

  $$
  \begin{aligned}
  f(0) &= \cos 0 + 0 = 1 \\
  f\left(\frac{\pi}{6}\right) &= \frac{\sqrt{3}}{2} + \frac{\pi}{12} \approx 1{,}13 \\
  f\left(\frac{5\pi}{6}\right) &= -\frac{\sqrt{3}}{2} + \frac{5\pi}{12} \approx 0{,}44 \\
  f(\pi) &= -1 + \frac{\pi}{2} \approx 0{,}57
  \end{aligned}
  $$

  **Étape 3 : tableau.**

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & 0 & & \frac{\pi}{6} & & \frac{5\pi}{6} & & \pi \\
  \hline
  f'(x) & & + & 0 & - & 0 & + & \\
  \hline
   & & & \frac{\sqrt{3}}{2} + \frac{\pi}{12} & & & & \frac{\pi}{2} - 1 \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & 1 & & & & \frac{5\pi}{12} - \frac{\sqrt{3}}{2} & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est croissante sur $\interff{0}{\dfrac{\pi}{6}}$, décroissante sur $\interff{\dfrac{\pi}{6}}{\dfrac{5\pi}{6}}$, puis croissante sur $\interff{\dfrac{5\pi}{6}}{\pi}$.

  **À retenir.** Les valeurs approchées servent à contrôler que le tableau est cohérent : $1 < 1{,}13$, puis $1{,}13 > 0{,}44$, puis $0{,}44 < 0{,}57$. On garde les valeurs exactes dans le tableau.
---
