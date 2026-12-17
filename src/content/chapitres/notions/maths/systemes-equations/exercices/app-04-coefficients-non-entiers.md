---
titre: Systèmes à coefficients non entiers
type: application
notion: Deux équations
difficulte: Moyen
ordre: 4

enonce: |
  Résoudre les systèmes suivants, après les avoir transformés en systèmes à coefficients entiers.

  1. $\begin{cases} \dfrac{x}{2} + \dfrac{y}{3} = 4 \\[2mm] \dfrac{x}{4} - \dfrac{y}{6} = 0 \end{cases}$
  2. $\begin{cases} 0,2x + 0,5y = 1,9 \\ 1,5x - y = 0 \end{cases}$

indices:
  - |
    Multiplier une équation par un réel non nul ne change pas ses solutions : multiplie chaque équation par le dénominateur commun (ou par $10$).
  - |
    Système 1 : multiplie $L_1$ par $6$ et $L_2$ par $12$. Système 2 : multiplie les deux équations par $10$.

correction: |
  > **1. Démarche.** On chasse les dénominateurs, puis on combine.

  $6L_1$ donne $3x + 2y = 24$ et $12L_2$ donne $3x - 2y = 0$. En additionnant, $6x = 24$, donc $x = 4$ ; puis $2y = 3x = 12$, donc $y = 6$.

  Vérification : $\dfrac{4}{2} + \dfrac{6}{3} = 2 + 2 = 4$ et $\dfrac{4}{4} - \dfrac{6}{6} = 0$. L’ensemble des solutions est $\{(4\,;\,6)\}$.

  > **2. Démarche.** On multiplie par $10$ pour n’avoir que des entiers.

  On obtient $\begin{cases} 2x + 5y = 19 \\ 15x - 10y = 0 \end{cases}$. Avec $2L_1 + L_2$ : $4x + 15x = 38$, donc $x = 2$ ; puis $10y = 15x = 30$, donc $y = 3$.

  Vérification : $0,4 + 1,5 = 1,9$ et $3 - 3 = 0$. L’ensemble des solutions est $\{(2\,;\,3)\}$.

  **À retenir.** Avant de résoudre, on simplifie le système : multiplier une équation par un réel non nul donne une équation qui a les mêmes solutions.
---
