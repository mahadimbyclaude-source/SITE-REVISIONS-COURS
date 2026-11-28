---
titre: Compter les solutions avec un tableau de variations
type: application
notion: Théorème des valeurs intermédiaires
difficulte: Moyen
ordre: 7

enonce: |
  Une fonction $f$, définie sur $\interff{-3}{5}$, a le tableau de variations suivant. Les flèches traduisent que $f$ est continue et strictement monotone sur chaque intervalle.

  $$
  \begin{array}{|c|ccccccc|}
  \hline
  x & -3 & & -1 & & 2 & & 5 \\
  \hline
   & & & 4 & & & & 3 \\
  f & & \nearrow & & \searrow & & \nearrow & \\
   & -2 & & & & -1 & & \\
  \hline
  \end{array}
  $$

  1. Déterminer le nombre de solutions de l’équation $f(x) = 0$ dans $\interff{-3}{5}$.
  2. Même question pour les équations $f(x) = 3$, $f(x) = 4$, $f(x) = 5$ et $f(x) = -2$.
  3. Pour quelles valeurs du réel $k$ l’équation $f(x) = k$ admet-elle exactement une solution ?

indices:
  - |
    Travaille séparément sur $\interff{-3}{-1}$, $\interff{-1}{2}$ et $\interff{2}{5}$ : sur chacun, $f$ prend une fois et une seule chaque valeur comprise entre les valeurs aux bornes.
  - |
    Attention aux valeurs atteintes en une borne commune à deux intervalles, comme $f(-1) = 4$ ou $f(2) = -1$ : la solution ne compte qu’une fois.

correction: |
  Sur chacun des intervalles $\interff{-3}{-1}$, $\interff{-1}{2}$ et $\interff{2}{5}$, $f$ est continue et strictement monotone. D’après le corollaire du théorème des valeurs intermédiaires, l’équation $f(x) = k$ y a une unique solution si $k$ est entre les valeurs aux bornes, et aucune sinon. Les valeurs prises sont $\interff{-2}{4}$ sur le premier intervalle, $\interff{-1}{4}$ sur le deuxième et $\interff{-1}{3}$ sur le troisième.

  **1.** $0$ appartient à $\interff{-2}{4}$, à $\interff{-1}{4}$ et à $\interff{-1}{3}$ : une solution dans chaque intervalle. Aucune n’est une borne commune, car $f(-1) = 4$ et $f(2) = -1$ ne valent pas $0$. L’équation $f(x) = 0$ a donc **trois** solutions.

  **2.**

  - $f(x) = 3$ : $3$ est dans les trois ensembles de valeurs, avec une solution dans $\interoo{-3}{-1}$, une dans $\interoo{-1}{2}$ et la solution $x = 5$. Soit **trois** solutions.
  - $f(x) = 4$ : $4$ n’est atteint qu’en $x = -1$, borne commune aux deux premiers intervalles, et $4 > 3$ n’est pas atteint sur $\interff{2}{5}$. Soit **une** solution.
  - $f(x) = 5$ : $5$ est plus grand que toutes les valeurs de $f$, le maximum étant $4$. **Aucune** solution.
  - $f(x) = -2$ : $-2$ n’est atteint qu’en $x = -3$, car $f \geq -1$ sur $\interff{-1}{5}$. Soit **une** solution.

  **3.** On compte les solutions selon $k$ :

  - si $k < -2$ ou $k > 4$ : aucune solution ;
  - si $-2 \leq k < -1$ : une seule solution, dans $\interff{-3}{-1}$, car les deux autres intervalles ne prennent que des valeurs supérieures ou égales à $-1$ ;
  - si $k = -1$ : une solution dans $\interoo{-3}{-1}$ et la solution $x = 2$, soit deux solutions ;
  - si $-1 < k \leq 3$ : trois solutions ;
  - si $3 < k < 4$ : une solution dans $\interoo{-3}{-1}$ et une dans $\interoo{-1}{2}$, soit deux solutions ;
  - si $k = 4$ : la seule solution $x = -1$.

  L’équation $f(x) = k$ admet exactement une solution si et seulement si $k \in \interfo{-2}{-1}$ ou $k = 4$.
---
