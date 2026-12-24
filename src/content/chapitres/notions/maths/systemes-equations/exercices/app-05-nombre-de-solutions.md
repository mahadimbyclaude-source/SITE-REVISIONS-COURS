---
titre: Prévoir le nombre de solutions
type: application
notion: Nombre de solutions
difficulte: Moyen
ordre: 5

enonce: |
  Pour chaque système, calculer le déterminant, en déduire le nombre de solutions, puis résoudre.

  1. $\begin{cases} 2x - 3y = 1 \\ 4x + y = 9 \end{cases}$
  2. $\begin{cases} 6x - 4y = 2 \\ -9x + 6y = 5 \end{cases}$
  3. $\begin{cases} x - 2y = 3 \\ -3x + 6y = -9 \end{cases}$

indices:
  - |
    Le déterminant de $\begin{cases} ax + by = e \\ cx + dy = f \end{cases}$ est $ad - bc$. S’il n’est pas nul, la solution est unique ; s’il est nul, il y a zéro ou une infinité de solutions.
  - |
    Quand le déterminant est nul, une combinaison des deux équations fait disparaître $x$ et $y$ en même temps : regarde si on obtient $0 = 0$ ou une égalité fausse.

correction: |
  > **1. Démarche.** On calcule $ad - bc$ ; s’il est non nul, on applique les formules ou une combinaison.

  **Étape 1 : déterminant.** $ad - bc = 2 \times 1 - (-3) \times 4 = 2 + 12 = 14 \neq 0$ : le système a une unique solution.

  **Étape 2 : résolution.** On remplace la première équation par $L_1 + 3L_2$, pour éliminer $y$ :

  $$
  \begin{aligned}
  & \begin{cases} 2x - 3y = 1 \\ 4x + y = 9 \end{cases} \\[6pt]
  \iff\ & \begin{cases} 14x = 28 \\ y = 9 - 4x \end{cases} \\[6pt]
  \iff\ & \begin{cases} x = 2 \\ y = 1 \end{cases}
  \end{aligned}
  $$

  **Conclusion.** L’ensemble des solutions est $\{(2\,;\,1)\}$.

  *Vérification :* $2 \times 2 - 3 \times 1 = 1$ et $4 \times 2 + 1 = 9$.

  *Autre méthode :* les formules donnent $x = \dfrac{1 \times 1 - (-3) \times 9}{14} = \dfrac{28}{14} = 2$ et $y = \dfrac{2 \times 9 - 4 \times 1}{14} = \dfrac{14}{14} = 1$.

  > **2. Démarche.** Le déterminant est nul : on cherche la combinaison qui élimine les deux inconnues.

  **Étape 1 : déterminant.** $ad - bc = 6 \times 6 - (-4) \times (-9) = 36 - 36 = 0$ : le système n’a pas une unique solution.

  **Étape 2 : combinaison.** On calcule $3L_1 + 2L_2$ :

  $$
  \begin{aligned}
  (18x - 12y) + (-18x + 12y) &= 6 + 10 \\
  0 &= 16
  \end{aligned}
  $$

  C’est impossible.

  **Conclusion.** Le système n’a **aucune solution** : les deux droites sont parallèles et distinctes.

  > **3. Démarche.** Même démarche.

  **Étape 1 : déterminant.** $ad - bc = 1 \times 6 - (-2) \times (-3) = 6 - 6 = 0$ : le système n’a pas une unique solution.

  **Étape 2 : comparaison des équations.** On multiplie la première par $-3$ : $-3x + 6y = -9$. C’est la seconde. Il reste donc une seule condition, $x = 3 + 2y$.

  **Conclusion.** Le système a **une infinité de solutions** : les couples $(3 + 2t\,;\,t)$, avec $t \in \R$. Les deux droites sont confondues.

  **À retenir.** Un déterminant nul ne permet pas de conclure seul : il faut encore distinguer « aucune solution » (égalité impossible) et « une infinité » (équations équivalentes).
---
