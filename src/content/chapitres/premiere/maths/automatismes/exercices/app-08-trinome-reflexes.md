---
titre: Réflexes sur le second degré
type: application
notion: Second degré
difficulte: Moyen
ordre: 8

enonce: |
  1. Résoudre $x^2 - 5x + 6 = 0$ en cherchant la somme et le produit des racines.
  2. Écrire $x^2 - 4x + 7$ sous forme canonique. Quel est le minimum de ce trinôme ?
  3. Sans calculer les racines, donner la somme et le produit des racines de $x^2 - 7x + 10$, puis les trouver.
  4. Le trinôme $x^2 - 4x + 7$ a-t-il des racines réelles ? Justifier avec le discriminant.

indices:
  - |
    Piste générale : pour $ax^2 + bx + c$, la somme des racines est $-\dfrac{b}{a}$ et le produit est $\dfrac{c}{a}$.
  - |
    Plus précis : $x^2 - 4x = (x - 2)^2 - 4$. Le discriminant est $\Delta = b^2 - 4ac$.

correction: |
  > **1. Démarche.** Si $ax^2 + bx + c$ a deux racines, leur somme est $-\dfrac{b}{a}$ et leur produit est $\dfrac{c}{a}$. On cherche alors deux nombres simples qui conviennent.

  Pour $x^2 - 5x + 6$, on a $a = 1$, $b = -5$ et $c = 6$. La somme des racines vaut $5$ et leur produit vaut $6$. On cherche deux nombres de produit $6$ : $1$ et $6$ (somme $7$), ou $2$ et $3$ (somme $5$). Ce sont donc $2$ et $3$.

  **Conclusion.** $S = \{2\,;\,3\}$. *Vérification :* $2^2 - 5 \times 2 + 6 = 0$ et $3^2 - 5 \times 3 + 6 = 0$.

  > **2. Démarche.** On fait apparaître le début d’un carré : $x^2 - 4x$ est le début de $(x - 2)^2 = x^2 - 4x + 4$. On corrige ensuite la constante.

  $x^2 - 4x = (x - 2)^2 - 4$, donc

  $$
  \begin{aligned}
  x^2 - 4x + 7 &= (x - 2)^2 - 4 + 7 \\
  &= (x - 2)^2 + 3.
  \end{aligned}
  $$

  Pour tout réel $x$, $(x - 2)^2 \geq 0$, donc $(x - 2)^2 + 3 \geq 3$, et l’égalité a lieu quand $x = 2$.

  **Conclusion.** La forme canonique est $(x - 2)^2 + 3$, et le minimum du trinôme est $3$, atteint pour $x = 2$.

  > **3. Démarche.** Même méthode qu’à la question 1, avec $a = 1$, $b = -7$ et $c = 10$.

  La somme des racines est $-\dfrac{-7}{1} = 7$ et leur produit est $\dfrac{10}{1} = 10$. Les nombres $2$ et $5$ ont pour somme $7$ et pour produit $10$.

  **Conclusion.** Les racines de $x^2 - 7x + 10$ sont $2$ et $5$.

  > **4. Démarche.** L’existence de racines réelles dépend du signe du discriminant $\Delta = b^2 - 4ac$.

  Pour $x^2 - 4x + 7$, on a $a = 1$, $b = -4$ et $c = 7$ :

  $$
  \begin{aligned}
  \Delta &= (-4)^2 - 4 \times 1 \times 7 \\
  &= 16 - 28 \\
  &= -12 < 0.
  \end{aligned}
  $$

  **Conclusion.** Le trinôme n’a **aucune racine réelle**. C’est cohérent avec la question 2 : son minimum est $3$, donc il ne vaut jamais $0$.

  **À retenir.** Quand $a = 1$ et que les coefficients sont entiers, chercher deux nombres de somme $-b$ et de produit $c$ est souvent plus rapide que de calculer $\Delta$.
---
