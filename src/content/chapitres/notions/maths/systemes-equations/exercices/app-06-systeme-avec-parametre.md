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

  $ad - bc = m^2 - 4 = (m - 2)(m + 2)$. Il est non nul si et seulement si $m \neq 2$ et $m \neq -2$ : pour ces valeurs, $(S_m)$ a une unique solution.

  > **2. Démarche.** On applique les formules, puis on factorise pour simplifier.

  $$
  x = \frac{4m - 2(m + 2)}{m^2 - 4} = \frac{2(m - 2)}{(m - 2)(m + 2)} = \frac{2}{m + 2}, \qquad y = \frac{m(m + 2) - 2 \times 4}{m^2 - 4} = \frac{(m - 2)(m + 4)}{(m - 2)(m + 2)} = \frac{m + 4}{m + 2},
  $$

  en utilisant $m^2 + 2m - 8 = (m - 2)(m + 4)$. Pour $m = 0$, le système s’écrit $2y = 4$ et $2x = 2$ : $(1\,;\,2)$, et les formules donnent bien $\dfrac{2}{2} = 1$ et $\dfrac{4}{2} = 2$.

  > **3. Démarche.** Pour une valeur qui annule le déterminant, on remplace $m$ et on compare les équations.

  $(S_2) : \begin{cases} 2x + 2y = 4 \\ 2x + 2y = 4 \end{cases}$ : les deux équations sont identiques, équivalentes à $y = 2 - x$. Il y a une infinité de solutions : les couples $(t\,;\,2 - t)$ avec $t \in \R$.

  $(S_{-2}) : \begin{cases} -2x + 2y = 4 \\ 2x - 2y = 0 \end{cases}$ : en additionnant, $0 = 4$, ce qui est impossible. Il n’y a aucune solution.

  **À retenir.** Pour un système avec paramètre : on calcule le déterminant, on traite d’abord le cas général (déterminant non nul), puis chaque valeur qui l’annule à part.
---
