---
titre: Chercher une solution particulière affine
type: application
notion: "Équation $y' = ay + f$"
difficulte: Moyen
ordre: 9

enonce: |
  On considère l’équation différentielle $(E) : y' = 2y - 4x$.

  1. Déterminer les réels $m$ et $q$ tels que la fonction affine $p(x) = mx + q$ soit solution de $(E)$.
  2. En déduire toutes les solutions de $(E)$ sur $\R$.
  3. Déterminer la solution de $(E)$ qui vaut $3$ en $0$.
  4. Existe-t-il une solution de $(E)$ qui tende vers une limite finie en $+\infty$ ?

indices:
  - |
    Remplace $y$ par $mx + q$ et $y'$ par $m$ dans l’équation. L’égalité doit être vraie pour tout $x$ : identifie le coefficient de $x$ et le terme constant.
  - |
    Les solutions de $(E)$ sont $x \mapsto p(x) + C\mathrm{e}^{2x}$. Pour la question 4, étudie la limite selon le signe de $C$.

correction: |
  > **1. Démarche.** On impose que $p$ vérifie l’équation, puis on identifie les coefficients : deux fonctions affines sont égales pour tout $x$ si et seulement si elles ont le même coefficient directeur et la même ordonnée à l’origine.

  $p'(x) = m$ et $2p(x) - 4x = (2m - 4)x + 2q$. L’égalité $m = (2m - 4)x + 2q$ pour tout réel $x$ équivaut à :

  $$
  \begin{cases} 2m - 4 = 0 \\ 2q = m \end{cases}
  \iff
  \begin{cases} m = 2 \\ 2q = 2 \end{cases}
  \iff
  \begin{cases} m = 2 \\ q = 1 \end{cases}
  $$

  La fonction $p(x) = 2x + 1$ est une solution particulière de $(E)$. Vérification : $p'(x) = 2$ et $2(2x + 1) - 4x = 2$.

  > **2. Démarche.** On applique le théorème du cours : solutions de $(E)$ = solution particulière + solutions de l’équation $y' = 2y$ (sans second membre).

  Les solutions de $y' = 2y$ sont les $x \mapsto C\mathrm{e}^{2x}$. Les solutions de $(E)$ sont donc les fonctions $x \mapsto 2x + 1 + C\mathrm{e}^{2x}$, $C \in \R$.

  > **3. Démarche.** On applique la condition initiale à la solution **générale** (et non à $p$ seule).

  $y(0) = 1 + C = 3$ donne $C = 2$ : la solution cherchée est $x \mapsto 2x + 1 + 2\mathrm{e}^{2x}$.

  > **4. Démarche.** On étudie la limite de $2x + 1 + C\mathrm{e}^{2x}$ en $+\infty$ selon le signe de $C$. Pour $C < 0$, il y a une forme indéterminée, que l’on lève en factorisant par $\mathrm{e}^{2x}$.

  - Si $C \geq 0$ : $2x + 1 \to +\infty$ et $C\mathrm{e}^{2x} \geq 0$, donc la solution tend vers $+\infty$.
  - Si $C < 0$ : on écrit $2x + 1 + C\mathrm{e}^{2x} = \mathrm{e}^{2x}\left(\dfrac{2x + 1}{\mathrm{e}^{2x}} + C\right)$. Par croissances comparées, la fraction tend vers $0$, donc la parenthèse tend vers $C < 0$ et la solution tend vers $-\infty$.

  Aucune solution n’a de limite finie en $+\infty$.

  **À retenir.** Pour $y' = ay + f$, on cherche une solution particulière de la même forme que $f$ (ici affine), en identifiant les coefficients. Toutes les solutions s’obtiennent en ajoutant $C\mathrm{e}^{ax}$, et la condition initiale s’applique à cette solution générale.
---
