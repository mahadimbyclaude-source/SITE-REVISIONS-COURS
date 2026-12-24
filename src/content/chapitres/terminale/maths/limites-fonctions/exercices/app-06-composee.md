---
titre: Limite d’une fonction composée
type: application
notion: Composition
difficulte: Moyen
ordre: 6

enonce: |
  Déterminer les limites suivantes.

  1. $f(x) = \mathrm{e}^{1 - x}$, en $+\infty$ puis en $-\infty$.
  2. $g(x) = \sqrt{\dfrac{2x + 1}{x + 3}}$, en $+\infty$.
  3. $h(x) = \mathrm{e}^{\frac{1}{x^2}}$, en $0$ puis en $+\infty$.
  4. $k(x) = \dfrac{1}{1 + \mathrm{e}^{-x}}$, en $+\infty$ puis en $-\infty$.

indices:
  - |
    Repère la fonction « intérieure », pose $X$ égal à cette expression et cherche la limite de $X$. Il reste alors une limite de référence en $X$.
  - |
    Par exemple, pour $h$ en $0$ : $X = \dfrac{1}{x^2}$ tend vers $+\infty$, et $\lim\limits_{X \to +\infty} \mathrm{e}^X = +\infty$.

correction: |
  > **1. Démarche.** On pose $X$ égal à l’exposant. On cherche d’abord la limite de $X$, puis celle de $\mathrm{e}^X$.

  On pose $X = 1 - x$.

  - **En $+\infty$ :** $X$ tend vers $-\infty$, et $\lim\limits_{X \to -\infty} \mathrm{e}^X = 0$. Par composition, $\lim\limits_{x \to +\infty} f(x) = 0$.
  - **En $-\infty$ :** $X$ tend vers $+\infty$, et $\lim\limits_{X \to +\infty} \mathrm{e}^X = +\infty$. Par composition, $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  > **2. Démarche.** La fonction « intérieure » est un quotient, avec une forme indéterminée en $+\infty$. On la traite en premier.

  **Étape 1 : limite de l’intérieur.** Pour $x > 0$ :

  $$
  X = \frac{2x + 1}{x + 3} = \frac{x\left(2 + \frac{1}{x}\right)}{x\left(1 + \frac{3}{x}\right)} = \frac{2 + \frac{1}{x}}{1 + \frac{3}{x}}.
  $$

  Donc $X$ tend vers $2$.

  **Étape 2 : composition.** $\lim\limits_{X \to 2} \sqrt{X} = \sqrt{2}$.

  **Conclusion.** $\lim\limits_{x \to +\infty} g(x) = \sqrt{2}$.

  > **3. Démarche.** On pose $X = \dfrac{1}{x^2}$, et on étudie $X$ en $0$ puis en $+\infty$.

  - **En $0$ :** $x^2$ tend vers $0$ en restant positif, donc $X$ tend vers $+\infty$ et $\mathrm{e}^X$ aussi. $\lim\limits_{x \to 0} h(x) = +\infty$ : la droite d’équation $x = 0$ est asymptote verticale.
  - **En $+\infty$ :** $X$ tend vers $0$ et $\mathrm{e}^X$ tend vers $\mathrm{e}^0 = 1$. $\lim\limits_{x \to +\infty} h(x) = 1$ : la droite d’équation $y = 1$ est asymptote horizontale.

  > **4. Démarche.** On étudie d’abord $\mathrm{e}^{-x}$ par composition, puis le dénominateur, puis l’inverse.

  **Étape 1 : limite de $\mathrm{e}^{-x}$.** En $+\infty$, $-x$ tend vers $-\infty$ et $\mathrm{e}^{-x}$ tend vers $0$. En $-\infty$, $-x$ tend vers $+\infty$ et $\mathrm{e}^{-x}$ tend vers $+\infty$.

  **Étape 2 : quotient.**

  - **En $+\infty$ :** le dénominateur tend vers $1 + 0 = 1$, donc $\lim\limits_{x \to +\infty} k(x) = 1$.
  - **En $-\infty$ :** le dénominateur tend vers $+\infty$, donc $\lim\limits_{x \to -\infty} k(x) = 0$.

  **Conclusion.** La courbe de $k$ a deux asymptotes horizontales : $y = 1$ en $+\infty$ et $y = 0$ en $-\infty$.

  **À retenir.** Pour une fonction composée, on va de l’**intérieur vers l’extérieur**. On écrit toujours « on pose $X = \ldots$ », puis la limite de $X$, puis la limite de la fonction extérieure.
---
