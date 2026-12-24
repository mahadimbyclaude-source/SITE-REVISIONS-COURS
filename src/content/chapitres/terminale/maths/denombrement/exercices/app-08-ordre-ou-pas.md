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

  **Tirage (a).** On note les numéros dans l’ordre, et une boule remise peut ressortir. Un résultat est un triplet, avec répétitions possibles : $10^3 = 1\,000$ résultats.

  **Tirage (b).** On note les numéros dans l’ordre, mais une boule tirée ne peut plus ressortir. Un résultat est un triplet de numéros distincts : $10 \times 9 \times 8 = 720$ résultats.

  **Tirage (c).** On prend les boules d’un coup : il n’y a ni ordre, ni répétition. Un résultat est un ensemble de $3$ numéros :

  $$
  \binom{10}{3} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120.
  $$

  *Remarque :* chaque ensemble du cas (c) correspond à $3! = 6$ ordres possibles du cas (b), et $6 \times 120 = 720$.

  > **2. Démarche.** Le complémentaire « la boule $1$ n’apparaît pas » revient à tirer parmi les $9$ autres boules.

  **Tirage (a).** Sans la boule $1$, il y a $9^3 = 729$ résultats. Donc $1\,000 - 729 = 271$ résultats la contiennent.

  **Tirage (b).** Sans la boule $1$, il y a $9 \times 8 \times 7 = 504$ résultats. Donc $720 - 504 = 216$ résultats la contiennent.

  **Tirage (c).** Sans la boule $1$, il y a $\dbinom{9}{3} = 84$ résultats. Donc $120 - 84 = 36$ résultats la contiennent.

  *Vérification du cas (c) :* la boule $1$ est prise, il reste à choisir $2$ boules parmi $9$ : $\dbinom{9}{2} = 36$.

  > **3. Démarche.** En situation d’équiprobabilité, une probabilité est le quotient du nombre de cas favorables par le nombre de cas possibles.

  **Étape 1 : calculs.**

  $$
  \begin{aligned}
  p_{(b)} &= \frac{216}{720} = 0{,}3 \\
  p_{(c)} &= \frac{36}{120} = 0{,}3
  \end{aligned}
  $$

  **Conclusion.** On trouve la même probabilité. Tirer trois boules d’un coup, ou une par une sans remise, revient au même pour un événement qui ne dépend pas de l’ordre.

  *Attention :* on doit compter les cas favorables et les cas possibles **de la même façon**. Mélanger $36$ et $720$ donnerait un résultat faux.

  **À retenir.** Tirages successifs avec remise : $n^k$. Sans remise : $\dfrac{n!}{(n - k)!}$. Simultanés : $\dbinom{n}{k}$. Pour un calcul de probabilité, on garde le même modèle au numérateur et au dénominateur.
---
