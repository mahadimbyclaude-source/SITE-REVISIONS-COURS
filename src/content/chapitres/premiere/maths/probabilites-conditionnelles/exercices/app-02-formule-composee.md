---
titre: Utiliser la formule des probabilités composées
type: application
notion: Probabilités composées
difficulte: Facile
ordre: 2

enonce: |
  Soit $A$ et $B$ deux événements tels que $P(A) = 0{,}4$ et $P_A(B) = 0{,}3$.

  1. Calculer $P(A \cap B)$.
  2. Calculer $P_A(\overline{B})$ puis $P(A \cap \overline{B})$.
  3. Vérifier que $P(A \cap B) + P(A \cap \overline{B}) = P(A)$.

indices:
  - |
    Piste générale : $P(A \cap B) = P(A) \times P_A(B)$.
  - |
    Plus précis : $P_A(\overline{B}) = 1 - P_A(B)$, car $B$ et $\overline{B}$ sont contraires, y compris quand on se place « sachant $A$ ».

correction: |
  > **1. Démarche.** On connaît $P(A)$ et $P_A(B)$ : la formule des probabilités composées donne la probabilité de l’intersection, $P(A \cap B) = P(A) \times P_A(B)$.

  $$
  \begin{aligned}
  P(A \cap B) &= P(A) \times P_A(B) \\
  &= 0{,}4 \times 0{,}3 \\
  &= 0{,}12.
  \end{aligned}
  $$

  > **2. Démarche.** Une fois $A$ réalisé, soit $B$ se réalise, soit $\overline{B}$ se réalise : les deux probabilités conditionnelles ont pour somme $1$. On applique ensuite à nouveau la formule des probabilités composées.

  **Étape 1 : probabilité conditionnelle.**

  $$
  \begin{aligned}
  P_A(\overline{B}) &= 1 - P_A(B) \\
  &= 1 - 0{,}3 \\
  &= 0{,}7.
  \end{aligned}
  $$

  **Étape 2 : probabilité de l’intersection.**

  $$
  \begin{aligned}
  P(A \cap \overline{B}) &= P(A) \times P_A(\overline{B}) \\
  &= 0{,}4 \times 0{,}7 \\
  &= 0{,}28.
  \end{aligned}
  $$

  > **3. Démarche.** On additionne les deux résultats et on compare à $P(A)$.

  $$
  \begin{aligned}
  P(A \cap B) + P(A \cap \overline{B}) &= 0{,}12 + 0{,}28 \\
  &= 0{,}4 \\
  &= P(A).
  \end{aligned}
  $$

  **Conclusion.** L’égalité est vérifiée. C’est logique : quand $A$ se réalise, c’est soit avec $B$, soit sans $B$, et ces deux cas ne peuvent pas se produire en même temps.

  **À retenir.** Ne pas confondre $P_A(B)$ (on sait déjà que $A$ est réalisé) et $P(A \cap B)$ (on ne sait encore rien). Sur un arbre, la première est écrite sur une branche ; la seconde s’obtient en multipliant le long d’un chemin.
---
