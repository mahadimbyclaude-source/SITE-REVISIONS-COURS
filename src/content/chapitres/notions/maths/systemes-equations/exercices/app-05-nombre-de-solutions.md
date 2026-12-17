---
titre: Prévoir le nombre de solutions
type: application
notion: Nombre de solutions
difficulte: Moyen
ordre: 5

enonce: |
  Pour chaque système, calculer le déterminant, en déduire le nombre de solutions, puis résoudre.

  1. $\begin{cases} 2x - 3y = 1 \\ 4x + y = 9 \end{cases}$
  2. $\begin{cases} 6x - 4y = 2 \\ -9x + 6y = 5 \end{cases}$
  3. $\begin{cases} x - 2y = 3 \\ -3x + 6y = -9 \end{cases}$

indices:
  - |
    Le déterminant de $\begin{cases} ax + by = e \\ cx + dy = f \end{cases}$ est $ad - bc$. S’il n’est pas nul, la solution est unique ; s’il est nul, il y a zéro ou une infinité de solutions.
  - |
    Quand le déterminant est nul, une combinaison des deux équations fait disparaître $x$ et $y$ en même temps : regarde si on obtient $0 = 0$ ou une égalité fausse.

correction: |
  > **1. Démarche.** On calcule $ad - bc$ ; s’il est non nul, on applique les formules ou une combinaison.

  $ad - bc = 2 \times 1 - (-3) \times 4 = 14 \neq 0$ : une unique solution. Avec les formules :

  $$
  x = \frac{1 \times 1 - (-3) \times 9}{14} = \frac{28}{14} = 2, \qquad y = \frac{2 \times 9 - 4 \times 1}{14} = \frac{14}{14} = 1.
  $$

  Vérification : $4 - 3 = 1$ et $8 + 1 = 9$. L’ensemble des solutions est $\{(2\,;\,1)\}$.

  > **2. Démarche.** Le déterminant est nul : on cherche la combinaison qui élimine les deux inconnues.

  $ad - bc = 6 \times 6 - (-4) \times (-9) = 36 - 36 = 0$. Avec $3L_1 + 2L_2$ : $0 = 6 + 10 = 16$, ce qui est impossible. Le système n’a **aucune solution** : les droites sont parallèles et distinctes.

  > **3. Démarche.** Même démarche.

  $ad - bc = 1 \times 6 - (-2) \times (-3) = 0$. Ici $L_2 = -3L_1$ : les deux équations sont équivalentes à $x = 3 + 2y$. Le système a **une infinité de solutions** : les couples $(3 + 2t\,;\,t)$ avec $t \in \R$. Les deux droites sont confondues.

  **À retenir.** Un déterminant nul ne permet pas de conclure seul : il faut encore distinguer « aucune solution » (égalité impossible) et « une infinité » (équations équivalentes).
---
