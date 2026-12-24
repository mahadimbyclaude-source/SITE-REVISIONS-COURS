---
titre: Une fonction qui oscille autour d’une droite
type: application
notion: Étude de fonctions
difficulte: Moyen
ordre: 8

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = x + \cos x$, et $\mathcal{C}$ sa courbe.

  1. Calculer $f'(x)$. Montrer que $f$ est croissante sur $\R$.
  2. Montrer que, pour tout réel $x$, $x - 1 \leq f(x) \leq x + 1$. En déduire les limites de $f$ en $-\infty$ et en $+\infty$.
  3. Étudier la position de $\mathcal{C}$ par rapport à la droite $D$ d’équation $y = x$. En quels points $\mathcal{C}$ touche-t-elle la droite d’équation $y = x + 1$ ?
  4. Montrer que l’équation $f(x) = 0$ admet une unique solution $\alpha$ sur $\R$, que $\alpha \in \interff{-1}{0}$, puis donner un encadrement de $\alpha$ d’amplitude $10^{-2}$.

indices:
  - |
    $f'(x) = 1 - \sin x$, et $\sin x \leq 1$. Pour la question 2, encadre $\cos x$ entre $-1$ et $1$, puis utilise les théorèmes de comparaison.
  - |
    La position se lit sur le signe de $f(x) - x = \cos x$. Pour la question 4, applique le corollaire du théorème des valeurs intermédiaires.

correction: |
  > **1. Démarche.** On dérive et on compare la dérivée à $0$ grâce à l’encadrement du sinus.

  **Étape 1 : dérivée.** $f'(x) = 1 - \sin x$.

  **Étape 2 : signe.** Pour tout réel $x$, $\sin x \leq 1$, donc $f'(x) \geq 0$.

  **Conclusion.** $f$ est croissante sur $\R$.

  *Remarque :* $f'$ ne s’annule qu’en des points isolés (les $\dfrac{\pi}{2} + 2k\pi$), donc $f$ est même strictement croissante.

  > **2. Démarche.** $\cos x$ n’a pas de limite en l’infini, mais il est compris entre $-1$ et $1$ : on encadre $f(x)$ par deux fonctions affines, puis on utilise les théorèmes de comparaison.

  **Étape 1 : encadrement.** Pour tout réel $x$, $-1 \leq \cos x \leq 1$. On ajoute $x$ : $x - 1 \leq f(x) \leq x + 1$.

  **Étape 2 : limite en $+\infty$.** $f(x) \geq x - 1$, et $x - 1$ tend vers $+\infty$. Par comparaison, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **Étape 3 : limite en $-\infty$.** $f(x) \leq x + 1$, et $x + 1$ tend vers $-\infty$. Par comparaison, $\lim\limits_{x \to -\infty} f(x) = -\infty$.

  > **3. Démarche.** La position d’une courbe par rapport à une droite se lit sur le signe de la différence. Ici la différence est $\cos x$, qui change de signe sans cesse.

  **Étape 1 : différence avec $D$.** $f(x) - x = \cos x$. La position dépend du signe de $\cos x$ :

  - $\mathcal{C}$ est au-dessus de $D$ là où $\cos x > 0$, par exemple sur $\interoo{-\frac{\pi}{2}}{\frac{\pi}{2}}$ ;
  - $\mathcal{C}$ est en dessous de $D$ là où $\cos x < 0$, par exemple sur $\interoo{\frac{\pi}{2}}{\frac{3\pi}{2}}$ ;
  - $\mathcal{C}$ coupe $D$ là où $\cos x = 0$, aux points d’abscisse $\dfrac{\pi}{2} + k\pi$, avec $k \in \Z$.

  **Étape 2 : droite d’équation $y = x + 1$.**

  $$
  \begin{aligned}
  & f(x) = x + 1 \\
  \iff\ & \cos x = 1 \\
  \iff\ & x = 2k\pi, \quad k \in \Z.
  \end{aligned}
  $$

  **Conclusion.** $\mathcal{C}$ oscille autour de $D$, entre les droites d’équations $y = x - 1$ et $y = x + 1$. Elle touche cette dernière aux points d’abscisse $2k\pi$, avec $k \in \Z$.

  > **4. Démarche.** $f$ est continue et strictement croissante sur $\R$, de $-\infty$ à $+\infty$ : le corollaire du théorème des valeurs intermédiaires donne une unique solution. Pour la localiser, on cherche deux valeurs où $f$ change de signe.

  **Étape 1 : existence et unicité.** $f$ est continue et strictement croissante sur $\R$, de limites $-\infty$ en $-\infty$ et $+\infty$ en $+\infty$. Le nombre $0$ est compris entre ces limites. D’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = 0$ a une unique solution $\alpha$ sur $\R$.

  **Étape 2 : localisation.**

  $$
  \begin{aligned}
  f(-1) &= -1 + \cos 1 \approx -0{,}46 < 0 \\
  f(0) &= 0 + 1 = 1 > 0
  \end{aligned}
  $$

  Donc $\alpha \in \interff{-1}{0}$.

  **Étape 3 : balayage.** À la calculatrice (en radians), $f(-0{,}74) \approx -0{,}0015 < 0$ et $f(-0{,}73) \approx 0{,}015 > 0$.

  **Conclusion.** $-0{,}74 < \alpha < -0{,}73$.

  **À retenir.** Quand une fonction contient $\cos x$ ou $\sin x$ ajouté à autre chose, on l’encadre avec $-1 \leq \cos x \leq 1$ : cela donne les limites par comparaison et la position par rapport à une droite. Une fonction strictement croissante de $-\infty$ à $+\infty$ prend chaque valeur exactement une fois.
---
