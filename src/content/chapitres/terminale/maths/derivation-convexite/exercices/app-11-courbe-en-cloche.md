---
titre: Convexité de la courbe en cloche
type: application
notion: Convexité
difficulte: Moyen
ordre: 11

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \mathrm{e}^{-x^2}$. Sa courbe, en forme de cloche, joue un grand rôle en probabilités.

  1. Calculer $f'(x)$ et dresser le tableau de variations de $f$ (sans les limites).
  2. Montrer que $f''(x) = (4x^2 - 2)\,\mathrm{e}^{-x^2}$.
  3. Étudier la convexité de $f$.
  4. Montrer que la courbe de $f$ a deux points d’inflexion, dont on donnera les coordonnées exactes.
  5. Déterminer une équation de la tangente à la courbe au point d’inflexion d’abscisse positive, et montrer qu’elle coupe l’axe des abscisses au point d’abscisse $\sqrt{2}$.

indices:
  - |
    Question 2 : $f'(x) = -2x\,\mathrm{e}^{-x^2}$ est un produit ; dérive-le avec $(uv)' = u'v + uv'$.
  - |
    Question 3 : $4x^2 - 2 = 2(2x^2 - 1)$, qui s’annule pour $x^2 = \dfrac{1}{2}$, c’est-à-dire $x = \pm\dfrac{\sqrt{2}}{2}$.

correction: |
  > **1. Démarche.** On dérive avec $\left(\mathrm{e}^u\right)' = u'\,\mathrm{e}^u$, puis on étudie le signe.

  **Étape 1 : dérivée.** $u(x) = -x^2$ et $u'(x) = -2x$, donc $f'(x) = -2x\,\mathrm{e}^{-x^2}$.

  **Étape 2 : signe.** L’exponentielle est strictement positive : $f'(x)$ a le signe de $-2x$, positif si $x < 0$ et négatif si $x > 0$.

  **Étape 3 : maximum.** $f(0) = \mathrm{e}^0 = 1$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 0 & & +\infty \\
  \hline
  f'(x) & & + & 0 & - & \\
  \hline
   & & & 1 & & \\
  f & & \nearrow & & \searrow & \\
   & & & & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est croissante sur $\interof{-\infty}{0}$, décroissante sur $\interfo{0}{+\infty}$, et son maximum est $1$.

  > **2. Démarche.** $f'(x)$ est un produit : on applique $(uv)' = u'v + uv'$, puis on factorise par l’exponentielle.

  **Étape 1 : fonctions et dérivées.**

  $$
  \begin{aligned}
  u(x) &= -2x, & u'(x) &= -2 \\
  v(x) &= \mathrm{e}^{-x^2}, & v'(x) &= -2x\,\mathrm{e}^{-x^2}
  \end{aligned}
  $$

  **Étape 2 : calcul.**

  $$
  \begin{aligned}
  f''(x) &= -2\,\mathrm{e}^{-x^2} + (-2x) \times \left(-2x\,\mathrm{e}^{-x^2}\right) \\
  &= -2\,\mathrm{e}^{-x^2} + 4x^2\,\mathrm{e}^{-x^2} \\
  &= (4x^2 - 2)\,\mathrm{e}^{-x^2}.
  \end{aligned}
  $$

  > **3. Démarche.** $f''(x)$ a le signe du trinôme $4x^2 - 2$ : on cherche ses racines.

  **Étape 1 : racines.**

  $$
  \begin{aligned}
  & 4x^2 - 2 = 0 \\
  \iff\ & x^2 = \frac{1}{2} \\
  \iff\ & x = -\frac{\sqrt{2}}{2} \ \text{ou}\ x = \frac{\sqrt{2}}{2},
  \end{aligned}
  $$

  car $\dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$.

  **Étape 2 : signe.** Le coefficient $4$ est positif : le trinôme est positif à l’extérieur des racines.

  **Conclusion.**

  - $f$ est **convexe** sur $\interof{-\infty}{-\frac{\sqrt{2}}{2}}$ et sur $\interfo{\frac{\sqrt{2}}{2}}{+\infty}$.
  - $f$ est **concave** sur $\interff{-\frac{\sqrt{2}}{2}}{\frac{\sqrt{2}}{2}}$.

  > **4. Démarche.** Les points d’inflexion sont aux valeurs où $f''$ change de signe. On calcule leurs ordonnées.

  **Étape 1 : abscisses.** D’après la question 3, $f''$ change de signe en $-\dfrac{\sqrt{2}}{2}$ et en $\dfrac{\sqrt{2}}{2}$.

  **Étape 2 : ordonnées.** $\left(\dfrac{\sqrt{2}}{2}\right)^2 = \dfrac{2}{4} = \dfrac{1}{2}$, et le carré est le même pour l’opposé. L’ordonnée est donc $\mathrm{e}^{-\frac{1}{2}}$ dans les deux cas.

  **Conclusion.** Les points d’inflexion sont $\left(-\dfrac{\sqrt{2}}{2}\,;\,\mathrm{e}^{-\frac{1}{2}}\right)$ et $\left(\dfrac{\sqrt{2}}{2}\,;\,\mathrm{e}^{-\frac{1}{2}}\right)$.

  > **5. Démarche.** On écrit l’équation de la tangente avec $a = \dfrac{\sqrt{2}}{2}$, on factorise par $\mathrm{e}^{-\frac{1}{2}}$, puis on résout $y = 0$.

  **Étape 1 : coefficient directeur.** $f'(a) = -2 \times \dfrac{\sqrt{2}}{2} \times \mathrm{e}^{-\frac{1}{2}} = -\sqrt{2}\,\mathrm{e}^{-\frac{1}{2}}$.

  **Étape 2 : équation.** On utilise $\sqrt{2} \times \dfrac{\sqrt{2}}{2} = 1$ :

  $$
  \begin{aligned}
  y &= -\sqrt{2}\,\mathrm{e}^{-\frac{1}{2}}\left(x - \frac{\sqrt{2}}{2}\right) + \mathrm{e}^{-\frac{1}{2}} \\
  &= \mathrm{e}^{-\frac{1}{2}}\left(-\sqrt{2}\,x + 1 + 1\right) \\
  &= \mathrm{e}^{-\frac{1}{2}}\left(2 - \sqrt{2}\,x\right).
  \end{aligned}
  $$

  **Étape 3 : intersection avec l’axe des abscisses.** $\mathrm{e}^{-\frac{1}{2}} \neq 0$, donc :

  $$
  \begin{aligned}
  & y = 0 \\
  \iff\ & \sqrt{2}\,x = 2 \\
  \iff\ & x = \frac{2}{\sqrt{2}} = \sqrt{2}.
  \end{aligned}
  $$

  **Conclusion.** La tangente coupe l’axe des abscisses au point $\left(\sqrt{2}\,;\,0\right)$.

  **À retenir.** Une courbe en cloche est concave au centre et convexe sur les côtés. Ses points d’inflexion sont les endroits où la pente est la plus forte.
---
