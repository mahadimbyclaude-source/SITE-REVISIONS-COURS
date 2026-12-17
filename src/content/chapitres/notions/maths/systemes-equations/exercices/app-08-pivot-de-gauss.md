---
titre: Résoudre un système de trois équations
type: application
notion: Trois équations
difficulte: Moyen
ordre: 8

enonce: |
  Résoudre le système suivant par la méthode du pivot de Gauss.

  $$
  \begin{cases} x + y + z = 2 \\ x + 2y + 3z = 6 \\ 2x - y + z = 7 \end{cases}
  $$

indices:
  - |
    Utilise la première équation (coefficient de $x$ égal à $1$) pour éliminer $x$ des deux autres : $L_2 \leftarrow L_2 - L_1$ et $L_3 \leftarrow L_3 - 2L_1$.
  - |
    Tu obtiens $y + 2z = 4$ et $-3y - z = 3$. Élimine $y$ avec $L_3 \leftarrow L_3 + 3L_2$, puis remonte.

correction: |
  > **Démarche.** On élimine $x$ des équations $L_2$ et $L_3$ grâce à $L_1$, puis $y$ de $L_3$ grâce à la nouvelle $L_2$. Le système devient triangulaire, et on le résout en remontant.

  Avec $L_2 \leftarrow L_2 - L_1$ et $L_3 \leftarrow L_3 - 2L_1$ :

  $$
  \begin{cases} x + y + z = 2 \\ y + 2z = 4 \\ -3y - z = 3 \end{cases}
  $$

  Avec $L_3 \leftarrow L_3 + 3L_2$ :

  $$
  \begin{cases} x + y + z = 2 \\ y + 2z = 4 \\ 5z = 15 \end{cases}
  $$

  On remonte : $z = 3$, puis $y = 4 - 6 = -2$, puis $x = 2 + 2 - 3 = 1$.

  Vérification : $1 - 2 + 3 = 2$, $1 - 4 + 9 = 6$ et $2 + 2 + 3 = 7$. L’ensemble des solutions est $\{(1\,;\,-2\,;\,3)\}$.

  **À retenir.** Le pivot de Gauss ramène un système de trois équations à un système triangulaire. On garde toujours la première équation, qui sert à la remontée.
---
