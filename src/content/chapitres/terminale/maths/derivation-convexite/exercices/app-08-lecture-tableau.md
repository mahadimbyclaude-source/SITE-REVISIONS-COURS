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
  **1.** $f'$ est décroissante sur $\interff{-4}{-1}$ et sur $\interff{2}{4}$ : $f$ y est **concave**. $f'$ est croissante sur $\interff{-1}{2}$ : $f$ y est **convexe**.

  **2.** La convexité change en $-1$ et en $2$ : la courbe de $f$ a deux points d’inflexion, d’abscisses $-1$ et $2$. Ce sont les extremums locaux de $f'$.

  **3.** $f''$ est la dérivée de $f'$ : $f''(x) \leq 0$ sur $\interff{-4}{-1}$, $f''(x) \geq 0$ sur $\interff{-1}{2}$ et $f''(x) \leq 0$ sur $\interff{2}{4}$.

  **4.** Sur $\interff{-4}{-1}$, $f'$ décroît de $5$ à $-2$ en s’annulant en $-3$ : $f'(x) \geq 0$ sur $\interff{-4}{-3}$ et $f'(x) \leq 0$ sur $\interff{-3}{-1}$. Sur $\interff{-1}{2}$, $f'$ croît de $-2$ à $4$ en s’annulant en $0$ : $f'(x) \leq 0$ sur $\interff{-1}{0}$ et $f'(x) \geq 0$ sur $\interff{0}{2}$. Sur $\interff{2}{4}$, $f'$ décroît de $4$ à $1$, donc $f'(x) \geq 1 > 0$.

  | $x$ | $-4$ | | $-3$ | | $0$ | | $4$ |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | $f'(x)$ | | $+$ | $0$ | $-$ | $0$ | $+$ | |
  | $f$ | | croissante | | décroissante | | croissante | |

  **5.** Le coefficient directeur de la tangente au point d’abscisse $a$ est $f'(a)$. Sur $\interff{-4}{4}$, le maximum de $f'$ est $f'(-4) = 5$ : c’est au point d’abscisse $-4$. Sur $\interff{-1}{4}$, le maximum de $f'$ est $f'(2) = 4$ : c’est au point d’inflexion d’abscisse $2$.

  **6.** Sur $\interff{-1}{2}$, $f$ est convexe, donc sa courbe est **au-dessus** de ses tangentes sur cet intervalle. Comme $f'(0) = 0$, la tangente au point d’abscisse $0$ est horizontale, d’équation $y = f(0)$. Donc $f(x) \geq f(0)$ pour tout $x \in \interff{-1}{2}$ : on retrouve que $f(0)$ est un minimum local, comme le montre aussi le tableau de la question 4.
---
