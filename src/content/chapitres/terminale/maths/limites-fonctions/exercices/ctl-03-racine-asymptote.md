---
titre: Une fonction avec une racine carrée et son asymptote
type: controle
difficulte: Difficile
duree_estimee: 40
chapitres_mobilises:
  - limites-fonctions
ordre: 3

enonce: |
  Soit $f$ la fonction définie par $f(x) = \sqrt{x^2 + x} - x$.

  1. Justifier que $f$ est définie sur $\interof{-\infty}{-1} \cup \interfo{0}{+\infty}$.
  2. Déterminer la limite de $f$ en $-\infty$.
  3. Déterminer la limite de $f$ en $+\infty$. Interpréter graphiquement.
  4. Montrer que, pour tout $x \geq 0$, $f(x) < \dfrac{1}{2}$. Que peut-on en déduire pour la courbe de $f$ ?
  5. Soit $g$ la fonction définie sur le même ensemble par $g(x) = \mathrm{e}^{f(x)}$. Déterminer les limites de $g$ en $-\infty$ et en $+\infty$.

indices:
  - |
    Question 1 : étudie le signe de $x^2 + x = x(x + 1)$. Question 2 : en $-\infty$, $-x$ tend vers $+\infty$ ; y a-t-il une indétermination ?
  - |
    Question 3 : quantité conjuguée, puis $\sqrt{x^2 + x} = x\sqrt{1 + \frac{1}{x}}$ pour $x > 0$. Tu dois trouver $\dfrac{1}{2}$.
  - |
    Question 4 : avec l’écriture de la question 3, $f(x) < \dfrac{1}{2}$ équivaut à $x < \sqrt{x^2 + x}$. Les deux membres sont positifs : compare leurs carrés.

correction: |
  **1.** $f(x)$ existe si et seulement si $x^2 + x \geq 0$. Or $x^2 + x = x(x + 1)$ est un trinôme de racines $-1$ et $0$, positif à l’extérieur des racines. Donc $f$ est définie sur $\interof{-\infty}{-1} \cup \interfo{0}{+\infty}$.

  **2.** En $-\infty$, $x^2 + x$ tend vers $+\infty$ (terme de plus haut degré), donc $\sqrt{x^2 + x}$ tend vers $+\infty$ par composition. De plus $-x$ tend vers $+\infty$. Par somme, $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  **3.** En $+\infty$, on a une forme « $\infty - \infty$ ». Pour $x > 0$, on multiplie et on divise par $\sqrt{x^2 + x} + x > 0$ :

  $$
  f(x) = \frac{(x^2 + x) - x^2}{\sqrt{x^2 + x} + x} = \frac{x}{\sqrt{x^2 + x} + x}.
  $$

  Pour $x > 0$, $\sqrt{x^2 + x} = \sqrt{x^2\left(1 + \frac{1}{x}\right)} = x\sqrt{1 + \frac{1}{x}}$, donc :

  $$
  f(x) = \frac{x}{x\left(\sqrt{1 + \frac{1}{x}} + 1\right)} = \frac{1}{\sqrt{1 + \frac{1}{x}} + 1}.
  $$

  Par composition, $\sqrt{1 + \frac{1}{x}}$ tend vers $1$. Donc $\lim\limits_{x \to +\infty} f(x) = \dfrac{1}{2}$ : la droite d’équation $y = \dfrac{1}{2}$ est asymptote horizontale à la courbe de $f$ en $+\infty$.

  **4.** Pour $x = 0$, $f(0) = 0 < \dfrac{1}{2}$. Pour $x > 0$, d’après la question 3, $f(x) = \dfrac{x}{\sqrt{x^2 + x} + x}$ avec un dénominateur strictement positif. Donc :

  $$
  f(x) < \frac{1}{2} \iff 2x < \sqrt{x^2 + x} + x \iff x < \sqrt{x^2 + x}.
  $$

  Les deux membres de la dernière inégalité sont positifs, et la fonction carré est strictement croissante sur $\interfo{0}{+\infty}$ : elle équivaut à $x^2 < x^2 + x$, soit $0 < x$, ce qui est vrai.

  Ainsi $f(x) < \dfrac{1}{2}$ pour tout $x \geq 0$ : sur $\interfo{0}{+\infty}$, la courbe de $f$ est **en dessous** de son asymptote d’équation $y = \dfrac{1}{2}$.

  **5.** On pose $X = f(x)$.

  - En $-\infty$, $X$ tend vers $+\infty$ (question 2) et $\lim\limits_{X \to +\infty} \mathrm{e}^X = +\infty$. Donc $\lim\limits_{x \to -\infty} g(x) = +\infty$.
  - En $+\infty$, $X$ tend vers $\dfrac{1}{2}$ (question 3) et $\lim\limits_{X \to \frac{1}{2}} \mathrm{e}^X = \mathrm{e}^{\frac{1}{2}} = \sqrt{\mathrm{e}}$. Donc $\lim\limits_{x \to +\infty} g(x) = \sqrt{\mathrm{e}}$.
---
