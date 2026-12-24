---
titre: Étude complète d’une fonction avec exponentielle
type: controle
difficulte: Moyen
duree_estimee: 45
chapitres_mobilises:
  - derivation-convexite
  - limites-fonctions
ordre: 1

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = (x + 1)\,\mathrm{e}^{-x}$, et $\mathcal{C}$ sa courbe représentative.

  1. Déterminer la limite de $f$ en $-\infty$, puis en $+\infty$. Interpréter graphiquement la limite en $+\infty$.
  2. Montrer que $f'(x) = -x\,\mathrm{e}^{-x}$ pour tout réel $x$, puis dresser le tableau de variations de $f$.
  3. En déduire que, pour tout réel $x$, $x + 1 \leq \mathrm{e}^x$.
  4. Montrer que $f''(x) = (x - 1)\,\mathrm{e}^{-x}$. Étudier la convexité de $f$ et montrer que $\mathcal{C}$ admet un point d’inflexion $I$, dont on donnera les coordonnées.
  5. Montrer que la tangente $T$ à $\mathcal{C}$ en $I$ a pour équation $y = \dfrac{3 - x}{\mathrm{e}}$.
  6. Préciser la position de $\mathcal{C}$ par rapport à $T$. En déduire que, pour tout $x \geq 1$, $(x + 1)\,\mathrm{e}^{-x} \geq \dfrac{3 - x}{\mathrm{e}}$.

indices:
  - |
    Question 1 : en $+\infty$, développe $f(x) = x\,\mathrm{e}^{-x} + \mathrm{e}^{-x}$ et utilise les croissances comparées : $\lim\limits_{x \to +\infty} x\,\mathrm{e}^{-x} = 0$.
  - |
    Question 2 : la dérivée de $\mathrm{e}^{-x}$ est $-\mathrm{e}^{-x}$. Factorise par $\mathrm{e}^{-x}$. Question 3 : quel est le maximum de $f$ ?
  - |
    Question 6 : sur un intervalle où $f$ est convexe, la courbe est au-dessus de ses tangentes ; là où elle est concave, en dessous.

correction: |
  > **1. Démarche.** En $-\infty$, on étudie chaque facteur. En $+\infty$, forme « $\infty \times 0$ » : on développe pour utiliser les croissances comparées.

  **Étape 1 : en $-\infty$.** $x + 1$ tend vers $-\infty$. Comme $-x$ tend vers $+\infty$, $\mathrm{e}^{-x}$ tend vers $+\infty$. Par produit, $\lim\limits_{x \to -\infty} f(x) = -\infty$.

  **Étape 2 : en $+\infty$.** $f(x) = x\,\mathrm{e}^{-x} + \mathrm{e}^{-x}$. Par croissances comparées, $x\,\mathrm{e}^{-x} = \dfrac{x}{\mathrm{e}^x}$ tend vers $0$, et $\mathrm{e}^{-x}$ aussi. Par somme, $\lim\limits_{x \to +\infty} f(x) = 0$.

  **Conclusion.** L’axe des abscisses, d’équation $y = 0$, est asymptote horizontale à $\mathcal{C}$ en $+\infty$.

  > **2. Démarche.** On dérive un produit, on factorise par $\mathrm{e}^{-x}$, puis on étudie le signe de $-x$.

  **Étape 1 : dérivée.** Avec $u(x) = x + 1$ et $v(x) = \mathrm{e}^{-x}$, on a $u'(x) = 1$ et $v'(x) = -\mathrm{e}^{-x}$ :

  $$
  \begin{aligned}
  f'(x) &= 1 \times \mathrm{e}^{-x} + (x + 1) \times \left(-\mathrm{e}^{-x}\right) \\
  &= \mathrm{e}^{-x}(1 - x - 1) \\
  &= -x\,\mathrm{e}^{-x}.
  \end{aligned}
  $$

  **Étape 2 : signe et maximum.** $\mathrm{e}^{-x} > 0$, donc $f'(x)$ a le signe de $-x$ : positif avant $0$, négatif après. De plus, $f(0) = 1 \times \mathrm{e}^0 = 1$.

  **Conclusion.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 0 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & \\
  \hline
   & & & 1 & & \\
  f & & \nearrow & & \searrow & \\
   & -\infty & & & & 0 \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** On traduit le maximum de $f$ par une inégalité, puis on fait disparaître $\mathrm{e}^{-x}$ en multipliant par $\mathrm{e}^x$.

  **Étape 1 : maximum.** D’après le tableau, pour tout réel $x$, $f(x) \leq 1$, c’est-à-dire $(x + 1)\,\mathrm{e}^{-x} \leq 1$.

  **Étape 2 : multiplication.** $\mathrm{e}^x > 0$ et $\mathrm{e}^{-x} \times \mathrm{e}^x = 1$.

  **Conclusion.** Pour tout réel $x$, $x + 1 \leq \mathrm{e}^x$.

  > **4. Démarche.** On dérive $f'(x) = -x\,\mathrm{e}^{-x}$ comme un produit, puis on étudie le signe de $f''$.

  **Étape 1 : dérivée seconde.**

  $$
  \begin{aligned}
  f''(x) &= -1 \times \mathrm{e}^{-x} + (-x) \times \left(-\mathrm{e}^{-x}\right) \\
  &= -\mathrm{e}^{-x} + x\,\mathrm{e}^{-x} \\
  &= (x - 1)\,\mathrm{e}^{-x}.
  \end{aligned}
  $$

  **Étape 2 : convexité.** $f''(x)$ a le signe de $x - 1$. Donc $f$ est **concave** sur $\interof{-\infty}{1}$ et **convexe** sur $\interfo{1}{+\infty}$.

  **Étape 3 : point d’inflexion.** $f''$ s’annule en changeant de signe en $1$, et $f(1) = 2\,\mathrm{e}^{-1} = \dfrac{2}{\mathrm{e}}$.

  **Conclusion.** $\mathcal{C}$ admet un point d’inflexion : $I\left(1\,;\,\dfrac{2}{\mathrm{e}}\right)$.

  > **5. Démarche.** On utilise $y = f'(1)(x - 1) + f(1)$.

  $f'(1) = -1 \times \mathrm{e}^{-1} = -\dfrac{1}{\mathrm{e}}$. Donc :

  $$
  \begin{aligned}
  y &= -\frac{1}{\mathrm{e}}(x - 1) + \frac{2}{\mathrm{e}} \\
  &= \frac{-x + 1 + 2}{\mathrm{e}} \\
  &= \frac{3 - x}{\mathrm{e}}.
  \end{aligned}
  $$

  > **6. Démarche.** On relie la convexité à la position par rapport à la tangente, puis on écrit cette position sous forme d’inégalité.

  **Étape 1 : position.**

  - Sur $\interof{-\infty}{1}$, $f$ est concave : $\mathcal{C}$ est en dessous de $T$.
  - Sur $\interfo{1}{+\infty}$, $f$ est convexe : $\mathcal{C}$ est au-dessus de $T$.

  **Étape 2 : inégalité.** Pour $x \geq 1$, « au-dessus » signifie que $f(x)$ est supérieur ou égal à l’ordonnée du point de $T$ de même abscisse.

  **Conclusion.** Pour tout $x \geq 1$, $(x + 1)\,\mathrm{e}^{-x} \geq \dfrac{3 - x}{\mathrm{e}}$.

  **À retenir.** Une étude complète suit toujours le même ordre : limites, dérivée, variations, dérivée seconde, convexité, inflexion, tangente. Chaque inégalité demandée se lit dans l’un de ces résultats.
---
