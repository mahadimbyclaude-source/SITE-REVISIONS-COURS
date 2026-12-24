---
titre: Développer et factoriser
type: application
notion: Calcul littéral
difficulte: Facile
ordre: 5

enonce: |
  1. Développer $(2x - 3)^2$.
  2. Factoriser $9x^2 - 16$.
  3. Factoriser $x^2 + 6x + 9$.
  4. Factoriser $(x + 2)(x - 5) - 3(x + 2)$.

indices:
  - |
    Piste générale : cherche d’abord une identité remarquable ou un facteur commun.
  - |
    Plus précis : $(a - b)^2 = a^2 - 2ab + b^2$ et $a^2 - b^2 = (a - b)(a + b)$. Pour la 4, le facteur commun est $(x + 2)$.

correction: |
  > **1. Démarche.** On reconnaît l’identité remarquable $(a - b)^2 = a^2 - 2ab + b^2$, avec $a = 2x$ et $b = 3$.

  $$
  \begin{aligned}
  (2x - 3)^2 &= (2x)^2 - 2 \times 2x \times 3 + 3^2 \\
  &= 4x^2 - 12x + 9.
  \end{aligned}
  $$

  Deux pièges à éviter : $(2x)^2 = 4x^2$ (et non $2x^2$), et il ne faut pas oublier le double produit $-12x$.

  > **2. Démarche.** L’expression est une **différence de deux carrés** : on utilise $a^2 - b^2 = (a - b)(a + b)$.

  On écrit $9x^2 = (3x)^2$ et $16 = 4^2$. Donc $a = 3x$ et $b = 4$ :

  $$
  \begin{aligned}
  9x^2 - 16 &= (3x)^2 - 4^2 \\
  &= (3x - 4)(3x + 4).
  \end{aligned}
  $$

  > **3. Démarche.** On voit trois termes, dont deux carrés, $x^2$ et $9 = 3^2$. On vérifie que le troisième terme est bien le double produit, pour utiliser $a^2 + 2ab + b^2 = (a + b)^2$.

  Avec $a = x$ et $b = 3$, le double produit est $2 \times x \times 3 = 6x$ : c’est bien le terme du milieu. Donc

  $$
  x^2 + 6x + 9 = (x + 3)^2.
  $$

  > **4. Démarche.** Il n’y a pas d’identité remarquable, mais le facteur $(x + 2)$ apparaît dans les deux termes : c’est un **facteur commun**.

  $$
  \begin{aligned}
  & (x + 2)(x - 5) - 3(x + 2) \\
  =\ & (x + 2)\left[(x - 5) - 3\right] \\
  =\ & (x + 2)(x - 8).
  \end{aligned}
  $$

  **Conclusion.** Les réponses sont $4x^2 - 12x + 9$ ; $(3x - 4)(3x + 4)$ ; $(x + 3)^2$ ; $(x + 2)(x - 8)$.

  **À retenir.** Pour factoriser, on cherche d’abord un facteur commun, puis une identité remarquable. On peut toujours contrôler une factorisation en la développant.
---
