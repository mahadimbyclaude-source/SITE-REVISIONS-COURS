---
titre: Résoudre des inéquations trigonométriques
type: application
notion: Inéquations trigonométriques
difficulte: Moyen
ordre: 7

enonce: |
  Résoudre les inéquations suivantes sur l’intervalle indiqué.

  1. $\cos x \geq \dfrac{1}{2}$ sur $\interff{-\pi}{\pi}$.
  2. $\sin x > \dfrac{\sqrt{2}}{2}$ sur $\interff{0}{2\pi}$.

indices:
  - |
    Piste générale : repère sur le cercle trigonométrique les points d’abscisse (pour $\cos$) ou d’ordonnée (pour $\sin$) qui conviennent.
  - |
    Plus précis : $\cos\dfrac{\pi}{3} = \dfrac{1}{2}$ et $\sin\dfrac{\pi}{4} = \sin\dfrac{3\pi}{4} = \dfrac{\sqrt{2}}{2}$.

correction: |
  > **1. Démarche.** On résout d’abord l’équation $\cos x = \dfrac{1}{2}$, qui donne les bornes. On regarde ensuite, sur le cercle, où l’**abscisse** est supérieure à $\dfrac{1}{2}$.

  **Étape 1 : équation.** Sur $\interff{-\pi}{\pi}$, $\cos x = \dfrac{1}{2} \iff x = -\dfrac{\pi}{3}$ ou $x = \dfrac{\pi}{3}$.

  **Étape 2 : lecture sur le cercle.** Les points d’abscisse supérieure ou égale à $\dfrac{1}{2}$ sont **à droite** de la droite verticale $x = \dfrac{1}{2}$ : c’est l’arc qui va de $-\dfrac{\pi}{3}$ à $\dfrac{\pi}{3}$ en passant par $0$.

  **Étape 3 : crochets.** L’inégalité est large, donc les bornes conviennent.

  **Conclusion.** $S = \interff{-\dfrac{\pi}{3}}{\dfrac{\pi}{3}}$.

  *Vérification :* pour $x = 0$, $\cos 0 = 1 \geq \dfrac{1}{2}$, et $0$ est bien dans l’intervalle.

  > **2. Démarche.** Même méthode avec le sinus : on regarde cette fois l’**ordonnée** des points.

  **Étape 1 : équation.** Sur $\interff{0}{2\pi}$, $\sin x = \dfrac{\sqrt{2}}{2} \iff x = \dfrac{\pi}{4}$ ou $x = \pi - \dfrac{\pi}{4} = \dfrac{3\pi}{4}$.

  **Étape 2 : lecture sur le cercle.** Les points d’ordonnée supérieure à $\dfrac{\sqrt{2}}{2}$ sont **au-dessus** de la droite horizontale $y = \dfrac{\sqrt{2}}{2}$ : c’est l’arc qui va de $\dfrac{\pi}{4}$ à $\dfrac{3\pi}{4}$ en passant par $\dfrac{\pi}{2}$.

  **Étape 3 : crochets.** L’inégalité est stricte, donc les bornes ne conviennent pas.

  **Conclusion.** $S = \interoo{\dfrac{\pi}{4}}{\dfrac{3\pi}{4}}$.

  **À retenir.** Pour une inéquation trigonométrique, un dessin du cercle est indispensable : cosinus supérieur à une valeur, on regarde à droite ; sinus supérieur à une valeur, on regarde en haut.
---
