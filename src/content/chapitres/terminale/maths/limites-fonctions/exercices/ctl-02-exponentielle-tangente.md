---
titre: L’exponentielle au-dessus de sa tangente
type: controle
difficulte: Moyen
duree_estimee: 35
chapitres_mobilises:
  - limites-fonctions
  - suites
  - Fonction exponentielle (Première)
ordre: 2

enonce: |
  Soit $f$ la fonction définie sur $\R$ par $f(x) = \mathrm{e}^x - x - 1$.

  1. Déterminer la limite de $f$ en $-\infty$.
  2. Déterminer la limite de $f$ en $+\infty$.
  3. Étudier les variations de $f$ et dresser son tableau de variations. En déduire que, pour tout réel $x$, $\mathrm{e}^x \geq x + 1$.
  4. Montrer que $\lim\limits_{x \to -\infty} \big(f(x) - (-x - 1)\big) = 0$. Que peut-on en déduire pour la courbe de $f$ et la droite d’équation $y = -x - 1$ ? Préciser leur position relative.
  5. En utilisant la question 3, montrer que, pour tout entier $n \geq 1$, $\left(1 + \dfrac{1}{n}\right)^n \leq \mathrm{e}$.

indices:
  - |
    Question 1 : il n’y a pas d’indétermination. Question 2 : forme « $\infty - \infty$ » ; factorise par $x$ et utilise les croissances comparées.
  - |
    Question 3 : $f'(x) = \mathrm{e}^x - 1$ s’annule en $0$. Le minimum de $f$ donne l’inégalité.
  - |
    Question 5 : applique l’inégalité de la question 3 à $x = \dfrac{1}{n}$, puis élève les deux membres, positifs, à la puissance $n$.

correction: |
  **1.** En $-\infty$, $\mathrm{e}^x$ tend vers $0$ et $-x - 1$ tend vers $+\infty$. Par somme, $\lim\limits_{x \to -\infty} f(x) = +\infty$.

  **2.** En $+\infty$, on a une forme « $\infty - \infty$ ». Pour $x > 0$ :

  $$
  f(x) = x\left(\frac{\mathrm{e}^x}{x} - 1 - \frac{1}{x}\right).
  $$

  Par croissances comparées, $\dfrac{\mathrm{e}^x}{x}$ tend vers $+\infty$, donc la parenthèse aussi. Par produit, $\lim\limits_{x \to +\infty} f(x) = +\infty$.

  **3.** $f$ est dérivable sur $\R$ et $f'(x) = \mathrm{e}^x - 1$. L’exponentielle est strictement croissante et $\mathrm{e}^0 = 1$, donc $f'(x) < 0$ pour $x < 0$, $f'(0) = 0$ et $f'(x) > 0$ pour $x > 0$. De plus, $f(0) = 1 - 0 - 1 = 0$.

  $$
  \begin{array}{|c|ccccc|}
  \hline
  x & -\infty & & 0 & & +\infty \\
  \hline
  f'(x) & & - & 0 & + & \\
  \hline
   & +\infty & & & & +\infty \\
  f & & \searrow & & \nearrow & \\
   & & & 0 & & \\
  \hline
  \end{array}
  $$

  La fonction $f$ admet un minimum égal à $0$ en $x = 0$. Donc, pour tout réel $x$, $f(x) \geq 0$, c’est-à-dire $\mathrm{e}^x \geq x + 1$.

  **4.** Pour tout réel $x$, $f(x) - (-x - 1) = \mathrm{e}^x$, et $\lim\limits_{x \to -\infty} \mathrm{e}^x = 0$. La droite d’équation $y = -x - 1$ est donc asymptote à la courbe de $f$ en $-\infty$.

  Comme $\mathrm{e}^x > 0$ pour tout réel $x$, la courbe de $f$ est toujours **au-dessus** de cette droite.

  **5.** Soit $n \geq 1$. D’après la question 3 avec $x = \dfrac{1}{n}$ :

  $$
  \mathrm{e}^{\frac{1}{n}} \geq 1 + \frac{1}{n} > 0.
  $$

  La fonction $t \mapsto t^n$ est croissante sur $\interfo{0}{+\infty}$, donc on peut élever les deux membres à la puissance $n$ : $\left(\mathrm{e}^{\frac{1}{n}}\right)^n \geq \left(1 + \dfrac{1}{n}\right)^n$. Or $\left(\mathrm{e}^{\frac{1}{n}}\right)^n = \mathrm{e}^{\frac{n}{n}} = \mathrm{e}$, d’où $\left(1 + \dfrac{1}{n}\right)^n \leq \mathrm{e}$.
---
