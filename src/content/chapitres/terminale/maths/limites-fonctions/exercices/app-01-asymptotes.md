---
titre: Lire des limites et trouver les asymptotes
type: application
notion: Limites et asymptotes
difficulte: Facile
ordre: 1

enonce: |
  Une fonction $f$, définie sur $\R \setminus \{2\}$, a les limites suivantes.

  | Quand $x$ tend vers… | $-\infty$ | $2$, avec $x < 2$ | $2$, avec $x > 2$ | $+\infty$ |
  | --- | --- | --- | --- | --- |
  | $f(x)$ tend vers… | $1$ | $-\infty$ | $+\infty$ | $1$ |

  1. Quelles asymptotes la courbe de $f$ admet-elle ? Donner leurs équations.
  2. On admet que $f(x) = 1 + \dfrac{1}{x - 2}$. Retrouver les quatre limites par le calcul.
  3. Étudier la position de la courbe de $f$ par rapport à son asymptote horizontale.

indices:
  - |
    Une limite finie $\ell$ en $\pm\infty$ donne une asymptote horizontale $y = \ell$ ; une limite infinie en un réel $a$ donne une asymptote verticale $x = a$.
  - |
    Pour la position, étudie le signe de $f(x) - 1 = \dfrac{1}{x - 2}$, selon que $x < 2$ ou $x > 2$.

correction: |
  **1.** Comme $\lim\limits_{x \to -\infty} f(x) = 1$ et $\lim\limits_{x \to +\infty} f(x) = 1$, la droite d’équation $y = 1$ est asymptote horizontale à la courbe en $-\infty$ et en $+\infty$.

  Comme $f(x)$ tend vers $\pm\infty$ quand $x$ tend vers $2$, la droite d’équation $x = 2$ est asymptote verticale.

  **2.** En $\pm\infty$ : $x - 2$ tend vers $\pm\infty$, donc $\dfrac{1}{x - 2}$ tend vers $0$, et $f(x)$ tend vers $1$.

  En $2$ : le numérateur vaut $1$ et le dénominateur $x - 2$ tend vers $0$.

  - Si $x < 2$, alors $x - 2 < 0$, donc $\lim\limits_{x \to 2^-} \dfrac{1}{x - 2} = -\infty$ et $\lim\limits_{x \to 2^-} f(x) = -\infty$.
  - Si $x > 2$, alors $x - 2 > 0$, donc $\lim\limits_{x \to 2^+} \dfrac{1}{x - 2} = +\infty$ et $\lim\limits_{x \to 2^+} f(x) = +\infty$.

  **3.** Pour tout $x \neq 2$, $f(x) - 1 = \dfrac{1}{x - 2}$, du signe de $x - 2$.

  - Sur $\interoo{-\infty}{2}$, $f(x) - 1 < 0$ : la courbe est **en dessous** de la droite $y = 1$.
  - Sur $\interoo{2}{+\infty}$, $f(x) - 1 > 0$ : la courbe est **au-dessus** de la droite $y = 1$.
---
