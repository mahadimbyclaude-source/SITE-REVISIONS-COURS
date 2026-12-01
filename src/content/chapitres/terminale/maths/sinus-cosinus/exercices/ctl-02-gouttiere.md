---
titre: La gouttière de section maximale
type: controle
difficulte: Moyen
duree_estimee: 40
chapitres_mobilises:
  - sinus-cosinus
  - Second degré (Première)
ordre: 2

enonce: |
  On plie une plaque de métal de $30$ cm de large pour fabriquer une gouttière. La section est un trapèze : le fond mesure $10$ cm, et les deux bords, de $10$ cm chacun, font un angle $\theta$ avec la verticale, où $\theta \in \interff{0}{\frac{\pi}{2}}$.

  1. Montrer que la hauteur de la gouttière vaut $10\cos\theta$ et que sa largeur en haut vaut $10 + 20\sin\theta$ (en cm).
  2. En déduire que l’aire de la section est $A(\theta) = 100\cos\theta\,(1 + \sin\theta)$, en cm². Calculer $A(0)$ et $A\left(\dfrac{\pi}{2}\right)$, et interpréter.
  3. Montrer que $A'(\theta) = 100\left(1 - \sin\theta - 2\sin^2\theta\right)$.
  4. Factoriser $1 - X - 2X^2$, puis étudier le signe de $A'(\theta)$ sur $\interff{0}{\frac{\pi}{2}}$.
  5. Pour quel angle l’aire est-elle maximale ? Donner sa valeur exacte, puis une valeur approchée.
  6. La gouttière mesure $4$ m de long. Quel volume d’eau peut-elle contenir au maximum (en L) ?

indices:
  - |
    Chaque bord est l’hypoténuse d’un triangle rectangle d’angle $\theta$ au sommet du bas : le côté vertical vaut $10\cos\theta$ et le côté horizontal $10\sin\theta$. L’aire d’un trapèze est $\dfrac{(\text{petite base} + \text{grande base}) \times \text{hauteur}}{2}$.
  - |
    Pour $A'$, dérive le produit $\cos\theta\,(1 + \sin\theta)$, puis remplace $\cos^2\theta$ par $1 - \sin^2\theta$. Ensuite, $1 - X - 2X^2 = -(2X - 1)(X + 1)$.
  - |
    Sur $\interff{0}{\frac{\pi}{2}}$, $\sin$ est croissante et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$. Pour le volume, $1$ L $= 1\,000$ cm³.

correction: |
  > **1. Démarche.** On découpe la section : chaque bord incliné forme un triangle rectangle, dont on calcule les côtés avec le cosinus et le sinus de l’angle $\theta$.

  Chaque bord de $10$ cm est l’hypoténuse d’un triangle rectangle dont l’angle au sommet du bas vaut $\theta$ (angle avec la verticale). Le côté adjacent (vertical) vaut $10\cos\theta$ : c’est la hauteur de la gouttière. Le côté opposé (horizontal) vaut $10\sin\theta$ : chaque bord élargit la gouttière de $10\sin\theta$. La largeur en haut est donc $10 + 2 \times 10\sin\theta = 10 + 20\sin\theta$.

  > **2. Démarche.** On applique la formule de l’aire du trapèze, puis on teste les cas extrêmes pour vérifier que la formule a du sens.

  $$
  A(\theta) = \frac{\left(10 + 10 + 20\sin\theta\right) \times 10\cos\theta}{2} = (10 + 10\sin\theta) \times 10\cos\theta,
  $$

  soit $A(\theta) = 100\cos\theta\,(1 + \sin\theta)$.

  $A(0) = 100$ : les bords sont verticaux, la section est un carré de $10$ cm de côté. $A\left(\dfrac{\pi}{2}\right) = 0$ : la plaque est à plat, la gouttière ne contient rien.

  > **3. Démarche.** On dérive le produit, puis on utilise $\cos^2\theta = 1 - \sin^2\theta$ pour n’avoir plus que $\sin\theta$.

  $$
  A'(\theta) = 100\left(-\sin\theta\,(1 + \sin\theta) + \cos^2\theta\right).
  $$

  En remplaçant $\cos^2\theta$ par $1 - \sin^2\theta$ :

  $$
  A'(\theta) = 100\left(-\sin\theta - \sin^2\theta + 1 - \sin^2\theta\right) = 100\left(1 - \sin\theta - 2\sin^2\theta\right).
  $$

  > **4. Démarche.** L’expression est un trinôme en $X = \sin\theta$ : on le factorise grâce à ses racines, puis on étudie le signe de chaque facteur sur $\interff{0}{\frac{\pi}{2}}$.

  Le trinôme $-2X^2 - X + 1$ a pour racines $-1$ et $\dfrac{1}{2}$ (on vérifie : $-2 + 1 + 1 = 0$ et $-\dfrac{1}{2} - \dfrac{1}{2} + 1 = 0$), donc $1 - X - 2X^2 = -2(X + 1)\left(X - \dfrac{1}{2}\right) = -(X + 1)(2X - 1)$. Ainsi :

  $$
  A'(\theta) = -100\,(\sin\theta + 1)(2\sin\theta - 1).
  $$

  Sur $\interff{0}{\frac{\pi}{2}}$, $\sin\theta + 1 > 0$. Comme $\sin$ est croissante sur cet intervalle et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$, on a $2\sin\theta - 1 < 0$ pour $\theta < \dfrac{\pi}{6}$ et $> 0$ pour $\theta > \dfrac{\pi}{6}$. Donc $A'(\theta) > 0$ sur $\interfo{0}{\frac{\pi}{6}}$ et $A'(\theta) < 0$ sur $\interof{\frac{\pi}{6}}{\frac{\pi}{2}}$.

  > **5. Démarche.** $A$ croît puis décroît : le maximum est atteint en $\dfrac{\pi}{6}$. On calcule l’aire avec les valeurs remarquables.

  L’aire est maximale pour $\theta = \dfrac{\pi}{6}$ (soit $30°$), et vaut :

  $$
  A\left(\frac{\pi}{6}\right) = 100 \times \frac{\sqrt{3}}{2} \times \left(1 + \frac{1}{2}\right) = 75\sqrt{3} \approx 129,9.
  $$

  L’aire maximale est donc d’environ $129,9$ cm². C’est environ $30\,\%$ de plus qu’avec des bords verticaux.

  > **6. Démarche.** Le volume d’un prisme est l’aire de la section multipliée par la longueur, avec des unités cohérentes.

  $4$ m $= 400$ cm, donc le volume maximal est $75\sqrt{3} \times 400 = 30\,000\sqrt{3} \approx 51\,962$ cm³, soit environ $52$ litres.

  **À retenir.** Dans un problème de géométrie, on exprime les longueurs avec $\cos\theta$ et $\sin\theta$ dans des triangles rectangles. Pour le signe de la dérivée, on se ramène à une seule fonction trigonométrique (ici avec $\cos^2 = 1 - \sin^2$), puis on factorise le trinôme obtenu.
---
