---
titre: Trois façons de tirer des boules
type: application
notion: Combinaisons
difficulte: Moyen
ordre: 8

enonce: |
  Une urne contient $10$ boules numérotées de $1$ à $10$. On tire $3$ boules de trois façons différentes :

  - **(a)** successivement avec remise (on note les numéros dans l’ordre, et on remet chaque boule avant le tirage suivant) ;
  - **(b)** successivement sans remise (on note les numéros dans l’ordre) ;
  - **(c)** simultanément (on prend les trois boules d’un coup).

  1. Pour chacune des trois façons, décrire un résultat (liste ordonnée ? ensemble ? répétitions possibles ?) et dénombrer les résultats possibles.
  2. Dans chacun des trois cas, combien de résultats contiennent la boule numéro $1$ ?
  3. Dans les cas (b) et (c), les résultats sont équiprobables. Calculer dans chacun de ces deux cas la probabilité que la boule numéro $1$ soit tirée. Que remarque-t-on ?

indices:
  - |
    Avec remise : $3$-uplets (répétitions possibles). Sans remise : $3$-uplets d’éléments distincts. Simultanément : parties à $3$ éléments.
  - |
    Question 2 : pour (a) et (b), passe par le complémentaire (« la boule $1$ n’apparaît pas »). Pour (c), une partie contenant la boule $1$ est déterminée par ses deux autres boules.

correction: |
  > **1. Démarche.** On se pose les deux questions clés : l’ordre compte-t-il ? les répétitions sont-elles possibles ?

  - **(a)** Un résultat est un triplet ordonné, avec répétitions possibles : $10^3 = 1\,000$ résultats.
  - **(b)** Un triplet ordonné de numéros distincts : $10 \times 9 \times 8 = 720$ résultats.
  - **(c)** Un ensemble de $3$ numéros : $\dbinom{10}{3} = \dfrac{720}{6} = 120$ résultats. Chaque ensemble correspond aux $3! = 6$ ordres possibles du cas (b).

  > **2. Démarche.** Le complémentaire « la boule $1$ n’apparaît pas » revient à tirer parmi les $9$ autres boules.

  - **(a)** Sans la boule $1$ : $9^3 = 729$ résultats, donc $1\,000 - 729 = 271$ contiennent la boule $1$.
  - **(b)** Sans la boule $1$ : $9 \times 8 \times 7 = 504$, donc $720 - 504 = 216$ contiennent la boule $1$.
  - **(c)** On choisit les $2$ autres boules parmi $9$ : $\dbinom{9}{2} = 36$ (ou $120 - \dbinom{9}{3} = 120 - 84 = 36$).

  > **3. Démarche.** En situation d’équiprobabilité, une probabilité est le quotient du nombre de cas favorables par le nombre de cas possibles.

  - **(b)** $\dfrac{216}{720} = 0,3$.
  - **(c)** $\dfrac{36}{120} = 0,3$.

  On trouve la même probabilité : tirer trois boules d’un coup ou une par une sans remise revient au même pour la probabilité d’un événement qui ne dépend pas de l’ordre. On peut choisir le modèle le plus pratique, à condition de compter **de la même façon** les cas favorables et les cas possibles.

  **À retenir.** Tirages successifs avec remise : $n^k$. Sans remise : $\dfrac{n!}{(n - k)!}$. Simultanés : $\dbinom{n}{k}$. Pour un calcul de probabilité, on garde le même modèle au numérateur et au dénominateur.
---
