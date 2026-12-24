---
titre: Vérifier une solution
type: application
notion: Vocabulaire
difficulte: Facile
ordre: 1

enonce: |
  On considère le système $(S) : \begin{cases} 2x + 5y = 1 \\ x - y = 4 \end{cases}$.

  1. Le couple $(3\,;\,-1)$ est-il solution de $(S)$ ?
  2. Le couple $(1\,;\,2)$ est-il solution de $(S)$ ?
  3. Le couple $(-2\,;\,1)$ vérifie-t-il une des deux équations ? Est-il solution de $(S)$ ?
  4. Déterminer le réel $m$ pour que le couple $(1\,;\,2)$ soit solution du système $\begin{cases} mx + y = 5 \\ x + my = 7 \end{cases}$.

indices:
  - |
    Un couple est solution si, en remplaçant $x$ et $y$ par ses deux nombres, **les deux** égalités sont vraies.
  - |
    Pour la question 4, remplace $x$ par $1$ et $y$ par $2$ : chaque équation donne une condition sur $m$. Les deux conditions doivent être vérifiées en même temps.

correction: |
  > **1. Démarche.** On remplace $x$ par $3$ et $y$ par $-1$ dans chaque équation.

  **Première équation.** $2 \times 3 + 5 \times (-1) = 6 - 5 = 1$ : elle est vérifiée.

  **Seconde équation.** $3 - (-1) = 4$ : elle est vérifiée.

  **Conclusion.** Les deux égalités sont vraies : $(3\,;\,-1)$ est solution de $(S)$.

  > **2. Démarche.** Même vérification ; une seule égalité fausse suffit pour conclure.

  **Première équation.** $2 \times 1 + 5 \times 2 = 12 \neq 1$ : elle n’est pas vérifiée.

  **Conclusion.** $(1\,;\,2)$ n’est pas solution de $(S)$. Il est inutile de tester la seconde équation.

  > **3. Démarche.** On teste chaque équation séparément.

  **Première équation.** $2 \times (-2) + 5 \times 1 = -4 + 5 = 1$ : elle est vérifiée.

  **Seconde équation.** $-2 - 1 = -3 \neq 4$ : elle n’est pas vérifiée.

  **Conclusion.** Le couple vérifie une seule des deux équations. Il n’est donc pas solution de $(S)$, car une solution doit vérifier les deux à la fois.

  > **4. Démarche.** On écrit les deux conditions sur $m$ et on cherche une valeur commune.

  On remplace $x$ par $1$ et $y$ par $2$ dans les deux équations. On obtient deux conditions sur $m$ :

  $$
  \begin{cases} m + 2 = 5 \\ 1 + 2m = 7 \end{cases}
  \iff
  \begin{cases} m = 3 \\ m = 3 \end{cases}
  $$

  **Conclusion.** Les deux conditions donnent la même valeur : $m = 3$.

  **À retenir.** Une solution d’un système vérifie toutes ses équations. Graphiquement, le point $(-2\,;\,1)$ est sur la première droite, mais pas sur la seconde.
---
