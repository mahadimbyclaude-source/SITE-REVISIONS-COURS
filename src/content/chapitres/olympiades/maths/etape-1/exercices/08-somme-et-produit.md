---
titre: Tout savoir sans connaître les nombres
type: olympiade
theme: Algèbre
difficulte: Facile
duree_estimee: 15
ordre: 8
enonce: |
  Deux nombres $x$ et $y$ vérifient $x + y = 7$ et $xy = 5$. On ne cherche pas à calculer $x$ et $y$.

  1. Développer $(x + y)^2$. En déduire la valeur de $x^2 + y^2$.
  2. Calculer $\dfrac{1}{x} + \dfrac{1}{y}$.
  3. Calculer $(x - y)^2$. Les nombres $x$ et $y$ peuvent-ils être des entiers ?
  4. Développer $(x + y)^3$, puis calculer $x^3 + y^3$.
indices:
  - |
    Piste générale : on connaît la somme $x + y$ et le produit $xy$. Le but est d’écrire chaque expression uniquement avec cette somme et ce produit.
  - |
    Plus précis : $(x + y)^2 = x^2 + 2xy + y^2$, donc $x^2 + y^2 = (x + y)^2 - 2xy$. Pour la question 4, écris $(x + y)^3 = (x + y)^2 \times (x + y)$ et regroupe les termes $3x^2y$ et $3xy^2$.
correction: |
  > **1. Démarche.** On utilise l’identité remarquable, puis on isole $x^2 + y^2$.

  **Étape 1 : développer.** $(x + y)^2 = x^2 + 2xy + y^2$.

  **Étape 2 : isoler et remplacer.**

  $$
  \begin{aligned}
  x^2 + y^2 &= (x + y)^2 - 2xy \\
  &= 7^2 - 2 \times 5 \\
  &= 39
  \end{aligned}
  $$

  **Conclusion.** $x^2 + y^2 = 39$.

  > **2. Démarche.** On met les deux fractions au même dénominateur : la somme et le produit apparaissent.

  Comme $xy = 5 \neq 0$, aucun des deux nombres n’est nul, et

  $$
  \begin{aligned}
  \frac{1}{x} + \frac{1}{y} &= \frac{y + x}{xy} \\
  &= \frac{7}{5}.
  \end{aligned}
  $$

  **Conclusion.** $\dfrac{1}{x} + \dfrac{1}{y} = \dfrac{7}{5}$.

  > **3. Démarche.** On développe $(x - y)^2$ et on réutilise la question 1. Si $x$ et $y$ étaient entiers, $(x - y)^2$ serait le carré d’un entier.

  **Étape 1 : le calcul.**

  $$
  \begin{aligned}
  (x - y)^2 &= x^2 + y^2 - 2xy \\
  &= 39 - 10 \\
  &= 29
  \end{aligned}
  $$

  **Étape 2 : la conséquence.** Si $x$ et $y$ étaient des entiers, $x - y$ serait un entier et son carré vaudrait $29$. Or $5^2 = 25$ et $6^2 = 36$ : $29$ n’est pas le carré d’un entier.

  **Conclusion.** $(x - y)^2 = 29$, donc $x$ et $y$ ne peuvent pas être tous les deux entiers.

  > **4. Démarche.** On développe le cube, puis on fait apparaître $xy(x + y)$.

  **Étape 1 : développer.**

  $$
  \begin{aligned}
  (x + y)^3 &= (x^2 + 2xy + y^2)(x + y) \\
  &= x^3 + 3x^2y + 3xy^2 + y^3
  \end{aligned}
  $$

  **Étape 2 : factoriser les termes du milieu.** $3x^2y + 3xy^2 = 3xy(x + y)$.

  **Étape 3 : isoler et remplacer.**

  $$
  \begin{aligned}
  x^3 + y^3 &= (x + y)^3 - 3xy(x + y) \\
  &= 343 - 3 \times 5 \times 7 \\
  &= 238
  \end{aligned}
  $$

  **Conclusion.** $x^3 + y^3 = 238$.

  **À retenir.** Quand on connaît une somme et un produit, on n’a pas toujours besoin des nombres eux-mêmes. Beaucoup d’expressions s’écrivent avec $x + y$ et $xy$ : c’est souvent beaucoup plus rapide.
---
