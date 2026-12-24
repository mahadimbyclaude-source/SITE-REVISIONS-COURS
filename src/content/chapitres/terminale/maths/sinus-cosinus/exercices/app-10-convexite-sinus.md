---
titre: Convexité de la fonction sinus
type: application
notion: Inégalités et convexité
difficulte: Moyen
ordre: 10

enonce: |
  1. Calculer la dérivée seconde de la fonction $\sin$ et étudier sa convexité sur $\interff{-\pi}{\pi}$. Montrer que l’origine $O$ est un point d’inflexion de sa courbe.
  2. Déterminer la tangente à la courbe de $\sin$ en $O$. En déduire que $\sin x \leq x$ pour tout $x \in \interff{0}{\pi}$.
  3. On note $A$ le point de la courbe d’abscisse $\dfrac{\pi}{2}$. Déterminer une équation de la droite $(OA)$. En déduire que, pour tout $x \in \interff{0}{\frac{\pi}{2}}$ :

     $$
     \frac{2}{\pi}x \leq \sin x \leq x.
     $$

  4. Vérifier cet encadrement pour $x = \dfrac{\pi}{6}$.

indices:
  - |
    $\sin'' = -\sin$. Sur $\interff{0}{\pi}$, $\sin x \geq 0$, donc la fonction est concave. Une fonction concave a sa courbe en dessous de ses tangentes.
  - |
    La courbe d’une fonction concave est **au-dessus** de ses cordes. La corde $[OA]$ relie $O(0\,;\,0)$ et $A\left(\dfrac{\pi}{2}\,;\,1\right)$.

correction: |
  > **1. Démarche.** La convexité se lit sur le signe de la dérivée seconde. Un point d’inflexion correspond à un changement de signe de la dérivée seconde.

  **Étape 1 : dérivées.** $\sin'(x) = \cos x$, puis $\sin''(x) = -\sin x$.

  **Étape 2 : signe de la dérivée seconde.**

  - Sur $\interff{-\pi}{0}$, $\sin x \leq 0$, donc $\sin''(x) \geq 0$ : $\sin$ est convexe.
  - Sur $\interff{0}{\pi}$, $\sin x \geq 0$, donc $\sin''(x) \leq 0$ : $\sin$ est concave.

  **Conclusion.** La dérivée seconde s’annule en $0$ en changeant de signe, et $\sin 0 = 0$ : l’origine $O$ est un point d’inflexion de la courbe.

  > **2. Démarche.** La tangente en $0$ se calcule avec $y = f'(0)(x - 0) + f(0)$. Sur un intervalle où la fonction est concave, la courbe est en dessous de ses tangentes.

  **Étape 1 : tangente en $O$.** $\sin 0 = 0$ et $\sin'(0) = \cos 0 = 1$. Son équation est $y = 1 \times (x - 0) + 0$, soit $y = x$.

  **Étape 2 : position.** $\sin$ est concave sur $\interff{0}{\pi}$ : sa courbe est en dessous de ses tangentes sur cet intervalle, donc en dessous de la droite d’équation $y = x$.

  **Conclusion.** Pour tout $x \in \interff{0}{\pi}$, $\sin x \leq x$.

  > **3. Démarche.** On calcule l’équation de la corde $(OA)$, qui passe par l’origine. Sur $\interff{0}{\frac{\pi}{2}}$, inclus dans l’intervalle de concavité, la courbe est au-dessus de la corde. On combine avec la question 2.

  **Étape 1 : équation de $(OA)$.** $A$ a pour coordonnées $\left(\dfrac{\pi}{2}\,;\,1\right)$. La droite passe par l’origine, et son coefficient directeur est :

  $$
  \frac{1 - 0}{\frac{\pi}{2} - 0} = \frac{2}{\pi}.
  $$

  Son équation est $y = \dfrac{2}{\pi}x$.

  **Étape 2 : position de la corde.** $\sin$ est concave sur $\interff{0}{\frac{\pi}{2}}$ : sa courbe est au-dessus de la corde $[OA]$. Donc $\sin x \geq \dfrac{2}{\pi}x$ sur cet intervalle.

  **Conclusion.** Avec la question 2, pour tout $x \in \interff{0}{\frac{\pi}{2}}$ :

  $$
  \frac{2}{\pi}x \leq \sin x \leq x.
  $$

  > **4. Démarche.** On remplace $x$ par $\dfrac{\pi}{6}$ dans les trois membres, et on compare les valeurs.

  **Étape 1 : calcul des trois membres.**

  $$
  \begin{aligned}
  \frac{2}{\pi} \times \frac{\pi}{6} &= \frac{1}{3} \approx 0{,}333 \\
  \sin\frac{\pi}{6} &= \frac{1}{2} = 0{,}5 \\
  \frac{\pi}{6} &\approx 0{,}524
  \end{aligned}
  $$

  **Conclusion.** On a bien $0{,}333 \leq 0{,}5 \leq 0{,}524$ : l’encadrement est vérifié.

  **À retenir.** La convexité donne deux inégalités à la fois : une fonction concave est en dessous de ses tangentes et au-dessus de ses cordes. Pour le sinus sur $\interff{0}{\frac{\pi}{2}}$, cela donne $\dfrac{2}{\pi}x \leq \sin x \leq x$.
---
