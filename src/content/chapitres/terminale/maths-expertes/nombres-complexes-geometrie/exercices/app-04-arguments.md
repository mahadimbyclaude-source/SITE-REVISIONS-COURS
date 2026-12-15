---
titre: Déterminer des arguments
type: application
notion: Argument et forme trigonométrique
difficulte: Facile
ordre: 4

enonce: |
  Déterminer le module et un argument de chacun des nombres complexes suivants.

  1. $3$, $\;-5$, $\;2\mathrm{i}$, $\;-\mathrm{i}$
  2. $1 + \mathrm{i}$ et $2 - 2\mathrm{i}$
  3. $-1 + \mathrm{i}\sqrt{3}$
  4. $-\sqrt{3} - \mathrm{i}$

indices:
  - |
    Pour les réels et les imaginaires purs, place le point : il est sur un axe, et l’angle se lit directement.
  - |
    Sinon, calcule $r = |z|$, puis $\cos\theta = \dfrac{a}{r}$ et $\sin\theta = \dfrac{b}{r}$. Les signes de $\cos\theta$ et $\sin\theta$ indiquent le quadrant.

correction: |
  > **1. Démarche.** Ces points sont sur les axes : on lit l’angle entre $\vec{u}$ et $\overrightarrow{OM}$.

  - $3$ : module $3$, argument $0$ (demi-axe réel positif).
  - $-5$ : module $5$, argument $\pi$ (demi-axe réel négatif).
  - $2\mathrm{i}$ : module $2$, argument $\dfrac{\pi}{2}$.
  - $-\mathrm{i}$ : module $1$, argument $-\dfrac{\pi}{2}$.

  > **2. Démarche.** On calcule le module, puis le cosinus et le sinus de l’argument.

  Pour $1 + \mathrm{i}$ : $r = \sqrt{2}$, $\cos\theta = \sin\theta = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$, donc $\theta = \dfrac{\pi}{4}\;[2\pi]$.

  Pour $2 - 2\mathrm{i}$ : $r = \sqrt{8} = 2\sqrt{2}$, $\cos\theta = \dfrac{2}{2\sqrt{2}} = \dfrac{\sqrt{2}}{2}$ et $\sin\theta = -\dfrac{\sqrt{2}}{2}$, donc $\theta = -\dfrac{\pi}{4}\;[2\pi]$.

  > **3. Démarche.** Même méthode : le cosinus est négatif et le sinus positif, l’angle est dans le deuxième quadrant.

  $r = \sqrt{1 + 3} = 2$, $\cos\theta = -\dfrac{1}{2}$ et $\sin\theta = \dfrac{\sqrt{3}}{2}$, donc $\theta = \dfrac{2\pi}{3}\;[2\pi]$.

  > **4. Démarche.** Cosinus et sinus sont tous les deux négatifs : troisième quadrant.

  $r = \sqrt{3 + 1} = 2$, $\cos\theta = -\dfrac{\sqrt{3}}{2}$ et $\sin\theta = -\dfrac{1}{2}$, donc $\theta = -\dfrac{5\pi}{6}\;[2\pi]$ (ou $\dfrac{7\pi}{6}$, ce qui est la même chose à $2\pi$ près).

  Conclusion : les modules sont $3$, $5$, $2$, $1$, $\sqrt{2}$, $2\sqrt{2}$, $2$, $2$ et les arguments $0$, $\pi$, $\dfrac{\pi}{2}$, $-\dfrac{\pi}{2}$, $\dfrac{\pi}{4}$, $-\dfrac{\pi}{4}$, $\dfrac{2\pi}{3}$, $-\dfrac{5\pi}{6}$, à $2\pi$ près.

  **À retenir.** Pour trouver un argument, il faut le cosinus **et** le sinus : le cosinus seul laisse deux possibilités opposées. Un petit dessin permet de vérifier le quadrant.
---
