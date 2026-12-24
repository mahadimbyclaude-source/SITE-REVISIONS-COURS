---
titre: Démontrer ou réfuter un « pour tout »
type: application
notion: Pour tout
difficulte: Moyen
ordre: 3

enonce: |
  Dire si chaque proposition est vraie ou fausse. Si elle est vraie, la démontrer ; si elle est fausse, donner un contre-exemple.

  1. $\forall x \in \interfo{1}{+\infty},\ x^2 \geq x$
  2. $\forall x \in \R,\ \sqrt{x^2} = x$
  3. $\forall x \in \R,\ x^2 - 6x + 10 > 0$
  4. $\forall n \in \N,\ 2^n > n^2$
  5. $\forall a \in \R,\ \forall b \in \R,\ (a + b)^2 = a^2 + b^2$
  6. $\forall n \in \N,\ n^2 - n$ est pair

indices:
  - |
    Pour démontrer : commence par « Soit $x$… » et raisonne sur un élément quelconque. Pour réfuter : un seul contre-exemple suffit, essaie de petites valeurs, et des négatives.
  - |
    Question 1 : factorise $x^2 - x$. Question 3 : mets sous forme canonique. Question 4 : teste $n = 0$, $1$, $2$, $3$. Question 6 : $n^2 - n = n(n - 1)$.

correction: |
  > **1. Démarche.** On étudie le signe de la différence $x^2 - x$ pour un $x \geq 1$ quelconque.

  **Étape 1 : élément quelconque.** Soit $x$ un réel tel que $x \geq 1$.

  **Étape 2 : signe de la différence.** $x^2 - x = x(x - 1)$. Or $x > 0$ et $x - 1 \geq 0$, donc $x(x - 1) \geq 0$.

  **Conclusion.** $x^2 \geq x$ pour tout $x \geq 1$ : la proposition est vraie.

  > **2. Démarche.** $\sqrt{x^2}$ est toujours positif : on teste un réel négatif.

  **Étape 1 : contre-exemple.** Pour $x = -1$ :

  $$
  \sqrt{(-1)^2} = \sqrt{1} = 1 \neq -1.
  $$

  **Conclusion.** La proposition est fausse.

  *Remarque :* l’égalité correcte est $\sqrt{x^2} = |x|$.

  > **3. Démarche.** On écrit la forme canonique.

  **Étape 1 : élément quelconque.** Soit $x$ un réel.

  **Étape 2 : forme canonique.**

  $$
  \begin{aligned}
  x^2 - 6x + 10 &= (x - 3)^2 - 9 + 10 \\
  &= (x - 3)^2 + 1.
  \end{aligned}
  $$

  Or $(x - 3)^2 \geq 0$, donc $x^2 - 6x + 10 \geq 1 > 0$.

  **Conclusion.** La proposition est vraie.

  > **4. Démarche.** On teste les petites valeurs de $n$.

  **Étape 1 : essais.**

  | $n$ | $0$ | $1$ | $2$ | $3$ |
  | --- | --- | --- | --- | --- |
  | $2^n$ | $1$ | $2$ | $4$ | $8$ |
  | $n^2$ | $0$ | $1$ | $4$ | $9$ |

  **Étape 2 : contre-exemple.** Pour $n = 3$, $8 < 9$ : l’inégalité $2^n > n^2$ est fausse.

  **Conclusion.** La proposition est fausse.

  *Remarque :* $n = 2$ est aussi un contre-exemple, car les deux nombres sont égaux.

  > **5. Démarche.** On teste avec des valeurs simples ; il suffit d’un couple $(a\,;\,b)$.

  **Étape 1 : contre-exemple.** Pour $a = 1$ et $b = 1$ :

  - $(a + b)^2 = 2^2 = 4$ ;
  - $a^2 + b^2 = 1 + 1 = 2$.

  **Conclusion.** $4 \neq 2$ : la proposition est fausse.

  *Remarque :* l’identité correcte est $(a + b)^2 = a^2 + 2ab + b^2$.

  > **6. Démarche.** On factorise et on reconnaît le produit de deux entiers consécutifs.

  **Étape 1 : élément quelconque.** Soit $n$ un entier naturel.

  **Étape 2 : factorisation.** $n^2 - n = n(n - 1)$ : c’est le produit de deux entiers consécutifs. L’un des deux est pair, donc leur produit est pair.

  **Conclusion.** $n^2 - n$ est pair pour tout entier naturel $n$ : la proposition est vraie.

  **À retenir.** Un « pour tout » se démontre sur un élément quelconque ; il se réfute avec un seul contre-exemple, qu’on vérifie par un calcul explicite.
---
