---
titre: Discuter selon un paramètre
type: controle
difficulte: Difficile
duree_estimee: 45
chapitres_mobilises:
  - systemes-equations
  - Second degré (Première)
ordre: 3

enonce: |
  **Partie A. Les formules de résolution**

  On considère un système $\begin{cases} ax + by = e \\ cx + dy = f \end{cases}$ dont le déterminant $ad - bc$ n’est pas nul.

  1. En calculant $dL_1 - bL_2$ et $aL_2 - cL_1$, montrer que si $(x\,;\,y)$ est solution, alors $x = \dfrac{ed - bf}{ad - bc}$ et $y = \dfrac{af - ce}{ad - bc}$.
  2. Vérifier que ce couple est bien solution (on pourra se contenter de la première équation).

  **Partie B. Un système avec un paramètre**

  Soit $m$ un réel. On considère le système $(S_m) : \begin{cases} (m - 1)x + 2y = 1 \\ 3x + (m - 2)y = 1 \end{cases}$.

  3. Montrer que le déterminant de $(S_m)$ vaut $(m - 4)(m + 1)$.
  4. Pour $m \neq 4$ et $m \neq -1$, montrer que $(S_m)$ a pour unique solution le couple $\left(\dfrac{1}{m + 1}\,;\,\dfrac{1}{m + 1}\right)$.
  5. Résoudre $(S_4)$.
  6. Résoudre $(S_{-1})$.
  7. Interpréter graphiquement les questions 4 à 6.
  8. Pour quelle valeur de $m$ la solution de $(S_m)$ est-elle un point de la droite d’équation $x + y = 1$ ?

indices:
  - |
    Partie A : dans $dL_1 - bL_2$, les termes en $y$ s’éliminent ($bdy - bdy = 0$). Question 3 : développe $(m - 1)(m - 2) - 6$ et factorise le trinôme obtenu.
  - |
    Question 4 : avec les formules, le numérateur de $x$ est $(m - 2) - 2 = m - 4$, et celui de $y$ est $(m - 1) - 3 = m - 4$. Questions 5 et 6 : remplace $m$ par sa valeur et compare les deux équations.

correction: |
  > **1. Démarche.** On fait deux combinaisons, chacune éliminant une inconnue.

  **Étape 1 : éliminer $y$.** On calcule $dL_1 - bL_2$ :

  $$
  \begin{aligned}
  d(ax + by) - b(cx + dy) &= de - bf \\
  (ad - bc)x + (bd - bd)y &= ed - bf \\
  (ad - bc)x &= ed - bf
  \end{aligned}
  $$

  **Étape 2 : éliminer $x$.** On calcule $aL_2 - cL_1$ :

  $$
  \begin{aligned}
  a(cx + dy) - c(ax + by) &= af - ce \\
  (ac - ac)x + (ad - bc)y &= af - ce \\
  (ad - bc)y &= af - ce
  \end{aligned}
  $$

  **Conclusion.** $ad - bc \neq 0$, donc on peut diviser :

  $$
  x = \frac{ed - bf}{ad - bc} \quad \text{et} \quad y = \frac{af - ce}{ad - bc}.
  $$

  > **2. Démarche.** On remplace dans $ax + by$ et on vérifie qu’on trouve $e$.

  **Première équation.** On remplace $x$ et $y$ dans $ax + by$ :

  $$
  \begin{aligned}
  ax + by &= \frac{a(ed - bf) + b(af - ce)}{ad - bc} \\
  &= \frac{aed - abf + abf - bce}{ad - bc} \\
  &= \frac{e(ad - bc)}{ad - bc} \\
  &= e.
  \end{aligned}
  $$

  **Seconde équation.** Le même calcul donne $cx + dy = f$.

  **Conclusion.** Ce couple est bien solution, et d’après la question 1 c’est la seule.

  > **3. Démarche.** On calcule $ad - bc$, puis on factorise le trinôme.

  **Étape 1 : déterminant.**

  $$
  \begin{aligned}
  ad - bc &= (m - 1)(m - 2) - 2 \times 3 \\
  &= m^2 - 3m + 2 - 6 \\
  &= m^2 - 3m - 4.
  \end{aligned}
  $$

  **Étape 2 : factorisation.** On développe l’expression proposée :

  $$
  \begin{aligned}
  (m - 4)(m + 1) &= m^2 + m - 4m - 4 \\
  &= m^2 - 3m - 4.
  \end{aligned}
  $$

  **Conclusion.** Le déterminant est bien $(m - 4)(m + 1)$.

  > **4. Démarche.** Le déterminant est non nul : on applique les formules de la partie A, puis on simplifie par $m - 4$.

  **Étape 1 : le déterminant n’est pas nul.** $m \neq 4$ et $m \neq -1$ : on peut utiliser les formules de la partie A, avec $a = m - 1$, $b = 2$, $c = 3$, $d = m - 2$ et $e = f = 1$.

  **Étape 2 : calcul de $x$.** On simplifie par $m - 4 \neq 0$ :

  $$
  \begin{aligned}
  x &= \frac{1 \times (m - 2) - 2 \times 1}{(m - 4)(m + 1)} \\
  &= \frac{m - 4}{(m - 4)(m + 1)} \\
  &= \frac{1}{m + 1}.
  \end{aligned}
  $$

  **Étape 3 : calcul de $y$.**

  $$
  \begin{aligned}
  y &= \frac{(m - 1) \times 1 - 3 \times 1}{(m - 4)(m + 1)} \\
  &= \frac{m - 4}{(m - 4)(m + 1)} \\
  &= \frac{1}{m + 1}.
  \end{aligned}
  $$

  **Conclusion.** L’unique solution est $\left(\dfrac{1}{m + 1}\,;\,\dfrac{1}{m + 1}\right)$.

  *Vérification :* pour $m = 0$, le système est $\begin{cases} -x + 2y = 1 \\ 3x - 2y = 1 \end{cases}$. Sa solution est $(1\,;\,1)$, et $\dfrac{1}{0 + 1} = 1$.

  > **5. Démarche.** On remplace $m$ par $4$ et on compare les équations.

  On remplace $m$ par $4$ :

  $$
  \begin{cases} 3x + 2y = 1 \\ 3x + 2y = 1 \end{cases}
  $$

  Les deux équations sont identiques. Il reste une seule condition : $y = \dfrac{1 - 3x}{2}$.

  **Conclusion.** $(S_4)$ a une infinité de solutions : les couples $\left(t\,;\,\dfrac{1 - 3t}{2}\right)$, avec $t \in \R$.

  > **6. Démarche.** On remplace $m$ par $-1$.

  On remplace $m$ par $-1$, puis on divise la première équation par $-2$ et la seconde par $3$ :

  $$
  \begin{cases} -2x + 2y = 1 \\ 3x - 3y = 1 \end{cases}
  \iff
  \begin{cases} x - y = -\dfrac{1}{2} \\[4pt] x - y = \dfrac{1}{3} \end{cases}
  $$

  Le nombre $x - y$ ne peut pas avoir deux valeurs différentes.

  **Conclusion.** $(S_{-1})$ n’a aucune solution.

  > **7. Démarche.** Chaque équation est celle d’une droite : on traduit le nombre de solutions en position relative.

  Chaque équation est celle d’une droite, et les solutions du système sont les points communs :

  | Valeur de $m$ | Nombre de solutions | Position des droites |
  | --- | --- | --- |
  | $m \neq 4$ et $m \neq -1$ | une seule | sécantes |
  | $m = 4$ | une infinité | confondues |
  | $m = -1$ | aucune | parallèles et distinctes |

  *Remarque :* quand les droites sont sécantes, leur point commun a ses deux coordonnées égales : il est sur la droite d’équation $y = x$.

  > **8. Démarche.** On écrit la condition $x + y = 1$ avec la solution trouvée à la question 4 (pour $m = 4$, il y a une infinité de solutions, donc on l’exclut).

  **Étape 1 : condition.** Pour $m \neq 4$ et $m \neq -1$, la solution est unique. On remplace $x$ et $y$ dans $x + y = 1$ :

  $$
  \begin{aligned}
  & \frac{1}{m + 1} + \frac{1}{m + 1} = 1 \\
  \iff\ & \frac{2}{m + 1} = 1 \\
  \iff\ & m + 1 = 2 \\
  \iff\ & m = 1.
  \end{aligned}
  $$

  **Conclusion.** La valeur cherchée est $m = 1$.

  *Vérification :* $(S_1)$ s’écrit $\begin{cases} 2y = 1 \\ 3x - y = 1 \end{cases}$. On obtient $y = \dfrac{1}{2}$ et $x = \dfrac{1}{2}$, et $x + y = 1$.

  **À retenir.** Pour discuter un système avec paramètre : on factorise le déterminant, on résout le cas général avec les formules, puis on traite à part chaque valeur qui annule le déterminant.
---
