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

  **Étape 1 : supprimer les dénominateurs.** On multiplie la première équation par $6$ et la seconde par $12$ :

  $$
  \begin{cases} \dfrac{x}{2} + \dfrac{y}{3} = 4 \\[2mm] \dfrac{x}{4} - \dfrac{y}{6} = 0 \end{cases}
  \iff
  \begin{cases} 3x + 2y = 24 \\ 3x - 2y = 0 \end{cases}
  $$

  **Étape 2 : résolution.** On remplace la première équation par la somme des deux :

  $$
  \iff
  \begin{cases} 6x = 24 \\ 2y = 3x \end{cases}
  \iff
  \begin{cases} x = 4 \\ 2y = 12 \end{cases}
  \iff
  \begin{cases} x = 4 \\ y = 6 \end{cases}
  $$

  **Conclusion.** L’ensemble des solutions est $\{(4\,;\,6)\}$.

  *Vérification :* $\dfrac{4}{2} + \dfrac{6}{3} = 2 + 2 = 4$ et $\dfrac{4}{4} - \dfrac{6}{6} = 0$.

  > **2. Démarche.** On multiplie par $10$ pour n’avoir que des entiers.

  **Étape 1 : supprimer les virgules.** On multiplie les deux équations par $10$ :

  $$
  \begin{cases} 0{,}2x + 0{,}5y = 1{,}9 \\ 1{,}5x - y = 0 \end{cases}
  \iff
  \begin{cases} 2x + 5y = 19 \\ 15x - 10y = 0 \end{cases}
  $$

  **Étape 2 : résolution.** On remplace la première équation par $2L_1 + L_2$, pour éliminer $y$ :

  $$
  \iff
  \begin{cases} 19x = 38 \\ 10y = 15x \end{cases}
  \iff
  \begin{cases} x = 2 \\ 10y = 30 \end{cases}
  \iff
  \begin{cases} x = 2 \\ y = 3 \end{cases}
  $$

  **Conclusion.** L’ensemble des solutions est $\{(2\,;\,3)\}$.

  *Vérification :* $0{,}2 \times 2 + 0{,}5 \times 3 = 0{,}4 + 1{,}5 = 1{,}9$ et $1{,}5 \times 2 - 3 = 0$.

  **À retenir.** Avant de résoudre, on simplifie le système : multiplier une équation par un réel non nul donne une équation qui a les mêmes solutions.
---
