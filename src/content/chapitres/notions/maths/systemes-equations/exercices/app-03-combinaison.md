---
titre: Résoudre par combinaison
type: application
notion: Deux équations
difficulte: Moyen
ordre: 3

enonce: |
  Résoudre les systèmes suivants par combinaison.

  1. $\begin{cases} 2x + 3y = 12 \\ 5x - 2y = 11 \end{cases}$
  2. $\begin{cases} 4x + 6y = 1 \\ 6x - 9y = 4 \end{cases}$

indices:
  - |
    Multiplie les deux équations par des nombres bien choisis pour que les coefficients de $y$ soient opposés, puis additionne.
  - |
    Système 1 : $2L_1 + 3L_2$ élimine $y$. Système 2 : $3L_1 + 2L_2$ élimine $y$, et $3L_1 - 2L_2$ élimine $x$.

correction: |
  > **1. Démarche.** Les coefficients de $y$ sont $3$ et $-2$ : en multipliant $L_1$ par $2$ et $L_2$ par $3$, ils deviennent $6$ et $-6$.

  $2L_1 + 3L_2$ : $4x + 15x = 24 + 33$, soit $19x = 57$, donc $x = 3$. Puis $L_1$ donne $3y = 12 - 6 = 6$, donc $y = 2$.

  Vérification : $6 + 6 = 12$ et $15 - 4 = 11$. L’ensemble des solutions est $\{(3\,;\,2)\}$.

  > **2. Démarche.** Les solutions ne sont pas entières : plutôt que de remplacer, on fait deux combinaisons, une pour chaque inconnue.

  $3L_1 + 2L_2$ : $12x + 12x = 3 + 8$, soit $24x = 11$, donc $x = \dfrac{11}{24}$.

  $3L_1 - 2L_2$ : $18y + 18y = 3 - 8$, soit $36y = -5$, donc $y = -\dfrac{5}{36}$.

  Vérification : $4 \times \dfrac{11}{24} + 6 \times \left(-\dfrac{5}{36}\right) = \dfrac{11}{6} - \dfrac{5}{6} = 1$ et $6 \times \dfrac{11}{24} - 9 \times \left(-\dfrac{5}{36}\right) = \dfrac{11}{4} + \dfrac{5}{4} = 4$. L’ensemble des solutions est $\left\{\left(\dfrac{11}{24}\,;\,-\dfrac{5}{36}\right)\right\}$.

  **À retenir.** Quand les solutions risquent d’être des fractions, deux combinaisons (une qui élimine $y$, une qui élimine $x$) évitent de remplacer une fraction dans une équation.
---
