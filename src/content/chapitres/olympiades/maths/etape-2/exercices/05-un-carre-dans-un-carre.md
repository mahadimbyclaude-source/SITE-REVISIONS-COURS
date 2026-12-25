---
titre: Un carré dans un carré
type: olympiade
theme: Géométrie
difficulte: Moyen
duree_estimee: 20
ordre: 5
enonce: |
  Soit $ABCD$ un carré de côté $10$. On place $M$ sur $[AB]$, $N$ sur $[BC]$, $P$ sur $[CD]$ et $Q$ sur $[DA]$ tels que $AM = BN = CP = DQ = x$, avec $0 \leq x \leq 10$. On admet que $MNPQ$ est un carré.

  1. Faire une figure pour $x = 3$ et calculer l’aire de $MNPQ$ dans ce cas.
  2. Montrer que l’aire de $MNPQ$ vaut $2x^2 - 20x + 100$.
  3. Vérifier que cette aire est égale à $2(x - 5)^2 + 50$. Pour quelle position de $M$ l’aire est-elle la plus petite, et que vaut-elle alors ?
  4. Pour quelles valeurs de $x$ l’aire de $MNPQ$ vaut-elle $68$ ?
indices:
  - |
    Piste générale : calcule l’aire de $MNPQ$ en retirant de l’aire du grand carré celle des quatre triangles rectangles des coins.
  - |
    Plus précis : chaque triangle des coins est rectangle, avec des côtés de l’angle droit de longueurs $x$ et $10 - x$. Pour la question 3, un carré est toujours positif, et il vaut $0$ quand ce qui est entre parenthèses vaut $0$.
correction: |
  > **1. Démarche.** On retire les quatre triangles des coins de l’aire du grand carré.

  **Étape 1 : un triangle.** Pour $x = 3$, on a $AM = 3$ et $AQ = 10 - 3 = 7$. Le triangle $AMQ$ est rectangle en $A$, d’aire $\dfrac{3 \times 7}{2} = 10{,}5$.

  **Étape 2 : l’aire du carré.** Les quatre triangles ont la même aire : $100 - 4 \times 10{,}5 = 58$.

  **Conclusion.** Pour $x = 3$, l’aire de $MNPQ$ vaut $58$.

  *Autre méthode :* avec le théorème de Pythagore, $MQ^2 = 3^2 + 7^2 = 58$.

  > **2. Démarche.** On refait le même calcul avec $x$.

  **Étape 1 : un triangle.** Chaque triangle des coins est rectangle, avec des côtés de longueurs $x$ et $10 - x$. Son aire vaut $\dfrac{x(10 - x)}{2}$.

  **Étape 2 : l’aire du carré.**

  $$
  \begin{aligned}
  & 100 - 4 \times \frac{x(10 - x)}{2} \\
  =\ & 100 - 2x(10 - x) \\
  =\ & 100 - 20x + 2x^2
  \end{aligned}
  $$

  **Conclusion.** L’aire de $MNPQ$ vaut $2x^2 - 20x + 100$.

  > **3. Démarche.** On développe la nouvelle forme pour vérifier l’égalité. Elle permet ensuite de lire le minimum, car un carré est positif.

  **Étape 1 : vérification.**

  $$
  \begin{aligned}
  & 2(x - 5)^2 + 50 \\
  =\ & 2(x^2 - 10x + 25) + 50 \\
  =\ & 2x^2 - 20x + 100
  \end{aligned}
  $$

  **Étape 2 : le minimum.** On a $(x - 5)^2 \geq 0$, donc l’aire est toujours supérieure ou égale à $50$. Elle vaut exactement $50$ quand $x - 5 = 0$, c’est-à-dire $x = 5$.

  **Conclusion.** L’aire est minimale quand $M$ est le milieu de $[AB]$. Elle vaut alors $50$, la moitié de l’aire du grand carré.

  > **4. Démarche.** On utilise la forme de la question 3 : l’équation devient très simple.

  $$
  \begin{aligned}
  & 2(x - 5)^2 + 50 = 68 \\
  \iff\ & (x - 5)^2 = 9 \\
  \iff\ & x - 5 = 3 \ \text{ou}\ x - 5 = -3 \\
  \iff\ & x = 8 \ \text{ou}\ x = 2
  \end{aligned}
  $$

  Les deux valeurs sont comprises entre $0$ et $10$.

  **Conclusion.** L’aire vaut $68$ pour $x = 2$ et pour $x = 8$.

  *Vérification :* $2^2 + 8^2 = 4 + 64 = 68$.

  **À retenir.** Pour calculer une aire compliquée, on part d’une grande figure simple et on retire des morceaux. Et pour trouver un minimum, la forme « nombre + carré » donne la réponse sans dérivée.
---
