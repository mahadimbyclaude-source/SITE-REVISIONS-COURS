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

  **Étape 1 : éliminer $x$.** On fait $L_2 \leftarrow L_2 - L_1$ et $L_3 \leftarrow L_3 - 2L_1$ :

  - $L_2 - L_1$ : $(x + 2y + 3z) - (x + y + z) = 6 - 2$, soit $y + 2z = 4$ ;
  - $L_3 - 2L_1$ : $(2x - y + z) - (2x + 2y + 2z) = 7 - 4$, soit $-3y - z = 3$.

  $$
  \begin{cases} x + y + z = 2 \\ x + 2y + 3z = 6 \\ 2x - y + z = 7 \end{cases}
  \iff
  \begin{cases} x + y + z = 2 \\ y + 2z = 4 \\ -3y - z = 3 \end{cases}
  $$

  **Étape 2 : éliminer $y$.** On fait $L_3 \leftarrow L_3 + 3L_2$ : $(-3y - z) + (3y + 6z) = 3 + 12$, soit $5z = 15$ :

  $$
  \iff
  \begin{cases} x + y + z = 2 \\ y + 2z = 4 \\ 5z = 15 \end{cases}
  $$

  **Étape 3 : remonter.** On trouve $z$, puis $y$, puis $x$ :

  $$
  \iff
  \begin{cases} x = 2 - y - z \\ y = 4 - 2 \times 3 \\ z = 3 \end{cases}
  \iff
  \begin{cases} x = 1 \\ y = -2 \\ z = 3 \end{cases}
  $$

  **Conclusion.** L’ensemble des solutions est $\{(1\,;\,-2\,;\,3)\}$.

  *Vérification :* $1 - 2 + 3 = 2$, $1 - 4 + 9 = 6$ et $2 + 2 + 3 = 7$.

  **À retenir.** Le pivot de Gauss ramène un système de trois équations à un système triangulaire. On garde toujours la première équation, qui sert à la remontée.
---
