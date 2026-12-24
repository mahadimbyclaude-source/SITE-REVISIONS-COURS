---
titre: Étude de ln x sur x, et comparaison de deux nombres
type: controle
difficulte: Difficile
duree_estimee: 50
chapitres_mobilises:
  - logarithme
  - limites-fonctions
  - derivation-convexite
ordre: 1

enonce: |
  Soit $f$ la fonction définie sur $\interoo{0}{+\infty}$ par $f(x) = \dfrac{\ln x}{x}$, et $\mathcal{C}$ sa courbe dans un repère.

  1. Déterminer les limites de $f$ en $0$ et en $+\infty$. Interpréter graphiquement.
  2. Montrer que $f'(x) = \dfrac{1 - \ln x}{x^2}$ et dresser le tableau de variations de $f$.
  3. Résoudre $f(x) = 0$. Déterminer une équation de la tangente à $\mathcal{C}$ au point d’abscisse $1$.
  4. Montrer que $f''(x) = \dfrac{2\ln x - 3}{x^3}$. En déduire que $\mathcal{C}$ admet un unique point d’inflexion, dont on donnera les coordonnées exactes.
  5. Selon les valeurs du réel $m$, déterminer le nombre de solutions de l’équation $f(x) = m$ sur $\interoo{0}{+\infty}$.
  6. On veut comparer les nombres $\mathrm{e}^\pi$ et $\pi^{\mathrm{e}}$, sans calculatrice.
     1. Justifier que $f(\pi) < f(\mathrm{e})$.
     2. En déduire que $\pi^{\mathrm{e}} < \mathrm{e}^\pi$.

indices:
  - |
    En $0$, ce n’est pas une forme indéterminée. En $+\infty$, utilise les croissances comparées. Pour $f'$, applique la formule du quotient ; le signe de $f'(x)$ est celui de $1 - \ln x$.
  - |
    Pour la question 5, découpe $\interoo{0}{+\infty}$ en $\interof{0}{\mathrm{e}}$ et $\interoo{\mathrm{e}}{+\infty}$, et applique sur chacun le corollaire du théorème des valeurs intermédiaires. Distingue $m \leq 0$, $0 < m < \dfrac{1}{\mathrm{e}}$, $m = \dfrac{1}{\mathrm{e}}$ et $m > \dfrac{1}{\mathrm{e}}$.
  - |
    Pour la question 6, utilise que $\pi > \mathrm{e}$ et que $f$ est strictement décroissante sur $\interfo{\mathrm{e}}{+\infty}$. Puis multiplie par $\mathrm{e}\pi > 0$ et utilise $a\ln b = \ln\left(b^a\right)$.

correction: |
  > **1. Démarche.** On cherche la limite de chaque morceau, et on vérifie s’il y a une forme indéterminée. Une limite infinie en un réel donne une asymptote verticale ; une limite finie en l’infini, une asymptote horizontale.

  **En $0$.** On écrit $f(x) = \ln x \times \dfrac{1}{x}$. Quand $x$ tend vers $0^+$, $\ln x$ tend vers $-\infty$ et $\dfrac{1}{x}$ tend vers $+\infty$. Par produit, $\lim\limits_{x \to 0^+} f(x) = -\infty$.

  **En $+\infty$.** Par croissances comparées, $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x} = 0$.

  **Conclusion.** La droite d’équation $x = 0$ est asymptote verticale à $\mathcal{C}$, et la droite d’équation $y = 0$ est asymptote horizontale à $\mathcal{C}$ en $+\infty$.

  > **2. Démarche.** On dérive le quotient, puis on étudie le signe : le dénominateur $x^2$ est positif, donc tout dépend du numérateur $1 - \ln x$, que l’on compare à $0$ grâce à la croissance de $\ln$.

  **Étape 1 : dérivée.** Avec $u(x) = \ln x$, $u'(x) = \dfrac{1}{x}$, $v(x) = x$ et $v'(x) = 1$ :

  $$
  \begin{aligned}
  f'(x) &= \frac{\frac{1}{x} \times x - \ln x \times 1}{x^2} \\
  &= \frac{1 - \ln x}{x^2}.
  \end{aligned}
  $$

  **Étape 2 : signe.** $x^2 > 0$, donc $f'(x)$ a le signe de $1 - \ln x$ :

  $$
  \begin{aligned}
  1 - \ln x > 0 &\iff \ln x < 1 \\
  &\iff x < \mathrm{e}.
  \end{aligned}
  $$

  **Étape 3 : maximum.** $f(\mathrm{e}) = \dfrac{\ln \mathrm{e}}{\mathrm{e}} = \dfrac{1}{\mathrm{e}}$.

  **Conclusion.**

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & 0 & & \mathrm{e} & & +\infty \\
  \hline
  f'(x) & \| & + & 0 & - & \\
  \hline
   & \| & & \frac{1}{\mathrm{e}} & & \\
  f & \| & \nearrow & & \searrow & \\
   & \|\;-\infty & & & & 0 \\
  \hline
  \end{array}
  $$

  > **3. Démarche.** Un quotient est nul quand son numérateur est nul. Pour la tangente, on calcule $f(1)$ et $f'(1)$ et on applique $y = f'(a)(x - a) + f(a)$.

  **Étape 1 : équation.** Le dénominateur $x$ n’est pas nul :

  $$
  \begin{aligned}
  f(x) = 0 &\iff \ln x = 0 \\
  &\iff x = 1.
  \end{aligned}
  $$

  **Étape 2 : tangente.** $f(1) = 0$ et $f'(1) = \dfrac{1 - \ln 1}{1^2} = 1$, donc $y = 1 \times (x - 1) + 0$.

  **Conclusion.** L’équation $f(x) = 0$ a pour unique solution $1$. La tangente à $\mathcal{C}$ au point d’abscisse $1$ a pour équation $y = x - 1$.

  > **4. Démarche.** On dérive $f'$ en l’écrivant comme un quotient, on simplifie par $x$, puis on étudie le signe de $f''$ : un point d’inflexion correspond à un changement de signe de $f''$.

  **Étape 1 : dérivée seconde.** Avec $u(x) = 1 - \ln x$, $u'(x) = -\dfrac{1}{x}$, $v(x) = x^2$ et $v'(x) = 2x$ :

  $$
  \begin{aligned}
  f''(x) &= \frac{-\frac{1}{x} \times x^2 - (1 - \ln x) \times 2x}{x^4} \\
  &= \frac{-x - 2x + 2x\ln x}{x^4} \\
  &= \frac{x(2\ln x - 3)}{x^4} \\
  &= \frac{2\ln x - 3}{x^3}.
  \end{aligned}
  $$

  **Étape 2 : signe.** $x^3 > 0$, donc $f''(x)$ a le signe de $2\ln x - 3$ :

  $$
  \begin{aligned}
  2\ln x - 3 > 0 &\iff \ln x > \frac{3}{2} \\
  &\iff x > \mathrm{e}^{\frac{3}{2}}.
  \end{aligned}
  $$

  $f$ est concave sur $\interof{0}{\mathrm{e}^{\frac{3}{2}}}$ et convexe sur $\interfo{\mathrm{e}^{\frac{3}{2}}}{+\infty}$.

  **Étape 3 : ordonnée du point.**

  $$
  f\left(\mathrm{e}^{\frac{3}{2}}\right) = \frac{\ln\left(\mathrm{e}^{\frac{3}{2}}\right)}{\mathrm{e}^{\frac{3}{2}}} = \frac{3}{2}\mathrm{e}^{-\frac{3}{2}}.
  $$

  **Conclusion.** $f''$ s’annule en changeant de signe une seule fois : $\mathcal{C}$ a un unique point d’inflexion, de coordonnées $\left(\mathrm{e}^{\frac{3}{2}}\,;\,\dfrac{3}{2}\mathrm{e}^{-\frac{3}{2}}\right)$.

  > **5. Démarche.** On lit le tableau de variations intervalle par intervalle. Sur chaque intervalle où $f$ est continue et strictement monotone, le corollaire du théorème des valeurs intermédiaires dit si $m$ est atteint, et une seule fois. On additionne ensuite les solutions.

  **Étape 1 : sur $\interof{0}{\mathrm{e}}$.** $f$ est continue et strictement croissante, de $-\infty$ à $\dfrac{1}{\mathrm{e}}$. L’équation $f(x) = m$ a une unique solution si $m \leq \dfrac{1}{\mathrm{e}}$, et aucune sinon.

  **Étape 2 : sur $\interoo{\mathrm{e}}{+\infty}$.** $f$ est continue et strictement décroissante, de $\dfrac{1}{\mathrm{e}}$ (exclu) à $0$ (exclu). L’équation a une unique solution si $0 < m < \dfrac{1}{\mathrm{e}}$, et aucune sinon.

  **Conclusion.** On additionne les solutions des deux intervalles :

  | Valeur de $m$ | Nombre de solutions |
  | --- | --- |
  | $m \leq 0$ | $1$ (dans $\interof{0}{1}$) |
  | $0 < m < \dfrac{1}{\mathrm{e}}$ | $2$ |
  | $m = \dfrac{1}{\mathrm{e}}$ | $1$ (c’est $x = \mathrm{e}$) |
  | $m > \dfrac{1}{\mathrm{e}}$ | $0$ |

  > **6.a. Démarche.** On compare deux images en utilisant le sens de variation : sur un intervalle où $f$ est strictement décroissante, l’ordre des images est l’inverse de l’ordre des antécédents.

  **Étape 1 : intervalle.** $\mathrm{e} \approx 2{,}72$ et $\pi \approx 3{,}14$, donc $\mathrm{e} < \pi$. Ces deux nombres sont dans $\interfo{\mathrm{e}}{+\infty}$.

  **Étape 2 : sens de variation.** $f$ est strictement décroissante sur cet intervalle, donc elle change l’ordre.

  **Conclusion.** $f(\pi) < f(\mathrm{e})$.

  > **6.b. Démarche.** On écrit l’inégalité de la question précédente, on fait disparaître les dénominateurs, puis on reconnaît des logarithmes de puissances. La croissance de $\ln$ permet de conclure.

  **Étape 1 : écrire l’inégalité.** $f(\pi) = \dfrac{\ln \pi}{\pi}$ et $f(\mathrm{e}) = \dfrac{1}{\mathrm{e}}$, donc $\dfrac{\ln \pi}{\pi} < \dfrac{1}{\mathrm{e}}$.

  **Étape 2 : supprimer les dénominateurs.** On multiplie par $\mathrm{e}\pi > 0$ : $\mathrm{e}\ln \pi < \pi$.

  **Étape 3 : reconnaître des logarithmes.** $\mathrm{e}\ln \pi = \ln\left(\pi^{\mathrm{e}}\right)$ et $\pi = \ln\left(\mathrm{e}^\pi\right)$. Donc $\ln\left(\pi^{\mathrm{e}}\right) < \ln\left(\mathrm{e}^\pi\right)$.

  **Conclusion.** $\ln$ est strictement croissante, donc $\pi^{\mathrm{e}} < \mathrm{e}^\pi$.

  *Vérification :* à la calculatrice, $\pi^{\mathrm{e}} \approx 22{,}46$ et $\mathrm{e}^\pi \approx 23{,}14$.

  **À retenir.** Pour compter les solutions de $f(x) = m$, on applique le corollaire du théorème des valeurs intermédiaires sur chaque intervalle du tableau de variations, puis on regroupe selon $m$. Pour comparer deux puissances comme $a^b$ et $b^a$, on passe au logarithme : on compare alors $\dfrac{\ln a}{a}$ et $\dfrac{\ln b}{b}$.
---
