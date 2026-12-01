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

  - $\cos\left(\dfrac{5\pi}{6}\right) = \cos\left(\pi - \dfrac{\pi}{6}\right) = -\cos\dfrac{\pi}{6} = -\dfrac{\sqrt{3}}{2}$.
  - $\sin\left(-\dfrac{2\pi}{3}\right) = -\sin\left(\dfrac{2\pi}{3}\right) = -\sin\left(\pi - \dfrac{\pi}{3}\right) = -\sin\dfrac{\pi}{3} = -\dfrac{\sqrt{3}}{2}$.
  - $\cos\left(\dfrac{7\pi}{4}\right) = \cos\left(-\dfrac{\pi}{4} + 2\pi\right) = \cos\left(-\dfrac{\pi}{4}\right) = \cos\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.
  - $\sin\left(\dfrac{11\pi}{6}\right) = \sin\left(-\dfrac{\pi}{6} + 2\pi\right) = \sin\left(-\dfrac{\pi}{6}\right) = -\dfrac{1}{2}$.

  > **2. Démarche.** On remplace chaque terme par son expression en fonction de $\cos x$ ou $\sin x$, avec le tableau des angles associés, puis on regroupe.

  **a.** $A(x) = -\cos x + \cos x + \cos x = \cos x$.

  **b.** $B(x) = \sin x - (-\sin x) = 2\sin x$.

  > **3. Démarche.** La relation $\cos^2 a + \sin^2 a = 1$ donne $\sin^2 a$, donc $\sin a$ au signe près. Le signe se lit sur l’intervalle : en dessous de l’axe des abscisses, le sinus est négatif.

  $\sin^2 a = 1 - \cos^2 a = 1 - \dfrac{9}{25} = \dfrac{16}{25}$, donc $\sin a = \dfrac{4}{5}$ ou $\sin a = -\dfrac{4}{5}$.

  Comme $a \in \interff{-\frac{\pi}{2}}{0}$, le point associé est dans le quart de cercle inférieur droit : $\sin a \leq 0$. Donc $\sin a = -\dfrac{4}{5}$.

  **À retenir.** Pour calculer un cosinus ou un sinus, on se ramène à un angle remarquable avec la période $2\pi$ et les angles associés. La relation $\cos^2 + \sin^2 = 1$ donne l’un à partir de l’autre, au signe près : le signe se lit sur le cercle.
---
