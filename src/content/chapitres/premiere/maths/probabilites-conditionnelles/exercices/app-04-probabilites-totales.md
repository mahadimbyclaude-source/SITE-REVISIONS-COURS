---
titre: Probabilité d’un événement avec l’arbre
type: application
notion: Probabilités totales
difficulte: Moyen
ordre: 4

enonce: |
  On reprend les données de l’exercice précédent : $P(A) = 0{,}6$, $P_A(B) = 0{,}5$ et $P_{\overline{A}}(B) = 0{,}2$.

  1. Calculer $P(B)$ à l’aide de la formule des probabilités totales.
  2. En déduire $P(\overline{B})$.
  3. Rédiger la justification complète en précisant pourquoi $\{A\,;\,\overline{A}\}$ est une partition de l’univers.

indices:
  - |
    Piste générale : $B$ se réalise soit avec $A$, soit avec $\overline{A}$ : ce sont les deux feuilles de l’arbre qui contiennent $B$.
  - |
    Plus précis : $P(B) = P(A \cap B) + P(\overline{A} \cap B)$ et chaque terme s’écrit avec un produit de branches.

correction: |
  > **1. Démarche.** $B$ peut se réaliser de deux façons : avec $A$ ou avec $\overline{A}$. On additionne les probabilités des deux chemins de l’arbre qui mènent à $B$ : c’est la formule des probabilités totales.

  On a $P(\overline{A}) = 1 - 0{,}6 = 0{,}4$. Les événements $A$ et $\overline{A}$ forment une partition de l’univers, donc

  $$
  \begin{aligned}
  P(B) &= P(A \cap B) + P(\overline{A} \cap B) \\
  &= P(A) \times P_A(B) + P(\overline{A}) \times P_{\overline{A}}(B) \\
  &= 0{,}6 \times 0{,}5 + 0{,}4 \times 0{,}2 \\
  &= 0{,}30 + 0{,}08 \\
  &= 0{,}38.
  \end{aligned}
  $$

  **Conclusion.** $P(B) = 0{,}38$.

  > **2. Démarche.** $\overline{B}$ est l’événement contraire de $B$ : la somme de leurs probabilités vaut $1$.

  $$
  \begin{aligned}
  P(\overline{B}) &= 1 - P(B) \\
  &= 1 - 0{,}38 \\
  &= 0{,}62.
  \end{aligned}
  $$

  *Vérification avec l’arbre :* les deux chemins menant à $\overline{B}$ donnent $0{,}30 + 0{,}32 = 0{,}62$.

  > **3. Démarche.** Une partition de l’univers est un découpage en morceaux non vides qui ne se recoupent pas et qui, réunis, donnent tout l’univers. On vérifie ces deux points pour $A$ et $\overline{A}$.

  - $A$ et $\overline{A}$ ne peuvent pas se réaliser en même temps : $A \cap \overline{A} = \varnothing$ (ils sont incompatibles).
  - L’un des deux se réalise toujours : $A \cup \overline{A} = \Omega$.

  De plus, leurs probabilités, $0{,}6$ et $0{,}4$, ne sont pas nulles.

  **Rédaction complète.** « Les événements $A$ et $\overline{A}$ forment une partition de l’univers. D’après la formule des probabilités totales, $P(B) = P(A \cap B) + P(\overline{A} \cap B) = 0{,}6 \times 0{,}5 + 0{,}4 \times 0{,}2 = 0{,}38$. »

  **À retenir.** Dans une copie, on cite toujours la partition **et** le nom de la formule avant de calculer. Un événement et son contraire forment toujours une partition : c’est le cas le plus fréquent.
---
