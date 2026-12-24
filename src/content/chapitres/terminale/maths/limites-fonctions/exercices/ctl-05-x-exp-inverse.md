---
titre: Étude complète d’une fonction avec l’exponentielle de l’inverse
type: controle
difficulte: Très difficile
duree_estimee: 50
chapitres_mobilises:
  - limites-fonctions
  - Fonction exponentielle (Première)
ordre: 5

enonce: |
  Soit $f$ la fonction définie sur $\R \setminus \{0\}$ par $f(x) = x\,\mathrm{e}^{\frac{1}{x}}$, et $\mathcal{C}$ sa courbe représentative.

  1. Déterminer les limites de $f$ en $-\infty$ et en $+\infty$.
  2. Déterminer la limite de $f$ en $0$ à gauche.
  3. Déterminer la limite de $f$ en $0$ à droite. Interpréter graphiquement.
  4. Une asymptote oblique.
     1. Montrer que $\lim\limits_{x \to +\infty} \big(f(x) - x\big) = 1$ et $\lim\limits_{x \to -\infty} \big(f(x) - x\big) = 1$.
     2. En déduire que la droite $\mathcal{D}$ d’équation $y = x + 1$ est asymptote à $\mathcal{C}$ en $+\infty$ et en $-\infty$, c’est-à-dire que $f(x) - (x + 1)$ tend vers $0$.
  5. On admet que $f$ est dérivable sur $\R \setminus \{0\}$, avec $f'(x) = \mathrm{e}^{\frac{1}{x}} \times \dfrac{x - 1}{x}$. Dresser le tableau de variations complet de $f$.
  6. En déduire que, pour tout réel $x > 0$, $\mathrm{e}^{\frac{1}{x}} \geq \dfrac{\mathrm{e}}{x}$.

indices:
  - |
    Questions 1 et 2 : pose $X = \dfrac{1}{x}$ et regarde vers quoi tend $\mathrm{e}^X$. Question 3 : forme « $0 \times \infty$ » ; avec $X = \dfrac{1}{x}$, on a $f(x) = \dfrac{\mathrm{e}^X}{X}$.
  - |
    Question 4.a : $f(x) - x = x\left(\mathrm{e}^{\frac{1}{x}} - 1\right) = \dfrac{\mathrm{e}^X - 1}{X}$ avec $X = \dfrac{1}{x}$, qui tend vers $0$. Reconnais un taux d’accroissement de l’exponentielle en $0$.
  - |
    Question 5 : $\mathrm{e}^{\frac{1}{x}} > 0$, donc $f'(x)$ a le signe de $\dfrac{x - 1}{x}$ ; fais un tableau de signes. Question 6 : utilise le minimum de $f$ sur $\interoo{0}{+\infty}$.

correction: |
  > **1. Démarche.** On étudie d’abord l’exponentielle par composition, avec $X = \dfrac{1}{x}$, puis on multiplie par $x$.

  **Étape 1 : l’exponentielle.** En $-\infty$ comme en $+\infty$, $X = \dfrac{1}{x}$ tend vers $0$, donc $\mathrm{e}^{\frac{1}{x}}$ tend vers $\mathrm{e}^0 = 1$.

  **Étape 2 : le produit.** Le facteur $x$ donne le signe :

  $$
  \begin{aligned}
  \lim_{x \to -\infty} f(x) &= -\infty \\
  \lim_{x \to +\infty} f(x) &= +\infty
  \end{aligned}
  $$

  > **2. Démarche.** À gauche de $0$, $\dfrac{1}{x}$ est négatif et devient très grand en valeur absolue.

  **Étape 1 : l’exponentielle.** Quand $x$ tend vers $0$ avec $x < 0$, $\dfrac{1}{x}$ tend vers $-\infty$, donc $\mathrm{e}^{\frac{1}{x}}$ tend vers $0$.

  **Étape 2 : le produit.** $x$ tend aussi vers $0$ : il n’y a pas d’indétermination.

  **Conclusion.** $\lim\limits_{x \to 0^-} f(x) = 0 \times 0 = 0$.

  > **3. Démarche.** À droite de $0$, l’exponentielle tend vers $+\infty$ et $x$ vers $0$ : forme « $0 \times \infty$ ». On change de variable pour faire apparaître $\dfrac{\mathrm{e}^X}{X}$.

  **Étape 1 : changement de variable.** On pose $X = \dfrac{1}{x}$, donc $x = \dfrac{1}{X}$ :

  $$
  f(x) = \frac{1}{X} \times \mathrm{e}^X = \frac{\mathrm{e}^X}{X}.
  $$

  **Étape 2 : limite.** Quand $x$ tend vers $0$ avec $x > 0$, $X$ tend vers $+\infty$. Par croissances comparées, $\dfrac{\mathrm{e}^X}{X}$ tend vers $+\infty$.

  **Conclusion.** $\lim\limits_{x \to 0^+} f(x) = +\infty$ : la droite d’équation $x = 0$ est asymptote verticale à $\mathcal{C}$.

  > **4.a. Démarche.** On factorise $f(x) - x$ par $x$, puis on reconnaît un taux d’accroissement de l’exponentielle en $0$.

  **Étape 1 : transformation.** Pour $x \neq 0$, avec $X = \dfrac{1}{x}$ :

  $$
  \begin{aligned}
  f(x) - x &= x\left(\mathrm{e}^{\frac{1}{x}} - 1\right) \\
  &= \frac{\mathrm{e}^X - 1}{X}.
  \end{aligned}
  $$

  **Étape 2 : limite.** En $-\infty$ comme en $+\infty$, $X$ tend vers $0$. Or $\dfrac{\mathrm{e}^X - 1}{X} = \dfrac{\mathrm{e}^X - \mathrm{e}^0}{X - 0}$ est un taux d’accroissement : il tend vers $\exp'(0) = 1$.

  **Conclusion.** $f(x) - x$ tend vers $1$ en $-\infty$ et en $+\infty$.

  > **4.b. Démarche.** On fait apparaître $f(x) - x$ dans la différence avec la droite.

  $$
  f(x) - (x + 1) = \big(f(x) - x\big) - 1,
  $$

  qui tend vers $1 - 1 = 0$ en $-\infty$ et en $+\infty$.

  **Conclusion.** La droite $\mathcal{D}$ d’équation $y = x + 1$ est asymptote à $\mathcal{C}$ des deux côtés.

  > **5. Démarche.** L’exponentielle est positive : $f'(x)$ a le signe du quotient $\dfrac{x - 1}{x}$, que l’on étudie selon $x$.

  **Étape 1 : signe.**

  - Si $x < 0$ : $x - 1 < 0$ et $x < 0$, donc le quotient est positif.
  - Si $0 < x < 1$ : $x - 1 < 0$ et $x > 0$, donc le quotient est négatif.
  - Si $x > 1$ : $x - 1 > 0$ et $x > 0$, donc le quotient est positif. Il est nul en $1$.

  **Étape 2 : tableau.** $f(1) = 1 \times \mathrm{e}^1 = \mathrm{e}$. On ajoute les limites des questions 1 à 3 :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -\infty & & 0 & & 1 & & +\infty \\
  \hline
  f'(x) & & + & \| & - & 0 & + & \\
  \hline
   & & & 0 \;\|\; {+\infty} & & & & +\infty \\
  f & & \nearrow & \| & \searrow & & \nearrow & \\
   & -\infty & & & & \mathrm{e} & & \\
  \hline
  \end{array}
  $$

  **Conclusion.** $f$ est croissante sur $\interoo{-\infty}{0}$, décroissante sur $\interof{0}{1}$ et croissante sur $\interfo{1}{+\infty}$.

  > **6. Démarche.** On traduit l’inégalité demandée : en multipliant par $x > 0$, elle devient $f(x) \geq \mathrm{e}$. C’est une question de minimum.

  **Étape 1 : minimum.** D’après le tableau, sur $\interoo{0}{+\infty}$, le minimum de $f$ est $f(1) = \mathrm{e}$. Donc, pour tout $x > 0$ :

  $$
  x\,\mathrm{e}^{\frac{1}{x}} \geq \mathrm{e}.
  $$

  **Étape 2 : division.** On divise par $x > 0$, ce qui conserve l’ordre.

  **Conclusion.** Pour tout $x > 0$, $\mathrm{e}^{\frac{1}{x}} \geq \dfrac{\mathrm{e}}{x}$.

  **À retenir.** Quand $\dfrac{1}{x}$ apparaît, le changement de variable $X = \dfrac{1}{x}$ ramène souvent à une limite du cours. Une fonction peut avoir deux limites différentes à gauche et à droite d’une même valeur.
---
