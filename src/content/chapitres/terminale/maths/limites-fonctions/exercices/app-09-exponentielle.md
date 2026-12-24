---
titre: Limites avec l’exponentielle sans indétermination
type: application
notion: Exponentielle et croissances comparées
difficulte: Facile
ordre: 9

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = \mathrm{e}^x + x^2$, en $+\infty$ puis en $-\infty$.
  2. $g(x) = 3 - 2\,\mathrm{e}^{-x}$, en $+\infty$ puis en $-\infty$.
  3. $h(x) = (x - 1)\,\mathrm{e}^x$, en $+\infty$.
  4. $k(x) = \dfrac{1}{\mathrm{e}^x - 1}$, en $0$, à gauche et à droite.

indices:
  - |
    Rappelle-toi : $\lim\limits_{x \to +\infty} \mathrm{e}^x = +\infty$ et $\lim\limits_{x \to -\infty} \mathrm{e}^x = 0$. Pour $\mathrm{e}^{-x}$, pose $X = -x$.
  - |
    Pour $k$, $\mathrm{e}^x - 1$ tend vers $0$ en $0$. Son signe : $\mathrm{e}^x > 1$ si $x > 0$ et $\mathrm{e}^x < 1$ si $x < 0$.

correction: |
  > **1. Démarche.** On cherche la limite de chaque terme, puis on conclut par somme.

  - **En $+\infty$ :** $\mathrm{e}^x$ tend vers $+\infty$ et $x^2$ aussi. Par somme, $\lim\limits_{x \to +\infty} f(x) = +\infty$.
  - **En $-\infty$ :** $\mathrm{e}^x$ tend vers $0$ et $x^2$ tend vers $+\infty$. Par somme, $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  > **2. Démarche.** On étudie d’abord $\mathrm{e}^{-x}$ par composition, puis on multiplie par $-2$ et on ajoute $3$.

  - **En $+\infty$ :** $-x$ tend vers $-\infty$, donc $\mathrm{e}^{-x}$ tend vers $0$ et $-2\,\mathrm{e}^{-x}$ aussi. Par somme, $\lim\limits_{x \to +\infty} g(x) = 3$. La droite d’équation $y = 3$ est asymptote horizontale en $+\infty$.
  - **En $-\infty$ :** $-x$ tend vers $+\infty$, donc $\mathrm{e}^{-x}$ tend vers $+\infty$. En multipliant par $-2 < 0$, $-2\,\mathrm{e}^{-x}$ tend vers $-\infty$. Par somme, $\lim\limits_{x \to -\infty} g(x) = -\infty$.

  > **3. Démarche.** C’est un produit de deux facteurs qui tendent vers $+\infty$ : pas d’indétermination.

  En $+\infty$, $x - 1$ tend vers $+\infty$ et $\mathrm{e}^x$ aussi.

  **Conclusion.** Par produit, $\lim\limits_{x \to +\infty} h(x) = +\infty$.

  > **4. Démarche.** En $0$, le dénominateur tend vers $0$ et le numérateur vaut $1$ : la limite est infinie. On cherche le signe de $\mathrm{e}^x - 1$.

  **Étape 1 : signe du dénominateur.** La fonction exponentielle est strictement croissante et $\mathrm{e}^0 = 1$. Donc $\mathrm{e}^x > 1$ si $x > 0$, et $\mathrm{e}^x < 1$ si $x < 0$.

  **Étape 2 : limites.**

  - À droite de $0$, $\mathrm{e}^x - 1$ tend vers $0$ en restant positif : $\lim\limits_{x \to 0^+} k(x) = +\infty$.
  - À gauche de $0$, il tend vers $0$ en restant négatif : $\lim\limits_{x \to 0^-} k(x) = -\infty$.

  **Conclusion.** La droite d’équation $x = 0$ est asymptote verticale à la courbe de $k$.

  **À retenir.** Deux limites à connaître par cœur : $\mathrm{e}^x$ tend vers $+\infty$ en $+\infty$ et vers $0$ en $-\infty$. Pour $\mathrm{e}^{-x}$, c’est l’inverse.
---
