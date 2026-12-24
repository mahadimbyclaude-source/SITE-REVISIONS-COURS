---
titre: Tester l’indépendance avec des données
type: application
notion: Indépendance
difficulte: Moyen
ordre: 7

enonce: |
  Soit $A$, $B$ et $C$ trois événements tels que $P(A) = 0{,}5$, $P(B) = 0{,}4$, $P(C) = 0{,}3$, $P(A \cap B) = 0{,}2$ et $P(A \cap C) = 0{,}2$.

  1. Les événements $A$ et $B$ sont-ils indépendants ?
  2. Les événements $A$ et $C$ sont-ils indépendants ?
  3. Calculer $P(A \cup B)$.
  4. Calculer $P_A(B)$ et la comparer avec $P(B)$.

indices:
  - |
    Piste générale : $A$ et $B$ sont indépendants si et seulement si $P(A \cap B) = P(A) \times P(B)$.
  - |
    Plus précis : $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.

correction: |
  > **1. Démarche.** Par définition, $A$ et $B$ sont indépendants si et seulement si $P(A \cap B) = P(A) \times P(B)$. On calcule le produit et on compare.

  $$
  P(A) \times P(B) = 0{,}5 \times 0{,}4 = 0{,}2.
  $$

  L’énoncé donne $P(A \cap B) = 0{,}2$ : les deux nombres sont égaux.

  **Conclusion.** $A$ et $B$ sont **indépendants**.

  > **2. Démarche.** Même test avec $A$ et $C$.

  $$
  P(A) \times P(C) = 0{,}5 \times 0{,}3 = 0{,}15.
  $$

  Or $P(A \cap C) = 0{,}2 \neq 0{,}15$.

  **Conclusion.** $A$ et $C$ ne sont **pas** indépendants.

  > **3. Démarche.** En ajoutant $P(A)$ et $P(B)$, on compte deux fois l’intersection : on la retire une fois.

  $$
  \begin{aligned}
  P(A \cup B) &= P(A) + P(B) - P(A \cap B) \\
  &= 0{,}5 + 0{,}4 - 0{,}2 \\
  &= 0{,}7.
  \end{aligned}
  $$

  > **4. Démarche.** On applique la définition de la probabilité conditionnelle, puis on compare à $P(B)$.

  $$
  P_A(B) = \frac{P(A \cap B)}{P(A)} = \frac{0{,}2}{0{,}5} = 0{,}4.
  $$

  Or $P(B) = 0{,}4$, donc $P_A(B) = P(B)$.

  **Conclusion.** Savoir que $A$ est réalisé ne change pas la probabilité de $B$ : c’est exactement ce que veut dire « indépendants », et cela confirme la question 1.

  **À retenir.** Ne pas confondre **indépendants** ($P(A \cap B) = P(A) \times P(B)$) et **incompatibles** ($P(A \cap B) = 0$). L’indépendance se démontre par un calcul, pas par une impression.
---
