---
titre: Le plus grand rectangle dans un demi-disque
type: application
notion: Modélisation
difficulte: Moyen
ordre: 12

enonce: |
  Dans un repère orthonormé, on considère le demi-cercle de centre $O$ et de rayon $1$ situé au-dessus de l’axe des abscisses. Pour $\theta \in \interff{0}{\frac{\pi}{2}}$, on note $M$ le point du demi-cercle de coordonnées $(\cos\theta\,;\,\sin\theta)$, et $M'$ son symétrique par rapport à l’axe des ordonnées. On construit le rectangle dont $[MM']$ est un côté et dont le côté opposé est sur l’axe des abscisses.

  1. Exprimer la largeur, la hauteur, puis l’aire $A(\theta)$ du rectangle en fonction de $\theta$.
  2. Montrer que $A'(\theta) = 2\left(\cos^2\theta - \sin^2\theta\right)$.
  3. Étudier le signe de $A'(\theta)$ sur $\interff{0}{\frac{\pi}{2}}$.
  4. En déduire l’aire maximale et les dimensions du rectangle correspondant.

indices:
  - |
    $M'$ a pour coordonnées $(-\cos\theta\,;\,\sin\theta)$ : la largeur est la distance $MM'$ et la hauteur est l’ordonnée de $M$. Pour la dérivée, $A(\theta) = 2\cos\theta\sin\theta$ est un produit.
  - |
    $\cos^2\theta - \sin^2\theta = (\cos\theta - \sin\theta)(\cos\theta + \sin\theta)$. Sur $\interff{0}{\frac{\pi}{2}}$, $\cos$ décroît, $\sin$ croît, et ils sont égaux en $\dfrac{\pi}{4}$.

correction: |
  > **1. Démarche.** On lit les dimensions sur les coordonnées : la largeur est l’écart entre les abscisses de $M$ et $M'$, la hauteur est l’ordonnée commune de $M$ et $M'$.

  $M(\cos\theta\,;\,\sin\theta)$ et $M'(-\cos\theta\,;\,\sin\theta)$, avec $\cos\theta \geq 0$ et $\sin\theta \geq 0$ sur $\interff{0}{\frac{\pi}{2}}$. La largeur est $MM' = 2\cos\theta$, la hauteur est $\sin\theta$, donc :

  $$
  A(\theta) = 2\cos\theta\sin\theta.
  $$

  > **2. Démarche.** $A$ est un produit de $\cos$ et $\sin$ (à un facteur $2$ près) : on applique $(uv)' = u'v + uv'$.

  $$
  A'(\theta) = 2\left(-\sin\theta \times \sin\theta + \cos\theta \times \cos\theta\right) = 2\left(\cos^2\theta - \sin^2\theta\right).
  $$

  > **3. Démarche.** On factorise la différence de deux carrés, puis on étudie le signe de chaque facteur avec les variations de $\cos$ et $\sin$ sur $\interff{0}{\frac{\pi}{2}}$.

  $A'(\theta) = 2(\cos\theta - \sin\theta)(\cos\theta + \sin\theta)$.

  - Sur $\interff{0}{\frac{\pi}{2}}$, $\cos\theta + \sin\theta > 0$ (deux nombres positifs qui ne sont jamais nuls en même temps).
  - $\cos$ est décroissante et $\sin$ croissante sur cet intervalle, et $\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4}$. Donc $\cos\theta - \sin\theta > 0$ pour $\theta < \dfrac{\pi}{4}$ et $< 0$ pour $\theta > \dfrac{\pi}{4}$.

  Ainsi $A'(\theta) > 0$ sur $\interfo{0}{\frac{\pi}{4}}$, $A'\left(\dfrac{\pi}{4}\right) = 0$, et $A'(\theta) < 0$ sur $\interof{\frac{\pi}{4}}{\frac{\pi}{2}}$.

  > **4. Démarche.** $A$ croît puis décroît : son maximum est atteint en $\dfrac{\pi}{4}$. On calcule l’aire et les dimensions avec les valeurs remarquables.

  $$
  A\left(\frac{\pi}{4}\right) = 2 \times \frac{\sqrt{2}}{2} \times \frac{\sqrt{2}}{2} = 1.
  $$

  L’aire maximale vaut $1$ (en unités d’aire). Le rectangle correspondant a pour largeur $2\cos\dfrac{\pi}{4} = \sqrt{2}$ et pour hauteur $\sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$ : sa largeur est le double de sa hauteur. C’est la moitié du carré inscrit dans le cercle entier.

  **À retenir.** Dans un problème géométrique, paramétrer un point du cercle par $(\cos\theta\,;\,\sin\theta)$ transforme la recherche d’un optimum en l’étude d’une fonction trigonométrique. Pour le signe de $\cos^2\theta - \sin^2\theta$, on factorise en produit.
---
