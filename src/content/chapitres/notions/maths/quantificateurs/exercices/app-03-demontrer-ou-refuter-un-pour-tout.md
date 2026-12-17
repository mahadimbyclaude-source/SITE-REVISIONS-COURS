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

  Vraie. Soit $x \geq 1$ : $x^2 - x = x(x - 1)$, avec $x > 0$ et $x - 1 \geq 0$, donc $x^2 - x \geq 0$.

  > **2. Démarche.** $\sqrt{x^2}$ est toujours positif : on teste un réel négatif.

  Fausse : pour $x = -1$, $\sqrt{(-1)^2} = \sqrt{1} = 1 \neq -1$. (En fait, $\sqrt{x^2} = |x|$.)

  > **3. Démarche.** On écrit la forme canonique.

  Vraie. Soit $x \in \R$ : $x^2 - 6x + 10 = (x - 3)^2 + 1 \geq 1 > 0$.

  > **4. Démarche.** On teste les petites valeurs de $n$.

  Fausse : pour $n = 2$, $2^2 = 4$ et $2^2 = 4$, donc $2^n > n^2$ est faux (il y a égalité). Pour $n = 3$, c’est même l’inverse : $2^3 = 8 < 9$.

  > **5. Démarche.** On teste avec des valeurs simples ; il suffit d’un couple $(a\,;\,b)$.

  Fausse : pour $a = b = 1$, $(1 + 1)^2 = 4$ alors que $1^2 + 1^2 = 2$. (L’identité correcte est $(a + b)^2 = a^2 + 2ab + b^2$.)

  > **6. Démarche.** On factorise et on reconnaît le produit de deux entiers consécutifs.

  Vraie. Soit $n \in \N$ : $n^2 - n = n(n - 1)$. Parmi les deux entiers consécutifs $n - 1$ et $n$, l’un est pair, donc leur produit est pair.

  **À retenir.** Un « pour tout » se démontre sur un élément quelconque ; il se réfute avec un seul contre-exemple, qu’on vérifie par un calcul explicite.
---
