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

  Ces points sont sur les axes. Le module est la distance à $O$, et l’argument se lit directement :

  | Nombre | Position | Module | Argument |
  | --- | --- | --- | --- |
  | $3$ | demi-axe réel positif | $3$ | $0$ |
  | $-5$ | demi-axe réel négatif | $5$ | $\pi$ |
  | $2\mathrm{i}$ | demi-axe imaginaire positif | $2$ | $\dfrac{\pi}{2}$ |
  | $-\mathrm{i}$ | demi-axe imaginaire négatif | $1$ | $-\dfrac{\pi}{2}$ |

  > **2. Démarche.** On calcule le module, puis le cosinus et le sinus de l’argument.

  **Pour $1 + \mathrm{i}$.** $r = \sqrt{1^2 + 1^2} = \sqrt{2}$. Un argument $\theta$ vérifie :

  $$
  \begin{cases} \cos\theta = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2} \\[4pt] \sin\theta = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2} \end{cases}
  $$

  Donc $\theta = \dfrac{\pi}{4}\;[2\pi]$.

  **Pour $2 - 2\mathrm{i}$.** $r = \sqrt{2^2 + (-2)^2} = \sqrt{8} = 2\sqrt{2}$. Un argument $\theta$ vérifie :

  $$
  \begin{cases} \cos\theta = \dfrac{2}{2\sqrt{2}} = \dfrac{\sqrt{2}}{2} \\[4pt] \sin\theta = \dfrac{-2}{2\sqrt{2}} = -\dfrac{\sqrt{2}}{2} \end{cases}
  $$

  Donc $\theta = -\dfrac{\pi}{4}\;[2\pi]$.

  > **3. Démarche.** Même méthode : le cosinus est négatif et le sinus positif, l’angle est dans le deuxième quadrant.

  **Étape 1 : module.** $r = \sqrt{(-1)^2 + \left(\sqrt{3}\right)^2} = \sqrt{4} = 2$.

  **Étape 2 : argument.**

  $$
  \begin{cases} \cos\theta = -\dfrac{1}{2} \\[4pt] \sin\theta = \dfrac{\sqrt{3}}{2} \end{cases}
  $$

  Le cosinus est négatif et le sinus positif : on cherche un angle entre $\dfrac{\pi}{2}$ et $\pi$. C’est $\pi - \dfrac{\pi}{3} = \dfrac{2\pi}{3}$.

  **Conclusion.** Le module est $2$ et un argument est $\dfrac{2\pi}{3}$.

  > **4. Démarche.** Cosinus et sinus sont tous les deux négatifs : troisième quadrant.

  **Étape 1 : module.** $r = \sqrt{\left(-\sqrt{3}\right)^2 + (-1)^2} = \sqrt{4} = 2$.

  **Étape 2 : argument.**

  $$
  \begin{cases} \cos\theta = -\dfrac{\sqrt{3}}{2} \\[4pt] \sin\theta = -\dfrac{1}{2} \end{cases}
  $$

  Les deux sont négatifs : on cherche un angle entre $-\pi$ et $-\dfrac{\pi}{2}$. C’est $-\pi + \dfrac{\pi}{6} = -\dfrac{5\pi}{6}$.

  **Conclusion.** Le module est $2$ et un argument est $-\dfrac{5\pi}{6}$ (ou $\dfrac{7\pi}{6}$, qui est le même à $2\pi$ près).

  **À retenir.** Pour trouver un argument, il faut le cosinus **et** le sinus : le cosinus seul laisse deux possibilités opposées. Un petit dessin permet de vérifier le quadrant.
---
