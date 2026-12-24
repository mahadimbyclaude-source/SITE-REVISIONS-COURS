---
titre: Résoudre par substitution
type: application
notion: Deux équations
difficulte: Facile
ordre: 2

enonce: |
  Résoudre les systèmes suivants par substitution.

  1. $\begin{cases} x + 2y = 8 \\ 3x - y = 3 \end{cases}$
  2. $\begin{cases} 4x - y = 5 \\ 2x + 3y = 13 \end{cases}$

indices:
  - |
    Repère une inconnue de coefficient $1$ ou $-1$ : $x$ dans la première équation du système 1, $y$ dans la première équation du système 2.
  - |
    Système 1 : $x = 8 - 2y$, à remplacer dans $3x - y = 3$. Système 2 : $y = 4x - 5$, à remplacer dans $2x + 3y = 13$.

correction: |
  > **1. Démarche.** On isole $x$ dans la première équation (coefficient $1$), puis on remplace dans la seconde.

  **Étape 1 : isoler $x$.** Dans la première équation, $x$ a pour coefficient $1$ : $x = 8 - 2y$.

  **Étape 2 : remplacer dans la seconde.** $3(8 - 2y) - y = 24 - 6y - y = 24 - 7y$ :

  $$
  \begin{aligned}
  &\ \begin{cases} x + 2y = 8 \\ 3x - y = 3 \end{cases} \\
  \iff&\ \begin{cases} x = 8 - 2y \\ 3(8 - 2y) - y = 3 \end{cases} \\
  \iff&\ \begin{cases} x = 8 - 2y \\ -7y = -21 \end{cases} \\
  \iff&\ \begin{cases} x = 8 - 2 \times 3 \\ y = 3 \end{cases} \\
  \iff&\ \begin{cases} x = 2 \\ y = 3 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{(2\,;\,3)\}$.

  *Vérification :* $2 + 2 \times 3 = 8$ et $3 \times 2 - 3 = 3$.

  > **2. Démarche.** On isole $y$ dans la première équation (coefficient $-1$).

  **Étape 1 : isoler $y$.** Dans la première équation, $y$ a pour coefficient $-1$ : $y = 4x - 5$.

  **Étape 2 : remplacer dans la seconde.** $2x + 3(4x - 5) = 14x - 15$ :

  $$
  \begin{aligned}
  &\ \begin{cases} 4x - y = 5 \\ 2x + 3y = 13 \end{cases} \\
  \iff&\ \begin{cases} y = 4x - 5 \\ 2x + 3(4x - 5) = 13 \end{cases} \\
  \iff&\ \begin{cases} y = 4x - 5 \\ 14x = 28 \end{cases} \\
  \iff&\ \begin{cases} y = 4 \times 2 - 5 \\ x = 2 \end{cases} \\
  \iff&\ \begin{cases} x = 2 \\ y = 3 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{(2\,;\,3)\}$.

  *Vérification :* $4 \times 2 - 3 = 5$ et $2 \times 2 + 3 \times 3 = 13$.

  **À retenir.** La substitution est la méthode la plus rapide quand une inconnue a un coefficient $1$ ou $-1$ : il n’y a pas de fraction à gérer.
---
