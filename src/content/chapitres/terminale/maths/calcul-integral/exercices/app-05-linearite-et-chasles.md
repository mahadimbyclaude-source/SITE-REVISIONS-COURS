---
titre: Linéarité et relation de Chasles
type: application
notion: Propriétés de l’intégrale
difficulte: Facile
ordre: 5

enonce: |
  1. Soit $f$ et $g$ deux fonctions continues sur $\R$ telles que
     $$
     \int_0^1 f(x)\,\mathrm{d}x = 2, \qquad \int_1^3 f(x)\,\mathrm{d}x = -5, \qquad \int_0^1 g(x)\,\mathrm{d}x = 3.
     $$
     Calculer :
     1. $\displaystyle\int_0^3 f(x)\,\mathrm{d}x$ ;
     2. $\displaystyle\int_0^1 \big(2f(x) - 3g(x)\big)\,\mathrm{d}x$ ;
     3. $\displaystyle\int_3^1 f(x)\,\mathrm{d}x$ ;
     4. $\displaystyle\int_0^1 \big(f(x) + 4\big)\,\mathrm{d}x$.
  2. Soit $h$ la fonction définie sur $\interff{0}{3}$ par $h(x) = x^2$ si $0 \leq x \leq 1$, et $h(x) = 2x - 1$ si $1 < x \leq 3$. On admet que $h$ est continue. Calculer $\displaystyle\int_0^3 h(x)\,\mathrm{d}x$.
  3. On pose $I = \displaystyle\int_0^{\pi} \cos^2 x\,\mathrm{d}x$ et $J = \displaystyle\int_0^{\pi} \sin^2 x\,\mathrm{d}x$. On admet que $\cos^2 x - \sin^2 x = \cos(2x)$ pour tout réel $x$.
     1. Calculer $I + J$ et $I - J$.
     2. En déduire $I$ et $J$.

indices:
  - |
    Relation de Chasles : $\displaystyle\int_a^c = \int_a^b + \int_b^c$. Linéarité : l’intégrale d’une somme est la somme des intégrales, et les constantes multiplicatives sortent de l’intégrale. Échanger les bornes change le signe.
  - |
    Pour $h$, coupe l’intégrale en $1$, là où la formule change. Pour la question 3, $\cos^2 x + \sin^2 x = 1$ : on connaît donc l’intégrale de la somme et celle de la différence, même sans savoir calculer $I$ et $J$ séparément.

correction: |
  > **1. Démarche.** On ne connaît pas $f$ et $g$, seulement certaines de leurs intégrales : on utilise uniquement les propriétés (Chasles, linéarité, échange des bornes).

  1. Chasles : $\displaystyle\int_0^3 f = \int_0^1 f + \int_1^3 f = 2 + (-5) = -3$.
  2. Linéarité : $\displaystyle\int_0^1 (2f - 3g) = 2\int_0^1 f - 3\int_0^1 g = 4 - 9 = -5$.
  3. Échange des bornes : $\displaystyle\int_3^1 f = -\int_1^3 f = 5$.
  4. Linéarité : $\displaystyle\int_0^1 \big(f(x) + 4\big)\,\mathrm{d}x = \int_0^1 f(x)\,\mathrm{d}x + \int_0^1 4\,\mathrm{d}x = 2 + 4 = 6$.

  > **2. Démarche.** La fonction $h$ a deux expressions : on coupe l’intervalle en $1$ (relation de Chasles) et on intègre chaque expression sur son morceau.

  $$
  \int_0^3 h(x)\,\mathrm{d}x = \int_0^1 x^2\,\mathrm{d}x + \int_1^3 (2x - 1)\,\mathrm{d}x = \left[\frac{x^3}{3}\right]_0^1 + \Big[x^2 - x\Big]_1^3
  $$

  $$
  = \frac{1}{3} + (6 - 0) = \frac{19}{3}.
  $$

  > **3. Démarche.** On ne sait pas trouver directement une primitive de $\cos^2$ ou de $\sin^2$. Mais par linéarité, $I + J$ et $I - J$ sont des intégrales de fonctions simples. On résout ensuite un système.

  1. Par linéarité et comme $\cos^2 x + \sin^2 x = 1$ :

  $$
  I + J = \int_0^{\pi} 1\,\mathrm{d}x = \pi
  $$

  $$
  I - J = \int_0^{\pi} \cos(2x)\,\mathrm{d}x = \left[\frac{\sin(2x)}{2}\right]_0^{\pi} = 0.
  $$

  2. On obtient un système d’inconnues $I$ et $J$. On remplace la seconde équation par la somme des deux ($L_2 \leftarrow L_1 + L_2$) :

  $$
  \begin{cases} I + J = \pi \\ I - J = 0 \end{cases}
  \iff
  \begin{cases} I + J = \pi \\ 2I = \pi \end{cases}
  \iff
  \begin{cases} I = \dfrac{\pi}{2} \\ J = \dfrac{\pi}{2} \end{cases}
  $$

  **À retenir.** La relation de Chasles permet de découper un intervalle (fonction définie par morceaux, changement de signe) ; la linéarité permet de séparer une somme ou de combiner des intégrales qu’on ne sait pas calculer seules.
---
