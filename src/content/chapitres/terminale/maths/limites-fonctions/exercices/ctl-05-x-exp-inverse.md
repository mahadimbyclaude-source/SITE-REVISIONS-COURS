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
  **1.** On pose $X = \dfrac{1}{x}$. En $\pm\infty$, $X$ tend vers $0$, donc $\mathrm{e}^{\frac{1}{x}}$ tend vers $\mathrm{e}^0 = 1$ par composition. Par produit :

  $$
  \lim_{x \to -\infty} f(x) = -\infty
  \qquad\text{et}\qquad
  \lim_{x \to +\infty} f(x) = +\infty.
  $$

  **2.** Quand $x$ tend vers $0$ avec $x < 0$, $X = \dfrac{1}{x}$ tend vers $-\infty$, donc $\mathrm{e}^{\frac{1}{x}}$ tend vers $0$. Comme $x$ tend aussi vers $0$, par produit $\lim\limits_{x \to 0^-} f(x) = 0$.

  **3.** Quand $x$ tend vers $0$ avec $x > 0$, on a une forme « $0 \times \infty$ ». Avec $X = \dfrac{1}{x}$, on a $x = \dfrac{1}{X}$ et :

  $$
  f(x) = \frac{1}{X}\,\mathrm{e}^X = \frac{\mathrm{e}^X}{X}.
  $$

  Quand $x$ tend vers $0^+$, $X$ tend vers $+\infty$, et par croissances comparées $\dfrac{\mathrm{e}^X}{X}$ tend vers $+\infty$. Donc $\lim\limits_{x \to 0^+} f(x) = +\infty$ : la droite d’équation $x = 0$ est asymptote verticale à $\mathcal{C}$.

  **4.a.** Pour $x \neq 0$, avec $X = \dfrac{1}{x}$ :

  $$
  f(x) - x = x\left(\mathrm{e}^{\frac{1}{x}} - 1\right) = \frac{\mathrm{e}^X - 1}{X}.
  $$

  Quand $x$ tend vers $+\infty$ ou vers $-\infty$, $X$ tend vers $0$. Or $\dfrac{\mathrm{e}^X - 1}{X} = \dfrac{\mathrm{e}^X - \mathrm{e}^0}{X - 0}$ est le taux d’accroissement de l’exponentielle entre $0$ et $X$ : il tend vers $\exp'(0) = 1$. Donc $f(x) - x$ tend vers $1$ en $+\infty$ et en $-\infty$.

  **4.b.** On en déduit que $f(x) - (x + 1) = \big(f(x) - x\big) - 1$ tend vers $1 - 1 = 0$ en $+\infty$ et en $-\infty$ : la droite $\mathcal{D}$ d’équation $y = x + 1$ est asymptote à $\mathcal{C}$ des deux côtés.

  **5.** Comme $\mathrm{e}^{\frac{1}{x}} > 0$, $f'(x)$ a le signe de $\dfrac{x - 1}{x}$ :

  - si $x < 0$ : $x - 1 < 0$ et $x < 0$, donc $f'(x) > 0$ ;
  - si $0 < x < 1$ : $x - 1 < 0$ et $x > 0$, donc $f'(x) < 0$ ;
  - si $x > 1$ : $f'(x) > 0$, et $f'(1) = 0$.

  De plus $f(1) = 1 \times \mathrm{e}^1 = \mathrm{e}$. Avec les limites des questions 1 à 3 :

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

  La fonction $f$ est croissante sur $\interoo{-\infty}{0}$, décroissante sur $\interof{0}{1}$ et croissante sur $\interfo{1}{+\infty}$.

  **6.** D’après le tableau, sur $\interoo{0}{+\infty}$, $f$ admet un minimum égal à $\mathrm{e}$ en $x = 1$. Donc, pour tout $x > 0$, $x\,\mathrm{e}^{\frac{1}{x}} \geq \mathrm{e}$. En divisant par $x > 0$, on obtient $\mathrm{e}^{\frac{1}{x}} \geq \dfrac{\mathrm{e}}{x}$.
---
