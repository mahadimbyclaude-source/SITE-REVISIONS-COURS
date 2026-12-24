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

  **Étape 1 : triangle rectangle.** Chaque bord de $10$ cm est l’hypoténuse d’un triangle rectangle. L’angle entre ce bord et la verticale est $\theta$.

  **Étape 2 : hauteur.** Le côté vertical est adjacent à l’angle $\theta$ : il mesure $10\cos\theta$. C’est la hauteur de la gouttière.

  **Étape 3 : largeur en haut.** Le côté horizontal est opposé à $\theta$ : il mesure $10\sin\theta$. Chaque bord élargit donc la gouttière de $10\sin\theta$ :

  $$
  10 + 2 \times 10\sin\theta = 10 + 20\sin\theta.
  $$

  **Conclusion.** La hauteur est $10\cos\theta$ et la largeur en haut est $10 + 20\sin\theta$ (en cm).

  > **2. Démarche.** On applique la formule de l’aire du trapèze, puis on teste les cas extrêmes pour vérifier que la formule a du sens.

  **Étape 1 : aire du trapèze.** C’est la somme des deux bases, multipliée par la hauteur, divisée par $2$ :

  $$
  \begin{aligned}
  A(\theta) &= \frac{(10 + 10 + 20\sin\theta) \times 10\cos\theta}{2} \\
  &= (10 + 10\sin\theta) \times 10\cos\theta \\
  &= 100\cos\theta\,(1 + \sin\theta).
  \end{aligned}
  $$

  **Étape 2 : cas extrêmes.**

  - $A(0) = 100 \times 1 \times (1 + 0) = 100$ : les bords sont verticaux, la section est un carré de $10$ cm de côté.
  - $A\left(\dfrac{\pi}{2}\right) = 100 \times 0 \times 2 = 0$ : les bords sont à l’horizontale, la gouttière ne contient rien.

  > **3. Démarche.** On dérive le produit, puis on utilise $\cos^2\theta = 1 - \sin^2\theta$ pour n’avoir plus que $\sin\theta$.

  **Étape 1 : dérivée du produit.** Avec $u(\theta) = \cos\theta$, $u'(\theta) = -\sin\theta$, $v(\theta) = 1 + \sin\theta$ et $v'(\theta) = \cos\theta$ :

  $$
  A'(\theta) = 100\left(-\sin\theta\,(1 + \sin\theta) + \cos^2\theta\right).
  $$

  **Étape 2 : une seule fonction trigonométrique.** On remplace $\cos^2\theta$ par $1 - \sin^2\theta$ :

  $$
  \begin{aligned}
  A'(\theta) &= 100\left(-\sin\theta - \sin^2\theta + 1 - \sin^2\theta\right) \\
  &= 100\left(1 - \sin\theta - 2\sin^2\theta\right).
  \end{aligned}
  $$

  > **4. Démarche.** L’expression est un trinôme en $X = \sin\theta$ : on le factorise grâce à ses racines, puis on étudie le signe de chaque facteur sur $\interff{0}{\frac{\pi}{2}}$.

  **Étape 1 : racines de $-2X^2 - X + 1$.** $\Delta = (-1)^2 - 4 \times (-2) \times 1 = 9$, donc les racines sont $\dfrac{1 - 3}{-4} = \dfrac{1}{2}$ et $\dfrac{1 + 3}{-4} = -1$.

  **Étape 2 : factorisation.**

  $$
  \begin{aligned}
  1 - X - 2X^2 &= -2(X + 1)\left(X - \frac{1}{2}\right) \\
  &= -(X + 1)(2X - 1).
  \end{aligned}
  $$

  Avec $X = \sin\theta$ : $A'(\theta) = -100(\sin\theta + 1)(2\sin\theta - 1)$.

  **Étape 3 : signe sur $\interff{0}{\frac{\pi}{2}}$.** $\sin\theta + 1 > 0$. $\sin$ est strictement croissante sur cet intervalle et $\sin\dfrac{\pi}{6} = \dfrac{1}{2}$ : $2\sin\theta - 1 < 0$ si $\theta < \dfrac{\pi}{6}$, et $2\sin\theta - 1 > 0$ si $\theta > \dfrac{\pi}{6}$.

  **Conclusion.** À cause du facteur $-100$, $A'(\theta) > 0$ sur $\interfo{0}{\frac{\pi}{6}}$, $A'\left(\dfrac{\pi}{6}\right) = 0$, et $A'(\theta) < 0$ sur $\interof{\frac{\pi}{6}}{\frac{\pi}{2}}$.

  > **5. Démarche.** $A$ croît puis décroît : le maximum est atteint en $\dfrac{\pi}{6}$. On calcule l’aire avec les valeurs remarquables.

  **Étape 1 : variations.** $A$ est croissante sur $\interff{0}{\frac{\pi}{6}}$, puis décroissante sur $\interff{\frac{\pi}{6}}{\frac{\pi}{2}}$ : elle est maximale en $\dfrac{\pi}{6}$.

  **Étape 2 : aire maximale.**

  $$
  \begin{aligned}
  A\left(\frac{\pi}{6}\right) &= 100 \times \frac{\sqrt{3}}{2} \times \left(1 + \frac{1}{2}\right) \\
  &= 50\sqrt{3} \times \frac{3}{2} \\
  &= 75\sqrt{3}.
  \end{aligned}
  $$

  **Conclusion.** L’aire est maximale pour $\theta = \dfrac{\pi}{6}$, c’est-à-dire $30°$. Elle est alors égale à $75\sqrt{3} \approx 129{,}9$ cm², soit environ $30\,\%$ de plus qu’avec des bords verticaux.

  > **6. Démarche.** Le volume d’un prisme est l’aire de la section multipliée par la longueur, avec des unités cohérentes.

  **Étape 1 : unités.** $4$ m $= 400$ cm.

  **Étape 2 : volume.** C’est l’aire de la section multipliée par la longueur :

  $$
  75\sqrt{3} \times 400 = 30\,000\sqrt{3} \approx 51\,962\ \text{cm}^3.
  $$

  **Étape 3 : conversion.** $1\,000$ cm³ $= 1$ L.

  **Conclusion.** La gouttière peut contenir au maximum environ $52$ litres d’eau.

  **À retenir.** Dans un problème de géométrie, on exprime les longueurs avec $\cos\theta$ et $\sin\theta$ dans des triangles rectangles. Pour le signe de la dérivée, on se ramène à une seule fonction trigonométrique (ici avec $\cos^2 = 1 - \sin^2$), puis on factorise le trinôme obtenu.
---
