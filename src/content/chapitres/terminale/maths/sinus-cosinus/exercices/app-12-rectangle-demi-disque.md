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

  **Étape 1 : coordonnées.** $M(\cos\theta\,;\,\sin\theta)$ et $M'(-\cos\theta\,;\,\sin\theta)$. Sur $\interff{0}{\frac{\pi}{2}}$, $\cos\theta \geq 0$ et $\sin\theta \geq 0$.

  **Étape 2 : dimensions.** La largeur est $MM' = \cos\theta - (-\cos\theta) = 2\cos\theta$. La hauteur est l’ordonnée de $M$, $\sin\theta$.

  **Conclusion.** $A(\theta) = 2\cos\theta\sin\theta$.

  > **2. Démarche.** $A$ est un produit de $\cos$ et $\sin$ (à un facteur $2$ près) : on applique $(uv)' = u'v + uv'$.

  Avec $u(\theta) = \cos\theta$, $u'(\theta) = -\sin\theta$, $v(\theta) = \sin\theta$ et $v'(\theta) = \cos\theta$ :

  $$
  \begin{aligned}
  A'(\theta) &= 2(u'v + uv') \\
  &= 2\left(-\sin\theta \times \sin\theta + \cos\theta \times \cos\theta\right) \\
  &= 2\left(\cos^2\theta - \sin^2\theta\right).
  \end{aligned}
  $$

  > **3. Démarche.** On factorise la différence de deux carrés, puis on étudie le signe de chaque facteur avec les variations de $\cos$ et $\sin$ sur $\interff{0}{\frac{\pi}{2}}$.

  **Étape 1 : factorisation.** On utilise $a^2 - b^2 = (a - b)(a + b)$ :

  $$
  A'(\theta) = 2(\cos\theta - \sin\theta)(\cos\theta + \sin\theta).
  $$

  **Étape 2 : signe de $\cos\theta + \sin\theta$.** Sur $\interff{0}{\frac{\pi}{2}}$, ces deux nombres sont positifs et ne sont jamais nuls en même temps : la somme est strictement positive.

  **Étape 3 : signe de $\cos\theta - \sin\theta$.** Sur cet intervalle, $\cos$ est strictement décroissante, $\sin$ est strictement croissante, et $\cos\dfrac{\pi}{4} = \sin\dfrac{\pi}{4}$. Donc $\cos\theta > \sin\theta$ si $\theta < \dfrac{\pi}{4}$, et $\cos\theta < \sin\theta$ si $\theta > \dfrac{\pi}{4}$.

  **Conclusion.** $A'(\theta) > 0$ sur $\interfo{0}{\frac{\pi}{4}}$, $A'\left(\dfrac{\pi}{4}\right) = 0$, et $A'(\theta) < 0$ sur $\interof{\frac{\pi}{4}}{\frac{\pi}{2}}$.

  > **4. Démarche.** $A$ croît puis décroît : son maximum est atteint en $\dfrac{\pi}{4}$. On calcule l’aire et les dimensions avec les valeurs remarquables.

  **Étape 1 : variations.** $A$ est croissante sur $\interff{0}{\frac{\pi}{4}}$, puis décroissante sur $\interff{\frac{\pi}{4}}{\frac{\pi}{2}}$ : elle est maximale en $\dfrac{\pi}{4}$.

  **Étape 2 : aire maximale.**

  $$
  A\left(\frac{\pi}{4}\right) = 2 \times \frac{\sqrt{2}}{2} \times \frac{\sqrt{2}}{2} = 1.
  $$

  **Étape 3 : dimensions.** La largeur est $2\cos\dfrac{\pi}{4} = \sqrt{2}$, et la hauteur est $\sin\dfrac{\pi}{4} = \dfrac{\sqrt{2}}{2}$.

  **Conclusion.** L’aire maximale est $1$ unité d’aire. Le rectangle a alors une largeur de $\sqrt{2}$ et une hauteur de $\dfrac{\sqrt{2}}{2}$ : c’est la moitié du carré inscrit dans le cercle entier.

  **À retenir.** Dans un problème géométrique, paramétrer un point du cercle par $(\cos\theta\,;\,\sin\theta)$ transforme la recherche d’un optimum en l’étude d’une fonction trigonométrique. Pour le signe de $\cos^2\theta - \sin^2\theta$, on factorise en produit.
---
