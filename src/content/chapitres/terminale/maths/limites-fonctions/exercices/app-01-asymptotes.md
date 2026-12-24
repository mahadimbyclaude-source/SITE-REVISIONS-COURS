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
  > **1. Démarche.** On traduit chaque limite en droite asymptote : une limite **finie en l’infini** donne une asymptote horizontale ; une limite **infinie en un réel** donne une asymptote verticale.

  **Étape 1 : en l’infini.** $\lim\limits_{x \to -\infty} f(x) = 1$ et $\lim\limits_{x \to +\infty} f(x) = 1$.

  **Étape 2 : en $2$.** $f(x)$ tend vers $-\infty$ à gauche et vers $+\infty$ à droite.

  **Conclusion.** La courbe admet deux asymptotes :

  - la droite d’équation $y = 1$, asymptote horizontale en $-\infty$ et en $+\infty$ ;
  - la droite d’équation $x = 2$, asymptote verticale.

  > **2. Démarche.** On étudie d’abord $x - 2$, puis son inverse, et enfin on ajoute $1$.

  **Étape 1 : en l’infini.** Quand $x$ tend vers $-\infty$ ou vers $+\infty$, $x - 2$ aussi. Son inverse $\dfrac{1}{x - 2}$ tend vers $0$. Donc :

  $$
  \begin{aligned}
  \lim_{x \to -\infty} f(x) &= 1 + 0 = 1 \\
  \lim_{x \to +\infty} f(x) &= 1 + 0 = 1
  \end{aligned}
  $$

  **Étape 2 : à gauche de $2$.** $x - 2$ tend vers $0$ en restant négatif, donc $\dfrac{1}{x - 2}$ tend vers $-\infty$. Par somme, $\lim\limits_{x \to 2^-} f(x) = -\infty$.

  **Étape 3 : à droite de $2$.** $x - 2$ tend vers $0$ en restant positif, donc $\dfrac{1}{x - 2}$ tend vers $+\infty$. Par somme, $\lim\limits_{x \to 2^+} f(x) = +\infty$.

  **Conclusion.** On retrouve les quatre limites du tableau.

  > **3. Démarche.** Pour comparer la courbe et la droite $y = 1$, on étudie le signe de la différence $f(x) - 1$.

  Pour tout $x \neq 2$, $f(x) - 1 = \dfrac{1}{x - 2}$. Ce nombre a le signe de $x - 2$.

  **Conclusion.**

  - Sur $\interoo{-\infty}{2}$, $f(x) - 1 < 0$ : la courbe est **en dessous** de l’asymptote.
  - Sur $\interoo{2}{+\infty}$, $f(x) - 1 > 0$ : la courbe est **au-dessus** de l’asymptote.

  **À retenir.** Asymptote horizontale : équation $y = \ell$ ; asymptote verticale : équation $x = a$. La position se lit toujours sur le signe de « fonction moins asymptote ».
---
