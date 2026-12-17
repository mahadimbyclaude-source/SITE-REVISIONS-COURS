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

  $2 \times 3 + 5 \times (-1) = 6 - 5 = 1$ et $3 - (-1) = 4$ : les deux égalités sont vraies, donc $(3\,;\,-1)$ est solution de $(S)$.

  > **2. Démarche.** Même vérification ; une seule égalité fausse suffit pour conclure.

  $2 \times 1 + 5 \times 2 = 12 \neq 1$ : $(1\,;\,2)$ n’est pas solution de $(S)$.

  > **3. Démarche.** On teste chaque équation séparément.

  $2 \times (-2) + 5 \times 1 = 1$ : la première équation est vérifiée. Mais $-2 - 1 = -3 \neq 4$ : la seconde ne l’est pas. Le couple n’est donc pas solution de $(S)$ : il doit vérifier les deux équations à la fois.

  > **4. Démarche.** On écrit les deux conditions sur $m$ et on cherche une valeur commune.

  Avec $x = 1$ et $y = 2$ : la première équation donne $m + 2 = 5$, soit $m = 3$ ; la seconde donne $1 + 2m = 7$, soit $m = 3$. Les deux conditions sont compatibles : $m = 3$.

  **À retenir.** Une solution d’un système vérifie toutes ses équations. Graphiquement, le point $(-2\,;\,1)$ est sur la première droite, mais pas sur la seconde.
---
