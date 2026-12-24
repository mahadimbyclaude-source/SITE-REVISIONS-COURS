---
titre: Lire la convexité dans le tableau de variations de f′
type: application
notion: Convexité
difficulte: Moyen
ordre: 8

enonce: |
  Soit $f$ une fonction deux fois dérivable sur $\interff{-4}{4}$. On ne connaît pas $f$, mais on donne le tableau de variations de sa **dérivée** $f'$ :

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -4 & & -1 & & 2 & & 4 \\
  \hline
   & 5 & & & & 4 & & \\
  f' & & \searrow & & \nearrow & & \searrow & \\
   & & & -2 & & & & 1 \\
  \hline
  \end{array}
  $$

  On sait de plus que $f'(-3) = 0$ et $f'(0) = 0$.

  1. Sur quels intervalles $f$ est-elle convexe ? concave ?
  2. Donner les abscisses des points d’inflexion de la courbe de $f$.
  3. Donner le signe de $f''(x)$ sur $\interff{-4}{4}$.
  4. Donner le signe de $f'(x)$, puis les variations de $f$ sur $\interff{-4}{4}$.
  5. En quel point de la courbe la tangente a-t-elle le plus grand coefficient directeur ? Et si l’on se limite à $\interff{-1}{4}$ ?
  6. La courbe de $f$ est-elle au-dessus ou en dessous de sa tangente au point d’abscisse $0$ sur $\interff{-1}{2}$ ? En déduire que $f(x) \geq f(0)$ pour tout $x \in \interff{-1}{2}$.

indices:
  - |
    Ne confonds pas $f$ et $f'$ : le tableau donne les **variations de $f'$**. Or $f$ est convexe là où $f'$ est croissante, et concave là où $f'$ est décroissante.
  - |
    Question 4 : le signe de $f'(x)$ se lit grâce aux valeurs du tableau et aux réels où $f'$ s’annule. Question 5 : le coefficient directeur de la tangente au point d’abscisse $a$ est $f'(a)$.

correction: |
  > **1. Démarche.** On lit les variations de $f'$ : si $f'$ est croissante, $f$ est convexe ; si $f'$ est décroissante, $f$ est concave.

  - $f'$ est décroissante sur $\interff{-4}{-1}$ et sur $\interff{2}{4}$ : $f$ est **concave** sur chacun de ces intervalles.
  - $f'$ est croissante sur $\interff{-1}{2}$ : $f$ est **convexe** sur cet intervalle.

  > **2. Démarche.** Un point d’inflexion se trouve là où la convexité change, c’est-à-dire là où $f'$ change de sens de variation.

  La fonction passe de concave à convexe en $-1$, puis de convexe à concave en $2$.

  **Conclusion.** La courbe de $f$ a deux points d’inflexion, d’abscisses $-1$ et $2$. Ce sont les extremums locaux de $f'$.

  > **3. Démarche.** $f''$ est la dérivée de $f'$ : son signe donne les variations de $f'$, et inversement.

  | $x$ | $-4$ | | $-1$ | | $2$ | | $4$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $f''(x)$ | | $-$ | $0$ | $+$ | $0$ | $-$ | |

  **Conclusion.** $f''(x) \leq 0$ sur $\interff{-4}{-1}$ et sur $\interff{2}{4}$ ; $f''(x) \geq 0$ sur $\interff{-1}{2}$.

  > **4. Démarche.** On étudie le signe de $f'$ morceau par morceau, en utilisant ses variations et les valeurs où elle s’annule.

  **Étape 1 : sur $\interff{-4}{-1}$.** $f'$ décroît de $5$ à $-2$ et s’annule en $-3$. Elle est positive avant $-3$, négative après.

  **Étape 2 : sur $\interff{-1}{2}$.** $f'$ croît de $-2$ à $4$ et s’annule en $0$. Elle est négative avant $0$, positive après.

  **Étape 3 : sur $\interff{2}{4}$.** $f'$ décroît de $4$ à $1$. Elle reste supérieure ou égale à $1$, donc positive.

  **Conclusion.**

  | $x$ | $-4$ | | $-3$ | | $0$ | | $4$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
  | $f$ | | croissante | | décroissante | | croissante | |

  > **5. Démarche.** Le coefficient directeur de la tangente au point d’abscisse $a$ est $f'(a)$. On cherche donc le **maximum de $f'$**.

  - Sur $\interff{-4}{4}$, le maximum de $f'$ est $5$, atteint en $-4$. La tangente la plus « raide » est au point d’abscisse $-4$.
  - Sur $\interff{-1}{4}$, le maximum de $f'$ est $4$, atteint en $2$. C’est au point d’inflexion d’abscisse $2$.

  > **6. Démarche.** On utilise la position d’une courbe convexe par rapport à ses tangentes, puis le fait que la tangente en $0$ est horizontale.

  **Étape 1 : position.** Sur $\interff{-1}{2}$, $f$ est convexe : sa courbe est au-dessus de ses tangentes, en particulier de celle au point d’abscisse $0$.

  **Étape 2 : équation de la tangente.** $f'(0) = 0$, donc $y = f'(0)(x - 0) + f(0) = f(0)$.

  **Conclusion.** Pour tout $x \in \interff{-1}{2}$, $f(x) \geq f(0)$. On retrouve que $f(0)$ est un minimum local, comme dans le tableau de la question 4.

  **À retenir.** Dans un tableau de $f'$, on lit deux choses différentes : le **signe** de $f'$ donne les variations de $f$ ; les **variations** de $f'$ donnent la convexité de $f$.
---
