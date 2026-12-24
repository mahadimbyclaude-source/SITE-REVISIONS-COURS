---
titre: Valeurs remarquables et angles associés
type: application
notion: Rappels de trigonométrie
difficulte: Facile
ordre: 1

enonce: |
  1. Calculer les valeurs exactes suivantes :

     $$
     \cos\left(\frac{5\pi}{6}\right), \qquad \sin\left(-\frac{2\pi}{3}\right), \qquad \cos\left(\frac{7\pi}{4}\right), \qquad \sin\left(\frac{11\pi}{6}\right).
     $$

  2. Simplifier, pour tout réel $x$ :
     1. $A(x) = \cos(\pi - x) + \cos(-x) + \sin\left(\dfrac{\pi}{2} - x\right)$ ;
     2. $B(x) = \sin(\pi - x) - \sin(\pi + x)$.
  3. Sachant que $\cos a = \dfrac{3}{5}$ et que $a \in \interff{-\frac{\pi}{2}}{0}$, calculer $\sin a$.

indices:
  - |
    Écris chaque angle à l’aide d’un angle remarquable : $\dfrac{5\pi}{6} = \pi - \dfrac{\pi}{6}$, $\dfrac{7\pi}{4} = 2\pi - \dfrac{\pi}{4}$, $\dfrac{11\pi}{6} = 2\pi - \dfrac{\pi}{6}$. Utilise la période $2\pi$ et le tableau des angles associés.
  - |
    Pour la question 3, utilise $\cos^2 a + \sin^2 a = 1$, puis le signe de $\sin a$ sur l’intervalle donné.

correction: |
  > **1. Démarche.** On ramène chaque angle à un angle remarquable du premier quart de cercle, grâce à la période $2\pi$ et aux formules des angles associés. Le cercle trigonométrique permet de contrôler les signes.

  **Premier calcul.** $\dfrac{5\pi}{6} = \pi - \dfrac{\pi}{6}$, et $\cos(\pi - a) = -\cos a$ :

  $$
  \cos\left(\frac{5\pi}{6}\right) = -\cos\left(\frac{\pi}{6}\right) = -\frac{\sqrt{3}}{2}.
  $$

  **Deuxième calcul.** Le sinus est impair, puis $\dfrac{2\pi}{3} = \pi - \dfrac{\pi}{3}$ et $\sin(\pi - a) = \sin a$ :

  $$
  \begin{aligned}
  \sin\left(-\frac{2\pi}{3}\right) &= -\sin\left(\frac{2\pi}{3}\right) \\
  &= -\sin\left(\frac{\pi}{3}\right) \\
  &= -\frac{\sqrt{3}}{2}.
  \end{aligned}
  $$

  **Troisième calcul.** $\dfrac{7\pi}{4} = 2\pi - \dfrac{\pi}{4}$. On enlève un tour ($2\pi$), puis on utilise la parité du cosinus :

  $$
  \begin{aligned}
  \cos\left(\frac{7\pi}{4}\right) &= \cos\left(-\frac{\pi}{4}\right) \\
  &= \cos\left(\frac{\pi}{4}\right) \\
  &= \frac{\sqrt{2}}{2}.
  \end{aligned}
  $$

  **Quatrième calcul.** $\dfrac{11\pi}{6} = 2\pi - \dfrac{\pi}{6}$. On enlève un tour, puis on utilise l’imparité du sinus :

  $$
  \begin{aligned}
  \sin\left(\frac{11\pi}{6}\right) &= \sin\left(-\frac{\pi}{6}\right) \\
  &= -\sin\left(\frac{\pi}{6}\right) \\
  &= -\frac{1}{2}.
  \end{aligned}
  $$

  > **2. Démarche.** On remplace chaque terme par son expression en fonction de $\cos x$ ou $\sin x$, avec le tableau des angles associés, puis on regroupe.

  **2.a.** $\cos(\pi - x) = -\cos x$, $\cos(-x) = \cos x$ et $\sin\left(\dfrac{\pi}{2} - x\right) = \cos x$ :

  $$
  \begin{aligned}
  A(x) &= -\cos x + \cos x + \cos x \\
  &= \cos x.
  \end{aligned}
  $$

  **2.b.** $\sin(\pi - x) = \sin x$ et $\sin(\pi + x) = -\sin x$ :

  $$
  B(x) = \sin x - (-\sin x) = 2\sin x.
  $$

  > **3. Démarche.** La relation $\cos^2 a + \sin^2 a = 1$ donne $\sin^2 a$, donc $\sin a$ au signe près. Le signe se lit sur l’intervalle : en dessous de l’axe des abscisses, le sinus est négatif.

  **Étape 1 : carré du sinus.**

  $$
  \begin{aligned}
  \sin^2 a &= 1 - \cos^2 a \\
  &= 1 - \left(\frac{3}{5}\right)^2 \\
  &= 1 - \frac{9}{25} \\
  &= \frac{16}{25}.
  \end{aligned}
  $$

  Donc $\sin a = \dfrac{4}{5}$ ou $\sin a = -\dfrac{4}{5}$.

  **Étape 2 : signe.** $a \in \interff{-\frac{\pi}{2}}{0}$ : le point associé est dans le quart inférieur droit du cercle, où l’ordonnée est négative. Donc $\sin a \leq 0$.

  **Conclusion.** $\sin a = -\dfrac{4}{5}$.

  **À retenir.** Pour calculer un cosinus ou un sinus, on se ramène à un angle remarquable avec la période $2\pi$ et les angles associés. La relation $\cos^2 + \sin^2 = 1$ donne l’un à partir de l’autre, au signe près : le signe se lit sur le cercle.
---
