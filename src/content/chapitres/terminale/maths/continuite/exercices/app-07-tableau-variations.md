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
  > **1. Démarche.** On découpe $\interff{-3}{5}$ en trois intervalles où $f$ est continue et strictement monotone. Sur chacun, l’équation $f(x) = k$ a une unique solution si $k$ est compris entre les valeurs aux bornes, et aucune sinon.

  **Étape 1 : valeurs prises sur chaque intervalle.** On les lit dans le tableau.

  | Intervalle | Variations | Valeurs prises |
  | --- | --- | --- |
  | $\interff{-3}{-1}$ | croissante | $\interff{-2}{4}$ |
  | $\interff{-1}{2}$ | décroissante | $\interff{-1}{4}$ |
  | $\interff{2}{5}$ | croissante | $\interff{-1}{3}$ |

  **Étape 2 : place de $0$.** $0$ appartient aux trois ensembles de valeurs. D’après le corollaire du théorème des valeurs intermédiaires, il y a une solution dans chaque intervalle.

  **Étape 3 : solutions distinctes.** Les bornes communes sont $-1$ et $2$. Or $f(-1) = 4 \neq 0$ et $f(2) = -1 \neq 0$ : aucune solution n’est comptée deux fois.

  **Conclusion.** L’équation $f(x) = 0$ a exactement trois solutions.

  > **2. Démarche.** On refait le même travail pour chaque valeur, en faisant attention quand la valeur est atteinte **à une borne** : la solution peut être commune à deux intervalles.

  - **$f(x) = 3$.** $3$ est dans les trois ensembles de valeurs. Il y a une solution dans $\interoo{-3}{-1}$, une dans $\interoo{-1}{2}$, et $x = 5$ car $f(5) = 3$. Donc **trois** solutions.
  - **$f(x) = 4$.** $4$ est atteint seulement en $x = -1$, borne commune aux deux premiers intervalles. Sur $\interff{2}{5}$, $f$ ne dépasse pas $3$. Donc **une** solution.
  - **$f(x) = 5$.** Le maximum de $f$ est $4$, et $5 > 4$. Donc **aucune** solution.
  - **$f(x) = -2$.** $-2$ est atteint en $x = -3$. Sur $\interff{-1}{5}$, $f(x) \geq -1 > -2$. Donc **une** solution.

  > **3. Démarche.** On fait varier $k$ de bas en haut. Le nombre de solutions change aux valeurs « remarquables » du tableau : $-2$, $-1$, $3$ et $4$.

  | Valeur de $k$ | Solutions | Nombre |
  | --- | --- | --- |
  | $k < -2$ | aucune | $0$ |
  | $-2 \leq k < -1$ | une dans $\interff{-3}{-1}$ | $1$ |
  | $k = -1$ | une dans $\interoo{-3}{-1}$, et $x = 2$ | $2$ |
  | $-1 < k \leq 3$ | une dans chaque intervalle | $3$ |
  | $3 < k < 4$ | une dans $\interoo{-3}{-1}$, une dans $\interoo{-1}{2}$ | $2$ |
  | $k = 4$ | $x = -1$ | $1$ |
  | $k > 4$ | aucune | $0$ |

  **Conclusion.** L’équation $f(x) = k$ admet exactement une solution si et seulement si $k \in \interfo{-2}{-1}$ ou $k = 4$.

  **À retenir.** On compte les solutions **intervalle par intervalle**, puis on vérifie les bornes communes pour ne rien compter deux fois. Graphiquement, cela revient à déplacer une droite horizontale $y = k$.
---
