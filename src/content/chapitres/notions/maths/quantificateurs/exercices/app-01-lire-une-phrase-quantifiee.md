---
titre: Lire une phrase quantifiée
type: application
notion: Lire et écrire
difficulte: Facile
ordre: 1

enonce: |
  Traduire chaque proposition par une phrase en français, puis dire si elle est vraie ou fausse, en justifiant.

  1. $\forall x \in \R,\ x^2 + 1 > 0$
  2. $\exists x \in \R,\ x^2 = -1$
  3. $\forall n \in \N,\ n^2 \geq n$
  4. $\exists n \in \N,\ n^2 = 2n$
  5. $\forall x \in \R,\ 2x \geq x$
  6. $\exists!\, x \in \R,\ x^2 = 4$

indices:
  - |
    $\forall$ se lit « pour tout » et $\exists$ « il existe ». Un « pour tout » est faux dès qu’il y a un contre-exemple ; un « il existe » est vrai dès qu’on a un exemple.
  - |
    Question 5 : essaie un nombre négatif. Question 6 : $\exists!$ veut dire « il existe un unique ».

correction: |
  > **1. Démarche.** On traduit, puis on raisonne sur un réel quelconque.

  « Pour tout réel $x$, $x^2 + 1$ est strictement positif. » Vraie : pour tout réel $x$, $x^2 \geq 0$, donc $x^2 + 1 \geq 1 > 0$.

  > **2. Démarche.** Pour réfuter un « il existe », il faut traiter tous les réels.

  « Il existe un réel dont le carré vaut $-1$. » Fausse : pour tout réel $x$, $x^2 \geq 0 > -1$.

  > **3. Démarche.** On traite $n = 0$ à part, puis un entier $n \geq 1$ quelconque.

  « Tout entier naturel est inférieur ou égal à son carré. » Vraie : pour $n = 0$, $0 \geq 0$ ; pour $n \geq 1$, $n^2 = n \times n \geq n \times 1 = n$.

  > **4. Démarche.** Il suffit d’un exemple.

  « Il existe un entier naturel dont le carré est égal à son double. » Vraie : $n = 2$ convient, car $2^2 = 4 = 2 \times 2$ (et $n = 0$ aussi).

  > **5. Démarche.** On cherche un contre-exemple parmi les nombres négatifs.

  « Pour tout réel $x$, $2x$ est supérieur ou égal à $x$. » Fausse : pour $x = -1$, $2x = -2 < -1$.

  > **6. Démarche.** On résout l’équation pour compter ses solutions.

  « Il existe un unique réel dont le carré vaut $4$. » Fausse : $x^2 = 4$ a deux solutions, $-2$ et $2$. En revanche, $\exists x \in \R,\ x^2 = 4$ est vraie.

  **À retenir.** Pour décider, on se demande : faut-il un exemple (« il existe ») ou un raisonnement sur un élément quelconque (« pour tout ») ? Et pour réfuter, c’est l’inverse.
---
