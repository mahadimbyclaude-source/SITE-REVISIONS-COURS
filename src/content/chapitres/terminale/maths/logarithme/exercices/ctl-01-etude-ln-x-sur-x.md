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

  En $0$ : $\ln x \to -\infty$ et $\dfrac{1}{x} \to +\infty$, donc par produit $\lim\limits_{x \to 0^+} f(x) = -\infty$. La droite d’équation $x = 0$ est asymptote verticale à $\mathcal{C}$.

  En $+\infty$ : par croissances comparées, $\lim\limits_{x \to +\infty} \dfrac{\ln x}{x} = 0$. La droite d’équation $y = 0$ est asymptote horizontale à $\mathcal{C}$ en $+\infty$.

  > **2. Démarche.** On dérive le quotient, puis on étudie le signe : le dénominateur $x^2$ est positif, donc tout dépend du numérateur $1 - \ln x$, que l’on compare à $0$ grâce à la croissance de $\ln$.

  Avec $u(x) = \ln x$ et $v(x) = x$ :

  $$
  f'(x) = \frac{\frac{1}{x} \times x - \ln x \times 1}{x^2} = \frac{1 - \ln x}{x^2}.
  $$

  Comme $x^2 > 0$, $f'(x)$ a le signe de $1 - \ln x$, et $1 - \ln x > 0 \iff \ln x < 1 \iff x < \mathrm{e}$. De plus $f(\mathrm{e}) = \dfrac{\ln \mathrm{e}}{\mathrm{e}} = \dfrac{1}{\mathrm{e}}$.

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

  $f(x) = 0 \iff \ln x = 0 \iff x = 1$. La courbe coupe l’axe des abscisses au seul point d’abscisse $1$.

  $f(1) = 0$ et $f'(1) = \dfrac{1 - 0}{1} = 1$ : la tangente a pour équation $y = x - 1$.

  > **4. Démarche.** On dérive $f'$ en l’écrivant comme un quotient, on simplifie par $x$, puis on étudie le signe de $f''$ : un point d’inflexion correspond à un changement de signe de $f''$.

  Avec $u(x) = 1 - \ln x$, $u'(x) = -\dfrac{1}{x}$, $v(x) = x^2$ et $v'(x) = 2x$ :

  $$
  f''(x) = \frac{-\frac{1}{x} \times x^2 - (1 - \ln x) \times 2x}{x^4} = \frac{-x - 2x + 2x\ln x}{x^4} = \frac{2\ln x - 3}{x^3}.
  $$

  Comme $x^3 > 0$, $f''(x)$ a le signe de $2\ln x - 3$, qui est négatif pour $\ln x < \dfrac{3}{2}$, c’est-à-dire $x < \mathrm{e}^{\frac{3}{2}}$, et positif ensuite. La fonction $f$ est concave sur $\interof{0}{\mathrm{e}^{\frac{3}{2}}}$ et convexe sur $\interfo{\mathrm{e}^{\frac{3}{2}}}{+\infty}$.

  $f''$ s’annule en changeant de signe en un seul point : la courbe a un unique point d’inflexion, d’abscisse $\mathrm{e}^{\frac{3}{2}}$ et d’ordonnée $f\left(\mathrm{e}^{\frac{3}{2}}\right) = \dfrac{\frac{3}{2}}{\mathrm{e}^{\frac{3}{2}}} = \dfrac{3}{2}\mathrm{e}^{-\frac{3}{2}}$.

  > **5. Démarche.** On lit le tableau de variations intervalle par intervalle. Sur chaque intervalle où $f$ est continue et strictement monotone, le corollaire du théorème des valeurs intermédiaires dit si $m$ est atteint, et une seule fois. On additionne ensuite les solutions.

  - Sur $\interof{0}{\mathrm{e}}$, $f$ est continue, strictement croissante, et prend toutes les valeurs de $\interof{-\infty}{\frac{1}{\mathrm{e}}}$ : l’équation $f(x) = m$ y a une unique solution si $m \leq \dfrac{1}{\mathrm{e}}$, aucune sinon.
  - Sur $\interoo{\mathrm{e}}{+\infty}$, $f$ est continue, strictement décroissante, et prend toutes les valeurs de $\interoo{0}{\frac{1}{\mathrm{e}}}$ : une unique solution si $0 < m < \dfrac{1}{\mathrm{e}}$, aucune sinon.

  En regroupant :

  - si $m \leq 0$ : une solution (dans $\interof{0}{1}$) ;
  - si $0 < m < \dfrac{1}{\mathrm{e}}$ : deux solutions ;
  - si $m = \dfrac{1}{\mathrm{e}}$ : une solution, $x = \mathrm{e}$ ;
  - si $m > \dfrac{1}{\mathrm{e}}$ : aucune solution.

  > **6.a. Démarche.** On compare deux images en utilisant le sens de variation : sur un intervalle où $f$ est strictement décroissante, l’ordre des images est l’inverse de l’ordre des antécédents.

  On a $\mathrm{e} < \pi$, et ces deux nombres appartiennent à $\interfo{\mathrm{e}}{+\infty}$, où $f$ est strictement décroissante. Donc $f(\pi) < f(\mathrm{e})$.

  > **6.b. Démarche.** On écrit l’inégalité de la question précédente, on fait disparaître les dénominateurs, puis on reconnaît des logarithmes de puissances. La croissance de $\ln$ permet de conclure.

  $f(\pi) < f(\mathrm{e})$ s’écrit $\dfrac{\ln \pi}{\pi} < \dfrac{1}{\mathrm{e}}$. En multipliant par $\mathrm{e}\pi > 0$ : $\mathrm{e}\ln \pi < \pi$, c’est-à-dire $\ln\left(\pi^{\mathrm{e}}\right) < \pi = \ln\left(\mathrm{e}^\pi\right)$.

  La fonction $\ln$ étant strictement croissante, on conclut que $\pi^{\mathrm{e}} < \mathrm{e}^\pi$. (Avec la calculatrice : $\pi^{\mathrm{e}} \approx 22,46$ et $\mathrm{e}^\pi \approx 23,14$.)

  **À retenir.** Pour compter les solutions de $f(x) = m$, on applique le corollaire du théorème des valeurs intermédiaires sur chaque intervalle du tableau de variations, puis on regroupe selon $m$. Pour comparer deux puissances comme $a^b$ et $b^a$, on passe au logarithme : on compare alors $\dfrac{\ln a}{a}$ et $\dfrac{\ln b}{b}$.
---
