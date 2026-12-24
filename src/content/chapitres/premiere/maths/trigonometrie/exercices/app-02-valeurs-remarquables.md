---
titre: Cosinus et sinus d’angles usuels
type: application
notion: Valeurs remarquables
difficulte: Facile
ordre: 2

enonce: |
  Donner les valeurs exactes de :

  1. $\cos\dfrac{2\pi}{3}$
  2. $\sin\dfrac{5\pi}{6}$
  3. $\cos\left(-\dfrac{\pi}{4}\right)$
  4. $\sin\left(-\dfrac{\pi}{3}\right)$

indices:
  - |
    Piste générale : ramène-toi à un angle de $\left[0\,;\,\dfrac{\pi}{2}\right]$ avec les angles associés.
  - |
    Plus précis : $\cos(\pi - x) = -\cos x$, $\sin(\pi - x) = \sin x$, $\cos(-x) = \cos x$ et $\sin(-x) = -\sin x$.

correction: |
  > **1. Démarche.** On ramène l’angle à un angle connu, $\dfrac{\pi}{6}$, $\dfrac{\pi}{4}$ ou $\dfrac{\pi}{3}$, grâce aux symétries du cercle trigonométrique. Ici, $\dfrac{2\pi}{3} = \pi - \dfrac{\pi}{3}$.

  Les points associés à $\pi - x$ et à $x$ sont symétriques par rapport à l’axe des ordonnées : leurs abscisses sont opposées, donc $\cos(\pi - x) = -\cos x$.

  $$
  \begin{aligned}
  \cos\frac{2\pi}{3} &= \cos\left(\pi - \frac{\pi}{3}\right) \\
  &= -\cos\frac{\pi}{3} \\
  &= -\frac{1}{2}.
  \end{aligned}
  $$

  > **2. Démarche.** On écrit $\dfrac{5\pi}{6} = \pi - \dfrac{\pi}{6}$. Avec la même symétrie, les ordonnées sont égales : $\sin(\pi - x) = \sin x$.

  $$
  \sin\frac{5\pi}{6} = \sin\left(\pi - \frac{\pi}{6}\right) = \sin\frac{\pi}{6} = \frac{1}{2}.
  $$

  > **3. Démarche.** Les points associés à $x$ et à $-x$ sont symétriques par rapport à l’axe des abscisses : ils ont la même abscisse, donc $\cos(-x) = \cos x$ (le cosinus est pair).

  $$
  \cos\left(-\frac{\pi}{4}\right) = \cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}.
  $$

  > **4. Démarche.** Avec cette même symétrie, les ordonnées sont opposées : $\sin(-x) = -\sin x$ (le sinus est impair).

  $$
  \sin\left(-\frac{\pi}{3}\right) = -\sin\frac{\pi}{3} = -\frac{\sqrt{3}}{2}.
  $$

  **Conclusion.** Les valeurs sont, dans l’ordre : $-\dfrac{1}{2}$ ; $\dfrac{1}{2}$ ; $\dfrac{\sqrt{2}}{2}$ ; $-\dfrac{\sqrt{3}}{2}$.

  **À retenir.** Inutile d’apprendre toutes les formules par cœur : on place le point sur le cercle, on repère son symétrique dans le premier quart, et on lit le signe. Le cosinus est l’abscisse, le sinus est l’ordonnée.
---
