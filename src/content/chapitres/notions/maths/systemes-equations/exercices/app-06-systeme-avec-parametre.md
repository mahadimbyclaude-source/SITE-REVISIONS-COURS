---
titre: Un système avec un paramètre
type: application
notion: Nombre de solutions
difficulte: Moyen
ordre: 6

enonce: |
  Soit $m$ un réel. On considère le système $(S_m) : \begin{cases} mx + 2y = 4 \\ 2x + my = m + 2 \end{cases}$.

  1. Calculer le déterminant de $(S_m)$ en fonction de $m$. Pour quelles valeurs de $m$ le système a-t-il une unique solution ?
  2. Dans ce cas, montrer que la solution est $\left(\dfrac{2}{m + 2}\,;\,\dfrac{m + 4}{m + 2}\right)$. Vérifier pour $m = 0$.
  3. Résoudre $(S_2)$, puis $(S_{-2})$.

indices:
  - |
    Le déterminant vaut $m \times m - 2 \times 2$. Il s’annule pour deux valeurs de $m$.
  - |
    Pour la question 2, utilise $x = \dfrac{ed - bf}{ad - bc}$ et $y = \dfrac{af - ce}{ad - bc}$, puis simplifie par $m - 2$. Pour la question 3, remplace $m$ par sa valeur et compare les deux équations.

correction: |
  > **1. Démarche.** On calcule $ad - bc$ et on cherche quand il s’annule.

  **Étape 1 : déterminant.**

  $$
  \begin{aligned}
  ad - bc &= m \times m - 2 \times 2 \\
  &= m^2 - 4 \\
  &= (m - 2)(m + 2).
  \end{aligned}
  $$

  **Étape 2 : valeurs qui l’annulent.** $m - 2 = 0$ ou $m + 2 = 0$, c’est-à-dire $m = 2$ ou $m = -2$.

  **Conclusion.** $(S_m)$ a une unique solution si et seulement si $m \neq 2$ et $m \neq -2$.

  > **2. Démarche.** On applique les formules, puis on factorise pour simplifier.

  **Étape 1 : calcul de $x$.** On factorise le numérateur, puis on simplifie par $m - 2 \neq 0$ :

  $$
  \begin{aligned}
  x &= \frac{4 \times m - 2(m + 2)}{m^2 - 4} \\
  &= \frac{2m - 4}{(m - 2)(m + 2)} \\
  &= \frac{2(m - 2)}{(m - 2)(m + 2)} \\
  &= \frac{2}{m + 2}.
  \end{aligned}
  $$

  **Étape 2 : calcul de $y$.** On utilise $(m - 2)(m + 4) = m^2 + 2m - 8$ :

  $$
  \begin{aligned}
  y &= \frac{m(m + 2) - 2 \times 4}{m^2 - 4} \\
  &= \frac{m^2 + 2m - 8}{(m - 2)(m + 2)} \\
  &= \frac{(m - 2)(m + 4)}{(m - 2)(m + 2)} \\
  &= \frac{m + 4}{m + 2}.
  \end{aligned}
  $$

  **Conclusion.** La solution est $\left(\dfrac{2}{m + 2}\,;\,\dfrac{m + 4}{m + 2}\right)$.

  *Vérification :* pour $m = 0$, le système donne $2y = 4$ et $2x = 2$, donc $(1\,;\,2)$. Les formules donnent $\dfrac{2}{2} = 1$ et $\dfrac{4}{2} = 2$.

  > **3. Démarche.** Pour une valeur qui annule le déterminant, on remplace $m$ et on compare les équations.

  **Système $(S_2)$.** On remplace $m$ par $2$ :

  $$
  \begin{cases} 2x + 2y = 4 \\ 2x + 2y = 4 \end{cases}
  $$

  Les deux équations sont identiques, et équivalentes à $y = 2 - x$. Il y a une infinité de solutions : les couples $(t\,;\,2 - t)$, avec $t \in \R$.

  **Système $(S_{-2})$.** On remplace $m$ par $-2$ :

  $$
  \begin{cases} -2x + 2y = 4 \\ 2x - 2y = 0 \end{cases}
  $$

  En additionnant les deux équations, on obtient $0 = 4$, ce qui est impossible.

  **Conclusion.** $(S_2)$ a une infinité de solutions, et $(S_{-2})$ n’en a aucune.

  **À retenir.** Pour un système avec paramètre : on calcule le déterminant, on traite d’abord le cas général (déterminant non nul), puis chaque valeur qui l’annule à part.
---
