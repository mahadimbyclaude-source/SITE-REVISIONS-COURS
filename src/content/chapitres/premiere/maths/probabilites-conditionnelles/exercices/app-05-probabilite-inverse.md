---
titre: Remonter l’arbre
type: application
notion: Probabilité inverse
difficulte: Moyen
ordre: 5

enonce: |
  On reprend $P(A) = 0{,}6$, $P_A(B) = 0{,}5$ et $P_{\overline{A}}(B) = 0{,}2$, avec $P(B) = 0{,}38$.

  1. Calculer $P_B(A)$ sous forme de fraction irréductible puis donner une valeur approchée à $10^{-2}$ près.
  2. Calculer $P_B(\overline{A})$ et vérifier que $P_B(A) + P_B(\overline{A}) = 1$.
  3. Que signifie $P_B(A)$ dans cette situation : « parmi les cas où $B$ est réalisé... » ?

indices:
  - |
    Piste générale : $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$. Le numérateur est une feuille de l’arbre.
  - |
    Plus précis : $P(A \cap B) = 0{,}30$ et $P(B) = 0{,}38$. Simplifie $\dfrac{30}{38}$.

correction: |
  > **1. Démarche.** L’arbre donne $P_A(B)$, mais on cherche $P_B(A)$ : les rôles sont échangés. On revient à la définition $P_B(A) = \dfrac{P(A \cap B)}{P(B)}$.

  **Étape 1 : numérateur.** $P(A \cap B) = P(A) \times P_A(B) = 0{,}6 \times 0{,}5 = 0{,}30$.

  **Étape 2 : quotient.** On multiplie en haut et en bas par $100$ pour enlever les virgules, puis on simplifie par $2$ :

  $$
  P_B(A) = \frac{0{,}30}{0{,}38} = \frac{30}{38} = \frac{15}{19} \approx 0{,}79.
  $$

  > **2. Démarche.** Même méthode avec $\overline{A}$.

  **Étape 1 : numérateur.** $P(\overline{A} \cap B) = P(\overline{A}) \times P_{\overline{A}}(B) = 0{,}4 \times 0{,}2 = 0{,}08$.

  **Étape 2 : quotient.**

  $$
  P_B(\overline{A}) = \frac{0{,}08}{0{,}38} = \frac{8}{38} = \frac{4}{19} \approx 0{,}21.
  $$

  **Étape 3 : vérification.**

  $$
  \begin{aligned}
  P_B(A) + P_B(\overline{A}) &= \frac{15}{19} + \frac{4}{19} \\
  &= \frac{19}{19} \\
  &= 1.
  \end{aligned}
  $$

  C’est normal : quand $B$ est réalisé, soit $A$ l’est aussi, soit il ne l’est pas.

  > **3. Démarche.** L’événement en indice est celui que l’on sait réalisé.

  **Conclusion.** $P_B(A) \approx 0{,}79$ signifie : « parmi les cas où $B$ est réalisé, $A$ est aussi réalisé dans environ $79\ \%$ des cas ».

  **À retenir.** Pour « remonter l’arbre », on divise la probabilité du chemin qui nous intéresse par la somme de tous les chemins qui mènent à $B$. Savoir que $B$ est réalisé a changé la probabilité de $A$ : elle passe de $0{,}6$ à environ $0{,}79$.
---
